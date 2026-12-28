// 錢錢雞的手機通知：晚上 9 點還沒記帳、10 點還沒撕紙，才傳一則。
// 還是沒弄好（可能在上夜班），半夜 1 點、早上 10 點、下午 2 點各再提醒一次，弄好就停。
// 這裡只存「哪支手機要通知」和「今天記了沒、撕了沒」，沒有金額也沒有帳目。
const SITE = 'https://chabby258.github.io';
const FEED = 21, TEAR = 22, LATE = [1, 10], LAST = 14; // 台灣時間幾點；LATE 和 LAST 是隔天的
const AWAY = 3; // 這麼多天沒打開，隔天的就先不提醒
const TTL = 7200; // 手機關機的話，兩小時內開機還會收到
const MAX_USERS = 20, MAX_SUBS = 5;
const HOSTS = /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/;
const TEXT = {
  feed: ['肚子餓了！', '今天還沒記帳，來餵我一筆吧。沒花錢也可以蓋章。'],
  tear: ['今天的帳單還沒撕！', '撕下來就能打怪，睡前來玩一下。'],
  both: ['今天還沒記帳，也還沒撕紙', '記完再撕，還來得及打怪。'],
  late: ['昨天的還沒弄好', '下班了嗎？現在補記帳和撕紙，寶箱都還在。'],
  last: ['昨天的最後提醒！', '今天晚上 12 點前補記帳、撕紙，寶箱都還在。'],
  test: ['通知開好了！', '晚上 9 點沒記帳、10 點沒撕紙，我會來叫你。'],
};

const enc = new TextEncoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const un64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const join = (...a) => new Uint8Array(a.flatMap(x => [...new Uint8Array(x)]));
const taipei = (t = Date.now()) => new Date(t + 8 * 36e5).toISOString().slice(0, 10);

// 發通知用的鑰匙是每支手機自己產生、跟通知位址一起送來的（s.v），所以不會有兩把對不起來的問題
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

async function send(sub, kind) {
  const [t, b] = TEXT[kind];
  const r = await fetch(sub.endpoint, {
    method: 'POST',
    headers: { authorization: await auth(sub.v, sub.endpoint), 'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream', ttl: String(TTL), urgency: 'high' },
    body: await seal(sub, JSON.stringify({ t, b, k: kind })),
  });
  return r.status;
}

// 傳給一個人的每支手機；手機說「不收了」就把它拿掉
async function notify(env, k, u, kind, only) {
  const dead = [];
  let ok = 0, last = 0;
  for (const s of u.subs) {
    if (only && s.endpoint != only) continue;
    last = await send(s, kind).catch(() => 0);
    if (last == 404 || last == 410) dead.push(s.endpoint);
    else if (last >= 200 && last < 300) ok++;
    else console.log('push failed', last);
  }
  if (dead.length) await saveUser(env, k, u.subs.filter(s => !dead.includes(s.endpoint)));
  return { ok, last };
}
const saveUser = (env, k, subs) => subs.length ? env.DB.put('u:' + k, JSON.stringify({ subs })) : env.DB.delete('u:' + k);

// s：手機最後一次回報的樣子；d 今天、y 昨天、h 現在幾點
export function pick(s, d, y, h) {
  const st = s?.d == d ? s : { f: 0, t: 0 };
  if (h == FEED) return st.f ? '' : 'feed';
  if (h == TEAR) return st.t ? '' : st.f ? 'tear' : 'both';
  // 今天還沒打開過，就看昨天最後的樣子；昨天也沒打開，那昨天一定還沒弄好
  const away = s ? (Date.parse(d) - Date.parse(s.d)) / 864e5 : Infinity;
  const done = s?.d == d ? s.yd !== 0 : s?.d == y ? !!s.t : away > AWAY;
  if (done) return '';
  return LATE.includes(h) ? 'late' : h == LAST ? 'last' : '';
}

export async function remind(env, now = Date.now()) {
  const d = taipei(now), y = taipei(now - 864e5), h = new Date(now + 8 * 36e5).getUTCHours(), out = [];
  if (![FEED, TEAR, ...LATE, LAST].includes(h)) return out;
  for (const { name } of (await env.DB.list({ prefix: 'u:' })).keys) {
    const k = name.slice(2), [u, s] = await Promise.all([env.DB.get(name, 'json'), env.DB.get('s:' + k, 'json')]);
    if (!u) continue;
    const kind = pick(s, d, y, h);
    if (kind) out.push([kind, await notify(env, k, u, kind)]);
  }
  return out;
}

const okSub = s => { try { const u = new URL(s.endpoint); return u.protocol == 'https:' && HOSTS.test(u.hostname) && s.endpoint.length < 1000 && un64(s.keys.p256dh).length == 65 && un64(s.keys.auth).length == 16 && un64(s.v.pub).length == 65 && un64(s.v.jwk.d).length == 32; } catch { return false; } };

async function api(path, env, q) {
  if (!/^[A-Z0-9]{16}$/.test(q.k || '')) return [400, { e: 'k' }];
  const u = await env.DB.get('u:' + q.k, 'json') || { subs: [] };
  if (path == '/sub') {
    if (!okSub(q.s)) return [400, { e: 'sub' }];
    if (!u.subs.length && (await env.DB.list({ prefix: 'u:' })).keys.length >= MAX_USERS) return [403, { e: 'full' }];
    const s = { endpoint: q.s.endpoint, keys: { p256dh: q.s.keys.p256dh, auth: q.s.keys.auth }, v: { pub: q.s.v.pub, jwk: { kty: 'EC', crv: 'P-256', x: q.s.v.jwk.x, y: q.s.v.jwk.y, d: q.s.v.jwk.d } } };
    const subs = [...u.subs.filter(x => x.endpoint != s.endpoint), s].slice(-MAX_SUBS);
    await saveUser(env, q.k, subs);
    const r = await notify(env, q.k, { subs }, 'test', s.endpoint);
    return r.ok ? [200, r] : [502, r];
  }
  if (path == '/off') { await saveUser(env, q.k, u.subs.filter(x => x.endpoint != q.e)); return [200, {}]; }
  if (path == '/st') {
    if (!/^\d{4}-\d\d-\d\d$/.test(q.d || '')) return [400, { e: 'd' }];
    const o = await env.DB.get('s:' + q.k, 'json'), same = o?.d == q.d;
    const n = { d: q.d, f: q.f || same && o.f ? 1 : 0, t: q.t || same && o.t ? 1 : 0, yd: q.yd === 0 ? 0 : 1 };
    if (JSON.stringify(n) != JSON.stringify(o)) await env.DB.put('s:' + q.k, JSON.stringify(n), { expirationTtl: 5 * 86400 });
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
      if (req.method == 'POST') {
        const [status, body] = await api(path, env, await req.json());
        return new Response(JSON.stringify(body), { status, headers: head });
      }
      return new Response('錢錢雞的通知小幫手開著！', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    } catch (e) {
      console.log(e.stack || e);
      return new Response('{"e":"error"}', { status: 500, headers: head });
    }
  },
  async scheduled(ev, env, ctx) { ctx.waitUntil(remind(env, ev.scheduledTime)); },
};
