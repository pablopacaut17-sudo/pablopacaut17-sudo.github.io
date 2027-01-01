// Sauvegarde. Dans l'application Android / iPhone, remplacer seulement les deux fonctions de Stockage.
const CLE='compagnies-v2';
const Stockage={
  async lire(k=CLE){try{return localStorage.getItem(k)}catch{return null}},
  async ecrire(t,k=CLE){try{localStorage.setItem(k,t);return true}catch{return false}}
};
const nouvelId=()=>'p'+Date.now().toString(36)+Math.floor(Math.random()*1e6).toString(36);
// Les parties de la première version (v1) sont converties ici.
function migrer(p){
  if(p.v!==1)return p;
  const k=c=>cle(p.hub,c),n=nouvellePartie({nom:p.nom,hub:p.hub,teinte:p.teinte,teinte2:p.teinte});
  Object.assign(n,{mois:p.mois,caisse:p.caisse,rep:p.rep,fuel:p.fuel,hist:p.hist,obj:p.obj,n:p.n,fin:p.fin,t:p.t,pid:'compagnie',
    lignes:p.lignes.map(l=>({...nouvelleLigne(p.hub,l.c),prix:l.prix,age:l.age})),
    avions:p.avions.map(x=>({id:x.id,t:x.t,l:x.l?k(x.l):null,cab:'S',age:x.achat?96:p.mois,u:Math.min(20,p.mois),achat:!!x.achat,neuf:false,paye:0}))});
  return n;
}
function valider(p){
  const sain=x=>x===null||typeof x==='boolean'||(typeof x==='number'&&isFinite(x))||(typeof x==='string'&&/^[\w-]{0,24}$/.test(x))||(typeof x==='object'&&Object.entries(x).every(([k,y])=>/^[\w-]{1,24}$/.test(k)&&sain(y)));
  const a=(o,k)=>Object.hasOwn(o,k),num=(o,...K)=>K.every(k=>typeof o[k]==='number');
  try{
    if(typeof p.nom!=='string'||p.nom.length>18||!a(VILLES,p.hub)||(p.v!==1&&p.v!==2))return null;
    p=migrer(p);const {nom,info,journal,der,...r}=p;
    if(!sain(r)||!num(p,'mois','caisse','dette','rep','fuel','n','teinte','teinte2','motif')||!a(MODES,p.mode)||!a(SERVICES,p.service))return null;
    if(!p.hubs.every(h=>a(VILLES,h))||!p.amel.every(x=>a(AMELIOS,x))||!Array.isArray(p.obj)||!p.fx.every(e=>num(e,'m','n')))return null;
    if(!p.lignes.every(l=>a(VILLES,l.o)&&a(VILLES,l.c)&&l.k===cle(l.o,l.c)&&num(l,'prix','age','f','pub','tot')))return null;
    if(!p.avions.every(x=>a(AVIONS,x.t)&&a(CABINES,x.cab)&&num(x,'id','age','u','paye')&&(x.l===null||p.lignes.some(l=>l.k===x.l))))return null;
    if(!p.hist.every(h=>num(h,'m','net','rec','pax','caisse')))return null;
    // anciennes parties : on retire les concurrentes inventées des premières versions
    delete p.riv;for(const k in p.conc)if(!COMPAGNIES[p.conc[k].r]||!num(p.conc[k],'p','n'))delete p.conc[k];
    if(p.choix&&(p.choix.id==='contrat'?!a(VILLES,p.choix.c):p.choix.id==='annee'?!Array.isArray(p.choix.b):p.choix.id==='crise'?!a(CRISES,p.choix.c):!a(DECISIONS,p.choix.id)))return null;
    if(!p.x&&p.hist.length>2){ext(p).nouv=1;for(const l of p.lignes)l.age=Math.min(l.age,12)}   // partie d'avant les missions : on repart avec des lignes fraîches
    {const x=ext(p);if(x.v3===undefined&&p.hist.length)x.nouv=1;for(const k in X0())if(x[k]===undefined)x[k]=X0()[k];for(const k of['mis','tal','al','pays','mod','lieux','pal','dir','sou','labo'])if(!Array.isArray(x[k]))return null;
      for(const k in x.aer)if(!a(BATS,k)||!Number.isInteger(x.aer[k])||x.aer[k]<0||x.aer[k]>MAXB)delete x.aer[k];
      if(!x.rech||typeof x.rech!=='object')x.rech={};for(const k in x.rech)if(!a(RECH,k)||!Number.isInteger(x.rech[k])||x.rech[k]<0||x.rech[k]>MAXR)delete x.rech[k];x.labo=x.labo.filter(y=>y&&a(RECH,y.k)&&num(y,'n'));
      if(!x.tro||typeof x.tro!=='object')x.tro={};for(const k in x.tro)if(!a(TROPHEES,k)||!Number.isInteger(x.tro[k])||x.tro[k]<0||x.tro[k]>5)delete x.tro[k];
      if(x.sem&&!(['k','b','f'].every(k=>Array.isArray(x.sem[k])&&x.sem[k].length===3)&&x.sem.k.every(k=>a(SEM,k))&&num(x.sem,'j','r','et','ok')))x.sem=null;
      x.dir=x.dir.filter(k=>a(DIRS,k));x.sou=x.sou.filter(k=>typeof k==='string');if(x.ev&&!(Array.isArray(x.ev.b)&&Array.isArray(x.ev.f)&&x.ev.b.length===3&&x.ev.f.length===3&&num(x.ev,'r')))x.ev=null;
      if(!num(x,'et','ben','nm','dc','car','cg','dp','crok')||x.car<0||typeof x.fil!=='object'||!x.fil)return null;
      x.mis=x.mis.filter(m=>m&&a(MISSIONS,m.t)&&num(m,'but','fait','n','e','m')&&(!['duel','lieu'].includes(m.t)||m.p.split('-').every(c=>a(VILLES,c))));x.al=x.al.filter(y=>a(COMPAGNIES,y.c)&&num(y,'n'));x.mod=x.mod.filter(t=>a(AVIONS,t));x.lieux=x.lieux.filter(c=>a(VILLES,c));
      for(const k in x.fil)if(!a(FILIALES,k)||!num(x.fil[k],'n','f'))delete x.fil[k];if(x.cr&&!a(CRISES,x.cr.id))x.cr=null;if(x.defi&&!a(DEFIS,x.defi.id))x.defi=null}
    validerMonde(p);validerEmpire(p);validerAtelier(p);validerPilote(p);
    if(p.contrat&&!a(VILLES,p.contrat.c))return null;
    p.info=info&&typeof info.t==='string'?{t:info.t,d:String(info.d),bon:info.bon?1:0}:null;
    if(!Array.isArray(p.journal))p.journal=[];const faux=/Volmira|Zéphalia|Kestrane|Orbelys|Tramontel/;p.journal=p.journal.filter(j=>typeof j.m==='number'&&typeof j.t==='string'&&!faux.test(j.t));if(p.info&&faux.test(p.info.t))p.info=null;
    if(der){const {msg,...d}=der;p.der=sain(d)&&Array.isArray(d.lignes)?{...d,msg:[]}:null}
    if(!p.pid)p.pid=nouvelId();return p;
  }catch{return null}
}
const passer=async(o,f)=>new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(f)).arrayBuffer());
async function versCode(p){
  const {der,...r}=p;const o=await passer(new TextEncoder().encode(JSON.stringify({...r,hist:p.hist.slice(-36)})),new CompressionStream('deflate-raw'));
  let s='';for(const x of o)s+=String.fromCharCode(x);return 'CIE2.'+btoa(s);
}
async function depuisCode(c){
  try{c=c.replace(/\s/g,'');const z=c.startsWith('CIE2.');let o=Uint8Array.from(atob(z?c.slice(5):c),x=>x.charCodeAt(0));
    if(z)o=await passer(o,new DecompressionStream('deflate-raw'));return valider(JSON.parse(new TextDecoder().decode(o)))}catch{return null}
}
