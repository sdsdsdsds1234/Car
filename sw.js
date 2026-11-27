const V='car-v2',CORE=['index.html','editor.html','settings.json','manifest.webmanifest','icon-192.png','icon-512.png'],
 SDK=['https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all([c.addAll(CORE),...SDK.map(u=>fetch(u,{mode:'no-cors'}).then(r=>c.put(u,r)).catch(()=>{}))])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!='GET'||!(u.origin==location.origin||u.hostname=='www.gstatic.com'))return;
  const key=u.origin==location.origin?u.origin+u.pathname:e.request.url;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(key,c))}return r})
    .catch(()=>caches.match(key).then(r=>r||(e.request.mode=='navigate'?caches.match(new URL('index.html',location.href).href):new Response('',{status:504})))));
});
