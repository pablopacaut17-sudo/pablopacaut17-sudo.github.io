// Installation et copie hors ligne (version du site seulement ; absente de la page Claude)
{
const st=document.createElement('style');st.textContent=`#ins{position:fixed;left:12px;right:12px;bottom:calc(var(--nav) + var(--sb) + 70px);max-width:440px;background:var(--pan);border-radius:14px;padding:16px;z-index:4;box-shadow:0 6px 30px #0009}body.pn #ins{display:none}#ins p{margin-top:6px;font-size:15px}#ins .bar{margin-top:12px}#hl{background:var(--pan);border-radius:10px;padding:16px;margin-top:22px}`;document.head.append(st);
const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone,mo=n=>(n/1048576).toLocaleString('fr-FR',{maximumFractionDigits:0});
let inv=null,box=null,pct=0,etat='Préparation…',vu=false;try{vu=sessionStorage.getItem('pudong10-plus-tard')==='1'}catch(e){}
function maj(){
  const f=document.getElementById('p-fiche');if(f&&f.children.length){let h=document.getElementById('hl');if(!h){h=document.createElement('div');h.id='hl';f.insertBefore(h,f.children[2])}h.innerHTML=`<h3>Mode hors ligne</h3><p class="m">${etat}</p><div class="bar"><i style="width:${pct}%"></i></div>`}
  if(app||vu){if(box){box.remove();box=null}return}
  if(!box){box=document.createElement('section');box.id='ins';box.innerHTML='<h3>Installer l’application</h3><p id="i-t"></p><div class="bar"><i></i></div><p class="m" id="i-e"></p><div class="act"><button class="b y" id="i-o">Installer</button><button class="b" id="i-n">Plus tard</button></div>';document.body.append(box);
    document.getElementById('i-n').onclick=()=>{vu=true;try{sessionStorage.setItem('pudong10-plus-tard','1')}catch(e){}maj()};
    document.getElementById('i-o').onclick=async()=>{if(!inv)return;inv.prompt();const r=await inv.userChoice;inv=null;if(r.outcome==='accepted')vu=true;maj()}}
  document.getElementById('i-o').hidden=!inv;
  document.getElementById('i-t').textContent=inv?'Elle s’ajoute à ton écran d’accueil et s’ouvre comme une appli.':'Dans Chrome, ouvre le menu ⋮ en haut à droite, puis « Ajouter à l’écran d’accueil » et « Installer ».';
  box.querySelector('.bar i').style.width=pct+'%';document.getElementById('i-e').textContent=etat;
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inv=e;maj()});
addEventListener('appinstalled',()=>{vu=true;inv=null;maj()});
async function copie(){
  if(!('serviceWorker' in navigator)){etat='Ce navigateur ne permet pas le mode hors ligne.';maj();return}
  try{
    const reg=await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});await navigator.serviceWorker.ready;navigator.storage?.persist?.().catch(()=>{});
    const sw=reg.active,L=await new Promise(r=>{const c=new MessageChannel();c.port1.onmessage=e=>r(e.data);sw.postMessage('liste',[c.port2])});
    const c=await caches.open('pudong10'),la=new Set((await c.keys()).map(q=>q.url)),url=q=>new URL(q[0],reg.scope).href+'?v='+q[1],tot=L.reduce((a,q)=>a+q[2],0);
    let fait=0,ko=0;const reste=[];for(const q of L)la.has(url(q))?fait+=q[2]:reste.push(q);
    const aff=()=>{pct=fait/tot*100;etat=fait>=tot?'Prête : tout est enregistré sur ton téléphone ('+mo(tot)+' Mo).':'Enregistrement pour le mode hors ligne : '+mo(fait)+' sur '+mo(tot)+' Mo. Garde l’application ouverte.';maj()};aff();
    const un=async()=>{for(let q;q=reste.shift();){try{const r=await fetch(url(q),{cache:'no-cache'});if(!r.ok)throw 0;await c.put(url(q),r);fait+=q[2];aff()}catch(e){ko++}}};
    await Promise.all([1,2,3,4,5].map(un));
    if(ko){etat='En pause : '+mo(fait)+' sur '+mo(tot)+' Mo. L’enregistrement reprendra avec la connexion.';maj()}
  }catch(e){etat='L’enregistrement hors ligne n’a pas pu démarrer. Rouvre l’application avec Internet.';maj()}
}
let occ=false;const go=async()=>{if(occ)return;occ=true;await copie();occ=false};
addEventListener('online',go);const t=setInterval(()=>{if(document.getElementById('p-fiche').children.length){clearInterval(t);maj();go()}},300);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine){navigator.serviceWorker?.getRegistration().then(r=>r&&r.update()).catch(()=>{});go()}});
}
