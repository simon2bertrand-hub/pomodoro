/* Eerst de nieuwste versie van internet, anders de laatst bewaarde */
const C='pomodoro',F=['./','manifest.webmanifest','icoon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('versie.txt'))return;
  const page=e.request.mode==='navigate',key=page?'./':e.request;
  e.respondWith((async()=>{const c=await caches.open(C),old=await c.match(key);
    const net=fetch(page?'./':e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(key,r.clone());return r});
    if(!old)return net;net.catch(()=>{});
    return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(f=>setTimeout(()=>f(old),4000))])})())});
