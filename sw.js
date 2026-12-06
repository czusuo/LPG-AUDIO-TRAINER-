const PREFIX='lpg-audio-lab-'+self.registration.scope+'-';
const CACHE=PREFIX+'3.3-web-1';
const FILES=['./','./index.html','./manifest.webmanifest','./logo.webp'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
if(r.mode==='navigate'){event.respondWith(fetch(r).then(res=>{if(!res.ok)throw Error('HTTP '+res.status);return res;}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;}
if(FILES.some(f=>new URL(f,self.registration.scope).href===u.href)){event.respondWith(caches.open(CACHE).then(c=>c.match(r).then(hit=>hit||fetch(r))));}
});
