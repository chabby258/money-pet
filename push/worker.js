// 錢錢雞的手機通知：晚上 9 點還沒記帳、10 點還沒撕紙，才傳一則。
// 這裡只存「哪支手機要通知」和「今天記了沒、撕了沒」，沒有金額也沒有帳目。
const SITE = 'https://chabby258.github.io';
const FEED = '0 13 * * *'; // 台灣晚上 9 點（wrangler.jsonc 裡是世界時間）
const TTL = 7200; // 手機關機的話，兩小時內開機還會收到
const MAX_USERS = 20, MAX_SUBS = 5;
const HOSTS = /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
const TEXT = {
  feed: ['肚子餓了！', '今天還沒記帳，來餵我一筆吧。沒花錢也可以蓋章。'],
  tear: ['今天的帳單還沒撕！', '撕下來就能打怪，睡前來玩一下。'],
  both: ['今天還沒記帳，也還沒撕紙', '記完再撕，還來得及打怪。'],
  test: ['通知開好了！', '晚上 9 點沒記帳、10 點沒撕紙，我會來叫你。'],
};

const enc = new TextEncoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const join = (...a) => new Uint8Array(a.flatMap(x => [...new Uint8Array(x)]));
const taipei = (t = Date.now()) => new Date(t + 8 * 36e5).toISOString().slice(0, 10);

// 發通知用的鑰匙：第一次用到時自己產生，存在 DB
async function vapid(env) {
  let v = await env.DB.get('vapid', 'json');
  if (!v) {
    const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign']);
    v = { pub: b64(await crypto.subtle.exportKey('raw', k.publicKey)), jwk: await crypto.subtle.exportKey('jwk', k.privateKey) };
    await env.DB.put('vapid', JSON.stringify(v));
  }
  return v;
}

async function auth(v, endpoint) {
  const key = await crypto.subtle.importKey('jwk', v.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const part = o => b64(enc.encode(JSON.stringify(o)));
  const body = part({ typ: 'JWT', alg: 'ES256' }) + '.' + part({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: SITE });
  return `vapid t=${body}.${b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, enc.encode(body)))}, k=${v.pub}`;
}

// 內容加密（RFC 8291），只有那支手機解得開
async function seal(sub, text) {
  const ua = un64(sub.keys.p256dh), secret = un64(sub.keys.auth);
  const me = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
  const pub = new Uint8Array(await crypto.subtle.exportKey('raw', me.publicKey));
  const peer = await crypto.subtle.importKey('raw', ua, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
  const shared = await crypto.subtle.deriveBits({ name: 'ECDH', public: peer }, me.privateKey, 256);
  const hkdf = async (ikm, salt, info, n) => crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', ikm, 'HKDF', false, ['deriveBits']), n * 8);
  const ikm = await hkdf(shared, secret, join(enc.encode('WebPush: info\0'), ua, pub), 32);
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(ikm, salt, enc.encode('Content-Encoding: aes128gcm\0'), 16);
  const nonce = await hkdf(ikm, salt, enc.encode('Content-Encoding: nonce\0'), 12);
  const key = await crypto.subtle.importKey('raw', cek, 'AES-GCM', false, ['encrypt']);
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv: nonce }, key, join(enc.encode(text), [2]));
  return join(salt, [0, 0, 16, 0], [pub.length], pub, data);
}

async function send(v, sub, kind) {
  const [t, b] = TEXT[kind];
  const r = await fetch(sub.endpoint, {
    method: 'POST',
    headers: { authorization: await auth(v, sub.endpoint), 'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream', ttl: String(TTL), urgency: 'high' },
    body: await seal(sub, JSON.stringify({ t, b, k: kind })),
  });
  return r.status;
}

