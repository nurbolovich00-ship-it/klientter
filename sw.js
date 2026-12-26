// Интернетсіз ашылуы үшін файлдарды телефонда ұстайды. Интернет болса, жаңасын алады.
const V='klientter-1',A=['./','store.js','manifest.json','icon-180.png','icon-512.png',...['cyrillic','cyrillic-ext','latin','latin-ext'].map(s=>`golos-text-${s}-wght-normal.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('klientter-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):undefined)).then(r=>r||Response.error())))});
