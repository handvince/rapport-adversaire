/* Rapport adversaire : page chargée par le réseau d'abord, copie locale si hors ligne. Changer CACHE à chaque mise à jour. */
const CACHE='rapport-1.2.4';
const FILES=['./','index.html','manifest.webmanifest','assets/logo-rapport.png','assets/icon-192.png','assets/icon-512.png','assets/fond.jpg','assets/ffhand.woff2','assets/poppins-400.ttf','assets/poppins-600.ttf','assets/poppins-700.ttf','assets/anthropic-sdk.js','assets/firebase.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
