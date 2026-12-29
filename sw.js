// Guarda o painel para abrir sem internet. Com internet, busca a versão nova.
const V='treino-2eef4ee7',A=['./','index.html','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('treino-')&&n!=V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
e.respondWith((async()=>{const c=await caches.open(V),t=new AbortController(),h=setTimeout(()=>t.abort(),4000);try{const r=await fetch(e.request,{signal:t.signal});clearTimeout(h);if(r.ok)c.put(e.request,r.clone());return r}catch{clearTimeout(h);return await c.match(e.request,{ignoreSearch:true})||await c.match('index.html')||Response.error()}})())});
