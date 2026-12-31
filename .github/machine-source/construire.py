"""Construit machine-a-voyages/ à partir de page.html (la même page que l'artefact Claude « La machine à voyages »).
Après chaque changement de page.html : python3 .github/machine-source/construire.py, puis commit et push.
La version de sw.js change toute seule avec le contenu ; les téléphones se mettent alors à jour."""
import hashlib,json,re
from pathlib import Path
ICI=Path(__file__).parent;OUT=ICI.parent.parent/'machine-a-voyages'
s=(ICI/'page.html').read_text()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a));s=s.replace(a,b)
r('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bowlby+One&family=Figtree:wght@400;600;800&display=swap">',
'''<meta name="description" content="Un budget, un mois, une durée, une envie : la machine propose des destinations au départ de Paris, avec climat, budget approximatif et temps de vol.">
<meta name="theme-color" content="#d43a25"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone-192.png">
<style>@font-face{font-family:"Bowlby One";src:url(bowlby.woff2);font-display:swap}'''+''.join('@font-face{font-family:Figtree;font-weight:%d;src:url(figtree-%d.woff2);font-display:swap}'%(w,w) for w in(400,600,800))+'</style>')
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s)
r(' Demandez à Claude de les mettre à jour.',' Vérifiez-les avant de décider.')
r('</p></header>\n<form','''</p>
<style>#app{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin-top:8px;font-size:15px}#app button{min-height:44px;padding:0 18px;border:0;border-radius:12px;background:var(--sun);color:#261310;font:800 16px Figtree,sans-serif;cursor:pointer}</style>
<div id="app"><button id="inst" type="button" hidden>Installer l’application</button><button id="maj" type="button" hidden>Nouvelle version : l’ouvrir</button><span id="hl" role="status"></span></div></header>
<form''')
r('</body>','''<script>{
const $=i=>document.getElementById(i),dit=t=>$('hl').textContent=t;let inv,touche=false;
for(const x of['pointerdown','keydown'])addEventListener(x,()=>touche=true,{capture:true,passive:true});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inv=e;$('inst').hidden=false});
$('inst').onclick=async()=>{$('inst').hidden=true;await inv?.prompt()};
addEventListener('appinstalled',()=>{$('inst').hidden=true});
$('maj').onclick=()=>location.reload();
const net=()=>{if(navigator.serviceWorker?.controller)dit(navigator.onLine?'Prête pour le hors ligne.':'Vous êtes hors ligne : tout marche, sauf les liens.')};
if('serviceWorker'in navigator){const sw=navigator.serviceWorker;let deja=!!sw.controller;
sw.addEventListener('controllerchange',()=>{if(!deja){deja=true;net();return}if(!touche||document.hidden)location.reload();else $('maj').hidden=false});
sw.register('sw.js',{updateViaCache:'none'}).then(()=>net()).catch(()=>{if(!sw.controller)dit('Hors ligne pas encore prêt : rouvrez la page avec Internet.')});
const voir=()=>{net();if(navigator.onLine&&!document.hidden){touche=false;sw.getRegistration().then(r=>r?.update()).catch(()=>{})}};
document.addEventListener('visibilitychange',voir);addEventListener('online',voir);addEventListener('offline',net);net()}
else dit('Ce navigateur ne permet pas le hors ligne.')
}</script></body>''')
(OUT/'index.html').write_text(s)
(OUT/'manifest.webmanifest').write_text(json.dumps(dict(id='/machine-a-voyages/',name='La machine à voyages',short_name='Machine à voyages',description='Trouver où partir selon son budget, le mois, la durée et l’envie.',lang='fr',start_url='./',scope='./',display='standalone',background_color='#86d0e6',theme_color='#d43a25',icons=[dict(src=f'icone-{n}.png',sizes=f'{n}x{n}',type='image/png',purpose=p) for n in(192,512) for p in('any','maskable')]),ensure_ascii=False,indent=1))
F=sorted(p.name for p in OUT.iterdir() if p.name!='sw.js');E={f:hashlib.sha256((OUT/f).read_bytes()).hexdigest() for f in F}
V=hashlib.sha256(json.dumps(E).encode()).hexdigest()[:10]
(OUT/'sw.js').write_text('''// Fichier construit par .github/machine-source/construire.py : ne pas modifier à la main.
const COPIE='machine-voyages-%s',LISTE=%s;
// Chaque fichier est contrôlé par son empreinte : une publication à moitié arrivée n'est jamais gardée.
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(COPIE);try{await Promise.all(Object.entries(LISTE).map(async([f,h])=>{const r=await fetch(f+'?v='+h.slice(0,10),{cache:'no-store'});if(!r.ok)throw Error(f);const b=await r.clone().arrayBuffer(),x=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(n=>n.toString(16).padStart(2,'0')).join('');if(x!==h)throw Error('publication en cours : '+f);await c.put(f,r)}))}catch(err){await caches.delete(COPIE);throw err}await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('machine-voyages-')&&k!==COPIE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const f=e.request.mode==='navigate'?'index.html':u.pathname.split('/').pop();if(!(f in LISTE))return;e.respondWith(caches.open(COPIE).then(c=>c.match(f)).then(r=>r||fetch(e.request)))});
'''%(V,json.dumps(E)))
print('version',V,F)
