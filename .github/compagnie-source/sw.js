// Jeu jouable hors ligne. La copie gardée sur l'appareil s'affiche tout de suite, sans attendre le réseau.
// Une nouvelle version = un nouveau numéro ici : elle se télécharge en entier en arrière-plan, puis la page propose de l'installer.
const COPIE='compagnie-v56',FICHIERS=['./','index.html','confidentialite.html','mentions-legales.html','supprimer-compte.html','langue.js','villes-en.js','langues/en.js','langues/zh.js','langues/hi.js','langues/es.js','langues/ar.js','langues/fr.js','langues/bn.js','langues/pt.js','langues/id.js','langues/ur.js','langues/ru.js','langues/de.js','langues/ja.js','langues/mr.js','langues/vi.js','terres.js','terre.jpg','ciel.jpg','avion.webp','cockpit.webp','aeroports.js','avions.js','compagnies.js','calendrier.js','moteur.js','suite.js','carriere.js','monde.js','empire.js','atelier.js','edition.js','boutique.js','sauvegarde.js','dessins.js','sons.js','pilote.js','vol.js','meteo.js','earcut.js','engins.js','decor.js','maquette.js','poste3d.js','cockpit.js','roulage.js','route.js','prepa.js','imprevus.js','tours.js','urgences.js','pistes.js','firebase.js','comptes.js','page.js','manifest.webmanifest','icone-192.png','polices/josefin-700.woff2','polices/figtree-400.woff2','polices/figtree-600.woff2','polices/figtree-700.woff2'];
const N=/\d+/.exec(COPIE)[0];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{
  const c=await caches.open(COPIE);await c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})));
  // le serveur peut mêler ancienne et nouvelle version pendant quelques instants : on réessaiera plus tard
  if(!(await(await c.match('page.js')).text()).includes('VERSION='+N)){await caches.delete(COPIE);throw Error('version incomplète')}
})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('compagnie-')&&k!==COPIE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{const c=await caches.open(COPIE),l=await c.match(e.request,{ignoreSearch:true});if(l)return l;
    try{return await fetch(e.request)}catch{return(e.request.mode==='navigate'&&await c.match('./'))||Response.error()}})())});
