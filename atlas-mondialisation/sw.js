const V='atlas-mondialisation-v36',F=['./','index.html','app.js','donnees.js','carte.js','sources.js','rubriques.js','mer.js','monde.js','monde2.js','plus.js','reseau.js','grand.js','produits.js','lieux.js','overpass.woff2','manifest.webmanifest','icone-192.png','icone-512.png','icone-masque.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('atlas-mondialisation-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('index.html'))||fetch(e.request)))});
