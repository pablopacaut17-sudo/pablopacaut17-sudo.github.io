# assemble la version installable (site GitHub)
import os,shutil,hashlib,json,sys
d=sys.argv[1];shutil.rmtree(d,ignore_errors=True);shutil.copytree('app',d)
h=open(d+'/index.html').read()
h=h.replace('<style>','<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone-192.png"><meta name="theme-color" content="#15171a"><meta name="description" content="Carte interactive d\'un aéroport imaginaire de douze pistes, conçu pour 500 millions de passagers par an.">\n<style>',1).replace('<script src="app.js"></script>','<script src="app.js"></script>\n<script src="hors-ligne.js"></script>')
open(d+'/index.html','w').write(h)
json.dump({"name":"Méga Aéroport Mondial","short_name":"Méga Aéroport","lang":"fr","id":"./","start_url":"./","scope":"./","display":"standalone","background_color":"#15171a","theme_color":"#15171a","icons":[{"src":"icone-192.png","sizes":"192x192","type":"image/png"},{"src":"icone-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icone-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(d+'/manifest.webmanifest','w'),ensure_ascii=False)
L=[]
for r,_,fs in os.walk(d):
    for f in fs:
        p=os.path.join(r,f);b=open(p,'rb').read();n=os.path.relpath(p,d);L.append([n,hashlib.sha1(b).hexdigest()[:10],len(b)])
pr=lambda n:(0 if '/' not in n else 1 if n.startswith('t/') else 2 if n.startswith('p/') else 3,n)
L.sort(key=lambda q:pr(q[0]))
open(d+'/sw.js','w').write("""// Application utilisable hors ligne. LISTE : fichier, empreinte, taille. Seuls les fichiers dont l'empreinte change sont retéléchargés.
const LISTE="""+json.dumps(L,separators=(',',':'))+""";
const BASE=self.registration.scope,E=new Map(LISTE.map(q=>[BASE+q[0],BASE+q[0]+'?v='+q[1]]));
const NOYAU=LISTE.filter(q=>!q[0].includes('/')||/^[tj]\\/0_/.test(q[0])||q[0]==='p/vignettes.webp').map(q=>BASE+q[0]+'?v='+q[1]);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open('pudong10');await Promise.all(NOYAU.map(async u=>{if(await c.match(u))return;const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error(u);const b=await r.clone().arrayBuffer(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-1',b))].map(x=>x.toString(16).padStart(2,'0')).join('');if(!h.startsWith(u.split('?v=')[1]))throw Error('publication en cours');await c.put(u,r)}))})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open('pudong10'),ok=new Set(E.values());let vieux=0;for(const q of await c.keys())if(!ok.has(q.url)){await c.delete(q);vieux++}await self.clients.claim();if(vieux)for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{})})()));
self.addEventListener('message',e=>{if(e.data==='liste')e.ports[0].postMessage(LISTE)});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(BASE)||u.search)return;
  let p=u.origin+u.pathname;if(p===BASE)p+='index.html';const v=E.get(p);if(!v)return;
  e.respondWith((async()=>{const c=await caches.open('pudong10'),l=await c.match(v);if(l)return l;const r=await fetch(v);if(r.ok)e.waitUntil(c.put(v,r.clone()));return r})())});
""")
print(len(L),sum(q[2] for q in L)/1048576,'Mo')
