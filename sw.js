/* Offline: network-first untuk halaman & kode, cache-first untuk aset besar */
const V='rkq-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
  const code=/\.(html|js|css|json)$/.test(new URL(r.url).pathname)||new URL(r.url).pathname.endsWith('/');
  if(code||r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ch=>ch.put(r,c).catch(()=>{}))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('/index.html'))));
  }else{
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(ch=>ch.put(r,c).catch(()=>{}))}return res})));
  }
});
