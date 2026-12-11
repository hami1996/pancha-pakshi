const V='pakshi-v38';const FILES=['./','index.html','book.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/badge-96.png','icons/icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// network first so updates arrive, cache fallback so it works offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});

// reminders when the app is closed: the page stores ready-made messages (no birth details); this shows the ones that are due
function idb(){return new Promise((res,rej)=>{const q=indexedDB.open('pakshi-rem',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
async function dueShow(){try{const d=await idb();const q=await new Promise(r=>{const g=d.transaction('k').objectStore('k').get('q');g.onsuccess=()=>r(g.result||[]);g.onerror=()=>r([])});
 const now=Date.now();let ch=false;for(const x of q){if(!x.done&&x.at<=now&&x.at>now-72e5){x.done=true;ch=true;await self.registration.showNotification(x.title,{body:x.body,tag:x.tag,icon:new URL('icons/icon-192.png',self.registration.scope).href,badge:new URL('icons/badge-96.png?v=2',self.registration.scope).href})}}
 if(ch)await new Promise(r=>{const tx=d.transaction('k','readwrite');tx.objectStore('k').put(q,'q');tx.oncomplete=r;tx.onerror=r})}catch(e){}}
self.addEventListener('periodicsync',e=>{if(e.tag==='pakshi-rem')e.waitUntil(dueShow())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():self.clients.openWindow('./')))});
