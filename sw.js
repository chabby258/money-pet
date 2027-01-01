// 有網路就拿最新的，沒網路才用存起來的；字型和外殼圖不太會變，先用存起來的（有換圖就把 C 加一號）
const C='mp9',F=['./','index.html','story.js','scene.js','drama.js','encore.js','vendor/fb.js','font/cubic11.woff2','manifest.json','img/case-teal.png','img/case-pink.png','img/case-yellow.png','img/case-white.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(x=>new Request(x,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 if(/\/(font|img)\//.test(u.pathname)){e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}).then(m=>m||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));return}
 e.respondWith((e.request.mode=='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request,{cache:'no-cache'})).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.mode=='navigate'?'./':e.request,k))}return r}).catch(()=>caches.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true})))});
// 手機通知：內容是 push/worker.js 傳來的；點了就打開記帳本
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch(_){}e.waitUntil(self.registration.showNotification(m.t||'錢錢雞',{body:m.b||'來看看我吧',icon:'icon/icon-192.png',tag:'mp-'+(m.k||'x')}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(c=>c.url.startsWith(self.registration.scope));return w?w.focus():self.clients.openWindow('./')}))});
