const PREFIX='ashare-daily-web-assets-',CACHE=PREFIX+'v3-clean-icons';
const ASSETS=['styles.css','blue.css?v=20261207-clean','app.js?v=20261207-blue','icon.svg?v=20261207-clean','icon-180.png?v=20261207-clean','icon-192.png?v=20261207-clean','icon-512.png?v=20261207-clean','manifest.webmanifest?v=20261207-clean'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!ASSETS.includes(e.request.url))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const clone=r.clone();caches.open(CACHE).then(c=>c.put(e.request,clone));}return r;}).catch(()=>caches.match(e.request)));});
