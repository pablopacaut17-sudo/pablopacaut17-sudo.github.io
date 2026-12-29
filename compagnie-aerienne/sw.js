// Jeu jouable hors ligne : le réseau d'abord, sinon la dernière copie gardée sur l'appareil.
const COPIE='compagnie-v28',FICHIERS=['./','index.html','confidentialite.html','mentions-legales.html','supprimer-compte.html','langue.js','villes-en.js','langues/en.js','langues/zh.js','langues/hi.js','langues/es.js','langues/ar.js','langues/fr.js','langues/bn.js','langues/pt.js','langues/id.js','langues/ur.js','langues/ru.js','langues/de.js','langues/ja.js','langues/mr.js','langues/vi.js','terres.js','terre.jpg','ciel.jpg','avion.webp','aeroports.js','avions.js','compagnies.js','calendrier.js','moteur.js','suite.js','carriere.js','edition.js','boutique.js','sauvegarde.js','dessins.js','firebase.js','comptes.js','page.js','manifest.webmanifest','icone-192.png','polices/josefin-700.woff2','polices/figtree-400.woff2','polices/figtree-600.woff2','polices/figtree-700.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(COPIE).then(c=>c.addAll(FICHIERS)))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('compagnie-')&&k!==COPIE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const c=await caches.open(COPIE),stop=new AbortController(),m=setTimeout(()=>stop.abort(),6000);
    try{const r=await fetch(e.request.url,{cache:'no-cache',signal:stop.signal});if(r.ok)await c.put(e.request.url,r.clone());return r}
    catch{return(await c.match(e.request.url,{ignoreSearch:true}))||(await c.match('./'))||Response.error()}finally{clearTimeout(m)}})())});
