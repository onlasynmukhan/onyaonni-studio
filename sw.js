const V='onyaonni-v19',SHELL=['./','index.html','manifest.json','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-dev-192.png','icons/icon-dev-512.png','manifest-dev.json','img/bg.jpg','vendor/supabase.js','vendor/qrcode.js','vendor/jspdf.umd.min.js','fonts/inter-latin.woff2','fonts/inter-latin-ext.woff2','fonts/inter-cyrillic.woff2','fonts/inter-cyrillic-ext.woff2','fonts/playfair-latin.woff2','fonts/DejaVuSans.ttf','fonts/DejaVuSans-Bold.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(u.hostname.endsWith('supabase.co')){
 if(u.pathname.includes('/storage/v1/object/public/')){e.respondWith(caches.open(V).then(async c=>{const m=await c.match(r);const n=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>m);return m||n}))}
 return}
if(u.origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined)||Response.error())))});

self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{if(l.some(c=>c.visibilityState==='visible'))return;return self.registration.showNotification(d.title||'OnyaOnni',{body:d.body||'',icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:d.kind||'oo',renotify:true,vibrate:[200,100,200,100,300],data:{url:'./'}})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus'in c)return c.focus()}return clients.openWindow('./')}))});