// 傳給一個人的每支手機；手機說「不收了」就把它拿掉
async function notify(env, k, u, kind, only) {
  const v = await vapid(env), dead = [];
  let ok = 0, last = 0;
  for (const s of u.subs) {
    if (only && s.endpoint != only) continue;
    last = await send(v, s, kind).catch(() => 0);
    if (last == 404 || last == 410) dead.push(s.endpoint);
    else if (last >= 200 && last < 300) ok++;
    else console.log('push failed', last);
  }
  if (dead.length) await saveUser(env, k, u.subs.filter(s => !dead.includes(s.endpoint)));
  return { ok, last };
}
const saveUser = (env, k, subs) => subs.length ? env.DB.put('u:' + k, JSON.stringify({ subs })) : env.DB.delete('u:' + k);

export async function remind(env, cron, now = Date.now()) {
  const d = taipei(now), out = [];
  for (const { name } of (await env.DB.list({ prefix: 'u:' })).keys) {
    const k = name.slice(2), [u, s] = await Promise.all([env.DB.get(name, 'json'), env.DB.get('s:' + k, 'json')]);
    if (!u) continue;
    const st = s?.d == d ? s : { f: 0, t: 0 };
    const kind = cron == FEED ? (st.f ? '' : 'feed') : st.t ? '' : st.f ? 'tear' : 'both';
    if (kind) out.push([kind, await notify(env, k, u, kind)]);
  }
  return out;
}

const okSub = s => { try { const u = new URL(s.endpoint); return u.protocol == 'https:' && HOSTS.test(u.hostname) && s.endpoint.length < 1000 && un64(s.keys.p256dh).length == 65 && un64(s.keys.auth).length == 16; } catch { return false; } };

async function api(path, env, q) {
  if (!/^[A-Z0-9]{16}$/.test(q.k || '')) return [400, { e: 'k' }];
  const u = await env.DB.get('u:' + q.k, 'json') || { subs: [] };
  if (path == '/sub') {
    if (!okSub(q.s)) return [400, { e: 'sub' }];
    if (!u.subs.length && (await env.DB.list({ prefix: 'u:' })).keys.length >= MAX_USERS) return [403, { e: 'full' }];
    const s = { endpoint: q.s.endpoint, keys: { p256dh: q.s.keys.p256dh, auth: q.s.keys.auth } };
    const subs = [...u.subs.filter(x => x.endpoint != s.endpoint), s].slice(-MAX_SUBS);
    await saveUser(env, q.k, subs);
    const r = await notify(env, q.k, { subs }, 'test', s.endpoint);
    return r.ok ? [200, r] : [502, r];
  }
  if (path == '/off') { await saveUser(env, q.k, u.subs.filter(x => x.endpoint != q.e)); return [200, {}]; }
  if (path == '/st') {
    if (!/^\d{4}-\d\d-\d\d$/.test(q.d || '')) return [400, { e: 'd' }];
    const o = await env.DB.get('s:' + q.k, 'json'), same = o?.d == q.d;
    const n = { d: q.d, f: q.f || same && o.f ? 1 : 0, t: q.t || same && o.t ? 1 : 0 };
    if (!same || n.f != o.f || n.t != o.t) await env.DB.put('s:' + q.k, JSON.stringify(n), { expirationTtl: 3 * 86400 });
    return [200, {}];
  }
  return [404, {}];
}

export default {
  async fetch(req, env) {
    const head = { 'access-control-allow-origin': SITE, 'access-control-allow-headers': 'content-type', 'content-type': 'application/json' };
    const path = new URL(req.url).pathname;
    try {
      if (req.method == 'OPTIONS') return new Response(null, { headers: head });
      if (path == '/key') return new Response(JSON.stringify({ key: (await vapid(env)).pub }), { headers: head });
      if (req.method == 'POST') {
        const [status, body] = await api(path, env, await req.json());
        return new Response(JSON.stringify(body), { status, headers: head });
      }
      await vapid(env); // 第一次打開這一頁就把鑰匙準備好
      return new Response('錢錢雞的通知小幫手開好了！把這一頁的網址貼給 Claude。', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    } catch (e) {
      console.log(e.stack || e);
      return new Response('{"e":"error"}', { status: 500, headers: head });
    }
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(remind(env, ev.cron, ev.scheduledTime)); },
};
