// Écrans et actions
{
const FNB={},nb=(x,d=0)=>(FNB[LOC+d]??=new Intl.NumberFormat(LOC,{minimumFractionDigits:d,maximumFractionDigits:d})).format(x);
const eurB=x=>{const a=Math.abs(x),s=x<0&&Math.round(a/1e3)?'−':'';return s+(a>=9.9995e9?TR(2086,nb(a/1e9,a<1e11?2:1)):a>=999500?TR(435,nb(a/1e6,a<1e8?2:1)):TR(436,nb(Math.round(a/1e3))))};
const eur=x=>iso(eurB(x));
const eur0=x=>iso(x%1e6||Math.abs(x)>=9.9995e9?eur(x):TR(435,nb(x/1e6)));
const iso=t=>DROITE?'\u2066'+t+'\u2069':t;
const sg=x=>iso((x>0?'+':'')+eur(x)), cl=x=>x<0?'moins':'plus', cap=s=>s[0].toUpperCase()+s.slice(1), pct=x=>iso(nb(x*100)+'\u00a0%'), pl=plur, bas=s=>LANGUE==='de'?s:s.toLowerCase();
const PAYS={};let noms=null;try{noms=new Intl.DisplayNames([LOC],{type:'region'})}catch{}
const pays=c=>{const p=VILLES[c][6];return PAYS[p]??=(()=>{try{return noms.of(p)}catch{return p}})()};
const REC={},rech=c=>REC[c]??=plat(nomV(c)+' '+pays(c)+' '+(LANGUE==='fr'?'':VILLES[c][0]+' ')+(VILLES_EN[c]||'')+' '+c+' '+VILLES[c][7].nom),trouve=(c,q)=>{const r=rech(c);return r.startsWith(q)||r.includes(' '+q)||r.includes('-'+q)||c.toLowerCase()===q};
const parTaille=(x,y)=>VILLES[y][3]-VILLES[x][3]||nomV(x).localeCompare(nomV(y),LOC);
const heures=h=>{const m=Math.round(h*60);return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')};
const plat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').replace(/[-'’‘–.]/g,' ').replace(/ +/g,' ').trim();
let S=null,tab='carte',enVol=false,parties=[],tri='net',fam=TR(437),courbe='net',cacheInfo=-1,neuf=null;
const dlg=$('dlg');

// ================= sauvegarde : ce navigateur, et la base de la page quand le compte le permet
const EN_LIGNE=typeof Comptes!=='undefined';
let base=null,file=Promise.resolve(),minut,sale=new Set(),sync='attente',joueur=null,morts={};
const cleDe=u=>CLE+(u?'-'+u.uid:'');
const ecrireTout=()=>Stockage.ecrire(JSON.stringify({parties,morts}),cleDe(joueur));
async function charger(u){
  let l=null;try{l=JSON.parse(await Stockage.lire(cleDe(u)))}catch{}
  return{l,parties:(l?.parties||[]).map(valider).filter(Boolean),morts:l?.morts||{}};
}
function garder(){
  if(!S)return;S.t=Date.now();const i=parties.findIndex(p=>p.pid===S.pid);if(i<0)parties.unshift(S);else parties[i]=S;ecrireTout();sale.add(S.pid);pousser();
}
function pousser(){if(base){clearTimeout(minut);minut=setTimeout(envoyer,700)}}
// Envoie ce qui a changé. En cas d'échec, c'est gardé et renvoyé plus tard.
function envoyer(){
  clearTimeout(minut);const b=base;if(!b)return file;
  for(const id of [...sale]){sale.delete(id);const p=parties.find(x=>x.pid===id),txt=JSON.stringify(p||{vide:1,t:morts[id]||Date.now()});
    file=file.then(()=>b.doc(id).set({partie:txt})).then(()=>{if(b===base)sync='ok'}).catch(()=>{if(b===base){sale.add(id);sync=EN_LIGNE?'coupe':'local'}}).then(etat)}
  return file;
}
async function relierClaude(){
  const db=await claude.use('db'),u=await claude.use('user'),id=u&&await u.id();
  if(!db||!id||(await u.can('data.write'))===false){sync='local';return etat()}
  await fusionner(db.collection('data/users/'+id));
}
async function fusionner(col){
  const qui=joueur,r=await col.get();if(qui!==joueur)return;if(r.metadata?.fromCache){sync='local';return etat()}
  base=col;sync='ok';const vus=new Set();
  for(const d of r.docs){let p=null;try{p=JSON.parse(d.data().partie)}catch{}if(!p)continue;vus.add(d.id);
    const i=parties.findIndex(x=>x.pid===d.id),l=parties[i],t=p.t||0;
    if(!l&&morts[d.id]>=t){if(!p.vide)sale.add(d.id);continue}
    if(l&&(l.t||0)>=t){if((l.t||0)>t)sale.add(d.id);continue}
    if(p.vide){if(l&&S!==l)parties.splice(i,1);continue}
    p=valider(p);if(!p)continue;p.pid=d.id;
    if(l&&S===l){plusRecente(p);continue}
    if(l)parties[i]=p;else parties.push(p)}
  parties.forEach(p=>{if(!vus.has(p.pid))sale.add(p.pid)});
  ecrireTout();if(sale.size)pousser();if(!$('accueil').hidden)accueil();etat();
}
async function relier(){try{await(EN_LIGNE?fusionner(Comptes.base(joueur)):relierClaude())}catch{sync=EN_LIGNE?'coupe':'local';etat()}}
addEventListener('online',()=>{if(EN_LIGNE&&joueur){base?envoyer():relier();publier()}});
addEventListener('visibilitychange',()=>{if(document.hidden)envoyer()});

// ================= comptes des joueurs (seulement sur le site public)
let mode='entrer';
function vCompte(){
  const el=$('compte');if(!EN_LIGNE){el.innerHTML='';return}
  if(joueur){el.innerHTML=`<div class="cie" style="margin-top:18px"><p class="s">${TR(438)}</p><b style="overflow-wrap:anywhere">${esc(joueur.email)}</b><div class="fx" style="margin-top:10px"><button data-a="sortir" style="background:#2b4159">${TR(439)}</button><button data-a="supCompte" style="background:none;text-decoration:underline">${TR(440)}</button></div></div>`;return}
  const n=mode==='creer';
  el.innerHTML=`<form id="fcompte" class="cie" style="margin-top:18px;display:grid;gap:10px"><div class="puces" style="padding:0"><button type="button" data-a="modeC" data-v="entrer" aria-pressed="${!n}">${TR(441)}</button><button type="button" data-a="modeC" data-v="creer" aria-pressed="${n}">${TR(442)}</button></div>
  <label for="mail">${TR(443)}</label><input class="ch" id="mail" name="email" type="email" autocomplete="username" autocapitalize="none" spellcheck="false" required>
  <label for="mdp">${TR(444,n?` ${TR(446)}`:'')}</label><input class="ch" id="mdp" name="password" type="password" autocomplete="${n?'new-password':'current-password'}" ${n?'minlength="8"':''} required>
  <label class="s" style="display:flex;gap:8px;align-items:center;min-height:32px"><input type="checkbox" id="voir" style="width:20px;height:20px">${TR(445)}</label>
  ${n?`<label class="s" style="display:flex;gap:8px;align-items:flex-start;min-height:44px"><input type="checkbox" id="age" required style="width:22px;height:22px;flex:none"><span>${TR(447)} <a href="confidentialite.html">${TR(448)}</a>.</span></label>`:''}
  <p class="s" id="cmsg" role="status" style="font-weight:600"></p><button class="go grand" id="cgo">${n?TR(449):TR(450)}</button>${n?`<p class="s">${TR(451)}</p>`:`<button type="button" data-a="oubli" style="background:none;text-decoration:underline">${TR(452)}</button>`}</form>`;
}
document.addEventListener('submit',async e=>{
  if(e.target.id!=='fcompte')return;e.preventDefault();const m=$('mail').value.trim(),p=$('mdp').value,b=$('cgo');b.disabled=true;$('cmsg').textContent=TR(453);
  try{await Comptes[mode](m,p)}catch(x){if($('cmsg')){$('cmsg').textContent=Comptes.mot(x);b.disabled=false}}
});
async function changerJoueur(u){
  if(S&&u&&joueur&&u.uid===joueur.uid)return;
  clearTimeout(minut);const anonymes=!joueur?parties:[];joueur=u;base=null;sale=new Set();sync=u?'attente':'local';mode='entrer';if(dlg.open)dlg.close();
  const c=await charger(u);if(joueur!==u)return;parties=c.parties;morts=c.morts;accueil();
  if(u){await relier();publier();if(joueur===u&&anonymes.length)proposer(anonymes)}
}
function proposer(L){
  ouvrir(`${tete(TR(457))}<p>${TR(454,L.map(p=>'<b>'+esc(p.nom)+'</b>').join(', '))}</p><button class="go" data-a="adopter">${TR(455)}</button><button data-a="fermer">${TR(456)}</button>`);
  ACT.adopter=async()=>{for(const p of L)if(!parties.some(x=>x.pid===p.pid)){parties.push(p);sale.add(p.pid)}ecrireTout();await Stockage.ecrire(JSON.stringify({parties:[]}),cleDe(null));envoyer();dlg.close();accueil()};
}
function plusRecente(p){ouvrir(`${tete(TR(461))}<p>${TR(458,nomMois(p.mois,1))}</p><button class="go" data-a="recente">${TR(459)}</button><button data-a="fermer">${TR(460)}</button>`);ACT.recente=()=>{parties[parties.findIndex(x=>x.pid===p.pid)]=p;S=p;garder();dlg.close();jeu()}}
const ETATS={
  ok:()=>EN_LIGNE?TR(462):TR(463),
  attente:()=>TR(464),
  coupe:()=>TR(465),
  local:()=>EN_LIGNE?TR(466):TR(467)};
function etat(){$('etat').textContent=ETATS[sync]()}

// ================= accueil et création
const montrer=id=>{for(const x of['accueil','creer','jeu'])$(x).hidden=x!==id;scrollTo(0,0)};
function accueil(){
  S=null;montrer('accueil');parties.sort((a,b)=>(b.t||0)-(a.t||0));
  $('cies').innerHTML=parties.map((p,i)=>`<div class="cie">${avionSVG('A320',p,p.nom)}<div class="rg"><div><h3>${esc(p.nom)}</h3><p class="s">${nomV(p.hub)} · ${cap(nomMois(p.mois,1))}</p></div><b class="n">${eur(p.caisse)}</b></div><div class="fx" style="margin-top:10px"><button class="${i?'':'go'}" data-a="reprendre" data-v="${p.pid}" style="flex:1;${i?'background:#2b4159':''}">${p.fin?TR(469):TR(470)}</button><button data-a="effacer" data-v="${p.pid}" style="background:#2b4159">${TR(468)}</button></div></div>`).join('');
  majEv();$('jour').innerHTML=(evJ?`<div class="cie" style="margin-bottom:12px"><h3>${evJ.ico} ${evJ.nom}</h3><p class="s">${TR(1158,dateF(evJ.fin))}</p></div>`:'')+carteJour()+(EN_LIGNE?`<button data-a="classement" style="width:100%;margin-top:8px;background:#2b4159">${TR(471)}</button>`:'');$('blangue').innerHTML='<span aria-hidden="true">🌐</span> '+LANGUES[LANGUE];
  const inv=EN_LIGNE&&!joueur;$('neuve').textContent=parties.length?TR(472):inv?TR(473):TR(474);$('neuve').className='grand'+(parties.length?'':' go');if(!parties.length)$('neuve').textContent=TR(2046);$('dcompte').hidden=!EN_LIGNE;$('dcompte').open=!!joueur;$('scompte').hidden=!!joueur;vCompte();etat();
  try{const[id,t]=(sessionStorage.getItem('suite')||'').split(' ');if(id&&parties.some(p=>p.pid===id)){sessionStorage.removeItem('suite');if(Date.now()-t<864e5)ACT.reprendre(id)}}catch{}
}
const DEB=['Air','Aéro','Ailes','Vols','Ciel'],SUI=['Mirabelle','Cigogne','Mistral bleu','Corail','Papaye','Zinnia','Tournesol','Marmotte','Sirocco','Lagune','Myrtille','Grand Large','Comète','Caramel','Baobab','Jasmin'];
const hasard=()=>{const r=L=>L[Math.floor(Math.random()*L.length)];let n;do n=r(DEB)+' '+r(SUI);while(n.length>18||nomPris(n));return n};
let mapHub=null,regHub='EU';
const niveau=c=>{const a=aisance(c)*(VILLES[c][7].piste<1800?.45:1);return a>12500?[TR(475),0]:a>8500?[TR(2032),1]:a>4500?[TR(477),2]:[TR(478),3]};
function creer(){
  neuf={nom:'Air Mirabelle',teinte:0,teinte2:4,motif:1,hub:'LYS',mode:'normal'};$('nom').value=neuf.nom;$('qhub').value='';montrer('creer');
  mapHub??=Carte($('chub'),()=>({hubs:[neuf.hub],lignes:[],teinte:neuf.teinte}),c=>{if(!verrou('hub',c)){neuf.hub=c;majCreer()}});
  mapHub.cadrer(['LYS']);majCreer();
}
function majCreer(){
  const v=neuf;$('apercu').innerHTML=avionSVG('A21N',v,v.nom);
  for(const [id,k] of[['te1','teinte'],['te2','teinte2']])$(id).innerHTML=TEINTES.map((t,i)=>i>=COULEURS_LIBRES&&!Droits.a('directeur')?'':`<button id="${id}${i}" data-a="peindre" data-v="${k}:${i}" aria-label="${t[0]}" aria-pressed="${v[k]===i}" style="background:${t[1]}"></button>`).join('');
  $('mot').innerHTML=MOTIFS.map((m,i)=>i>=MOTIFS_LIBRES&&!Droits.a('directeur')?'':`<button id="mo${i}" data-a="peindre" data-v="motif:${i}" aria-label="${m}" aria-pressed="${v.motif===i}"><svg viewBox="-20 -18 40 36" width="46" height="42"><path d="M-18 17L-2-17H16L10 17Z" fill="${TEINTES[v.teinte][1]}"/>${motif(i,v.teinte===v.teinte2?'#fff':TEINTES[v.teinte2][1])}</svg></button>`).join('');
  const H=hubInfo(v.hub),V=VILLES[v.hub],j=(n,x)=>`<span class="s">${n}</span><i style="width:${Math.round(x*100)}%"></i>`;
  const pr=Object.keys(VILLES).filter(c=>c!==v.hub&&dist(v.hub,c)<4000).length;
  $('fiche').innerHTML=`<div class="rg"><h3>${nomV(v.hub)}</h3><b>${niveau(v.hub)[0]}</b></div><p class="s">${TR(479,esc(V[7].nom),pays(v.hub),nb(V[7].piste),nb(V[7].alt),pl(pr,TXT[480]),v.hub==='LYS'?` ${TR(481)}`:'')}</p><div class="jl">${j(TR(379),H.dem/9.4)}${j(TR(482),H.taxe/1.27)}${j(TR(483),H.siege/1.25)}</div>`;
  $('modes').innerHTML=Object.entries(MODES).map(([k,m])=>`<button id="md${k}" data-a="mode" data-v="${k}" aria-pressed="${v.mode===k}"><b>${m.nom}</b><br><span class="s">${m.txt}</span></button>`).join('');
  $('lancer').textContent=TR(484,v.nom.trim()||TR(485),V[0]);listeHub();mapHub.trace();
}
function listeHub(){
  const q=plat($('qhub').value.trim());
  $('rhub').innerHTML=Object.entries(REGIONS).map(([k,n])=>`<button id="rg${k}" data-a="regHub" data-v="${k}" aria-pressed="${!q&&regHub===k}">${n}</button>`).join('');
  $('lhub').innerHTML=Object.keys(VILLES).filter(c=>q?trouve(c,q):VILLES[c][5]===regHub).sort(parTaille).slice(0,60).map(c=>`<button class="dest" data-a="choisirHub" data-v="${c}" ${verrou('hub',c)?'disabled':''}><span><b>${nomV(c)}${c===neuf.hub?` ${TR(486)}`:''}</b> <span class="s">${pays(c)}</span></span><span class="s">${verrou('hub',c)?TR(487):niveau(c)[0]}</span></button>`).join('')||`<p style="padding:12px 0">${TR(488)}</p>`;
}

// ================= jeu
const ICO={piloter:'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18ZM3.500 13h5l1.500 2h4l1.500-2h5M12 7v3',missions:'M7 4h10v6a5 5 0 0 1-10 0ZM7 6H4v1a4 4 0 0 0 4 4M17 6h3v1a4 4 0 0 1-4 4M12 15v4M8 20h8',carte:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15',lignes:'M5 19a2 2 0 1 0 0-.1M19 5a2 2 0 1 0 0-.1M7 18C10 8 14 16 17 6',flotte:'M3 13l7-3V4.500a1.500 1.500 0 0 1 3 0V10l8 4v2l-8-2v4l2 2H8l2-2v-4l-7 1Z',compagnie:'M4 21V7l8-4 8 4v14ZM9 21v-5h6v5M8 10h2M14 10h2',bilan:'M4 20h16M6 20v-7M11 20V6M16 20v-10'};
const NOMT={carte:TR(489),lignes:TR(490),flotte:TR(491),piloter:TR(1796),missions:TR(492),compagnie:TR(493),bilan:TR(494)};
let sousM='mis',sousC='gest';
let mapJeu=null,dernTab='';
const nomA=x=>TR(495,AVIONS[x.t].nom,x.id), libres=()=>S.avions.filter(x=>!x.l&&!x.vs);
// Avions en vol au même moment, d'après les vrais temps de vol et le nombre de vols réglé. gab : taille dessinée
const trafic=l=>{const A=avionsDe(S,l.k),d=dist(l.o,l.c),h=A.reduce((x,a)=>x+rotations(d,a.t,S)*l.f*2*duree(d,a.t),0)/720,s=Math.max(0,...A.map(a=>AVIONS[a.t].s));return{actif:A.length,vol:A.length?Math.max(1,Math.min(A.length,5,Math.round(h))):0,esc:.7+5*(1-l.f),gab:s>350?1.25:s>220?1.1:s>90?.9:.7}};
function entrer(){majEv();leverFin(S);if(!S.fin)remplirMissions(S);montrer('jeu');tab='carte';dernTab='';cacheInfo=-1;
  mapJeu??=Carte($('cjeu'),()=>S?{hubs:S.hubs,lignes:bloc(()=>S.lignes.map(l=>({...l,...trafic(l),perd:S.der&&parK(S.der.lignes,l.k)?.net<0})))(),teinte:S.teinte}:{hubs:[],lignes:[]},c=>{if(enVol||!S)return;c[0]==='@'?fLigne(c.slice(1)):toucherVille(c)});
  if(!$('dessus'))$('cjeu').insertAdjacentHTML('beforeend','<div id="dessus"></div>');
  jeu();mapJeu.cadrer([...S.hubs,...S.lignes.map(l=>l.c)]);if(S.fin)fRapport([S.der].filter(Boolean));
  if(S.x.nouv){delete S.x.nouv;garder();if(!S.fin)fNouv()}
  else{const o=prendreCadeau(S);if(o){garder();jeu();fCadeau(o);confettis()}}
}
const danger=()=>{const m=S.hist.length&&!S.fin?faillite(S):-1;return m<0?'':TR(1018,nomMois(m,1))};
const perte=p=>S.hist.length&&!S.fin&&p.net<0,alerte=p=>`<button class="pech" data-a="pourquoi" style="display:block;width:100%;text-align:start;margin-block:12px;font-weight:400"><span>${danger()||TR(1007,eur(-p.net))}</span> <b style="text-decoration:underline;white-space:nowrap">${TR(1008)}</button>`;
// Longues listes : le début tout de suite, la suite quand on descend
let lotT='',lotN=0,lotR=[],lotF=null,lotO=null;
function lot(L,f,n){lotF=f;const k=Math.max(n,lotN);lotR=L.slice(k);lotN=Math.min(k,L.length);return L.slice(0,k).map(f).join('')+(lotR.length?`<div id="lot" data-n="${n}" style="height:60px"></div>`:'')}
function lotSuite(){const e=$('lot');lotO?.disconnect();if(!e)return;lotO=new IntersectionObserver(E=>{if(!E.some(x=>x.isIntersecting))return;const n=+e.dataset.n,T=lotR.splice(0,n);lotN+=T.length;e.insertAdjacentHTML('beforebegin',T.map(lotF).join(''));if(!lotR.length){lotO.disconnect();e.remove()}else{lotO.unobserve(e);lotO.observe(e)}},{root:$('defile'),rootMargin:'999999px 0px 900px 0px'});lotO.observe(e)}
const jeu=()=>bloc(jeu_)();
function jeu_(){
  $('cie').textContent=S.nom;$('date').textContent=cap(nomMois(S.mois,1))+' · '+RANGS[rang(S)][0];$('caisse').textContent=eur(S.caisse);$('btq').disabled=!Caisse.visible();$('btq').setAttribute('aria-label',TR(502,eur(S.caisse),S.rep,Caisse.visible()?TR(970):''));$('panier').toggleAttribute('hidden',!Caisse.visible());$('rep').textContent=TR(503,S.rep);
  $('onglets').innerHTML=Object.keys(NOMT).map(t=>`<button role="tab" id="o-${t}" data-a="onglet" data-v="${t}" aria-selected="${t===tab}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[t]}"/></svg>${NOMT[t]}${t==='missions'&&aDepenser()?`<i class="pt" role="img" aria-label="${TR(504)}"></i>`:''}</button>`).join('');
  const p=calculMois(S);$('prev').textContent=sg(p.net);$('prev').className='n '+cl(p.net);$('jouer').textContent=S.fin?TR(1211):S.choix?TR(505):TR(506,nomMois(S.mois));$('trois').hidden=!S.hist.length||!!S.choix||!!S.fin;
  $('cjeu').hidden=tab!=='carte';$('defile').hidden=tab==='carte';
  if(tab==='carte'){dessus();if(perte(p))$('dessus').insertAdjacentHTML('beforeend',alerte(p));mapJeu.trace()}
  else{if(lotT!==tab+tri){lotT=tab+tri;lotN=0}$('corps').innerHTML={lignes:vLignes,flotte:vFlotte,piloter:vPil,missions:vMissions,compagnie:vCompagnie,bilan:vBilan}[tab](p);if(['lignes','bilan'].includes(tab)&&perte(p))$('corps').insertAdjacentHTML('afterbegin',alerte(p));if(tab==='bilan')barres()}
  {const b=$('corps').querySelector('.puces [aria-pressed=true]');if(b)b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.offsetLeft-70}
  if(dernTab!==tab){$('defile').scrollTop=0;dernTab=tab}if(tab==='lignes'||tab==='flotte')lotSuite();else lotO?.disconnect();
}
function dessus(){
  const et=[[S.lignes.length,TR(507),'dest','',TR(508)],[S.avions.length,TR(509),'ligne',S.lignes[0]?.k,TR(510)],[1,'','','',''],[actives(S).length,TR(511),'ligne',S.lignes[0]?.k,TR(512)],[S.hist.length,TR(513),'jouer','1',TR(514)]];
  const i=et.findIndex(e=>!e[0]),I=i===0?idees(S,S.hub):[];let h='';
  if(I.length)h+=`<div class="guide"><p class="s">${TR(1023)}</p>${TR(2181,I.map(x=>idee(S.hub,x)).join(''),coutL(I[0])<=S.caisse?`<button class="go" data-a="lancerL" data-v="${S.hub}:${I[0].c}:${I[0].prix}:${I[0].t}" style="width:100%;white-space:normal">${TR(2154,nomV(I[0].c))}</button>`:'')}<button data-a="dest" ${coutL(I[0])<=S.caisse?'style="width:100%;background:#e9edf2;color:#0b1622"':''}>${TR(1026)}</button></div>`;else
  if(i>=0)h+=`<div><p class="s">${TR(515,[1,2,0,3,4][i])}</p><b>${et[i][1]}</b><br><button style="margin-inline-end:6px" data-a="${et[i][2]}" data-v="${et[i][3]||''}">${et[i][4]}</button>${i===4&&aInaug()?`<button data-a="inaug" data-v="${aInaug().k}" style="background:#e9edf2;color:#0b1622">${TR(2469)}</button>`:''}</div>`;
  if(S.info&&cacheInfo!==S.mois)h+=`<div class="rg"><div><b>${esc(S.info.t)}</b><p class="s">${esc(S.info.d)}</p></div><button class="x" data-a="cacher" aria-label="${TR(516)}">×</button></div>`;
  if(i<0&&!S.fin&&(S.x.defi?.id!=='jour'||S.x.defi.f)&&calculMois(S).net>=0){const C=chapitre(S),n=butsC(S).filter(b=>b.ok).length;if(ere(S)&&n<3)h+=`<button class="pas" data-a="onglet" data-v="ere"><span><b>${ERES[ere(S).L[0]].ico} ${ERES[ere(S).L[0]].nom}</b></span>${TR(1624,ere(S).m)}</button>`;else h+=`<button class="pas" data-a="onglet" data-v="chap"><span><b>${C.nom}</b></span><b>${n===3?TR(1106):TR(1142,n)}</b></button>`;}
  {const D=i<0?debuts():null;if(D){const p=D.pr[0],s=p||D.L.find(x=>!x.pris);h+=`<button class="pas" data-a="debuts"><span>🧭 <b>${s.d[1]}</b></span><b>${p?TR(2236):TR(796,D.n,ETD.length)}</b></button>`}}
  if(i<0&&!S.fin){const n=aFaire().length;if(n)h+=`<button class="pas" data-a="afaire"><span>${TR(2047)}</span><b class="n">${n}</b></button>`}
  $('dessus').innerHTML=h;
}
// Les débuts guidés : huit étapes, une petite prime chacune, dans l'ordre qu'on veut. Seulement pour une jeune compagnie, hors défis.
const ETD=[['🗺️',TR(2238),TR(2239),()=>S.lignes.length>1,5e4,'dest','',TR(2259)],['🛠️',TR(2240),TR(2241),()=>S.x.gd.a,5e4,'atelier','',TR(2060)],['🧑‍✈️',TR(2242),TR(2243),()=>S.x.pi?.ec>0,1e5,'ecole','0',TR(1796)],['📷',TR(2244),TR(2245),()=>S.x.gd.v,5e4,'visite','',TR(2246)],['✈️',TR(2247),TR(2248),()=>S.avions.filter(a=>!a.neuf&&a.l).length>2,1e5,'onglet','flotte',TR(2249)],['⬆️',TR(2250),TR(2251),()=>S.amel.length>0,1e5,'onglet','dev',TR(2064)],['🎁',TR(2252),TR(2253),()=>S.x.car>0,1e5,'onglet','chap',TR(2054)],['💶',TR(2254),TR(2255),()=>S.hist.some(h=>h.net>=3e6),15e4,'onglet','lignes',TR(979)]];
function debuts(){if(S.fin||S.x.defi||!S.hist.length||S.hist.length>48)return null;if(!S.x.gd){if(S.hist.length>24||S.lignes.length>8)return null;S.x.gd={f:[]}}const G=S.x.gd,L=ETD.map((d,i)=>({d,i,pris:G.f.includes(i),ok:!!d[3]()}));return G.f.length>=ETD.length?null:{L,n:G.f.length,pr:L.filter(x=>x.ok&&!x.pris)}}
function fDebuts(haut=true){const D=debuts();if(!D)return dlg.open&&dlg.close();ouvrir(`${tete(TR(2257))}<p class="s d">${TR(2256)}</p>${jauge(D.n,ETD.length)}${D.L.map(({d,i,pris,ok})=>`<div class="li afa"${pris?' style="opacity:.6"':''}><span aria-hidden="true">${pris?'✅':d[0]}</span><div><b>${d[1]}</b><p class="s d">${pris?TR(2258):d[2]}</p></div>${pris?'':ok?`<button class="go" data-a="debutOk" data-v="${i}">+${eur(d[4])}</button>`:`<button data-a="${d[5]}" data-v="${d[6]}">${d[7]}</button>`}</div>`).join('')}<button data-a="fermer">${TR(958)}</button>`,haut)}
// Ce qui mérite l'attention, du plus urgent au plus agréable
let atVu=-1;
// Vol inaugural : la plus récente ligne jeune, avec un avion, que le joueur n'a pas encore inaugurée
const inaugOK=l=>l.age<6&&!l.iv&&avionsDe(S,l.k).length>0,aInaug=()=>S.lignes.findLast?S.lignes.findLast(inaugOK):[...S.lignes].reverse().find(inaugOK);
function aFaire(p=calculMois(S)){
  const x=S.x,L=[],aj=(ico,t,s,a,v,b,r)=>L.push({ico,t,s,a,v,b,r}),horsL=S.lignes.filter(l=>!avionsDe(S,l.k).length),sol=libres().length,rv=aReviser(24),pe=p.lignes.filter((r,i)=>r.net<0&&S.lignes[i].age>2&&avionsDe(S,S.lignes[i].k).length).length,jourJ=x.defi?.id==='jour'&&!x.defi.f;
  if(S.choix)aj('❗',TR(772),'','choix','',TR(505));
  if(p.net<0&&S.hist.length)aj('📉',TR(2048),eur(p.net),'pourquoi','',TR(2049));
  if(chapFini(S))aj('🎁',TR(1106),chapitre(S).nom,'onglet','chap',TR(2050));
  if(rv.L.length)aj('🔧',TR(2051),nb(rv.tous.length)+' · '+eur(prixRev(rv.L)),'routine','rev',TR(2052),1);
  if(x.ct?.L.length&&!x.ct.L.some(y=>y.q.some(q=>q)))aj('🚨',TR(2053),nb(x.ct.L.length),'onglet','ctl',TR(2054),1);
  if(horsL.length)aj('🕳️',TR(2055),nb(horsL.length),'ligne',horsL[0].k,TR(1739));
  if(sol)aj('🛬',TR(2056),nb(sol),'onglet','flotte',TR(2057));
  if(pe)aj('🔻',TR(2058),nb(pe),'onglet','perte',TR(2054));
  if(atVu!==S.mois&&actives(S).some(l=>l.age>2))aj('🛠️',TR(2059),'','atelier','',TR(2060));
  if(S.dette>0&&S.caisse>S.dette*3)aj('🏦',TR(2061),eur(S.dette),'onglet','banque',TR(2062));
  if(S.avions.length>3&&x.vs?.o.length&&x.vs.c.length<maxVs(S)&&x.vs.o.some(o=>S.avions.some(a=>okVs(S,o,a))))aj('🎫',TR(2063),nb(x.vs.o.length),'onglet','vs',TR(2064));
  if(rang(S)>=RANGG&&x.gc?.o.length&&x.gc.c.length<maxG(S))aj('📑',TR(2065),nb(x.gc.o.length),'onglet','gc',TR(2064));
  if(!jourJ&&x.ec&&!x.ec.c)aj('⚡',TR(2066),'','onglet','def',TR(2064));
  if(x.sv?.c&&!ligne(S,cle(x.sv.o,x.sv.c)))aj('🆘',TR(1762),nomV(x.sv.o)+' – '+nomV(x.sv.c),'onglet','def',TR(2054));
  if(x.er&&!ere(S)&&rang(S)>=RANGE)aj('👑',TR(2067),TR(2068,x.er.n+1),'onglet','ere',TR(2064));
  if(Object.keys(TALENTS).some(k=>!tal(S,k)&&TALENTS[k].e<=x.et))aj('⭐',TR(2069),plur(x.et,TXT[353]),'onglet','tal',TR(2054));
  if(rang(S)>=NIVFRET&&!x.fr)aj('📦',TR(2070),'','onglet','cargo',TR(2054));
  if(x.pi?.jr!==jourN())aj('🛬',TR(2120),AVIONS[volJour().t].nom+' · '+nomV(volJour().c),'pjour','',TR(1796));
  {const l=aInaug();if(l)aj('🎀',TR(2471),TR(2473,nomV(l.c)),'inaug',l.k,TR(1796))}
  if(actives(S).length&&x.pi?.m!==S.mois)aj('🧑‍✈️',TR(2071),TR(1849),'onglet','pil',TR(1796));
  return L;
}
function fAfaire(fait=''){
  const L=aFaire(),r=L.filter(o=>o.r).length;
  ouvrir(`${tete(TR(2088))+(fait?`<p class="bon">${TR(1751,fait)}</p>`:'')+(L.length?`${r?`<button class="go" data-a="routine" data-v="tout">${TR(2072)}</button>`:''}${L.map(o=>`<div class="li afa"><span aria-hidden="true">${o.ico}</span><div><b>${o.t}</b>${o.s?`<p class="s d">${o.s}</p>`:''}</div><button data-a="${o.a}" data-v="${o.v}">${o.b}</button></div>`).join('')}`:`<p>${TR(2073)}</p>`)}<button data-a="fermer">${TR(958)}</button>`,!fait);
}
const barreL=r=>`<div class="jauge"><i class="${r.taux<.7?'bas':''}" style="width:${r.taux*100}%"></i></div>`;
// Piloter
const TNIV=[TR(1939),TR(1940),TR(1941)];
const MEDP=n=>n>=90?'🥇':n>=70?'🥈':n>=50?'🥉':'';
const cond=V=>[V.gs>3.3?TR(1828,nb(V.gs,1)):'',V.raf>2.6?TR(1829):V.raf>1.2?TR(1896):TR(1830),V.ciel==='nuit'?TR(1831):'',V.mouille?TR(1832):'',V.brume?TR(1897):'',V.panne?TR(1833):'',V.k==='lic'&&V.n>3&&V.n%5===4?TR(1942):V.k==='lic'&&V.n>5&&V.n%3===2?TR(1943):'',(V.k==='lic'?V.n<20:nvPi<2)?TR(1834):TR(1835)].filter(Boolean).join(', ');
let volP=null;
const NTE={jour:TR(2121),soir:TR(2122),nuit:TR(1831),gris:TR(2123),pluie:TR(2124),neige:TR(2125),brouillard:TR(2126),orage:TR(2338)},NVE={calme:TR(1830),moyen:TR(2127),fort:TR(2128),tempete:TR(2129)};
const blocDecor=()=>{const n=Decor.gardes().length,o=Decor.occupe();return`<div class="bloc" style="margin-top:14px"><h3 style="margin:0">${TR(2184)}</h3><p class="s">${TR(2185)}</p>${puces('decorM',String(Decor.actif),[['1',TR(2186)],['0',TR(2187)]])}${Decor.actif?`<button data-a="decorT" style="width:100%;background:var(--bg)">${o?TR(2188):TR(2189)}</button><p class="s d" id="decT" role="status" style="margin-top:6px">${n?TR(2190,n):''}</p>`:''}</div>`};
const decorT=async()=>{const m=t=>{const e=$('decT');if(e)e.textContent=t};if(Decor.occupe()){Decor.stop();return setTimeout(jeu,200)}if(!navigator.onLine)return m(TR(431));const G=new Set(Decor.gardes()),L=[...new Set([...S.hubs,...S.lignes.map(l=>l.c)])].filter(c=>!G.has(c));if(!L.length)return m(TR(2191));
  await chargerPistes();const P=Decor.telecharger(L,(n,t,p)=>m(TR(2192,n,t,p?` · ${Math.round(p*100)} %`:'')));jeu();try{const n=await P;if(tab==='piloter'&&S)jeu();m(n<L.length?TR(2194,n):TR(2195))}catch{if(tab==='piloter'&&S)jeu();m(TR(2196))}};
const blocEcole=p=>{const n=p.ec|0;return`<div class="sec" style="margin-top:14px"><h2>${TR(2130)}</h2><p class="s d">${n>5?TR(2131):TR(2132)}</p><div class="bloc" style="padding-block:4px">${LECONS.map((l,i)=>`<div class="rg" style="padding-block:7px"><span><b>${i+1}. ${l.n}</b><br><span class="s d">${l.d}</span></span><button ${i===n?'class="go" ':''}data-a="ecole" data-v="${i}" ${i>n?'disabled':''} style="flex:none;min-width:92px${i===n?'':';background:var(--bg)'}">${i<n?TR(2133):TR(2134)}</button></div>`).join('')}</div></div>`};
const blocJour=p=>{const V=volJour(),f=p.jd===V.jd?p.jb|0:0,s=serie(p),fait=p.jr===V.jd;return`<div class="bloc" style="margin-top:14px"><div class="rg"><h3 style="margin:0">${TR(2120)}</h3>${s?`<b class="n" style="flex:none">🔥 ${s}</b>`:''}</div><p>${TR(1845,AVIONS[V.t].nom,nomV(V.c))}</p><p class="s d">${TR(2151,NTE[V.te][0].toUpperCase()+NTE[V.te].slice(1),NVE[V.ve])}</p>${f?`<p class="s">${TR(2135,MEDP(f),f)}</p>`:''}<button class="go" data-a="pjour" style="width:100%;margin-top:8px">${f?TR(872):TR(1847)}</button>${f>=50?`<button data-a="pjourP" style="width:100%;margin-top:8px;background:var(--bg)">${TR(764)}</button>`:''}${EN_LIGNE?`<button data-a="classement" data-v="${tabA(jourJ())}" style="width:100%;margin-top:8px;background:var(--bg)">${TR(471)}</button>`:''}<p class="s d" id="pjm" role="status" style="margin-top:6px">${fait?TR(2136,plur(s,TXT[2152])):s?TR(2137,plur(s,TXT[2152])):TR(2138)}</p></div>`};
function fCarnet(){const p=S.x.pi||PI0(),A=p.ap||[],X=c=>(VILLES[c][2]+180)/360*1000,Y=c=>(90-VILLES[c][1])/180*500,L=A.filter(c=>VILLES[c]),P=new Map();for(const c of L)P.set(pays(c),(P.get(pays(c))||0)+1);const li=(a,b)=>`<div class="rg s" style="padding-block:5px"><span class="d">${a}</span><b style="text-align:end">${b}</b></div>`;
  ouvrir(`${tete(TR(2406))}<svg viewBox="0 10 1000 440" role="img" aria-label="${TR(2407)}" style="display:block;width:100%;border-radius:12px;background:#0d2440"><image href="terre.jpg" width="1000" height="500"/>${L.map(c=>`<circle cx="${X(c).toFixed(1)}" cy="${Y(c).toFixed(1)}" r="7" fill="#ffd21f" stroke="#0b1622" stroke-width="2"/>`).join('')}</svg>${li(TR(2408),nb(p.t||0))}${li(TR(2409),nb(p.or||0))}${li(TR(593),`${nb(L.length)} / ${nb(Object.keys(VILLES).length)}`)}${li(TR(2410),nb(P.size))}${li(TR(1946),`${nb((p.av||[]).length)} / ${nb(Object.keys(AVIONS).length)}`)}${p.km?li(TR(2411),nb(Math.round(p.km))+' km'):''}${p.dx&&AVIONS[p.dx[2]]?li(TR(2412),(TR(2413,nb(p.dx[0])))+`<br><span class="s d">${nomV(p.dx[1])}, ${AVIONS[p.dx[2]].nom}</span>`):''}${L.length?`<h3>${TR(2414)}</h3><p class="s">${L.slice(-12).reverse().map(nomV).join(', ')}</p>`:`<p>${TR(2415)}</p>`}<button data-a="fermer">${TR(958)}</button>`)}
const blocUrg=p=>`<div class="sec" style="margin-top:14px"><h2>${TR(2447)}</h2><p class="s d">${TR(2448)}</p><div class="bloc" style="padding-block:4px">${URG.map(u=>{const b=p.ur?.[u.id]||0;return`<div class="rg" style="padding-block:7px"><span><b>${u.n}</b><br><span class="s d">${u.a} · ${nomV(u.c)}${b?` · ${MEDP(b)} ${b}`:''}</span></span><button data-a="urg" data-v="${u.id}" style="flex:none;min-width:92px;background:var(--bg)">${b?TR(2133):TR(2134)}</button></div>`}).join('')}</div></div>`;
const fUrg=id=>{const u=Urg.de(id);ouvrir(`${tete(u.n)}<p>${u.q}</p><p class="s d">${u.a} · ${nomV(u.c)}</p><h3>${TR(2449)}</h3><ol class="s" style="margin:0;padding-inline-start:20px;line-height:1.6">${u.l.map(x=>`<li>${x}</li>`).join('')}</ol><button class="go" data-a="urgGo" data-v="${id}">${TR(1847)}</button><button data-a="fermer">${TR(958)}</button>`)};
const blocTours=p=>`<div class="sec" style="margin-top:14px"><h2>${TR(2392)}</h2><p class="s d">${TR(2393)}</p><div class="gr">${TOURS.map(t=>{const L=p.tr?.[t.id]||[],n=Tour.n(t);return`<div><div class="rg"><h3>${t.n}</h3><b class="n" style="flex:none">${L.length>=n?'🏆':`${L.length}/${n}`}</b></div><p class="s d">${t.d}</p>${jauge(L.length,n,'cl')}<button data-a="tour" data-v="${t.id}">${L.length>=n?TR(2394):L.length?TR(786):TR(2395)}</button></div>`}).join('')}</div></div>`;
async function fTour(id){await chargerPistes();if(!S)return;S.x.pi??=PI0();const t=Tour.de(id),L=S.x.pi.tr?.[id]||[],n=Tour.n(t),k=L.length,c=t.L;ouvrir(`${tete(t.n)+Tour.carte(t,k)}<p class="s d">${AVIONS[Tour.av(t)].nom} · ${nb(Math.round(Tour.km(t)))} km · ${k<n?TR(2396,k+1,n):TR(2397,Math.round(L.reduce((a,b)=>a+b,0)/n))}</p>${k<n?(V=>`<h3>${nomV(c[k])} → ${nomV(c[k+1])}</h3><p class="s">${nb(Math.round(dist(c[k],c[k+1])))} km · Piste de ${nb(piste(c[k+1]).l)} m · ${cap(NTE[V.o.te])}, ${NVE[V.o.ve]}</p><button class="go" data-a="tourV" data-v="${id}:${k}:fin">${TR(2399)}</button><button data-a="tourV" data-v="${id}:${k}:tout">${TR(2400)}</button>`)(Tour.vol(S,t,k,'fin',nvPi)):''}${k?`<h3>${TR(2398)}</h3>${L.map((v,i)=>`<button class="dest" data-a="tourV" data-v="${id}:${i}:fin"><span><b>${nomV(c[i+1])}</b> <span class="s d">${c[i+1]}</span></span><span class="n">${MEDP(v)} ${v}</span></button>`).reverse().join('')}`:''}<button data-a="fermer">${TR(958)}</button>`)}
let sousP='vol';
// une seule chose à faire, choisie pour toi
const pourToi=p=>{const c=(t,d,b)=>`<div class="bloc" style="margin-top:12px;border:2px solid var(--vif)"><p class="s d" style="margin:0">${TR(2454)}</p><p style="margin:2px 0"><b>${t}</b></p><p class="s d">${d}</p>${b}</div>`,n=p.ec|0;if(n<6)return c(TR(2145,n+1,LECONS[n].n),LECONS[n].d,`<button class="go" data-a="ecole" data-v="${n}" style="width:100%;margin-top:8px">${TR(2134)}</button>`);
  const t=TOURS.filter(t=>{const k=p.tr?.[t.id]?.length||0;return k&&k<Tour.n(t)}).sort((a,b)=>p.tr[b.id].length/Tour.n(b)-p.tr[a.id].length/Tour.n(a))[0];if(t){const k=p.tr[t.id].length;return c(t.n,TR(2396,k+1,Tour.n(t))+` · ${nomV(t.L[k])} → ${nomV(t.L[k+1])}`,`<button class="go" data-a="tour" data-v="${t.id}" style="width:100%;margin-top:8px">${TR(786)}</button>`)}
  const u=URG.find(u=>!p.ur?.[u.id]);if(!p.tr)return c(TOURS[1].n,TOURS[1].d,`<button class="go" data-a="tour" data-v="${TOURS[1].id}" style="width:100%;margin-top:8px">${TR(2395)}</button>`);if(u)return c(u.n,u.q,`<button class="go" data-a="urg" data-v="${u.id}" style="width:100%;margin-top:8px">${TR(2134)}</button>`);return''};
function vPil(){
  if(!S.x.pi){S.x.pi=PI0()}const p=S.x.pi,g=grade(p.xp),s=GRADES[g+1],l=volP?.k==='ligne'&&volP.mm===S.mois&&volP.pid===S.pid?volP:(volP=volLigne(S))&&Object.assign(volP,{mm:S.mois,pid:S.pid}),n=p.n,E=n<MAXLIC?volLicence(S,n):null,C=celebres();
  const M=menu('voletP',sousP,[['vol',TR(2134)],['tours',TR(2452)],['def',TR(875)],['ecole',TR(2453)],['reg',TR(574)]]);
  return`<div class="rg" style="margin-bottom:10px"><h2>${TR(1796)}</h2><b style="font-size:20px">${et(S.x.et)}</b></div>${M}${({
  vol:()=>`<img src="cockpit.webp" width="1080" height="630" alt="" style="display:block;width:100%;height:112px;object-fit:cover;object-position:50% 20%;border-radius:12px;margin-bottom:10px">${pourToi(p)}<div class="sec" style="margin-top:14px"><h2>${TR(1944)}</h2><p class="s d">${TR(1945,nb(Object.keys(AVIONS).length),nb(Object.keys(VILLES).length))}</p><div class="bloc"><div class="rg s"><span>${TR(1946)}</span><b class="n">${nb(p.av?.length||0)} / ${nb(Object.keys(AVIONS).length)}</b></div><div class="rg s"><span>${TR(1947)}</span><b class="n">${nb(p.ap?.length||0)} / ${nb(Object.keys(VILLES).length)}</b></div><button class="go" data-a="libre" style="width:100%;margin-top:8px">${TR(1948)}</button>${S.lignes.some(l=>S.avions.some(a=>a.l===l.k&&!a.neuf))?`<button data-a="volMien" style="width:100%;margin-top:8px;background:var(--bg)">${TR(2455)}</button><p class="s d" style="margin-top:6px">${p.mv===S.mois?TR(2459):TR(2460)}</p>`:''}</div></div>${blocJour(p)}<h3>${TR(1838)}</h3>${l?`<div class="bloc"><p>${TR(1845,AVIONS[l.t].nom,nomV(l.c))}</p><p class="s d">${TR(1846,nb(piste(l.c).l),cond(l))}</p><button class="go" data-a="piloter" data-v="ligne" style="width:100%;margin-top:8px">${TR(1847)}</button><p class="s d" style="margin-top:6px">${p.m===S.mois?TR(1848):TR(1849)}</p></div>`:`<p class="s d">${TR(1850)}</p>`}<div class="bloc" style="margin-top:14px"><div class="rg"><b>${GRADES[g][1]}</b><b class="n">${TR(1836,nb(p.xp))}</div>${jauge(s?p.xp-GRADES[g][0]:1,s?s[0]-GRADES[g][0]:1,'cl')}<p class="s d">${TR(1837,s?`${TR(1844,nb(s[0]),bas(s[1]))} `:'',nb(p.t),nb(p.or))}</p><button data-a="carnet" style="width:100%;margin-top:8px;background:var(--bg)">${TR(2416)}</button></div>`,
  tours:()=>blocTours(p),
  def:()=>`${blocUrg(p)}<div class="sec"><h2>${TR(1839)}</h2><p class="s d">${TR(1840,n,MAXLIC)}</p>${E?`<div class="bloc"><div class="rg">${TR(1851,n+1,nomV(E.c))}<b style="flex:none">${et(3+Math.floor(n/5))}</b></div><p class="s">${TR(1852,AVIONS[E.t].nom,nb(piste(E.c).l))}</p><p class="s d">${cond(E)}</p><button data-a="piloter" data-v="lic" style="width:100%;margin-top:8px;background:var(--bg)">${TR(1853)}</button></div>`:`<p class="plus">${TR(1854)}</p>`}</div><div class="sec"><h2>${TR(1841)}</h2><p class="s d">${TR(1950)}</p><div class="gr">${C.map((c,i)=>{const P=piste(c[0]),b=p.ex[c[0]]||0,V=volCelebre(i);return`<div><div class="rg"><h3>${nomCel(c[0])}</h3><b class="n" style="flex:none">${b?MEDP(b)+' '+b:''}</b></div><p class="s">${TR(1855,nb(P.l),P.a>1e3?TR(1857,nb(P.a)):'',c[3]>5?TR(1858,nb(c[3],1)):'')}</p><p class="s d">${AVIONS[V.t].nom} · ${cond(V)}</p><button data-a="piloter" data-v="cel:${i}">${TR(1856)}</button></div>`}).join('')}</div></div>`,
  ecole:()=>blocEcole(p),
  reg:()=>`<h3>${TR(1949)}</h3>${puces('nvPi',String(nvPi),NIVP.map((n,i)=>[String(i),n]))}<p class="s d">${TNIV[nvPi]}</p>${chSens()}<h3>${TR(2267)}</h3>${puces('gfx',String(GFX),[['0',TR(2268)],['1',TR(2269)],['2',TR(2270)]])}<p class="s d">${[TR(2271),TR(2272),TR(2273)][GFX]}</p>${(()=>{try{const[f,n]=(localStorage.getItem('compagnie-fps')||'').split(',').map(Number);return f?`<p class="s">${TR(2379,nb(f),nb(n),f>=40?TR(2380):f>=25?TR(2381):TR(2382))}</p>`:''}catch{return''}})()}${blocDecor()}`
  })[sousP]()}<p class="s d" style="margin-top:14px">${TR(1843)}</p>`;
}
const RATES={court:[TR(1859),TR(1860)],long:[TR(1861),TR(1862)],dur:[TR(1863),TR(1864)],bout:[TR(1865),TR(1866)],remise:[TR(1867),TR(1868)]};
let dernP=null,lib=null,bilH='',bilV=null;
const RATE3={court:[TR(1951),TR(1952)],long:[TR(1861),TR(1953)],dur:[TR(1863),TR(1954)],bout:[TR(1865),TR(1955)],remise:[TR(1867),TR(1868)],sortie:[TR(1956),TR(1957)],aile:[TR(1958),TR(1959)],ventre:[TR(1960),TR(1961)],nez:[TR(1878),TR(1962)],relief:[TR(1963),TR(1964)],perdu:[TR(1965),TR(1966)],bas:[TR(1967),TR(1968)],stop:[TR(1969),TR(1970)]};
const LIG3={do:v=>TR(1873,nb(v)),en:v=>TR(1971,nb(v)),ce:v=>TR(1972,v),vi:v=>TR(1875,v),st:()=>TR(1973),re:v=>TR(1876,nb(v)),ax:v=>TR(1972,v),ro:v=>TR(1974,v),as:v=>TR(1975,v),tr:()=>TR(1976),de:v=>TR(1977,nb(v))};
const REM3={bo:TR(2030),qt:TR(1978),de:TR(1979)};
function fLecon(V,s,r){
  const p0=S.x.pi?.ec|0,G=gagnerP(S,V,r.n),ok=r.n>=50,i=V.le,L=LECONS[i];fini();bilV=[V,s];son(ok?'fete':'bas');
  ouvrir(bilH=`${tete(ok?i===5?TR(2139):TR(2140):TR(2141))+(ok?`<p style="font-size:40px;line-height:1;margin:0">${i===5?'🎓':'✅'}</p><p>${i===5?TR(2142):TR(2143,L.n)}</p>`:`<p>${r.n?TR(2144):(RATE3[s.fin]||RATE3.perdu)[1]}</p>`)+(L.pose&&r.n?`<p class="n"><b>${r.n}/100</b></p>`:'')+(G.length?`<p class="bon">${TR(1880,G.join(', '))}</p>`:'')
  +(ok&&i<5?`<button class="go" data-a="ecole" data-v="${i+1}">${TR(2145,i+2,LECONS[i+1].n)}</button><button data-a="ecole" data-v="${i}">${TR(1884)}</button>`:`<button class="go" data-a="ecole" data-v="${i}">${TR(1884)}</button>`)+(s.film?.length>40&&s.ta?`<button data-a="revoir">${TR(2040)}</button>`:'')}<button data-a="fermer">${TR(958)}</button>`);if(ok&&i===5)confettis();
}
function fBilan3(V,s,r){
  if(V.urg)Urg.note(V,s,r);
  if(V.k==='ecole')return fLecon(V,s,r);
  if(s.complet&&V.mi){gagnerP(S,V,r.n,s);gagnerT(S,V,r.tx);V.mi.dep=r.n;fini();return lancerPil({...V.arr,mi:V.mi,desc:1})}
  const d=V.ph==='dec',G=[...gagnerP(S,V,r.n,s),...gagnerT(S,V,r.tx)],tr=V.tour&&!d?Tour.gagner(S,V,r.n):null,ok=r.n>=50,suite=d&&V.o?.ph==='tout'&&s.fin==='envol';if(tr?.e)G.push(plur(tr.e,TXT[353]));if(V.mien&&!d&&r.n>=50&&S.x.pi.mv!==S.mois){const l=S.lignes.find(l=>l.k===V.mien);if(l){S.x.pi.mv=S.mois;const q=Math.round(V.mi.pax*l.prix*(.5+r.n/200)*(.6+(V.mi.cf??100)/250));S.caisse+=q;G.push(TR(2457,eur(q)));if(r.n>=70&&!l.pub){l.pub=2;G.push(TR(2458,nomV(l.c)))}}}if(V.iv&&r.n>=50){const l=ligne(S,V.iv);if(l&&!l.iv){l.iv=1;const q=r.n>=90?4:r.n>=70?3:2;S.rep=Math.min(100,S.rep+q);G.push(TR(2474,q));if(r.n>=70&&!l.pub){l.pub=2;G.push(TR(2458,nomV(l.c)))}}}{const e=Urg.gagner(S,V,r.n);if(e)G.push(plur(e,TXT[353]))}fini();bilV=[V,s];son(tr?.fin||r.n>=70?'fete':r.n?'ding':'bas');
  ouvrir(bilH=tete(V.urg&&r.n?TR(2450):r.n?d?(r.n>=90?TR(1980):r.n>=70?TR(1981):TR(1982)):r.n>=90?TR(1869):r.n>=70?TR(1870):ok?TR(1871):TR(1872):(RATE3[s.fin]||RATE3.perdu)[0])
  +(r.n?`<p style="font-size:44px;font-weight:700;line-height:1;margin:0" class="n">${MEDP(r.n)} ${r.n}<span class="s d"> /100</span></p>${r.l.map(([k,v,q,m])=>`<div class="rg s" style="padding-block:4px"><span>${LIG3[k](v)}</span><b class="n">${q}/${m}</b></div>`).join('')}${r.q&&REM3[r.q]?`<p class="pech">${REM3[r.q]}</p>`:''}`:`<p>${(RATE3[s.fin]||RATE3.perdu)[1]}</p>`)
  +(r.tx?`<p><b>${r.tx.porte?TR(2213,r.tx.porte):TR(2214)} : ${r.tx.n}/100</b></p>`:'')
  +(V.mi&&!d?(B=>`<h3>${TR(2290)}</h3>${B.map(b=>`<p class="s" style="margin:4px 0">${b[1]?'✅':'❌'} ${b[0]}</p>`).join('')}<p><b>${TR(2375,Math.round(V.mi.cf??100))}</b><br><b>${B.every(b=>b[1])?TR(2291):TR(2292,B.filter(b=>b[1]).length,B.length)}</b></p>`)(butsM(V,{s,r})):'')
  +(r.n&&s.td&&!d?`<p class="s">${TR(2155,r.q==='bo'?TR(2156):s.td.fpm<150?TR(2157):s.td.fpm<300?TR(2158):s.td.fpm<520?TR(2159):TR(2160))}</p>`:'')
  +(G.length?`<p class="bon">${TR(1880,G.join(', '))}</p>`:'')+(V.k==='lic'?`<p>${r.n>=60?TR(1881):TR(1882)}</p>`:'')
  +(V.iv?`<p>${r.n>=50?TR(2475,nomV(V.c)):TR(2476)}</p>`:'')
  +(V.tour&&!d?`<p>${tr?.fin?TR(2401,tr.t.n):tr?TR(2402):TR(2403)}</p>${tr?`<button class="go" data-a="tour" data-v="${V.tour.id}">${tr.fin?TR(2404):TR(2405)}</button>`:''}`:'')
  +(s.film?.length>40&&(s.ta||s.air)?`<button data-a="revoir">${d?TR(2039):TR(2040)}</button>`:'')+(suite?`<p>${TR(1983,nomV(V.o.c),nb(Math.round(dist(V.c,V.o.c))))}</p><button class="go" data-a="arrivee">${TR(1984)}</button>`:`${V.iv&&r.n>=50?`<button class="go" data-a="fermer">${TR(786)}</button>`:''}<button ${V.iv&&r.n>=50?'':'class="go"'} data-a="piloter" data-v="re">${r.n>=60&&V.k==='lic'?TR(1883):TR(1884)}</button>${V.urg?`<button data-a="piloterOnglet">${TR(2451)}</button>`:''}${V.k==='libre'&&!V.tour&&!V.urg?`<button data-a="libre">${TR(1985)}</button>`:''}${V.k==='jour'&&r.n>=50?`<button data-a="pjourP">${TR(764)}</button><p class="s" id="pjm" role="status"></p>`:''}${V.k==='jour'&&r.n>0&&EN_LIGNE?`<button data-a="publier" data-v="${tabA(jourJ())}">${TR(765)}</button>`:''}`)+(V.iv&&r.n>=50?'':`<button data-a="fermer">${TR(958)}</button>`));if(r.n>=90||tr?.fin)confettis();
}
// un atterrissage sans compagnie, depuis l'accueil
async function essai(){
  if(dlg.open)dlg.close();await chargerPistes();const t=Object.keys(AVIONS).find(t=>AVIONS[t].nom==='Airbus A320neo'),V=volLibre({t,c:'NCE',r:0,e:0,ph:'fin',te:'jour',ve:'calme',as:0,pn:0,g:1+Math.floor(Math.random()*999)});
  piloter3D(V,{},(s,r)=>{if(!s){if(r==='3d')ouvrir(`${tete(TR(1796))}<p>${TR(2074)}</p>`);return}bilV=[V,s];son(r.n>=70?'fete':r.n?'ding':'bas');
    ouvrir(bilH=`${tete(r.n>=90?TR(1869):r.n>=70?TR(1870):r.n>=50?TR(1871):r.n?TR(1872):(RATE3[s.fin]||RATE3.perdu)[0])+(r.n?`<p style="font-size:44px;font-weight:700;line-height:1;margin:0" class="n">${MEDP(r.n)} ${r.n}<span class="s d"> /100</span></p>`:`<p>${(RATE3[s.fin]||RATE3.perdu)[1]}</p>`)}<p>${TR(2075)}</p><button class="go" data-a="creer1">${TR(474)}</button>${s.film?.length>40&&s.ta?`<button data-a="revoir">${TR(2040)}</button>`:''}<button data-a="essai">${TR(1884)}</button>`);if(r.n>=90)confettis()});
}
function lancerPil(V,ec){
  const go=async()=>{dlg.close();const A=document.createElement('div');await chargerPistes();A.remove();const W=en3D(typeof V==='function'?V=V():V);dernP=V;piloter3D(W,S,(s,r)=>{if(r==='3d')return piloter(V.gs?V:{...V,gs:3,pp:0,raf:1,vent:2,dec:'plaine',auto:true,aide:1},S,(s2,r2)=>{if(s2)fBilan3({...V,ph:'fin'},{...s2,fin:s2.fin},{n:r2.n,l:[]});else jeu()});if(s)fBilan3(W,s,r);else jeu()})};lancerPil.go=go;
  let vu=1;try{vu=localStorage.getItem('compagnie-pilote3')}catch{}if(vu||ec||S.x.pi?.ec)return go();try{localStorage.setItem('compagnie-pilote3','1')}catch{}aideVol();
}
const aideVol=()=>ouvrir(`${tete(TR(1889))}<p>${TR(1986)}</p><p>${TR(1988)}</p><p>${TR(1991)}</p><details><summary>${TR(2478)}</summary><p>${TR(1987)}</p><p>${TR(1989)}</p><p>${TR(1990)}</p></details><button class="go" data-a="pilGo">${TR(1684)}</button>`);
// Vol libre : tous les avions, tous les aéroports
function lib0(){if(lib)return lib;try{lib=JSON.parse(localStorage.getItem('compagnie-libre'))}catch{}if(!lib||!AVIONS[lib.t]||!VILLES[lib.c]||!TEMPS[lib.te]||!VENTS[lib.ve])lib={t:S.avions.find(a=>!a.neuf)?.t||'A320',c:S.hubs[0],o:null,r:null,e:0,ph:'fin',te:'jour',ve:'calme',pn:0};if(!VILLES[lib.o])lib.o=null;lib.as=nvPi;return lib}
function fLibre(){
  const o=lib0(),F=ficheVol(o.t),A=F.A,ap=aeroport(o.c),dec=o.ph==='dec'||o.ph==='roul',L=[];ap.P.forEach((p,r)=>[0,1].forEach(e=>L.push([r,e,p])));const P=o.r!=null&&ap.P[o.r]||ap.P[0],d=o.ph==='tout'?dist(o.o||S.hubs[0],o.c):0;try{localStorage.setItem('compagnie-libre',JSON.stringify({...o,o:o.o,mt:undefined}))}catch{}
  if(o.ph==='tout'&&(o.o||S.hubs[0])===o.c){o.o=S.hubs.find(h=>h!==o.c)||(o.c==='CDG'?'LYS':'CDG');return fLibre()}const ch=(t,v,a)=>`<button class="dest lib-c" data-a="${a}"><span><span class="s d">${t}</span><br><b>${v}</b></span><span class="s d">${TR(806)}</span></button>`;
  ouvrir(`${tete(TR(1944))+ch(TR(1997),A.nom,'libA')+(o.ph==='tout'?ch(TR(1998),nomV(o.o||S.hubs[0])+' · '+(o.o||S.hubs[0]),'libO'):'')+ch(dec?TR(1999):TR(2034),nomV(o.c)+' · '+o.c,'libV')}<p class="s d">${TR(1992,F.pub?TR(2000,F.vref):TR(2001,F.vref),nb(P.l),nb(P.w),ap.al>300?TR(1857,nb(ap.al)):'')}</p>${pisteCourte(o.t,P.l,dec)?`<p class="pech">${TR(2002)}</p>`:''}${P.inc?`<p class="s d">${TR(2003)}</p>`:''}<h3>${TR(1993)}</h3>${puces('libP',o.ph,[['tout',TR(2007)],['fin',TR(2004)],['app',TR(2005)],['dec',TR(2006)],['roul',TR(2216)]])}${o.ph==='tout'||o.ph==='roul'?`<p class="s d">${Decor.actif?TR(2218):TR(2219)}</p>`:''}<h3>${TR(1994)}</h3>${puces('libT',o.te,[['reel',TR(2232)],['jour',TR(2008)],['soir',TR(2009)],['nuit',TR(2010)],['gris',TR(2011)],['pluie',TR(2012)],['brouillard',TR(2013)],['neige',TR(2014)],['orage',TR(2339)]])}${o.te==='reel'?`<p class="s d" id="metT" role="status">${TR(2233)}</p>`:''}${o.te==='reel'?'':`<h3>${TR(1995)}</h3>${puces('libW',o.ve,[['calme',TR(2015)],['moyen',TR(2032)],['fort',TR(2033)],['tempete',TR(2016)]])}`}${L.length>2||P.n[0]?`<h3>${TR(2017)}</h3>${puces('libR',o.r==null?'':o.r+'.'+o.e,[['',TR(2018)],...L.map(([r,e,p])=>[r+'.'+e,p.n[e]||'?'])])}`:''}${F.nm>1?`<h3>${TR(2019)}</h3>${puces('libN',String(o.pn||0),[['0',TR(2020)],['1',TR(2031)]])}`:''}<h3>${TR(1996)}</h3>${puces('libL',String(nvPi),NIVP.map((n,i)=>[String(i),n]))}${d>A.r?`<p class="pech">${TR(2021)}</p>`:''}<button class="go" data-a="libGo" ${d>A.r?'disabled':''}>${TR(1847)}</button><button data-a="visiteL" data-v="${o.c}">${TR(2215)}</button><button data-a="aideV">${TR(1889)}</button>`);
  if(o.te==='reel'){const go=$('feuille').querySelector('[data-a=libGo]'),dis=go.disabled;go.disabled=true;const L=o.ph==='tout'?[o.o||S.hubs[0],o.c]:[o.c];Promise.all(L.map(c=>Meteo.lire(c))).then(M=>{if(!$('metT')||lib!==o)return;o.mt=Object.fromEntries(M.map(m=>[m.c,m]));$('metT').innerHTML=M.map(m=>(L.length>1?'<b>'+nomV(m.c)+'</b> · ':'')+txtMeteo(m)).join('<br>')+' <span class="d">MET Norway</span>';go.disabled=dis}).catch(()=>{if($('metT'))$('metT').textContent=TR(2235)})}
  for(const b of $('feuille').querySelectorAll('.puces [aria-pressed=true]'))b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.offsetLeft-60;
}
let libQ='c';
const listeLib=(i,q)=>{const p=S.x.pi||PI0();$('l-l').innerHTML=i==='l-a'?Object.keys(AVIONS).filter(t=>!q||plat(AVIONS[t].nom).includes(q)).sort((a,b)=>AVIONS[b].s-AVIONS[a].s).slice(0,300).map(t=>`<button class="dest" data-a="libA2" data-v="${t}"><span><b>${AVIONS[t].nom}</b> <span class="s d">${AVIONS[t].y}</span></span><span class="s d">${p.av?.includes(t)?'✓':''}</span></button>`).join('')||`<p>${TR(2022)}</p>`:Object.keys(VILLES).filter(c=>!q||trouve(c,q)).sort(parTaille).slice(0,60).map(c=>`<button class="dest" data-a="libV2" data-v="${c}"><span><b>${nomV(c)}</b> <span class="s d">${pays(c)} · ${c}</span></span><span class="s d">${p.ap?.includes(c)?'✓':nb(VILLES[c][7].piste||0)+' m'}</span></button>`).join('')||`<p>${TR(626)}</p>`};
const chLib=(t,i,pl)=>{ouvrir(tete(t)+`<input type="search" enterkeyhint="search" id="${i}" placeholder="${pl}" aria-label="${pl}"><div id="l-l"></div>`);listeLib(i,'')};
const SENSM=[TR(2041),TR(2042),TR(2043)],chSens=()=>`<h3>${TR(1909)}</h3>${puces('sensI',String(sensI),[['0',TR(2146)],['1',TR(2147)]])}${sensI?`<p class="s d">${TR(2148)}</p>`:''}<h3>${TR(2044)}</h3>${puces('sensM',String(sensM),SENSM.map((n,i)=>[String(i),n]))}`;
const lanceEcole=i=>lancerPil(()=>volEcole(i),1),lanceJour=()=>{const J=volJour();lancerPil(()=>({...volLibre({...J,r:null,e:0,ph:'fin',as:nvPi,pn:0,g:J.jd}),k:'jour',jd:J.jd,o:null}))};
// La mission d'un vol complet, avant de partir
let misV=null;
function fMission(V){misV=V;const m=V.mi,F=ficheVol(V.t),pi=W=>aeroport(W.c).P[W.r]?.n[W.e]||'—',te=W=>W.o?.mt?.[W.c]?txtMeteo(W.o.mt[W.c]):NTE[W.o?.te]?cap(NTE[W.o.te])+'.':'',rg=(a,b)=>`<div class="rg s" style="padding-block:5px"><span class="d">${a}</span><b style="text-align:end">${b}</b></div>`;
  ouvrir(`${tete(TR(2290))}<p>${TR(2293,m.no,F.nom,nb(m.pax),nomV(V.c),nomV(V.o.c))}</p>${rg(TR(1998),nomV(V.c)+' · '+V.c+' · '+pi(V))}${rg(TR(2305),nomV(V.o.c)+' · '+V.o.c+' · '+pi(V.arr))}${rg(TR(524),nb(m.km)+' km')}${rg(TR(2306),hm(m.du))}${rg(TR(2307),'FL'+String(m.fl).padStart(3,'0')+' · '+nb(Math.round(m.fl*30.48/10)*10)+' m')}${rg(TR(2308),nb(m.carb,1)+' t')}${te(V)?rg(TR(2309),te(V)):''}${te(V.arr)?rg(TR(2310),te(V.arr)):''}<h3>${TR(2294)}</h3><ol class="s" style="margin:0;padding-inline-start:20px;line-height:1.6"><li>${TR(2336)}</li><li>${TR(2295)}</li><li>${TR(2296)}</li><li>${TR(2297)}</li><li>${TR(2376)}</li><li>${TR(2299)}</li><li>${TR(2300)}</li><li>${TR(2301)}</li></ol><h3>${TR(2302)}</h3>${butsM(V,null).map(b=>`<p class="s" style="margin:4px 0">○ ${b[0]}</p>`).join('')}<button class="go" data-a="missionGo">${TR(2303)}</button><button data-a="libre">${TR(2304)}</button>`)}
const butsM=(V,q)=>[[TR(2311),q&&(V.mi.dep||0)>=60],[TR(2312),q&&q.s.td&&q.s.td.fpm<300&&q.r.n>0],[TR(2313),q&&(V.mi.inc||0)<=30.5],[TR(2377),q&&!(V.mi.iv||[]).some(e=>!e[1])],[TR(2378),q&&(V.mi.cf??100)>=80],[TR(2314),q&&(!!q.r.tx||!!V.mi.sp)]];
const ACTP={gfx:v=>{GFX=+v;try{localStorage.setItem('compagnie-gfx',v);localStorage.removeItem('compagnie-gfx-auto')}catch{}jeu()},visite:(v,f)=>{const c=v||S.hub;if(S.x.gd)S.x.gd.v=1;if(dlg.open)dlg.close();visiter(c,S,S.avions.find(a=>!a.neuf)?.t||'A320',f)},visiteL:v=>ACTP.visite(v,fLibre),visiteV:v=>{const[o,c]=v.split(':');ACTP.visite(c,()=>fVille(o,c))},visiteK:k=>ACTP.visite(ligne(S,k).c,()=>fLigne(k)),inaug:async k=>{const l=ligne(S,k),x=l&&avionsDe(S,k)[0];if(!x)return;lancerPil(()=>({...volLibre({t:x.t,c:l.c,r:null,e:0,ph:'fin',te:'jour',ve:'calme',as:nvPi,pn:0,g:1+Math.floor(Math.random()*9e5)}),iv:k}))},pilLigne:async k=>{const l=ligne(S,k),x=avionsDe(S,k)[0];if(!l||!x)return;await chargerPistes();lib0();Object.assign(lib,{t:x.t,c:l.c,o:l.o,r:null,ph:'tout'});fLibre()},decorM:v=>{Decor.regler(+v);jeu()},decorT:()=>decorT(),ecole:v=>{const i=+v;if(i<=(S.x.pi?.ec|0))lanceEcole(i)},pjour:()=>lanceJour(),pjourP:async()=>{const p=S.x.pi,V=volJour(),t=TR(2149,AVIONS[V.t].nom,nomV(V.c),MEDP(p.jb),p.jb,serie(p)>1?` 🔥 ${serie(p)}`:''),dit=m=>{const e=(dlg.open?dlg:document).querySelector('#pjm');if(e)e.textContent=m};try{if(window.Tel?.texte)Tel.texte(t);else if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);dit(TR(2150))}}catch(e){if(e.name!=='AbortError')dit(t)}},
  sensI:async v=>{sensI=+v;if(sensI&&typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission)try{if(await DeviceOrientationEvent.requestPermission()!=='granted')sensI=0}catch{sensI=0}try{localStorage.setItem('compagnie-incline',sensI)}catch{}if(dlg.open)fLibre();else jeu()},
  revoir:()=>{const[V,s]=bilV;dlg.close();revoir(V,s,S,()=>ouvrir(bilH))},sensM:v=>{sensM=+v;try{localStorage.setItem('compagnie-manche',v)}catch{}if(dlg.open)fLibre();else jeu()},libre:async()=>{await chargerPistes();fLibre()},libA:()=>chLib(TR(2023),'l-a',TR(534)),libV:()=>{libQ='c';chLib(TR(2024),'l-v',TR(627))},libO:()=>{libQ='o';chLib(TR(2024),'l-v',TR(627))},libA2:v=>{lib.t=v;fLibre()},libV2:v=>{lib[libQ]=v;if(libQ==='c')lib.r=null;fLibre()},
  libP:v=>{lib.ph=v;fLibre()},libT:v=>{lib.te=v;fLibre()},libW:v=>{lib.ve=v;fLibre()},libR:v=>{if(v===''){lib.r=null}else[lib.r,lib.e]=v.split('.').map(Number);fLibre()},libN:v=>{lib.pn=+v;fLibre()},libL:v=>{nvPi=+v;lib.as=nvPi;try{localStorage.setItem('compagnie-niveau',v)}catch{}fLibre()},nvPi:v=>{nvPi=+v;try{localStorage.setItem('compagnie-niveau',v)}catch{}jeu()},aideV:()=>{lancerPil.go=()=>fLibre();aideVol()},
  libGo:()=>{const o={...lib0(),as:nvPi,g:Math.floor(Math.random()*1e6)};if(o.ph==='tout'){const V=volLibre({...o,c:o.o||S.hubs[0],r:null});V.o={...o,o:V.c,ph:'tout'};V.mi=Route.mission(S,V);V.arr=volLibre({...V.o,ph:'app'});fMission(V)}else lancerPil(volLibre(o))},missionGo:()=>{if(misV)lancerPil(misV)},arrivee:()=>{const o=dernP.o;lancerPil(volLibre({...o,ph:'app'}))}};
// L'atelier des lignes
const txtP=(l,p)=>p.t==='reg'?[p.prix!==l.prix?TR(1733,nb(l.prix),nb(p.prix)):'',Math.abs(p.f-l.f)>.01?TR(1734,Math.round(l.f*100),Math.round(p.f*100)):''].filter(Boolean).join(' · '):p.t==='pub'?TR(1735,eur(p.c)):p.t==='plus'?TR(1736,AVIONS[p.m].nom,eur(p.c)):p.t==='swap'?TR(1737,AVIONS[p.m].nom,eur(p.c)):TR(1738);
const BTP={reg:TR(1739),pub:TR(1740),plus:TR(712),swap:TR(1741),stop:TR(468)};
let plansV=[];const confirmeAt={};
function blocAt(){
  const L=actives(S);if(!L.length||L.every(l=>l.age<2))return'';
  if(L.length>60)return`<div class="bloc">${TR(1742)}<p class="s">${TR(1743)}</p><button class="go" data-a="atelier" style="width:100%;margin-top:8px">${TR(1744)}</button></div>`;
  const P=plansL(S),g=P.reduce((a,p)=>a+p.g,0);
  return P.length?`<div class="bloc"><div class="rg">${TR(1742)}<b class="n plus">${sg(g)}</b></div><p class="s">${TR(1745,pl(P.length,TXT[518]))}</p><button class="go" data-a="atelier" style="width:100%;margin-top:8px">${TR(1746)}</button></div>`:`<div class="bloc">${TR(1747)}<p class="s">${TR(1748)}</p></div>`;
}
function fAtelier(av){
  vueF=null;ouvrir(`${tete(TR(1750))}<p>${TR(1749)}</p>`);
  setTimeout(()=>{if(!dlg.open)return;const P=plansV=plansL(S),R=P.filter(p=>p.reg),g=R.reduce((a,p)=>a+p.reg.g,0),X=P.filter(p=>p.t!=='reg').concat(P.filter(p=>p.t==='reg')).slice(0,40);
    ouvrir(tete(TR(1750))+(av?`<p class="bon">${TR(1751,av)}</p>`:'')+(P.length?`${R.length?`<button class="go" data-a="atTout">${TR(1752,sg(g))}</button><p class="s d">${TR(1753,pl(R.length,TXT[518]))}</p>`:''}${X.map(p=>{const l=ligne(S,p.k),d=p.t!=='reg'&&p.t!=='stop'&&S.caisse<p.c;return`<div class="li"><div class="rg"><div><b>${nomL(l)}</b><p class="s">${txtP(l,p)}</p><p class="s n ${p.g>0?'plus':''}">${TR(695,sg(p.g))}</p></div><button data-a="atUn" data-v="${p.k}" style="flex:none" ${d?'disabled':''}>${BTP[p.t]}</button></div></div>`}).join('')}${P.length>40?`<p class="s d">Et ${pl(P.length-40,TXT[767])}.</p>`:''}`:`<p>${TR(1754)}</p>`),false)},60);
}
const maitrise=l=>{const n=nivL(l),m=l.mx||0;return`<div>${TR(1755,n,jauge(n>4?1:m,n>4?1:PALM[n],'cl'))}<p class="s d">${n?`${TR(1756,nb(n*1.5,1))} `:''}${n<5?TR(1757,PALM[n]-m):''}</p></div>`};
// Les défis éclair et la ligne à sauver
const valC_=(t,v)=>ECLAIRS[t].u==='€'?eur(v):nb(v,ECLAIRS[t].u?1:0)+(ECLAIRS[t].u?' %':''),regC=o=>o.p?` <b>${REGIONS[o.p]}</b>`:'';
const palC=(o,f)=>`<div class="ctl3">${[2,1,0].map(i=>{const k=2-i;return`<div class="${f!==undefined&&f>=o.b[k]?'ok':''}"><span class="s">${MEDAILLES[i]}</span><b class="n">${valC_(o.t,o.b[k])}</b><span class="s">${et(MEDE[k][0])}</span></div>`}).join('')}</div>`;
function vDef(){
  if(horsE(S))return`<p>${TR(1758)}</p>`;
  const x=S.x;if(S.hist.length<4)return`<p>${TR(1759)}</p>`;if(!x.ec){offresC(S);garder()}if(!x.sv&&S.lignes.length>3){offreS(S);garder()}const E=x.ec,c=E.c,v=x.sv;
  return`<h3>${TR(1760)}</h3><p class="s d">${TR(1761,E.md,E.or)}</p>${c?`<div class="bloc evt"><div class="rg"><h3>${ECLAIRS[c.t].ico} ${ECLAIRS[c.t].nom}</h3><b class="s" style="flex:none">${TR(1764,c.m)}</div><p class="s">${ECLAIRS[c.t].txt}${regC(c)}</p>${palC(c,c.f)}<p>${TR(1765)} <b class="n">${valC_(c.t,c.f)}</b></p>${jauge(c.f,c.b[2],'cl')}</div>`
  :`<div class="gr">${E.o.map((o,i)=>`<div><h3>${ECLAIRS[o.t].ico} ${ECLAIRS[o.t].nom}</h3><p class="s">${ECLAIRS[o.t].txt}${regC(o)}</p>${palC(o)}<button data-a="eclair" data-v="${i}">${TR(877)}</button></div>`).join('')}</div>${E.j===S.mois?'':`<button data-a="eclairX" style="width:100%;margin-top:10px">${TR(1766)}</button>`}`}<div class="sec"><h2>${TR(1762)}</h2><p class="s d">${TR(1763,v?.ok||0)}</p>${v?.c?`<div class="bloc"><div class="rg"><h3>${nomV(v.o)} – ${nomV(v.c)}</h3><b style="flex:none">${et(5)}</b></div><p class="s">${TR(1767,nb(dist(v.o,v.c)),BUTS_S,v.n)}</p>${jauge(v.f,BUTS_S,'cl')}${ligne(S,cle(v.o,v.c))?`<button class="go" data-a="ligne" data-v="${cle(v.o,v.c)}">${TR(512)}</button>`:`<button class="go" data-a="ville" data-v="${v.o}:${v.c}">${TR(1768)}</button>`}</div>`:`<p>${TR(1769)}</p>`}</div>`;
}
function vLignes(p){
  const C=conseils(S).filter(c=>VERS(c[1])==='onglet'),R=S.lignes.map((l,i)=>({l,r:p.lignes[i],n:avionsDe(S,l.k).length}));
  R.sort({net:(a,b)=>b.r.net-a.r.net,taux:(a,b)=>a.r.taux-b.r.taux,perte:(a,b)=>a.r.net-b.r.net,dist:(a,b)=>a.r.d-b.r.d}[tri]);
  return `<div class="rg"><h2>${S.lignes.length?pl(S.lignes.length,TXT[518]):TR(519)}</h2><button class="go" data-a="dest">${TR(517)}</button></div>${S.lignes.length>2?`<button data-a="expansion" style="width:100%;margin-top:10px">${TR(2161)}</button>`:''}${blocAt()}${C.length?`<div class="bloc">${TR(520,C.slice(0,4).map(c=>`<button class="lg s" data-a="${VERS(c[1])}" data-v="${c[1]}">${c[0]}</button>`).join(''))}</div>`:''}${S.contrat?`<div class="bloc">${TR(521,nomV(S.contrat.c),suivi(S.contrat))}</div>`:''}${R.length?`${R.length>2?`<div class="puces">${[['net',TR(522)],['perte',TR(1770)],['taux',TR(523)],['dist',TR(524)]].map(([k,n])=>`<button data-a="tri" data-v="${k}" aria-pressed="${tri===k}">${n}</button>`).join('')}</div>`:''}<div style="margin-top:8px">${lot(R,({l,r,n})=>`<div class="li"><button class="lg" data-a="ligne" data-v="${l.k}"><span class="rg"><h3>${S.hubs.length>1?nomL(l):nomV(l.c)}</h3><b class="n ${n?cl(r.net):'d'}">${n?sg(r.net):TR(525)}</b></span><span class="rg s d"><span>${nb(r.d)} km · ${pl(n,TXT[526])}${S.conc[l.k]?` ${TR(527)}`:''}${l.pub?` ${TR(528)}`:''}</span><span class="n">${nb(l.prix)} €</span></span>${n?`${barreL(r)}<span class="rg s d"><span>${TR(1771,pct(r.taux),nivL(l)?` ${TR(1772,nivL(l))}`:'')}</span><b class="${['plus','plus','','moins'][noteL(r)]}">${NOTES[noteL(r)]}</b></span>`:''}</button></div>`,40)}</div>`
  :`<div class="bloc"><p>${TR(530,pl(Object.keys(VILLES).length-1,TXT[480]))}</p></div>`}`;
}
const VERS=k=>NOMT[k]||k==='dev'?'onglet':'ligne';
const suivi=c=>`<p class="s">${TR(531,nb(c.fait),nb(c.but),c.n,eur(c.prime))}</p><div class="jauge" style="background:var(--bg)"><i style="width:${Math.min(100,c.fait/c.but*100)}%"></i></div>`;
// Révisions groupées : les avions qui en ont besoin (24 mois et plus) ou toute la flotte ; si l'argent manque, les plus usés d'abord
const prixRev=L=>L.reduce((t,x)=>t+AVIONS[x.t].l*REGLES.revision,0);
function aReviser(min){const tous=S.avions.filter(x=>!x.neuf&&x.u>=min).sort((a,b)=>b.u-a.u);let c=S.caisse;return{tous,L:tous.filter(x=>{const p=AVIONS[x.t].l*REGLES.revision;return c>=p&&(c-=p,true)})}}
function vRevisions(){
  const a=aReviser(24),b=aReviser(6);if(!b.tous.length)return'';
  const bt=(r,v,t,go)=>`<button class="${go?'go':''}" data-a="toutreviser" data-v="${v}" style="width:100%;margin-top:8px${go?'':';background:var(--bg)'}" ${r.L.length?'':'disabled'}>${t(eur(prixRev(r.L.length?r.L:r.tous)))}</button>`;
  return`<div class="bloc" style="margin-block:0 14px"><h3>${TR(571)}</h3><p>${a.tous.length?TR(1356,a.tous.length):TR(1357)}</p><p class="s d">${TR(572)}</p>${a.tous.length?bt(a,24,p=>TR(1358,p),1):''}${b.tous.length>a.tous.length?bt(b,6,p=>TR(1359,p)):''}${(a.tous.length?a:b).L.length<(a.tous.length?a:b).tous.length?`<p class="s" style="margin-top:8px">${TR(1360)}</p>`:''}<button data-a="revauto" style="width:100%;margin-top:8px;background:var(--bg)">${TR(573,S.revauto?TR(588):TR(589))}</button></div>`;
}
function vFlotte(){
  const F=[TR(437),...new Set(Object.values(AVIONS).map(x=>x.fam))],P={};S.avions.forEach(x=>(P[x.t]??=[]).push(x));
  return `${S.avions.length?`<h2>${pl(S.avions.length,TXT[526])}</h2>`+vRevisions()+lot(Object.entries(P),([t,L])=>`<div class="li"><div class="rg"><h3>${AVIONS[t].nom}</h3><span class="s d">${L.length>1?TR(539,L.length):''}</span></div>${L.map(x=>`<button class="dest" data-a="avion" data-v="${x.id}"><span>${TR(540,x.id,x.l?nomL(ligne(S,x.l)):x.vs?TR(1421):`<b class="moins">${TR(541)}`)}</span><span class="s d">${CABINES[x.cab].nom}${x.u>=24&&!x.neuf?` ${TR(542)}`:''}</span></button>`).join('')}</div>`,4):''}<div class="${S.avions.length?'sec':''}"><h2>${TR(532)}</h2><p class="s d">${TR(533,nb(B.depot(S),1).replace(',0',''))}</p><input type="search" id="m-q" value="${esc(marc.q)}" placeholder="${TR(534)}" aria-label="${TR(534)}" style="margin-top:10px"><div class="puces" style="margin-top:6px">${F.map(f=>`<button data-a="fam" data-v="${f}" aria-pressed="${fam===f}">${f}</button>`).join('')}</div><div class="rg" style="margin-top:4px"><select id="m-m" aria-label="${TR(535)}"><option value="">${TR(536)}</option>${[...new Set(Object.values(AVIONS).map(x=>x.mar))].sort().map(m=>`<option ${marc.m===m?'selected':''}>${m}</option>`).join('')}</select><select id="m-t" aria-label="${TR(537)}">${[['sel',TR(543)],['l',TR(544)],['s',TR(545)],['r',TR(546)],['y',TR(547)],['yy',TR(548)]].map(([k,n])=>`<option value="${k}" ${marc.t===k?'selected':''}>${n}</option>`).join('')}</select></div><div id="marche">${marche()}</div><p class="s d" style="margin-top:14px">${TR(538)}</p></div>`;
}
let marc={q:'',m:'',t:'sel',n:12};
const listeMarche=()=>{$('marche').innerHTML=marche()};
function marche(){
  const q=plat(marc.q.trim()),L=Object.entries(AVIONS).filter(([t,x])=>!interdit(S,t)&&(q||fam===TR(437)||x.fam===fam)&&(!marc.m||x.mar===marc.m)&&(!q||plat(x.nom).replace(/[- ]/g,'').includes(q.replace(/[- ]/g,''))));
  const f={l:(a,b)=>a.l-b.l,s:(a,b)=>b.s-a.s,r:(a,b)=>b.r-a.r,y:(a,b)=>b.y-a.y,yy:(a,b)=>a.y-b.y}[marc.t];if(f)L.sort((a,b)=>f(a[1],b[1]));
  return `<p class="s d" style="margin-top:8px">${pl(L.length,TXT[549])}</p><div class="gr">`+L.slice(0,marc.n).map(([t,A])=>{return `<div><button class="lg" data-a="modele" data-v="${t}" style="background:none">${avionSVG(t,S,S.nom)}<h3 style="margin-top:6px">${A.nom}</h3><span class="s">${TR(550,A.s,nb(A.r),nb(A.p))}</span><br><span class="s">${TR(551)} <b class="n">${TR(552,eur(A.l))}</span></button>${verrou('avion',t)?`<b class="s">${TR(553)}`:''}${boutonsAchat(t)}</div>`}).join('')+`</div>${L.length>marc.n?`<button data-a="plusA" style="width:100%;margin-top:12px">${TR(554)}</button>`:''}`;
}
function vCompagnie(){
  const r=rang(S),mx=Math.max(0,...S.hist.map(h=>h.pax)),sv=RANGS[r+1],pf=plafond(S);
  const moi=parAn(S),rg0=place(S),cls=[...CLASSEMENT.map((x,i)=>{const m=mR(S,x,i);return{...x,m,r:i+(m*1e6<moi?2:1)}}),{nom:S.nom,m:moi/1e6,r:rg0,moi:1}].sort((a,b)=>a.r-b.r).filter(x=>x.r<=10||Math.abs(x.r-rg0)<=4);
  const P=menu('volet',sousC,[['gest',TR(555)],['dev',TR(556)],['aer',TR(1047)],['cargo',TR(1422)],['monde',TR(1423)],['rangs',TR(557)]]);
  if(sousC==='dev')return P+vDev();if(sousC==='aer')return P+vAer();if(sousC==='cargo')return P+vCargo();if(sousC==='monde')return P+vMonde();
  if(sousC==='rangs')return `${P}  <div style="margin-top:14px">${EN_LIGNE?`<button class="go" data-a="classement" data-v="monde" style="width:100%;margin-bottom:22px">${TR(471)}</button>`:''}${S.x.ach?`<p class="pech s" style="margin-bottom:14px">${TR(1187)}</p>`:''}<h2>${TR(558)}</h2>${vTitre()}${vRivale()}<p class="s d">${TR(559)}</p><table><tbody>${cls.map((x,i)=>`${i&&x.r-cls[i-1].r>1?'<tr><td colspan="2">…</td></tr>':''}<tr class="${x.moi?'moi':''}"><td>${x.moi&&x.r>CLASSEMENT.length?TR(560):x.r+'.'} ${esc(x.nom)}</td><td class="n">${nb(x.m,x.m<1?2:1)} M</td></tr>`).join('')}</tbody></table></div>`;
  return `${P}${avionSVG('A350',S,S.nom)}<h2>${RANGS[r][0]}</h2>${sv?`<p class="s d">${TR(577,bas(sv[0]),nb(sv[1]),nb(mx))}</p><div class="jauge"><i style="width:${Math.min(100,mx/sv[1]*100)}%"></i></div>`:`<p class="s d">${TR(578)}</p>`}<p>${TR(561,eur(valeur(S)))}</p>
  ${Droits.a('directeur')?`<div class="sec"><h2>${TR(579)}</h2><div class="fx" style="margin-top:10px"><button data-a="jouer" data-v="12" ${S.choix||S.fin?'disabled':''}>${TR(580)}</button><button data-a="deco">${TR(1192)}</button></div></div>`:''}
  ${Caisse.visible()?`<div class="sec"><h2>${TR(582)}</h2><p class="s d">${TR(583)}</p><button data-a="boutique" style="margin-top:8px">${TR(584)}</button></div>`:''}
  <div class="sec"><h2>${TR(1176)}</h2><p class="s d">${TR(1154)}</p>${actives(S).length<MINDIR&&!S.x.dir.length?`<p class="s" style="margin-top:6px">${TR(1182,MINDIR,actives(S).length)}</p>`:`<div class="gr">${Object.entries(DIRS).map(([k,d])=>`<div><div class="rg"><h3>${d.nom}</h3>${dirA(S,k)?`<b class="plus s" style="flex:none;white-space:nowrap">${TR(1155)}`:''}</div><p class="s">${d.txt}</p><button data-a="diriger" data-v="${k}" ${dirA(S,k)?'':'class="go"'}>${dirA(S,k)?TR(1172):TR(1156,eur(salaire(S)))}</button></div>`).join('')}</div>`}</div>
  <div class="sec"><h2>${TR(562)}</h2><div class="opt" style="margin-top:10px">${Object.entries(SERVICES).map(([k,x])=>`<button data-a="service" data-v="${k}" aria-pressed="${S.service===k}"><b>${x.nom}</b><br><span class="s d">${x.txt}</span></button>`).join('')}</div></div>
  <div class="sec"><h2>${TR(1424)}</h2><p class="s d">${TR(1425)}</p><button data-a="confort" style="margin-top:8px">${TR(1426)}</button></div>
  <div class="sec"><h2>${TR(1427)}</h2><p>${TR(1428)} <b class="${S.fuel>1.03?'moins':S.fuel<.97?'plus':''}">${TR(1429,Math.round(S.fuel*100))}</p>${S.x.kh?.length>1?barresP(S.x.kh,170):''}${S.x.ku?.n>0?`<p class="s">${TR(1430,Math.round(S.x.ku.p*100),S.x.ku.n)}</p>`:`<p class="s d">${TR(1431)}</p><div class="fx" style="margin-top:8px">${Object.entries(CONTRATSK).map(([n,q])=>`<button data-a="bloquer" data-v="${n}">${TR(1432,n,Math.round(S.fuel*q*100))}</button>`).join('')}</div>`}</div>
  <div class="sec"><h2>${TR(563)}</h2><p class="s d">${TR(564,pl(r+1,TXT[585]))}</p>${S.hubs.map((h,i)=>`<div class="li rg"><b>${nomV(h)}</b><span class="s d">${i?'':`${TR(586)} `}${pl(S.lignes.filter(l=>l.o===h).length,TXT[518])} · +${pct(reseau(S,h))}</span></div>`).join('')}<button data-a="hub2" ${S.hubs.length>r||S.caisse<REGLES.hub?'disabled':''}>${TR(565,eur0(REGLES.hub))}</button>${S.hubs.length>r?`<p class="s d" style="margin-top:6px">${TR(587)}</p>`:''}</div>
  <div class="sec"><h2>${TR(566)}</h2><p>${TR(567,eur(S.dette),eur0(pf))}</p>${S.fin?`<p class="pech" style="margin-top:8px">${TR(1212)}</p>`:''}<div class="fx" style="margin-top:10px"><button data-a="emprunt" data-v="2.5" ${S.fin||S.dette+2.5e6>pf?'disabled':''}>${TR(568)}</button><button data-a="emprunt" data-v="10" ${S.fin||S.dette+1e7>pf?'disabled':''}>${TR(569)}</button><button data-a="rembourse" ${S.fin||!S.dette||S.caisse<=0?'disabled':''}>${TR(570,S.dette?eur(Math.max(0,Math.min(S.dette,S.caisse))):'')}</button></div></div>
  <div class="sec"><h2>${TR(571)}</h2><p class="s d">${TR(572)}</p><button data-a="revauto" style="margin-top:8px">${TR(573,S.revauto?TR(588):TR(589))}</button></div>
  <div class="sec"><h2>${TR(574)}</h2><div class="fx" style="margin-top:8px"><button data-a="sons">${TR(575,sonsOn?TR(588):TR(589))}</button><button data-a="langues">🌐 ${LANGUES[LANGUE]}</button></div></div>
  <div class="sec"><h2>${TR(576)}</h2>${S.journal.slice(0,12).map(j=>`<div class="li s"><span class="d">${cap(nomMois(j.m,1))}</span><br>${esc(j.t)}</div>`).join('')||`<p class="d">${TR(590)}</p>`}</div>`;
}
const COUTS=[['carb',TR(378)],['vol',TR(591)],['revis',TR(592)],['aero',TR(593)],['serv',TR(562)],['adm',TR(594)],['part',TR(1433)],['loyer',TR(596)],['siege',TR(597)],['inter',TR(598)]];
const grC=()=>Math.max(0,...S.hist.slice(-12).map(h=>Math.abs(h[courbe])))/(courbe==='pax'?1e3:1e6)>=1000;
function vBilan(){
  const H=S.hist,D=S.der,top=D?[...D.lignes].filter(l=>l.places&&ligne(S,l.k)).sort((a,b)=>b.net-a.net):[];
  return `${(H.length?`<h2>${TR(603)}</h2><div class="puces">${[['net',TR(606)],['pax',TR(607)],['caisse',TR(608)]].map(([k,n])=>`<button data-a="courbe" data-v="${k}" aria-pressed="${courbe===k}">${n}</button>`).join('')}</div><p class="s d">${TR(604,grC()?(courbe==='pax'?TR(2076):TR(2077)):courbe==='pax'?TR(609):TR(610))}</p><svg id="barres" role="img" aria-label="${TR(605)}"></svg>
   ${D?`<h3>${TR(611,cap(nomMois(D.m,1)))}</h3>${[['rec',TR(614)],['fret',TR(255)],['fil',TR(1434)],...COUTS].filter(([k])=>D[k]).map(([k,n])=>`<div class="rg s" style="padding-block:5px"><span>${n}</span><b class="n">${['rec','fret','fil'].includes(k)?'':'−'}${eur(D[k])}</b></div>`).join('')}<div class="rg" style="padding-block:6px">${TR(612)}<b class="n ${cl(D.net)}">${sg(D.net)}</b></div><p class="s d">${TR(613,Math.round(tauxImpot(S)*100),eur(Math.max(0,S.x.ben)*tauxImpot(S)))}</p>`:''}
   ${top.length>1?`<div class="sec"><h2>${TR(616)}</h2>${top.slice(0,5).map(l=>{const x=ligne(S,l.k);return`<button class="dest" data-a="ligne" data-v="${l.k}"><b>${nomL(x)}</b><b class="n ${cl(l.net)}">${sg(l.net)}</b><span class="s d">${TR(617,pct(l.taux))}</span><span class="s d n">${TR(618,sg(x.tot))}</span></button>`}).join('')}</div>`:''}`
  :`<div class="bloc"><h2>${TR(619)}</h2><p style="margin-top:8px">${TR(620)}</p></div>`)
  +(H.length?`<div class="sec"><h2>${TR(0)}</h2><table><thead><tr><th>${TR(621)}</th><th>${TR(607)}</th><th>${TR(522)}</th><th>${TR(608)}</th></tr></thead><tbody>${[...H].reverse().slice(0,36).map(h=>`<tr><td>${cap(nomMois(h.m)).slice(0,4)} ${27+Math.floor(h.m/12)}</td><td class="n">${nb(h.pax)}</td><td class="n ${cl(h.net)}">${sg(h.net)}</td><td class="n">${eur(h.caisse)}</td></tr>`).join('')}</tbody></table></div>`:'')}<div class="sec"><h2>${TR(599)}</h2><p class="s d">${TR(600,sync==='ok'?TR(622,EN_LIGNE?'.':' Claude.'):sync==='coupe'?TR(623):TR(624))}</p><div class="fx" style="margin-top:12px"><button data-a="code">${TR(601)}</button><button data-a="accueil">${TR(602)}</button></div></div>`;
}
function barres(){
  const el=$('barres');if(!el)return;const D=S.hist.slice(-12),V0=D.map(h=>h[courbe]/(courbe==='pax'?1e3:1e6)),gr=grC(),V=V0.map(v=>gr?v/1e3:v),W=el.clientWidth,H=190,mx=Math.max(.1,...V),mn=Math.min(0,...V),bas=H-(mn<0?42:24),k=(bas-20)/(mx-mn),z=20+mx*k,pas=W/12;
  el.setAttribute('viewBox',`0 0 ${W} ${H}`);
  el.innerHTML=D.map((h,i)=>{const x=i*pas,v=V[i],b=Math.max(2,Math.abs(v)*k),n=v<0;return`<rect x="${x+2}" y="${n?z:z-b}" width="${pas-4}" height="${b}" rx="3" fill="${n?'var(--vif)':'var(--plus)'}"/><text x="${x+pas/2}" y="${n?z+b+14:z-b-5}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">${nb(v,Math.abs(v)<9.95?1:0).replace('-','−')}</text><text x="${x+pas/2}" y="${H-4}" text-anchor="middle" font-size="13" fill="var(--doux)">${[...nomMois(h.m)][0].toUpperCase()}</text>`}).join('')+`<path d="M0 ${z}H${W}" stroke="var(--ink)"/>`;
}

// Où va l'argent, puis les causes de perte et quoi faire
const ouVa=r=>{const e=r.rec+r.fret+r.fil,L=[[TR(996),'',e,1],[TR(997),TR(998),r.carb+r.vol+r.aero+r.serv+r.revis],[TR(596),'',r.loyer],[TR(999),TR(1000),r.siege+r.adm+r.part+r.inter]],mx=Math.max(1,...L.map(x=>x[2]));
  return`<div>${L.map(([n,d,v,p])=>`<div style="padding-block:5px"><div class="rg"><span>${n}${d?`<br><span class="s d">${d}</span>`:''}</span><b class="n" style="flex:none;white-space:nowrap">${iso((p?'+':'−')+eur(v))}</b></div><div class="jauge"><i class="${p?'':'bas'}" style="width:${v/mx*100}%"></i></div></div>`).join('')}</div>${e>0?`<p>${TR(1001,nb((e-r.net)/e*100))}</p>`:''}`};
const causes=(C,t=TR(1002))=>`<h3>${t}</h3>${C.map(c=>`<div class="bloc" style="margin:0"><b>${c.t}</b><p style="margin-top:4px">${c.d}</p>${c.a?`<button data-a="${c.a}" data-v="${c.k}" style="margin-top:10px;background:var(--bg)">${c.b}</button>`:''}</div>`).join('')}`;
function fPourquoi(){
  vueF=null;const p=calculMois(S),C=p.net<0?diagnostic(S,p):[];
  ouvrir(`${tete(p.net<0?TR(1003):TR(1004))}<div><p class="gros n ${cl(p.net)}">${sg(p.net)}</p><p class="d">${TR(1005,nomMois(S.mois))}</p></div>${(d=>d?`<p class="pech">${TR(1028,d)}</p>`:'')(danger())}${C.length?causes(C):''}<h3>${TR(1006)}</h3>${ouVa(p)}`);
}
// ================= feuilles
let vueF=null;
const ouvrir=(h,haut=true)=>{$('feuille').innerHTML=h;dlg.classList.toggle('haute',h.includes('type="search"'));if(!dlg.open)dlg.showModal();if(haut)dlg.scrollTop=0};
const tete=t=>`<div class="rg"><h2>${t}</h2><button class="x" data-a="fermer" aria-label="${TR(625)}">×</button></div>`;
const existe=(o,c)=>S.lignes.find(l=>(l.o===o&&l.c===c)||(l.o===c&&l.c===o));
const listeHub2=q=>{$('h-l').innerHTML=Object.keys(VILLES).filter(c=>!S.hubs.includes(c)&&!verrou('hub',c)&&(!q||trouve(c,q))).sort(parTaille).slice(0,40).map(c=>`<button class="dest" data-a="hub2ok" data-v="${c}"><span><b>${nomV(c)}</b> <span class="s d">${pays(c)}</span></span><span class="s d">${niveau(c)[0]}</span></button>`).join('')||`<p>${TR(626)}</p>`};
let dOpt={o:null,q:'',r:'',tri:'dist'};
function fDest(){
  if(!S.hubs.includes(dOpt.o))dOpt.o=S.hub;dOpt.q='';
  ouvrir(`${tete(TR(631))}${S.hubs.length>1?`<label>${TR(632)}<select id="d-o">${S.hubs.map(h=>`<option value="${h}" ${h===dOpt.o?'selected':''}>${nomV(h)}</option>`).join('')}</select></label>`:''}
   <input type="search" enterkeyhint="search" id="d-q" placeholder="${TR(627)}" aria-label="${TR(627)}"><div class="rg"><select id="d-r" aria-label="${TR(628)}"><option value="">${TR(629)}</option>${Object.entries(REGIONS).map(([k,n])=>`<option value="${k}" ${k===dOpt.r?'selected':''}>${n}</option>`).join('')}</select><select id="d-tri" aria-label="${TR(537)}">${[['dist',TR(633)],['pot',TR(634)],['nom',TR(635)]].map(([k,n])=>`<option value="${k}" ${k===dOpt.tri?'selected':''}>${n}</option>`).join('')}</select></div>
   <p class="s d">${TR(630,eur(REGLES.ouverture))}</p><div id="d-i"></div><div id="d-l"></div>`);listeDest();
}
let numI=0;
function listeDest(){
  // la liste d'abord, les conseils juste après : l'écran s'ouvre sans attendre
  const nI=++numI,avecI=!dOpt.q.trim()&&!dOpt.r&&S.caisse>=REGLES.ouverture;if(!avecI)$('d-i').innerHTML='';
  else setTimeout(()=>{if(nI!==numI||!S||!$('d-i'))return;const I=idees(S,dOpt.o);$('d-i').innerHTML=I.length?`<div class="bon">${TR(1017,I.map(x=>idee(dOpt.o,x)).join(''))}</div>`:''},60);
  bloc(listeVilles)();
}
function listeVilles(){
  const o=dOpt.o,q=plat(dOpt.q.trim()),max=Math.max(0,...S.avions.map(x=>AVIONS[x.t].r));
  const pr=new Set(S.lignes.map(l=>l.o+l.c)),L=Object.keys(VILLES).filter(c=>c!==o&&!pr.has(o+c)&&!pr.has(c+o)&&(!q||trouve(c,q))&&(q||!dOpt.r||VILLES[c][5]===dOpt.r)).map(c=>({c,d:dist(o,c),p:potentiel(S,o,c)}));
  L.sort({dist:(a,b)=>a.d-b.d,pot:(a,b)=>b.p-a.p,nom:(a,b)=>nomV(a.c).localeCompare(nomV(b.c),LOC)}[dOpt.tri]);
  if(q)L.sort((a,b)=>plat(nomV(b.c)).startsWith(q)-plat(nomV(a.c)).startsWith(q)||VILLES[b.c][3]-VILLES[a.c][3]);
  $('d-l').innerHTML=`<p class="s d">${!L.length?TR(636):pl(L.length,TXT[637])}${L.length>60?TR(638):''}</p>`+L.slice(0,60).map(x=>`<button class="dest" data-a="ville" data-v="${o}:${x.c}"><span><b>${nomV(x.c)}</b> <span class="s d">${pays(x.c)}</span></span><span class="n">${nb(x.d)} km</span><span class="s d">${TR(639,nb(Math.round(x.p/100)*100))}</span><span class="s d">${x.d>16000?TR(640):max&&x.d>max?TR(641):''}</span></button>`).join('')||'';
}
function toucherVille(c){
  if(S.hubs.includes(c)){tab='compagnie';return jeu()}
  const L=S.lignes.filter(l=>l.c===c);if(L.length)return fLigne(L[0].k);
  const o=[...S.hubs].sort((a,b)=>dist(a,c)-dist(b,c))[0];fVille(o,c);
}
const coutL=p=>REGLES.ouverture+AVIONS[p.t].l*B.depot(S);
const avis=p=>!p?`<p class="pech">${TR(1024)}</p>`:p.net>0?`<div class="bon"><p>${TR(1015,AVIONS[p.t].nom,p.prix,eur(p.net))}</p><p class="s" style="margin-top:4px">${TR(1027,p.x?TR(1025):TR(1021,eur(AVIONS[p.t].l*B.depot(S))))}</p></div>`:`<p class="pech">${TR(1014,eur(-p.net))}</p>`;
const idee=(o,x)=>`<button class="dest" data-a="ville" data-v="${o}:${x.c}"><b>${nomV(x.c)}</b><b class="n plus">${TR(840,sg(x.net))}<span class="s d">${AVIONS[x.t].nom}</span></button>`;
// personne ne vole : on prévient avant de perdre un mois
let videOK='';
function fVide(){
  const I=S.lignes.length?[]:idees(S,S.hub),l=S.lignes[0],x=I[0];
  ouvrir(`${tete(TR(977))}<p>${TR(2162,eur(-calculMois(S).net))}</p>${x&&coutL(x)<=S.caisse?`<button class="go" data-a="lancerL" data-v="${S.hub}:${x.c}:${x.prix}:${x.t}" style="white-space:normal">${TR(2154,nomV(x.c))}</button>`:l?`<button class="go" data-a="ligne" data-v="${l.k}">${TR(2164,nomL(l))}</button>`:`<button class="go" data-a="dest">${TR(508)}</button>`}<button data-a="jouerQ">${TR(2163)}</button>`);
}
// Expansion : les meilleures lignes à ouvrir depuis tous les hubs, avion compris, en une fois
let expL=[],expT=0;
const coutN=L=>L.reduce((a,x,i)=>a+REGLES.ouverture+AVIONS[x.t].l*B.depot(Object.assign(Object.create(S),{avions:{length:S.avions.length+i}})),0); // le dépôt monte avec la flotte
async function fExpansion(){
  const n=++expT,id=S.pid;expL=[];ouvrir(`${tete(TR(2166))}<div id="exp"><p>${TR(2165)}</p></div>`);
  const C=[];for(const o of S.hubs){await new Promise(r=>setTimeout(r));if(n!==expT||!$('exp')||S?.pid!==id)return;
    const deja=new Set(S.lignes.flatMap(l=>[l.c,l.o])),V=bloc(()=>Object.keys(VILLES).filter(c=>!deja.has(c)&&!S.hubs.includes(c)).map(c=>[c,dist(o,c)]).filter(x=>x[1]>300&&x[1]<11000).map(([c,d])=>[c,potentiel(S,o,c)*Math.min(prixRef(d),420)]).sort((a,b)=>b[1]-a[1]).slice(0,14))();
    for(const[c]of V){await new Promise(r=>setTimeout(r));if(n!==expT||!$('exp')||S?.pid!==id)return;const m=meilleurs(S,{...nouvelleLigne(o,c),age:3},1,A=>A.neuf&&A.s>=40)[0];if(m&&m.net>0)C.push({o,c,...m,net:prudent(m.net)})}}
  C.sort((a,b)=>b.net-a.net);const vus=new Set();for(const x of C){if(vus.has(x.c))continue;vus.add(x.c);expL.push(x);if(expL.length>11)break}
  const r=S.caisse*.7;for(const x of expL){x.ok=1;if(coutN(expL.filter(y=>y.ok))>r)x.ok=0}expVue();
}
function expVue(){
  const e=$('exp');if(!e)return;const L=expL.filter(x=>x.ok),q=coutN(L);
  let g=0;if(L.length){const a=mures(S.lignes),f=[...a,...L.map(x=>({...nouvelleLigne(x.o,x.c),age:3,prix:x.prix}))];g=prudent(moyenne(S,f,[...S.avions,...L.map(x=>({t:x.t,l:cle(x.o,x.c),cab:'S',age:0,u:0}))],4)-moyenne(S,a,S.avions,4))}
  e.innerHTML=expL.length?`<p class="s d">${TR(2167)}</p>${expL.map((x,i)=>`<button class="dest" data-a="expC" data-v="${i}" aria-pressed="${!!x.ok}"><span><b>${x.ok?'✅':'⬜'} ${nomV(x.o)} – ${nomV(x.c)}</b><br><span class="s d">${AVIONS[x.t].nom} · ${eur(coutL(x))}</span></span><b class="n plus">${TR(840,sg(x.net))}</button>`).join('')}<div class="rg" style="margin-top:10px"><span>${TR(2168)}</span><b class="n ${cl(g)}">${TR(840,sg(g))}</div><button class="go" data-a="expGo" ${!L.length||q>S.caisse?'disabled':''}>${TR(2169,L.length,eur(q))}</button>${q>S.caisse?`<p class="pech s">${TR(2170)}</p>`:''}`:`<p>${TR(2171)}</p>`;
}
function fVille(o,c){
  vueF=null;const d=dist(o,c),ok=Object.keys(AVIONS).filter(t=>peut(t,o,c)),T={a:TR(642),s:TR(643),h:TR(644)},pj=ok.length?projet(S,o,c):null;
  ouvrir(`${tete(nomV(o)+' – '+nomV(c))+(ok.length&&S.caisse>=REGLES.ouverture?avis(pj):'')+ficheAero(c)}<p>${TR(645,nb(d),nomV(o),T[VILLES[c][4]],prixRef(d))}</p><p>${TR(646,nb(Math.round(potentiel(S,o,c)/100)*100),nomMois(S.mois))}</p>
  ${surLigne(o,c)}${evenements(S.mois)[c]?`<p class="pech s">${TR(648,esc(evenements(S.mois)[c].nom),Math.round((evenements(S.mois)[c].x-1)*100))}</p>`:''}
  <p class="s d">${ok.length?TR(649,pl(ok.length,TXT[549]),Object.keys(AVIONS).length):TR(650)}</p>${S.hubs.length>1?`<div class="fx">${S.hubs.filter(h=>h!==o&&!existe(h,c)).map(h=>`<button data-a="ville" data-v="${h}:${c}">${TR(651,nomV(h))}</button>`).join('')}</div>`:''}
  ${pj?.net>0&&(pj.x||coutL(pj)<=S.caisse)&&S.caisse>=REGLES.ouverture?`<button class="go" data-a="lancerL" data-v="${o}:${c}:${pj.prix}:${pj.t}${pj.x?':'+pj.x.id:''}" style="white-space:normal">${pj.x?TR(2172,AVIONS[pj.t].nom,eur(REGLES.ouverture)):TR(2173,AVIONS[pj.t].nom,eur(coutL(pj)))}</button>`:''}
  <button data-a="visiteV" data-v="${o}:${c}">${TR(2215)}</button>
  <button class="${pj?.net>0&&(pj.x||coutL(pj)<=S.caisse)?'':'go'}" data-a="ouvrirL" data-v="${o}:${c}:${pj?.net>0?pj.prix:prixRef(d)}" ${!ok.length||S.caisse<REGLES.ouverture?'disabled':''}>${pj?.net>0&&(pj.x||coutL(pj)<=S.caisse)?TR(2174):TR(2175)} (${eur(REGLES.ouverture)})</button>`);photo(VILLES[c][7].wiki);
}
const surLigne=(o,c)=>{const L=presentes(o,c);return`<p class="s">${L.length?TR(652,L.map(x=>esc(COMPAGNIES[x][0])).join(', ')):desservie(o,c)?TR(653):TR(654)} <span class="d">${RELEVE[1]===2014?TR(655):TR(656)}</span></p>`};
const lignesReelles=c=>{const cies=new Set();let n=0;for(const k in RESEAU)if(k.slice(0,3)===c||k.slice(3)===c){n++;RESEAU[k].forEach(x=>cies.add(x))}return[n,[...cies]]};
// ---------- fiches réelles : aéroports, avions, photos de Wikimedia Commons
const ligneF=(a,b)=>`<div class="rg s" style="padding-block:5px;border-top:1px solid var(--trait)"><span class="d">${a}</span><b class="n" style="white-space:normal;text-align:end">${b}</b></div>`;
function ficheAero(c){const i=VILLES[c][7];return`<div class="photo" id="photo" hidden></div><div><p><b>${esc(i.nom)}</b></p><p class="s d">${nomV(c)}, ${pays(c)}</p><div style="margin-top:8px">${ligneF('Codes',c+' · '+esc(i.icao))}${ligneF(TR(657),nb(i.alt)+' m')}${ligneF(TR(658),i.piste?TR(659,nb(i.piste),i.rev?'':TR(660)):TR(661))}${i.np?ligneF(TR(662),i.np):''}${(([n,L])=>n?ligneF(TR(663,RELEVE[1]),nb(n))+(L.length?ligneF(TR(664),L.length>4?nb(L.length):L.map(x=>esc(COMPAGNIES[x][0])).join(', ')):''):'')(lignesReelles(c))}</div></div>`}
const memPhoto={};
async function photo(titre){
  if(!titre||!navigator.onLine)return;const api=async p=>(await fetch('https://en.wikipedia.org/w/api.php?origin=*&format=json&formatversion=2&action=query&redirects=1&'+new URLSearchParams(p))).json();
  try{
    const f=memPhoto[titre]??=(async()=>{for(const t of[titre,titre.replace(/[- ][^- ]*$/,'')]){const p=(await api({prop:'pageimages',piprop:'name',titles:t})).query.pages[0];if(p.missing||!p.pageimage||/\.(svg|png|gif)$/i.test(p.pageimage))continue;
      const i=(await api({prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:640,titles:'File:'+p.pageimage})).query.pages[0].imageinfo[0],m=i.extmetadata||{},txt=x=>new DOMParser().parseFromString(x?.value||'','text/html').body.textContent.trim().slice(0,60);
      return{src:i.thumburl,page:i.descriptionurl,titre:p.title,par:txt(m.Artist),lic:txt(m.LicenseShortName)}}return null})();
    const x=await f,b=$('photo');if(!x||!b||b.dataset.t&&b.dataset.t!==titre||!/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(x.src))return;
    const im=new Image();im.alt=TR(665,x.titre);im.onload=()=>{b.replaceChildren(im,leg);b.hidden=false};
    const leg=document.createElement('a');leg.href=x.page;leg.target='_blank';leg.rel='noopener';leg.className='s';leg.textContent=x.titre+(x.par?` ${TR(666,x.par)}`:'')+(x.lic?' · '+x.lic:'')+' · Wikimedia Commons';im.src=x.src;
  }catch{memPhoto[titre]=undefined}
}
const WIKI=n=>({'Superjet 100':'Sukhoi Superjet 100','Breguet 763 Deux-Ponts':'Breguet Deux-Ponts','Aérospatiale N 262 Frégate':'Nord 262','Sud-Est SE.161 Languedoc':'SNCASE Languedoc','De Havilland Twin Otter Classic 300-G':'De Havilland Canada DHC-6 Twin Otter','Hindustan HAL-748':'Hawker Siddeley HS 748','Short SC.7 Skyvan':'Short SC.7 Skyvan','De Havilland Trident 1E':'Hawker Siddeley Trident','Handley Page Jetstream 1':'Handley Page Jetstream','PZL M28 Skytruck':'PZL M28 Skytruck','IAI Arava':'IAI Arava','Tupolev Tu-134A':'Tupolev Tu-134'})[n]||n.replace('Iliouchine','Ilyushin').replace(/^De Havilland (Dash|DHC)/,'De Havilland Canada $1').replace(/ TriStar$/,' TriStar').replace(/^Lockheed L-1011.*/,'Lockheed L-1011 TriStar').replace(/^BAC One-Eleven.*/,'BAC One-Eleven').replace(/^Tupolev Tu-154.*/,'Tupolev Tu-154').replace(/^Sud Aviation Caravelle.*/,'Sud Aviation Caravelle').replace(/^McDonnell Douglas MD-8\d$/,'McDonnell Douglas MD-80').replace(/^Hawker Siddeley Trident.*/,'Hawker Siddeley Trident').replace(/^Vickers Viscount.*/,'Vickers Viscount').replace(/^De Havilland Comet.*/,'De Havilland Comet').replace(/^Bombardier CRJ[12]00/,'Bombardier CRJ100/200').replace(/^Bombardier CRJ(?!100\/)(\d+)/,'Bombardier CRJ700 series').replace(/^Fokker F28.*/,'Fokker F28 Fellowship').replace(/^Fokker F27.*/,'Fokker F27 Friendship');
function boutonsAchat(t){const A=AVIONS[t],b=(m,n,k)=>`<button data-a="acquerir" data-v="${t}:${m}" ${S.caisse<A.l*k||verrou('avion',t)||interdit(S,t)?'disabled':''}>${n}<br><span class="s n">${eur(A.l*k)}</span></button>`;
  return`<div class="tri">${b('loc',TR(667),B.depot(S))}${b('occ',TR(668),REGLES.occasion)}${A.neuf?b('neuf',TR(669),REGLES.neuf):`<span class="s d" style="align-self:center;text-align:center">${TR(670)}</span>`}</div>`}
const MOT={h:TR(671),H:TR(672),m:TR(673),n:TR(674),j:TR(675),r:TR(676),t:TR(677),q:TR(678),Q:TR(679),p:TR(678),c:TR(680)};
function utile(t){
  const L=S.lignes.filter(l=>peut(t,l.o,l.c));if(!S.lignes.length)return'';
  if(!L.length)return`<p class="pech">${TR(1019,eur(AVIONS[t].l))}</p>`;
  const G=apports(S,{t,cab:'S',age:0,u:0},L),m=L.map((l,i)=>({l,g:G[i]})).sort((a,b)=>b.g-a.g)[0];
  return m.g>0?`<p class="bon">${TR(1022,nomL(m.l),sg(m.g))}</p>`:`<p class="pech">${TR(1013,sg(m.g))}</p>`;
}
function fModele(t){
  vueF=null;const A=AVIONS[t],m=x=>nb(x,1)+' m';
  ouvrir(`${tete(A.nom)}<div class="photo" id="photo" hidden></div>${avionSVG(t,S,S.nom)}<div>${ligneF(A.y>2026?TR(682):TR(683),A.y)}${ligneF(TR(684),MOT[A.k])}${ligneF(TR(685),A.s)}${ligneF(TR(686),nb(A.r)+' km')}${ligneF(TR(687),nb(A.vr)+' km/h')}${ligneF(TR(688,A.fs?'':` ${TR(689)}`),TR(690,nb(A.f,1)))}${ligneF(TR(691),m(A.L))}${ligneF(TR(692),m(A.E))}${ligneF(TR(693),m(A.H))}${ligneF(TR(694),nb(A.p)+' m')}${ligneF(TR(551),TR(695,eur(A.l)))}</div>${utile(t)}${boutonsAchat(t)}${A.y<1980?`<p class="s">${TR(696)}</p>`:''}<p class="s d">${TR(681,A.ve?TR(697):TR(698))}</p>`);
  photo(WIKI(A.nom));
}
let repere={};
function fLigne(k,haut=true){
  const l=ligne(S,k);if(!l)return dlg.open&&dlg.close();if(!dlg.open||repere.k!==k){const r=calculLigne(S,l);repere={k,net:r.places?r.net:null}}vueF=k;const d=dist(l.o,l.c),ref=prixRef(d),av=avionsDe(S,k),li=libres().filter(x=>peut(x.t,l.o,l.c)),loin=libres().length-li.length,c=S.conc[k];
  ouvrir(`${tete(nomL(l))+(c?`<p class="pech">${TR(705,COMPAGNIES[c.r][0],nb(Math.round(ref*c.p)))}</p>`:'')}<div id="est"></div>${av.length&&calculLigne(S,l).net<0?`<p class="pech" id="aide">${causeL(S,l)}</p>`:''}${(p=>p?`<button class="go" data-a="atLigne">${TR(1773,sg(p.g))}<span class="s" style="font-weight:400">${txtP(l,p)}</span></button>`:'')(planL(S,l))}${surLigne(l.o,l.c)}<div><label for="prix" class="rg">${TR(699)}<span class="n" id="pv" style="font-size:24px;font-weight:700"></span></label><input type="range" id="prix" min="${Math.round(ref*.5)}" max="${ref*2}" value="${l.prix}"><div class="rg"><p class="s d">${TR(700,ref)}</p>${a(S,'tarif')&&av.length?`<button data-a="conseil">${TR(706)}</button>`:''}</div></div>
  <div><label for="vols" class="rg">${TR(701)}<span class="n" id="vv"></span></label><input type="range" id="vols" min="20" max="100" step="5" value="${Math.round(l.f*100)}"></div>
  ${av.length?maitrise(l):''}<div id="det"></div>
  <div>${TR(702,av.map(x=>`<div class="rg" style="padding-top:8px"><span>${nomA(x)}<br><span class="s d">${TR(707,sieges(x),heures(duree(d,x.t)))}</span></span><button data-a="retirer" data-v="${x.id}">${TR(708)}</button></div>`).join('')||`<p class="s d">${TR(709)}</p>`)}</div>
  ${li.length?`<div>${TR(710,li.map(x=>`<div class="rg" style="padding-top:8px"><span>${nomA(x)}<br><span class="s d">${TR(711,sieges(x))}</span></span><button class="go" data-a="mettre" data-v="${x.id}">${TR(712)}</button></div>`).join(''))}</div>`:`<div><p class="s d">${loin?TR(714):TR(715)}</p><button data-a="onglet" data-v="flotte" style="margin-top:6px">${TR(713)}</button></div>`}
  <div>${TR(703,(M=>meilleurs(S,l,6).map(m=>({t:m.t,net:apports(S,{t:m.t,cab:'S',age:0,u:0},[l],M)[0]})))({}).sort((x,y)=>y.net-x.net).slice(0,4).filter(m=>m.net>0||!av.length).map(m=>`<div class="rg" style="padding-top:8px"><span>${AVIONS[m.t].nom}<br><span class="s d">${TR(716,AVIONS[m.t].s)} <span class="${cl(m.net)}">${TR(717,sg(m.net))}</span> ${TR(718)}</span></span><button data-a="louerici" data-v="${m.t}" ${verrou('avion',m.t)?'disabled':''}>${TR(719)}<span class="s n">${eur(AVIONS[m.t].l*B.depot(S))}</span></button></div>`).join('')||`<p class="s d">${av.length?TR(1185):TR(720)}</p>`)}</div>
  ${dirA(S,'tarif')||dirA(S,'vols')?`<div class="bloc" style="margin:0"><p class="s">${l.moi?TR(1178):TR(1177)}</p><button data-a="main" style="margin-top:8px;background:var(--bg)">${l.moi?TR(1159):TR(1157)}</button></div>`:''}
  ${inaugOK(l)?`<div class="bloc" style="margin:0"><p>${TR(2472)}</p><p class="s d">${TR(2477,nomV(l.c))}</p><button class="go" data-a="inaug" data-v="${k}" style="width:100%;margin-top:8px">${TR(2470)}</button></div>`:''}<div class="fx">${av.length?`<button data-a="pilLigne" data-v="${k}">${TR(2221)}</button>`:''}<button data-a="visiteK" data-v="${k}">${TR(2220,nomV(l.c))}</button></div>
  <div class="fx"><button data-a="pub" ${l.pub||S.caisse<coutPub(S,l)?'disabled':''}>${l.pub?TR(721,l.pub):TR(722,l.age>24?TR(723):TR(724),eur(coutPub(S,l)))}</button><button data-a="fermerL">${TR(704)}</button></div>`,haut);estime();
}
function estime(){
  const l=ligne(S,vueF);if(!l||!$('est'))return;const r=calculLigne(S,l);$('pv').textContent=nb(l.prix)+' €';if($('aide'))$('aide').hidden=r.net>=0;$('vv').textContent=r.places?TR(725,nb(r.rot)):Math.round(l.f*100)+' %';
  $('est').innerHTML=r.places?`<div class="rg"><span>${TR(726)}</span><b class="n ${cl(r.net)}" style="font-size:28px">${sg(r.net)}</b></div>${barreL(r)}<div class="rg s d"><span>${TR(727,nb(r.pax),nb(r.places))}</span><b class="n">${pct(r.taux)}</b></div>${r.dem>r.places*1.05?`<p class="s">${TR(728,nb(Math.round((r.dem-r.places*.97)/100)*100))}</p>`:''}${repere.net!=null&&Math.abs(r.net-repere.net)>=1e3?`<p class="${r.net>repere.net?'bon':'pech'}" style="margin-top:8px">${TR(1020,sg(repere.net),sg(r.net))}</p>`:''}`:`<p>${TR(729)}</p>`;
  $('det').innerHTML=r.places?TR(1010,[['rec',TR(614)],['fret',TR(255)],...COUTS].filter(([k])=>r[k]).map(([k,n])=>`<div class="rg s" style="padding-block:4px"><span>${n}</span><b class="n">${iso((['rec','fret'].includes(k)?'+':'−')+eur(r[k]))}</b></div>`).join('')):'';
}
function fAvion(id,haut=true){
  const x=S.avions.find(y=>y.id==id);if(!x)return;vueF=null;const A=AVIONS[x.t],L=S.lignes.filter(l=>peut(x.t,l.o,l.c)||l.k===x.l);
  if(x.vs){const o=S.x.vs?.c.find(c=>c.id===x.vs),lv=!o&&S.x.lv?.find(c=>'L'+c.r===x.vs);if(lv)return ouvrir(`${tete(nomA(x))+avionSVG(x.t,S,S.nom)}<p>${TR(1629,nomV(lv.r.slice(0,3)),nomV(lv.r.slice(3)),lv.n)}</p>`);return ouvrir(`${tete(nomA(x))+avionSVG(x.t,S,S.nom)}<p>${TR(1435,o?nomV(o.c):'',o?o.n:1)}</p>`,haut)}
  ouvrir(`${tete(nomA(x))+avionSVG(x.t,S,S.nom)}<p>${TR(730,x.achat?TR(735,eur(cote(x))):TR(736,eur(A.l)),x.age<12?TR(737):pl(Math.floor(x.age/12),TXT[738]),x.u)}</p>
  <label>${TR(731)}<select id="a-l" data-id="${x.id}" style="margin-top:6px"><option value="">${TR(732)}</option>${L.map(l=>`<option value="${l.k}" ${l.k===x.l?'selected':''}>${nomL(l)}</option>`).join('')}</select></label>
  <div>${TR(733)}<p class="s d">${x.neuf?TR(739):TR(740,eur(A.l))}</p><div class="opt" style="margin-top:8px">${Object.entries(CABINES).map(([k,c])=>`<button data-a="cabine" data-v="${x.id}:${k}" aria-pressed="${x.cab===k}" ${!x.neuf&&S.caisse<A.l&&x.cab!==k?'disabled':''}>${TR(741,c.nom,Math.round(A.s*c.s))}<span class="s d">${c.txt}</span></button>`).join('')}</div></div>
  <div class="fx"><button data-a="dest">${TR(734)}</button>${x.neuf?'':`<button data-a="reviser" data-v="${x.id}" ${x.u<6||S.caisse<A.l*1.5?'disabled':''}>${TR(742,eur(A.l*REGLES.revision))}</button>`}<button data-a="rendre" data-v="${x.id}">${x.neuf?TR(743):x.achat?TR(744):TR(745)}</button></div>`,haut);
}
function fChoix(){
  const x=S.choix;if(!x)return;vueF=null;
  if(x.id==='contrat')return ouvrir(`${tete(TR(748))}<p>${TR(746,nomV(x.c),nb(x.but),x.n)}</p><p>${TR(747,eur(x.m))}</p><button class="go" data-a="decider" data-v="0">${TR(179)}</button><button data-a="decider" data-v="1">${TR(158)}</button>`);
  if(x.id==='annee'){const rec=S.hist.slice(-12).reduce((a,h)=>a+h.rec,0)/12;return ouvrir(`${tete(TR(750,2027+Math.floor(S.mois/12)))}<p>${TR(749,nb(parAn(S)))}</p>${ETAN.map(([n,e,q],i)=>`<button data-a="decider" data-v="${i}" style="text-align:start;font-weight:400"><span class="rg"><b>${n}</b><b>${et(e)}</b></span>${TR(751,nb(x.b[i]))}<span class="s d">${TR(752,eur(rec*q),i?` ${TR(753,4*i)}`:` ${TR(754)}`)}</span></button>`).join('')}`)}
  if(x.id==='crise'){const C=CRISES[x.c];return ouvrir(`${tete(C.nom)}<p>${C.txt}</p><p class="s d">${TR(755,eur(S.caisse),et(4))}</p>${REPONSES.map(([n,t,q],i)=>`<button data-a="decider" data-v="${i}" ${q&&S.caisse<x.m*q?'disabled':''} style="text-align:start;font-weight:400"><span class="rg"><b>${n}</b><b class="n">${q?eur(x.m*q):TR(757)}</b></span><span class="s d">${t}</span></button>`).join('')}<p class="s d">${TR(756)}</p>`)}
  const D=DECISIONS[x.id];ouvrir(`${tete(D[0])}<p>${D[1]}</p><p class="s d">${TR(758,eur(x.m))}</p>${D[2].map((o,i)=>`<button class="${i?'':'go'}" data-a="decider" data-v="${i}">${o[0]}</button>`).join('')}`);
}
const finBloc=()=>`<div class="bloc" style="margin:0"><h2>${TR(759)}</h2><p style="margin-top:8px">${TR(769,eur(-REGLES.decouvert),S.mois)}</p>${peutSauver(S)?`<p style="margin-top:8px">${TR(1213)}</p><ul style="margin:8px 0;padding-inline-start:20px"><li>${TR(1214)}</li><li>${TR(1215)}</li><li>${TR(1216)}</li><li>${TR(1217)}</li></ul><button class="go" data-a="sauver" style="width:100%">${TR(1218)}</button>`:`<p style="margin-top:8px">${enDefi(S)?TR(1219):TR(1220)}</p>`}</div>`;
function fRapport(R){
  vueF=null;const r=R.at(-1);if(!r)return ouvrir(`${tete(TR(759))+finBloc()}<button class="go" data-a="accueil">${TR(602)}</button>`);
  const tot=R.reduce((x,y)=>x+y.net,0),px=R.reduce((x,y)=>x+y.pax,0),A=r.lignes.filter(l=>l.places&&ligne(S,l.k)).sort((x,y)=>y.net-x.net),mx=Math.max(1,...A.map(l=>Math.abs(l.net))),msg=R.flatMap(x=>x.msg||[]);
  ouvrir(`${tete(cap(R.length>1?TR(761,nomMois(R[0].m),nomMois(r.m,1)):nomMois(r.m,1)))}<div><p class="gros n ${cl(tot)}">${sg(tot)}</p><p class="d">${TR(760,nb(px),eur(S.caisse))}</p></div>${S.fin?finBloc()+(C=>C.length?causes(C.slice(0,3),TR(1224)).replace(/<button[\s\S]*?<\/button>/g,''):'')(diagnostic(S,r)):''}${tot<0&&danger()?`<p class="pech">${danger()}</p>`:''}${tot<0&&!S.fin?`${(C=>C.length?causes(C.slice(0,2)):'')(diagnostic(S,r.net<0?undefined:r))}<button data-a="pourquoi">${TR(1009)}</button>`:''}${msg.map(m=>`<p class="pech"><b>${m[0]} :</b> ${m[1]}${m[2]>0?` ${TR(762,eur(m[2]))}`:m[2]<0?` ${TR(1630,eur(-m[2]))}`:''}</p>`).join('')}${S.x.defi?.id==='jour'&&S.x.defi.f===S.mois&&!S.fin?`<div class="bloc" style="margin:0;text-align:center">${TR(763,dateJ(S.x.defi.j))}<p class="gros n" style="margin-block:8px">${eur(S.x.defi.s)}</p><button class="go" data-a="partager" style="width:100%">${TR(764)}</button>${EN_LIGNE?`<button data-a="publier" data-v="${tabJ(S.x.defi.j)}" style="width:100%;margin-top:8px;background:var(--bg)">${TR(765)}</button>`:''}<p class="s" id="pmsg" role="status"></p></div>`:''}${A.length?`<div>${A.slice(0,8).map(l=>`<div style="padding-block:5px"><div class="rg"><span>${S.hubs.length>1?nomL(ligne(S,l.k)):nomV(ligne(S,l.k).c)} <span class="s d">· ${pct(l.taux)}</span></span><b class="n ${cl(l.net)}">${sg(l.net)}</b></div><div class="jauge"><i class="${l.net<0?'bas':''}" style="width:${Math.abs(l.net)/mx*100}%"></i></div></div>`).join('')}${A.length>8?`<p class="s d">${TR(766,pl(A.length-8,TXT[767]))}</p>`:''}</div>`:`<p>${TR(768)}</p>`}${S.fin?`<button data-a="accueil">${TR(602)}</button>`
   :(S.info?`<p class="s">${TR(770,nomMois(S.mois),esc(S.info.t),esc(S.info.d))}</p>`:'')+(S.caisse<0?`<p class="moins">${TR(771,eur(-REGLES.decouvert))}</p>`:'')+`<button class="go" data-a="${S.choix?'choix':'fermer'}">${S.choix?TR(772):TR(773,nomMois(S.mois))}</button>`}`);
}
function fDeco(haut=true){
  vueF=null;const co=k=>TEINTES.map((t,i)=>`<button data-a="decor" data-v="${k}:${i}" aria-label="${t[0]}" aria-pressed="${S[k]===i}" style="background:${t[1]}"></button>`).join('');
  ouvrir(`${tete(TR(1192))}<div class="coller">${avionSVG('A21N',S,S.nom)}</div><h3>${TR(1199)}</h3><div class="livs">${LIVREES.map((n,i)=>`<button data-a="decor" data-v="liv:${i}" aria-pressed="${(S.liv|0)===i}">${avionSVG('A320',{...S,liv:i},'',0)}<span class="s">${n}</span></button>`).join('')}</div><h3>${TR(964)}</h3><div class="motifs">${MOTIFS.map((m,i)=>`<button data-a="decor" data-v="motif:${i}" aria-label="${m}" aria-pressed="${S.motif===i}"><svg viewBox="-20 -18 40 36" width="46" height="42"><path d="M-18 17L-2-17H16L10 17Z" fill="${TEINTES[S.teinte][1]}"/>${motif(i,S.teinte===S.teinte2?'#fff':TEINTES[S.teinte2][1])}</svg></button>`).join('')}</div><h3>${TR(962)}</h3><div class="teintes">${co('teinte')}</div><h3>${TR(963)}</h3><div class="teintes">${co('teinte2')}</div><button class="go" data-a="fermer">${TR(1206)}</button>`,haut);
}
const horsC=TR(1188);
function fBoutique(){
  vueF=null;const ok=Caisse.prete(),jj=enDefiJour(S);
  ouvrir(`${tete(TR(582))+(ok?'':`<p class="pech">${TR(775)}</p>`)
  +[...ARTICLES].sort((a,b)=>!!b.unique-!!a.unique).map(x=>{const eu=x.unique&&Droits.a(x.id),non=jj&&avantage(x);return`<div style="border-top:1px solid var(--trait);padding-block:12px"><div class="rg"><h3>${x.nom}</h3><b class="n">${eu?TR(776):Caisse.prix(x)}</b></div><p class="s">${x.txt}</p>${x.unique?`<div class="livs" style="margin-top:8px">${[2,4,5,6].map(i=>`<div>${avionSVG('A320',{...S,liv:i,motif:7+i},'',0)}<span class="s d">${LIVREES[i]}</span></div>`).join('')}</div>`:''}${avantage(x)?`<p class="s d">${non?TR(1202):TR(1189)}</p>`:''}${eu?'':`<button data-a="achat" data-v="${x.id}" ${ok&&!non?'':'disabled'} style="margin-top:8px">${ok?TR(777,Caisse.prix(x)):TR(778)}</button>`}</div>`}).join('')}<p class="s d">${TR(774)}</p>`);
}
function fChoixAvion(x){
  ouvrir(`${tete(TR(780))}<p class="s d">${TR(779)}</p>${Object.entries(AVIONS).filter(([t,a])=>x.choix(a)&&!interdit(S,t)).sort((a,b)=>b[1].s-a[1].s).map(([t,a])=>`<button class="dest" data-a="achatM" data-v="${x.id}:${t}"><b>${a.nom}</b><span class="n">${TR(711,a.s)}</span><span class="s d">${TR(781,nb(a.r))}</span></button>`).join('')}`);
}
async function payer(id,modele){
  const xa=ARTICLES.find(a=>a.id===id);if(!Caisse.prete()||!xa||avantage(xa)&&enDefiJour(S))return;const m=S;let r;try{r=await window.AchatsAndroid.acheter(id)}catch{}
  if(!r?.ok)return ouvrir(`${tete(TR(784))}<p>${TR(782)}</p><button data-a="boutique">${TR(783)}</button>`);
  const t=livrer(m,id,modele);noter(m,TR(785,t));S=m;fini();await r.fini?.();ouvrir(`${tete(TR(787))}<p>${t}</p><button class="go" data-a="fermer">${TR(786)}</button>`);
}
// Sons fabriqués par le téléphone, sans fichier : souffle du décollage et carillon d'aéroport
function son(k){
  if(!sonsOn)return;try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const t=ac.currentTime,g=ac.createGain();g.connect(ac.destination);
    if(k==='vol'){const n=ac.sampleRate*1.3|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=b;f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(180,t);f.frequency.exponentialRampToValueAtTime(1100,t+.8);f.frequency.exponentialRampToValueAtTime(350,t+1.3);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.5);g.gain.exponentialRampToValueAtTime(.0001,t+1.3);s.connect(f).connect(g);s.start(t);navigator.vibrate?.(12);return}
    g.gain.value=.11;({ding:[659,523],fete:[523,659,784,1047],bas:[330,262]})[k].forEach((h,i)=>{const o=ac.createOscillator(),e=ac.createGain(),a=t+i*(k==='fete'?.14:.28);o.type='sine';o.frequency.value=h;e.gain.setValueAtTime(.0001,a);e.gain.exponentialRampToValueAtTime(1,a+.02);e.gain.exponentialRampToValueAtTime(.0001,a+.9);o.connect(e).connect(g);o.start(a);o.stop(a+1)});if(k==='fete')navigator.vibrate?.([20,60,20])}catch{}
}
function fete(R){
  const grand=R.some(r=>(r.msg||[]).some(m=>m[3]));
  son(grand?'fete':S.fin||R.reduce((x,r)=>x+r.net,0)<0?'bas':'ding');
  if(grand)confettis();
}
function confettis(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const c=document.createElement('div');c.className='conf';c.setAttribute('aria-hidden','true');const C=['#e0a100','#cf3314','#6fdcc4','#8fd0ff',TEINTES[(S?.teinte??0)][1]];
  c.innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${C[i%5]};animation-delay:${(Math.random()*.5).toFixed(2)}s;--x:${(Math.random()*120-60).toFixed()}px;--r:${(Math.random()*900).toFixed()}deg"></i>`).join('');(dlg.open?dlg:document.body).append(c);setTimeout(()=>c.remove(),2800);
}
const envol=fini=>tab==='carte'?mapJeu.accelerer(1200,fini):fini();

// ================= missions, talents, album, développement
// menu en grille : tout se voit d'un coup, un point signale ce qui attend
const menu=(a,v,L,pt={})=>`<div class="menu">${L.map(([k,n])=>`<button data-a="${a}" data-v="${k}" aria-pressed="${v===k}">${n}${pt[k]?`<i class="pt" role="img" aria-label="${TR(2078)}"></i>`:''}</button>`).join('')}</div>`;
const puces=(a,v,L)=>`<div class="puces" style="margin-bottom:8px">${L.map(([k,n])=>`<button data-a="${a}" data-v="${k}" aria-pressed="${v===k}">${n}</button>`).join('')}</div>`;
const ET='<svg class="et" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.600 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8Z"/></svg>';
const et=n=>`<span class="n">${ET}${n}<span class="sr"> ★${''}</span></span>`;
const aDepenser=()=>chapFini(S)||S.x.et>=Math.min(prixRen(S),...Object.keys(TALENTS).filter(k=>!tal(S,k)).map(k=>TALENTS[k].e));
const jauge=(v,b,c='')=>`<div class="jauge ${c}"><i style="width:${Math.max(0,Math.min(100,v/b*100))}%"></i></div>`;
function vMissions(){
  const x=S.x,P=menu('voletM',sousM,[['mis',TR(788)],['ere',TR(1631)],['def',TR(875)],['ctl',TR(1632)],['vs',TR(1633)],['tal',TR(789)],['alb',TR(354)],['tro',TR(1340)],['obj',TR(790)]],{mis:chapFini(S),ere:S.x.er&&!ere(S)&&rang(S)>=RANGE,def:S.x.ec&&!S.x.ec.c,ctl:S.x.ct?.L.length&&!S.x.ct.L.some(y=>y.q.some(q=>q)),tal:S.x.et>=Math.min(1e9,...Object.keys(TALENTS).filter(k=>!tal(S,k)).map(k=>TALENTS[k].e))});
  const T=`<div class="rg" style="margin-bottom:12px"><h2>${{mis:TR(492),ere:TR(1631),def:TR(875),ctl:TR(1586),vs:TR(1633),tal:TR(789),alb:TR(791),tro:TR(1340),obj:TR(790)}[sousM]}</h2><b style="font-size:20px">${et(x.et)}</b></div>`;
  return P+T+({mis:vMis,ere:vEre,def:vDef,ctl:vCtl,vs:vVols,tal:vTal,alb:vAlb,tro:vTro,obj:vObj})[sousM]();
}
function vMis(){
  const x=S.x,d=x.defi,D=d&&d.id!=='jour'&&DEFIS[d.id],cr=x.cr&&CRISES[x.cr.id],an=x.an;let h='';
  if(cr)h+=`<div class="pech" style="margin-bottom:12px"><b>${cr.nom}</b><p class="s">${TR(792,cr.txt,x.cr.i+1,cr.ph.length,bas(REPONSES[x.cr.o][0]))}</p></div>`;
  if(D){const v=D.val(S),q=D.ds.findIndex(n=>S.mois<n);h+=`<div class="bloc" style="margin-top:0">${TR(793,D.nom)}<p class="s">${D.txt}</p>${jauge(d.f?1:v,d.f?1:D.but,'cl')}<p class="s d">${d.f?TR(794,d.f,d.m>=0?TR(795,bas(MEDAILLES[d.m])):''):`${D.eur?TR(796,eur(v),eur(D.but)):TR(796,nb(Math.max(0,v))+(d.id==='dette'?` ${TR(797)}`:''),nb(D.but))} · ${q<0?TR(798):TR(799,bas(MEDAILLES[q]),D.ds[q]-S.mois)}`}</p></div>`}
  if(d?.id==='jour')h+=`<div class="bloc" style="margin-top:0">${TR(763,dateJ(d.j))}<p class="s">${DEFIS.jour.txt}</p>${jauge(d.f||S.mois,DUREEJ,'cl')}<p class="s d">${d.f?TR(800,eur(d.s)):TR(801,eur(valeur(S)),DUREEJ-S.mois)}</p>${d.f?`<button data-a="partager" style="margin-top:8px">${TR(764)}</button>`:''}</div>`;
  if(an)h+=`<div class="bloc" style="margin-top:0">${TR(802,bas(ETAN[an.i][0]),jauge(an.fait,an.but,'cl'))}<p class="s d">${TR(803,nb(an.fait),nb(an.but),an.n,et(ETAN[an.i][1]))}</p></div>`;
  if(S.contrat)h+=`<div class="bloc" style="margin-top:0">${TR(521,nomV(S.contrat.c),suivi(S.contrat))}</div>`;
  const enD=D&&!d.f;h=(enD||d?.id==='jour'&&!d.f?'':vChap()+vSem()+vEv())+h+(enD?vChap():'')+(d?.id==='jour'&&!d.f?'':vRivale());
  const F=(m,v)=>m.t==='loin'||MISSIONS[m.t].eur?eurF(v):nb(v);
  h+=x.mis.map((m,i)=>{const M=MISSIONS[m.t];return`<div class="li"><div class="rg"><h3>${M.nom(m)}</h3><b>${et(m.e)}</b></div><p class="s" style="margin-top:4px">${M.txt(m)}</p>${jauge(m.fait,m.but)}<div class="rg s d"><span>${TR(804,m.but>1?`${TR(805,F(m,Math.max(0,m.fait)),F(m,m.but))} `:'',m.n,eur(m.m))}</span>${x.ch===S.mois?'':`<button data-a="changer" data-v="${i}" class="s" style="flex:none">${TR(806)}</button>`}</div></div>`}).join('')
    ||`<p>${S.hist.length<2?TR(807):TR(808)}</p>`;
  return `${h}<p class="s d" style="margin-top:14px">${TR(809)}</p>`;
}
const vTal=()=>`<p class="s d">${TR(810)}</p><div class="gr">${Object.entries(TALENTS).map(([k,x])=>`<div><div class="rg"><h3>${x.nom}</h3>${tal(S,k)?`<b class="plus s">${TR(814)}`:''}</div><p class="s">${x.txt}</p>${tal(S,k)?'':`<button data-a="talent" data-v="${k}" ${S.x.et<x.e?'disabled':''}>${TR(815,et(x.e))}</button>`}</div>`).join('')}<div><div class="rg"><h3>${TR(811)}</h3>${S.x.ren?`<b class="plus s">${TR(816,S.x.ren)}`:''}</div><p class="s">${TR(812)}</p><button data-a="renom" ${S.x.et<prixRen(S)?'disabled':''}>${TR(813,et(prixRen(S)))}</button></div></div>`;
function vAlb(){
  const x=S.x,TP=new Set(Object.values(VILLES).map(v=>v[6])).size,l=(k,t,n,tot,s)=>`<div class="li"><button class="lg" data-a="album" data-v="${k}"><span class="rg"><h3>${t}</h3><b class="n">${TR(2079,n,tot)}</span>${jauge(n,tot)}<span class="s d">${TR(817,s)}</span></button></div>`;
  const suiv=k=>{const p=PALIERS[k].find(([q])=>x[k].length<q);return p?TR(818,p[0],et(p[1])):TR(819)};
  return`<p class="s d">${TR(820)}</p>${l('pays',TR(821),x.pays.length,TP,suiv('pays'))}${l('mod',TR(822),x.mod.length,Object.keys(AVIONS).length,suiv('mod'))}${l('lieux',TR(823),x.lieux.length,LIEUX().length,TR(824))}<div class="li"><h3>${TR(1175)}</h3>${x.sou.length?`<p style="font-size:34px;line-height:1.3">${x.sou.map(k=>{const e=EVENTS.find(e=>k.startsWith(e.k));return e?`<span role="img" aria-label="${e.nom}">${e.ico}</span>`:''}).join(' ')}</p>`:`<p class="s d">${TR(1174)}</p>`}</div>`;
}
const vObj=()=>`<div class="sec"><h2>${TR(790)}</h2><p class="s d">${TR(825,S.obj.length,OBJECTIFS.length)}</p><ul class="obj">${[...OBJECTIFS].sort((a,b)=>S.obj.includes(a[0])-S.obj.includes(b[0])).map(o=>{const k=S.obj.includes(o[0]);return`<li><svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke="${k?'var(--plus)':'var(--trait)'}" role="img" aria-label="${k?TR(826):TR(827)}">${k?'<path d="M4 12l5 5L20 6"/>':'<circle cx="12" cy="12" r="9"/>'}</svg><span class="${k?'d':''}" style="flex:1">${o[1]}</span><span class="s n d">${eur(o[3])}</span></li>`}).join('')}</ul></div>`;
const vTro=()=>`<div><p class="s d">${TR(1341,totT(S),Object.keys(TROPHEES).length*5)}</p>${Object.entries(TROPHEES).map(([k,L])=>{const n=nivT(S,k),b=L[Math.min(4,n)],v=valT(S,k),eu=BUTS[k]?.[2];return`<div class="li"><div class="rg"><h3 style="font-size:1rem">${nomT(k,b)}</h3><span class="tro" role="img" aria-label="${n?RANGST[n-1]:TR(827)}">${RANGST.map((_,i)=>`<i class="${i<n?'t'+i:''}"></i>`).join('')}</span></div>${n>4?`<b class="plus s">${TR(851)}`:jauge(v,b)+`<p class="rg s d"><span>${RANGST[n]}</span><span class="n">${eu?eur(v):nb(Math.floor(v))} · ${et(ETT[n])}</span></p>`}</div>`}).join('')}</div>`;
function vSem(){
  const w=semaineS(S);if(!w)return'';const f=lundi();f.setDate(f.getDate()+6);
  return`<div class="bloc" style="margin-top:0"><div class="rg"><p class="s d">${TR(1342,dateF(f))}</p><b>${et(8)}</b></div><h3>${TR(1343)}</h3>${w.k.map((k,i)=>{const ok=w.r>>i&1;return`<div style="padding-block:5px"><div class="rg s"><span>${ok?'<b class="plus">✓</b> ':''}${SEM[k][0].replace('{0}',nb(w.b[i]))}</span>${ok?'':`<b class="n">${nb(w.f[i])}</b>`}</div>${ok?'':jauge(w.f[i],w.b[i],'cl')}</div>`}).join('')}<p class="s d" style="margin-top:6px">${w.r===7?TR(1344):TR(1345)}</p></div>`;
}
const vRivale=()=>{const r=S.hist.length>2&&rivale(S);return r?`<div class="bloc">${TR(1036,esc(r.nom),jauge(r.fait,r.but,'cl'))}<p class="s d">${TR(1141,nb(r.fait),nb(r.but),r.p)}</p></div>`:''};
// petites barres d'un prix, mois par mois ; la ligne marque la normale (100)
const barresP=(L,mx)=>`<div class="prix" role="img" aria-label="${L.map(v=>v+'\u00a0%').join(', ')}"><u style="bottom:${100/mx*100}%"></u>${L.map((v,i)=>`<i style="height:${Math.min(100,v/mx*100)}%" class="${v>=100?'h':''}${i===L.length-1?' z':''}"></i>`).join('')}</div>`;
let hubA=null;
function vAutreHub(){
  const L=S.hubs.filter(h=>h!==S.hub);if(!L.length)return`<div class="sec"><h2>${TR(1437)}</h2><p class="s d">${TR(1438)}</p></div>`;
  if(!L.includes(hubA))hubA=L[0];const mx=maxB(S);
  return`<div class="sec"><h2>${TR(1437)}</h2>${puces('hubA',hubA,L.map(h=>[h,nomV(h)]))}<div class="gr">${BATSH.map(k=>{const n=nivH(S,hubA,k),p=prixH(S,hubA,k);return`<div><div class="rg"><h3>${BATS[k].nom}</h3>${n?`<b class="s">${TR(816,n)}`:''}</div>${jauge(n,MAXB)}${n>=MAXB?`<b class="plus s">${TR(851)}`:n>=mx?`<p class="s d">${TR(853,bas(RANGS[mx][0]),eur0(p))}</p>`:`<button data-a="batirH" data-v="${k}" ${S.caisse<p?'disabled':''}>${TR(1063,eur0(p))}</button>`}</div>`}).join('')}</div><p class="s d" style="margin-top:8px">${TR(1439)}</p></div>`;
}
function vCargo(){
  if(rang(S)<NIVFRET)return`<h2>${TR(1422)}</h2><p>${TR(1440)}</p><p class="s d">${TR(1352,bas(RANGS[NIVFRET][0]))}</p>`;
  const f=S.x.fr;if(!f)return`<h2>${TR(1422)}</h2><p>${TR(1441)}</p><p class="s d">${TR(1442)}</p><button class="go" data-a="ouvrirCargo" style="margin-top:12px">${TR(1443)}</button>`;
  const g=gainFr(S);
  return`<div class="rg"><h2>${TR(1422)}</h2><b class="n ${cl(g)}">${TR(840,sg(g))}</div><p class="s d">${TR(1444)}</p><div class="gr">${Object.entries(MARCHES).map(([m,M])=>{const p=Math.round(f.p[m]*100),d=p-Math.round((f.h[m].at(-2)??f.p[m])*100),gm=gainM(S,m),N=Object.entries(f.n[m]);
    return`<div><div class="rg"><h3>${M.ico} ${M.nom}</h3><b class="n ${p>=100?'plus':'moins'}">${p} % ${d>1?'↗':d<-1?'↘':'→'}</b></div><p class="s d">${nomV(M.o)} – ${nomV(M.c)}, ${nb(dM(m))} km</p>${barresP(f.h[m].map(v=>Math.round(v*100)),200)}${N.length?`<p class="rg s"><span>${N.map(([t,n])=>n+' × '+CARGOS[t].nom).join(', ')}</span><b class="n ${cl(gm)}">${sg(gm)}</b></p>`:''}<button data-a="cargo" data-v="${m}">${N.length?TR(1445):TR(1446)}</button></div>`}).join('')}</div>`;
}
function fCargo(m,haut=true){
  const M=MARCHES[m],f=S.x.fr,T=Object.keys(CARGOS).filter(t=>peutM(m,t));vueF=null;
  ouvrir(`${tete(M.ico+' '+M.nom)}<p>${TR(1447,nomV(M.o),nomV(M.c),Math.round(f.p[m]*100))} <b class="${cl(gainM(S,m))}">${TR(840,sg(gainM(S,m)))}</p><p class="s d">${TR(1448)}</p>${T.map(t=>{const n=f.n[m][t]||0,e=gainM(S,m,1,t)-gainM(S,m);
    return`<div class="li"><div class="rg"><h3>${CARGOS[t].nom}</h3><b>${n}</b></div><p class="s d">${TR(1449,nb(CARGOS[t].t),eur(CARGOS[t].l))}</p><p class="s">${TR(1450)} <b class="${cl(e)}">${TR(1451,sg(e))}</p><div class="fx" style="margin-top:8px">${[1,5].map(q=>`<button data-a="cargoPlus" data-v="${m}:${t}:${q}" ${S.caisse<caution(t,q)?'disabled':''}>+${q} · ${eur0(caution(t,q))}</button>`).join('')}${n?[1,5].filter(q=>q===1||n>=5).map(q=>`<button data-a="cargoMoins" data-v="${m}:${t}:${q}">${TR(1452,q)}</button>`).join(''):''}</div></div>`}).join('')}`,haut);
}
function vMonde(){
  const x=S.x;if(!x.inf)return`<h2>${TR(1453)}</h2><p>${TR(1454)}</p><p class="s d">${TR(1352,bas(RANGS[RANGINF][0]))}</p>`;
  const rec=S.der?.rec||0,po=prixOff(S);
  return`<h2>${TR(1453)}</h2><p class="s d">${TR(1455)}</p><p class="rg" style="margin-top:8px"><span>${TR(1456)}</span><b class="n">${eur(coutI(S,rec))}</b></p><div class="gr">${Object.entries(REGIONS).map(([g,n])=>{const i=x.inf[g],c=cibleI(S,g),e=Math.round((effI(S,g)-1)*100);
    return`<div><div class="rg"><h3>${n}</h3><b class="n ${i.v>=50?'plus':'moins'}">${Math.round(i.v)}${i.v>=80?' 👑':''}</b></div>${jauge(i.v,100,i.v<50?'cl ko':'cl')}<p class="s">${TR(1458,e>=0?'+':'−',Math.abs(e),Math.round(c))}</p><p class="s d">${TR(1459,paysServis(S,g),PAYSR[g].size)}</p><div class="fx">${[0,1,2,3].map(b=>`<button data-a="budgetI" data-v="${g}:${b}" aria-pressed="${i.b===b}" style="flex:1;padding-inline:4px">${[TR(1460),TR(1461),TR(2033),TR(1463)][b]}</button>`).join('')}</div><button data-a="offensive" data-v="${g}" ${i.o||S.caisse<po?'disabled':''}>${i.o?TR(1464):TR(1465,eur0(po))}</button></div>`}).join('')}</div><p class="s d" style="margin-top:10px">${TR(1457,iso(nb(PRIXI*100,1)+'\u00a0%'))}</p>`;
}
const jaugeE=(t,v,b,eu)=>`<div style="padding-block:5px"><div class="rg s"><span>${v>=b?'<b class="plus">✓</b> ':''}${t}</span><b class="n" style="flex:none">${eu?eur(v):nb(Math.max(0,Math.floor(v)))}</b></div>${jauge(v,b,'cl')}</div>`;
const libE=([k,n])=>BUTSX[k][0].replace('{0}',BUTSX[k][1]?eur0(n):nb(n)),regle=(L,court)=>L.map(k=>`<p class="s">${ERES[k].ico} ${court?'':`<b>${ERES[k].nom}</b><br>`}${ERES[k].txt}</p>`).join('');
function vEre(){
  const x=S.x,e=x.er;if(rang(S)<RANGE)return`<p>${TR(1634)}</p><p class="s d">${TR(1352,bas(RANGS[RANGE][0]))}</p>`;
  if(!e){offresE(S);garder();return vEre()}const c=e.c;
  return`${c?`<div class="bloc evt" style="margin-top:0"><div class="rg"><p class="s d">${TR(1637,c.n,c.m)}</p><b>👑 ${couE(c.n)}</b></div>${regle(c.L)}${c.L.includes('ferme')?`<p class="s">${TR(1640,REGIONS[regE(S)])}</p>`:''}${c.b.map((b,i)=>jaugeE(libE(b),c.f[i],b[1],BUTSX[b[0]][1])).join('')}<p class="s d">${TR(1638)}</p><button data-a="finEre">${TR(1639)}</button></div>`
  :`<p class="s d">${TR(1641,e.n+1)}</p><div class="gr">${e.o.map((o,i)=>`<div><div class="rg"><h3>${o.L.map(k=>ERES[k].nom).join(' + ')}</h3><b style="flex:none">👑 ${couE(e.n+1)}</b></div>${regle(o.L,o.L.length<2)}<ul class="s" style="margin:0;padding-inline-start:20px">${o.b.map(b=>`<li>${libE(b)}</li>`).join('')}</ul><button data-a="lancerE" data-v="${i}">${TR(1642)}</button></div>`).join('')}</div>`}<div class="sec"><div class="rg"><h2>${TR(1635)}</h2><b>👑 ${x.cou}</b></div><p class="s d">${TR(1636,e.n,e.p)}</p><div class="gr">${Object.entries(POUVOIRS).map(([k,P])=>{const n=nivP(S,k),q=prixP(S,k);return`<div><div class="rg"><h3>${P.nom}</h3>${n?`<b class="s">${TR(816,n)}`:''}</div><p class="s">${P.txt}</p>${jauge(n,MAXP,'cl')}${n>=MAXP?`<b class="plus s">${TR(851)}`:`<button data-a="pouvoir" data-v="${k}" ${x.cou<q?'disabled':''}>${TR(1643,q)}</button>`}</div>`}).join('')}</div></div>`;
}
function vCtl(){
  if(rang(S)<RANGC)return`<p>${TR(1644)}</p><p class="s d">${TR(1352,bas(RANGS[RANGC][0]))}</p>`;
  if(horsE(S))return`<p>${TR(1645)}</p>`;
  if(!S.x.ct){incidentsC(S);garder()}const T=S.x.ct,l=libreC(S),c=capaC(S);if(!T.L.length)return`<p>${TR(1646)}</p>`;
  return`<p class="s d">${TR(1647)}</p><div class="ctl">${METIERS.map((m,j)=>`<div><span aria-hidden="true">${ICOM[j]}</span><b class="n">${l[j]}/${c[j]}</b><span class="s">${m}</span></div>`).join('')}</div>
  <div class="fx"><button data-a="ctlAuto" style="flex:1">${TR(1648)}</button><button data-a="ctlVide" style="flex:1">${TR(1649)}</button></div>
  <div class="gr">${T.L.map((i,n)=>{const p=chanceI(S,i);return`<div><div class="rg"><h3>${INCIDENTS[i.t].nom}</h3><b class="n ${p>=80?'plus':p<50?'moins':''}">${p} %</b></div><p class="s d">${nomL(ligne(S,i.l)||{o:S.hub,c:S.hub})}</p><p class="s"><b class="${i.g>1?'moins':''}">${[TR(1651),TR(1652),TR(1653)][i.g-1]}</b> · ${eur(-Math.round((S.der?.rec||0)*PERTEI[i.g-1]))}${i.g>2?' · '+et(1):''}</p><div class="tri">${METIERS.map((m,j)=>`<button data-a="ctl" data-v="${n}:${j}" ${i.w[j]||i.q[j]?'':'class="d"'} aria-label="${m} : ${i.q[j]}/${i.w[j]}" ${!l[j]&&!i.q[j]?'disabled':''}>${ICOM[j]} ${i.q[j]}/${i.w[j]}</button>`).join('')}</div></div>`}).join('')}</div>
  <p class="s d" style="margin-top:12px">${TR(1650,nb(T.ok),T.s)}</p>`;
}
let sousV='dem';
const vVols=()=>puces('voletV',sousV,[['dem',TR(1436)],['gc',TR(1654)],['leg',TR(1655)]])+({dem:vVs,gc:vGC,leg:vLeg})[sousV]();
const txtG=o=>`<p class="s">${GC[o.t].txt.replace('{0}',GC[o.t].eu?eur0(o.but):nb(o.but))}</p>${o.t==='jeux'||o.t==='pont'?`<p class="s">${TR(1656,REGIONS[o.p])}</p>`:''}${o.t==='pont'?`<p class="s">${TR(1657,o.q,versR(S,o.p))}</p>`:''}${o.t==='neuve'?`<p class="s">${TR(1658,o.q,S.avions.filter(a=>a.l&&AVIONS[a.t].neuf).length)}</p>`:''}`;
function vGC(){
  if(rang(S)<RANGG)return`<p>${TR(1659)}</p><p class="s d">${TR(1352,bas(RANGS[RANGG][0]))}</p>`;
  if(!S.x.gc){S.x.gc={o:[],c:[],ok:0,n:0};remplirG(S);garder()}const G=S.x.gc,mx=maxG(S);
  return`<p class="s d">${TR(1660,G.ok,G.c.length,mx)}</p><div class="gr">${G.c.map(o=>`<div style="border-inline-start:4px solid var(--plus)"><div class="rg"><h3>${GC[o.t].ico} ${GC[o.t].nom}</h3><b style="flex:none">${et(o.e)}</b></div>${txtG(o)}${jauge(o.fait,o.but,'cl')}<p class="rg s d"><span>${GC[o.t].eu?eur(o.fait):nb(o.fait)}</span><span>${TR(846,o.n)}</span></p></div>`).join('')}${G.o.map(o=>`<div><div class="rg"><h3>${GC[o.t].ico} ${GC[o.t].nom}</h3><b style="flex:none">${et(o.e)}</b></div>${txtG(o)}<p class="s">${TR(1661,o.n)} <b class="plus">${TR(1662,eur(o.m))} <b class="moins">${eur(o.d)}</b>.</p><button data-a="signerG" data-v="${o.id}" ${G.c.length>=mx?'disabled':''}>${TR(179)}</button></div>`).join('')}</div>`;
}
const besoinL=z=>{const G=GENRES[z.g];return TR(1663,G.s,nb(dist(z.o,z.c)),G.y?` ${TR(1664,G.y)}`:'',G.c?` ${TR(1665)}`:'')};
function vLeg(){
  if(S.avions.length<4)return`<p>${TR(1666)}</p>`;const L=legL(),lg=S.x.lg||{},lv=S.x.lv||[];
  return`<p class="s d">${TR(1667,Object.keys(lg).length,L.length,lv.length)}</p>${Object.entries(GENRES).map(([k,G])=>`<div class="li"><div class="rg"><h3>${G.ico} ${G.nom}</h3><b style="flex:none">${et(G.e)}</b></div><div class="villes">${L.filter(z=>z.g===k).map(z=>{const v=legC(S,z.r);return`<button data-a="leg" data-v="${z.r}" ${lg[z.r]||v?'disabled':''}>${lg[z.r]?'✓ ':v?'✈ ':''}${nomV(z.o)} – ${nomV(z.c)}</button>`}).join('')}</div></div>`).join('')}`;
}
function fLeg(r){
  const z=legL().find(y=>y.r===r);if(!z)return;const G=GENRES[z.g],V={};vueF=null;
  for(const a of S.avions.filter(a=>okLeg(S,z,a)).sort((a,b)=>!!a.l-!!b.l||chance(b,S)-chance(a,S)))V[a.t]??=a;const A=Object.values(V).slice(0,20),M=A.length?[]:Object.keys(AVIONS).filter(t=>okT(z,t)).sort((a,b)=>AVIONS[a].l-AVIONS[b].l).slice(0,4);
  ouvrir(`${tete(nomV(z.o)+' – '+nomV(z.c))}<p><b>${G.ico} ${G.nom}</b></p><p>${besoinL(z)}</p><p>${TR(1668,G.n,plur(G.e,TXT[353]))}</p>${(S.x.lv||[]).length>=3?`<p>${TR(1669)}</p>`:A.length?A.map(a=>`<button class="dest" data-a="legOk" data-v="${r}:${a.id}"><span><b>${AVIONS[a.t].nom}</b> <span class="s d">${a.l?nomL(ligne(S,a.l)):TR(1477)}</span></span><span class="n">${Math.round(chance(a,S)*100)} %</span></button>`).join(''):`<p>${TR(1670)}</p><ul style="margin:0;padding-inline-start:20px">${M.map(t=>`<li>${TR(1481,AVIONS[t].nom,eur(AVIONS[t].l))}</li>`).join('')}</ul><button data-a="onglet" data-v="flotte">${TR(1479)}</button>`}`);
}
function vTitre(){
  const v=S.x.rv;if(!v)return'';const m=mR(S,CLASSEMENT[0],0),p=place(S);
  return`<div class="bloc"><div class="rg">${TR(1671)}<b class="n">${v.ti}</b></div><p class="s">${p===1?TR(1673):TR(1614)} : <b>${esc(CLASSEMENT[0].nom)}</b></p>${jauge(parAn(S)/1e6,m,'cl'+(p>1?' ko':''))}<p class="s d">${TR(1672,nb(parAn(S)),nb(m*1e6))}</p><button data-a="contreA" ${v.a>0||S.caisse<prixCA(S)?'disabled':''}>${v.a>0?TR(1674,v.a):TR(1675,eur0(prixCA(S)))}</button></div>`;
}
function vVs(){
  const x=S.x;if(S.avions.length<4)return`<p>${TR(1466)}</p>`;
  if(!x.vs){x.vs={o:[],c:[],ok:0,n:0};remplirVs(S);garder()}
  const v=x.vs;
  return`<p class="s d">${TR(1467,v.ok,v.c.length,maxVs(S))}</p>${v.c.map(o=>{const a=av(o.av);return`<div class="li"><h3>${VOLS[o.t].ico} ${VOLS[o.t].nom}</h3><p class="s">${TR(1468,nomV(o.c),a?AVIONS[a.t].nom:'',o.n,o.p)}</p></div>`}).join('')}<div class="gr">${v.o.map(o=>{const V=VOLS[o.t],n=S.avions.filter(a=>okVs(S,o,a)).length;
    return`<div><div class="rg"><h3>${V.ico} ${V.nom}</h3><b style="flex:none">${et(V.e)}</b></div><p class="s">${TR(1469,nomV(o.c),pays(o.c),nb(dist(S.hub,o.c)),o.n)}</p><p class="s">${TR(1470,o.s,V.c?' '+V.c:'')}</p><p class="rg s"><b class="n plus">${sg(o.m)}</b><span class="d">${o.l>1?TR(1471,o.l):TR(1472)}</span></p><button data-a="vsp" data-v="${o.id}" ${v.c.length>=maxVs(S)?'disabled':''}>${n?TR(1473,n):TR(1474)}</button></div>`}).join('')}</div>`;
}
function fVs(id){
  const o=S.x.vs.o.find(y=>y.id==id);if(!o)return;const V=VOLS[o.t],G={};vueF=null;
  // un seul choix par modèle : l'avion au sol d'abord, puis le plus fiable
  for(const a of S.avions.filter(a=>okVs(S,o,a)).sort((a,b)=>!!a.l-!!b.l||chance(b,S)-chance(a,S)))G[a.t]??=a;const L=Object.values(G).sort((a,b)=>!!a.l-!!b.l||AVIONS[a.t].s-AVIONS[b.t].s).slice(0,20);
  const M=L.length?[]:Object.keys(AVIONS).filter(t=>AVIONS[t].s>=o.s&&peut(t,S.hub,o.c)&&(V.ok?V.ok({t}):AVIONS[t].y>=1980)).sort((a,b)=>AVIONS[a].l-AVIONS[b].l).slice(0,3);
  ouvrir(`${tete(V.ico+' '+V.nom)}<p>${TR(1475,nomV(o.c),nb(dist(S.hub,o.c)),nomV(S.hub),o.n,eur(o.m),plur(V.e,TXT[353]))}</p>${L.length?`<p class="s d">${TR(1476)}</p>${L.map(a=>`<button class="dest" data-a="vspOk" data-v="${o.id}:${a.id}"><span><b>${AVIONS[a.t].nom}</b> <span class="s d">${a.l?nomL(ligne(S,a.l)):TR(1477)}</span></span><span class="n">${Math.round(chance(a,S)*100)} %</span></button>`).join('')}`:`<p>${TR(1478,V.cab?`${TR(1480)} `:'')}</p><ul style="margin:0;padding-inline-start:20px">${M.map(t=>`<li>${TR(1481,AVIONS[t].nom,eur(AVIONS[t].l))}</li>`).join('')}</ul><button data-a="onglet" data-v="flotte">${TR(1479)}</button>`}`);
}
let hC=0;
function fConfort(haut=true){
  const x=S.x;vueF=null;if(!x.co){x.co=[[],[],[]];nouvGouts(S);garder()}
  const sansC=Object.assign(Object.create(S),{x:{...x,co:x.co.map((L,i)=>i===hC?[]:L)}}),g=calculMois(S).net-calculMois(sansC).net,n=actives(S).filter(l=>tranche(dist(l.o,l.c))===hC).length;
  ouvrir(`${tete(TR(1424))+puces('confortH',''+hC,DUREES.map((t,i)=>[''+i,t]))}<p class="s d">${TR(1482,pl(n,TXT[518]))}</p><p class="rg"><span>${TR(1483)}</span><b class="n ${cl(g)}">${TR(840,sg(g))}</p><div class="opt">${Object.entries(CONFORT).map(([k,c])=>`<button data-a="confortK" data-v="${k}" aria-pressed="${x.co[hC].includes(k)}"><b>${c.nom}</b><br><span class="s d">${TR(1484,c.c>0?TR(1485):TR(1486),Math.abs(c.c),c.c>0?AVIS[avisC(S,k,hC)]:valC(S,k,hC)<-4?TR(1487):valC(S,k,hC)<-2?TR(1488):TR(1489))}</span></button>`).join('')}</div>`,haut);
}
function vAer(){
  const t=totB(S),mx=maxB(S),su=NOMSA.find(x=>x[1]>t),g=gainB(S);
  return`<div style="margin-top:14px">${aeroportSVG(S)}<h2 style="margin-top:14px">${nomAer(S)[0]}</h2><p class="d">${esc(VILLES[S.hub][7].nom)}</p><button class="go" data-a="visite" data-v="${S.hub}" style="width:100%;margin-block:8px">${TR(2222)}</button>${su?`${jauge(t,su[1])}<p class="s d">${TR(1102,bas(su[0]),t,su[1])}</p>`:`<p class="s d">${TR(1117)}</p>`}
  <div class="rg" style="margin-top:8px"><span>${TR(1105)}</span><b class="n plus">${TR(840,sg(g))}</div><p class="s d">${TR(1139)}</p></div>
  <div class="gr" style="margin-top:14px">${Object.entries(BATS).map(([k,b])=>{const n=nivB(S,k),p=prixB(S,k);return`<div><div class="rg"><h3>${b.nom}</h3>${n?`<b class="s">${TR(816,n)}`:''}</div><p class="s">${b.txt}</p>${jauge(n,MAXB)}${n>=MAXB?`<b class="plus s">${TR(851)}`:n>=mx?`<p class="s d">${TR(853,bas(RANGS[mx][0]),eur0(p))}</p>`:`<button data-a="batir" data-v="${k}" ${S.caisse<p?'disabled':''}>${TR(1063,eur0(p))}</button>`}</div>`}).join('')}</div>${vAutreHub()}`;
}
const libB=b=>BUTS[b.k][0].replace('{0}',BUTS[b.k][2]?eur0(b.n):nb(b.n));
const dateF=d=>d.toLocaleDateString(LOC,{day:'numeric',month:'long'});
function vEv(){
  const e=evenementS(S);if(!e)return'';const mes=new Set(actives(S).map(l=>l.c));
  return`<div class="bloc evt" style="margin-top:0"><p class="s d">${TR(1184,dateF(evJ.fin))}</p><h3>${evJ.ico} ${evJ.nom}</h3><p class="s">${TR(1145)}</p>${e.b.map((b,i)=>{const ok=e.r>>i&1;return`<div style="padding-block:5px"><div class="rg s"><span>${ok?'<b class="plus">✓</b> ':''}${BUTSE[i].replace('{0}',nb(b))}</span>${ok?'':`<b class="n">${nb(e.f[i])}</b>`}</div>${ok?'':jauge(e.f[i],b,'cl')}</div>`}).join('')}<div class="villes">${evJ.v.filter(c=>!S.hubs.includes(c)).map(c=>{const l=S.lignes.find(l=>l.c===c);return`<button data-a="${l?'ligne':'ville'}" data-v="${l?l.k:S.hub+':'+c}">${mes.has(c)?'✓ ':''}${nomV(c)}</button>`}).join('')}</div></div>`;
}
function vChap(){
  const C=chapitre(S),B=butsC(S),ok=B.every(b=>b.ok),n=B.filter(b=>b.ok).length;
  return`<div class="bloc" style="margin-top:0"><div class="rg"><p class="s d">${C.leg?TR(1042):TR(1060,C.i+1,CHAPITRES.length)}</p><b>${et(etoilesC(C.i))}</b></div><h3>${C.nom}</h3><div style="margin-top:6px">${B.map(b=>`<div style="padding-block:5px"><div class="rg s"><span>${b.ok?'<b class="plus">✓</b> ':''}${libB(b)}</span>${b.ok?'':`<b class="n" style="flex:none">${BUTS[b.k][2]?eur(Math.max(0,b.v)):nb(Math.floor(b.v))}</b>`}</div>${b.ok?'':jauge(b.v,b.n,'cl')}</div>`).join('')}</div>${ok?`<button class="go" data-a="reclamer" style="width:100%;margin-top:10px">${TR(1101,eur(primeC(S,C.i)))}</button>`:`<p class="s d" style="margin-top:6px">${TR(1143,n,eur(primeC(S,C.i)))}</p>`}</div>`;
}
function fCadeau(o){
  vueF=null;ouvrir(`${tete(TR(1055))}<div class="cad">${CADEAUX.map(([t,q],i)=>`<div class="${i<o.i?'pris':i===o.i?'la':''}"><span class="s">${TR(1081,i+1)}</span><b>${t!=='m'?et(t==='e'?q:5):''}${t==='me'?' · ':''}${t!=='e'?`<span class="n">${eur(montantC(S,q))}</span>`:''}</b></div>`).join('')}</div><p class="bon">${TR(1122,o.m?`<b>${eur(o.m)}</b>`:'',o.e?' '+et(o.e):'')}</p><p class="s d">${TR(1124)}</p><button class="go" data-a="fermer">${TR(787)}</button>`);
}
const fNouv=()=>ouvrir(`${tete(TR(2029))}<p>${TR(2025)}</p><p>${TR(2026,nb(Object.keys(AVIONS).length),nb(Object.keys(VILLES).length))}</p><p>${TR(2027)}</p><p>${TR(2028)}</p><button class="go" data-a="onglet" data-v="pil">${TR(1796)}</button>`);
function vDev(){
  const x=S.x,ce=enCours(S),r=rang(S),peutAl=x.al.length<maxAl(S);
  return `<div style="margin-top:14px"><h2>${TR(828)}</h2><div class="gr">${Object.entries(AMELIOS).map(([k,x])=>{const o=S.amel.includes(k);return`<div><div class="rg"><h3>${x.nom}</h3>${o?`<b class="plus s">${TR(838)}`:''}</div><p class="s">${x.txt}</p>${o?'':`<button data-a="amel" data-v="${k}" ${S.caisse<x.prix?'disabled':''}>${TR(839,eur0(x.prix))}</button>`}</div>`}).join('')}</div></div>
  <div class="sec"><h2>${TR(1349)}</h2><p class="s d">${TR(1495,MAXR,maxLabo(S)?TR(1351,x.labo.length,maxLabo(S)):TR(1352,bas(RANGS[2][0])))}</p><div class="gr">${Object.entries(RECH).map(([k,q])=>{const n=nivR(S,k),y=cherche(S,k);return`<div><div class="rg"><h3>${q.nom}</h3>${n?`<b class="s">${TR(816,n)}`:''}</div><p class="s">${q.txt}</p>${jauge(n,MAXR)}${y?`<p class="s">${TR(1353,y.n)}</p>`:n>=MAXR?`<b class="plus s">${TR(851)}`:`<button data-a="recherche" data-v="${k}" ${x.labo.length>=maxLabo(S)||S.caisse<prixR(S,k)?'disabled':''}>${TR(1354,eur0(prixR(S,k)),moisR(S,k))}</button>`}</div>`}).join('')}</div></div>
  <div class="sec"><h2>${TR(829)}</h2><p class="s d">${TR(830,MAXF)}</p><div class="gr">${Object.entries(FILIALES).map(([k,F])=>{const n=nivF(S,k),g=gainF(S,k),f=x.fil[k];return`<div><div class="rg"><h3>${F.nom}</h3>${n?`<b class="s">${TR(816,n)}`:''}</div><p class="s">${F.txt} ${F.plus}</p>${n?`<div>${jauge(f.f-.35,1.25,'cl'+(f.f<.7?' ko':''))}<p class="rg s"><span>${f.f<.7?TR(841):f.f<1?TR(842):f.f<1.25?TR(843):TR(844)}</span><b class="n ${cl(g)}">${TR(840,sg(g))}</p></div>`:''}<div class="fx">${n<MAXF?`<button data-a="filiale" data-v="${k}" ${S.caisse<prixF(S,k)?'disabled':''} style="flex:1;padding-inline:8px">${n?TR(556):TR(845)} · ${eur0(prixF(S,k))}</button>`:''}${n?`<button data-a="vendreF" data-v="${k}" style="padding-inline:12px">${TR(744)}</button>`:''}</div></div>`}).join('')}</div></div>
  <div class="sec"><h2>${TR(595)}</h2><p class="s d">${TR(831)}</p>${x.al.map(y=>`<div class="li rg"><b>${COMPAGNIES[y.c][0]}</b><span class="s d">${TR(846,y.n)}</span></div>`).join('')}<button data-a="allies" ${peutAl&&S.rep>=repAl(S)?'':'disabled'} style="margin-top:10px">${TR(832)}</button><p class="s d" style="margin-top:6px">${!peutAl?TR(847,pl(x.al.length,TXT[848])):S.rep<repAl(S)?TR(849,repAl(S),S.rep):TR(850,x.al.length,maxAl(S))}</p></div>
  <div class="sec"><h2>${TR(833)}</h2><p class="s d">${TR(834)}</p><button data-a="camp" style="margin-top:8px" ${actives(S).some(l=>!l.pub)&&S.caisse>=prixCamp(S)?'':'disabled'}>${TR(835,eur(prixCamp(S)))}</button></div>
  <div class="sec"><h2>${TR(836)}</h2><p class="s d">${TR(837)}</p><div class="gr">${Object.entries(CHANTIERS).map(([k,C])=>{const e=x.ch2[k];return`<div><div class="rg"><h3>${C.nom}</h3>${e===0?`<b class="plus s">${TR(851)}`:et(C.e)}</div><p class="s">${C.txt}</p>${e===0?'':e>0?`<div>${jauge(C.n-e,C.n,'cl')}<p class="s">${TR(852,e)}</p></div>`:r<C.rang?`<p class="s d">${TR(853,bas(RANGS[C.rang][0]),eur0(C.prix))}</p>`:`<button data-a="chantier" data-v="${k}" ${ce||S.caisse<C.prix?'disabled':''}>${TR(854,eur0(C.prix),C.n)}</button>`}</div>`}).join('')}</div></div>`;
}
function fAlbum(k){
  const x=S.x;vueF=null;let h;
  if(k==='pays'){const L=[...new Set(Object.values(VILLES).map(v=>v[6]))].map(c=>[c,nomP(c)]).sort((a,b)=>x.pays.includes(b[0])-x.pays.includes(a[0])||a[1].localeCompare(b[1],LOC));h=tete(TR(821))+`<div>${L.map(([c,n])=>`<div class="rg" style="padding-block:6px;border-top:1px solid var(--trait)"><span class="${x.pays.includes(c)?'':'d'}">${n}</span>${x.pays.includes(c)?`<b class="plus s">${TR(855)}`:''}</div>`).join('')}</div>`}
  else if(k==='mod')h=tete(TR(856))+(x.mod.length?`<div class="mods">${x.mod.map(t=>`<button data-a="modele" data-v="${t}">${avionSVG(t,S,S.nom)}<span class="s">${AVIONS[t].nom}</span></button>`).join('')}</div>`:`<p>${TR(857)}</p>`);
  else h=`${tete(TR(823))}<p class="s d">${TR(858)}</p><div>${LIEUX().map(l=>`<div class="rg" style="padding-block:8px;border-top:1px solid var(--trait)"><span><b>${nomV(l.c)}</b> <span class="s d">${pays(l.c)}<br>${l.t.replace('-','−')}</span></span>${x.lieux.includes(l.c)?`<b class="plus s">${TR(859)}`:`<span class="s d n">${nb(dist(S.hub,l.c))} km</span>`}</div>`).join('')}</div>`;
  ouvrir(h);
}
const fAllies=()=>ouvrir(`${tete(TR(861))}<p class="s d">${TR(860)}</p><div>${candidats(S).map(c=>`<button class="dest" data-a="signer" data-v="${c.c}"><b>${COMPAGNIES[c.c][0]}</b><b class="s">${TR(862)}<span class="s d">${c.mes?TR(863,c.mes>1?TR(864,c.mes):TR(865)):TR(866)}</span></button>`).join('')||`<p>${TR(867)}</p>`}</div>`);
// Défis, depuis l'accueil
const mieux=id=>Math.min(9,...parties.filter(p=>p.x?.defi?.id===id&&p.x.defi.f).map(p=>p.x.defi.m<0?8:p.x.defi.m));
const dateJ=j=>new Date(Math.floor(j/1e4),Math.floor(j/100)%100-1,j%100).toLocaleDateString(LOC,{day:'numeric',month:'long'});
const scoreJ=j=>Math.max(-1e15,...parties.filter(p=>p.x?.defi?.id==='jour'&&p.x.defi.j===j&&p.x.defi.f).map(p=>p.x.defi.s));
const carteJour=()=>{const j=jourJ(),h=hubJour(j),b=scoreJ(j);return`<p class="s">${TR(868,dateJ(j))}</p><h3>${TR(869,nomV(h),pays(h))}</h3><p class="s" style="margin-top:4px">${TR(870,eur0(CAISSEJ),b>-1e15?` ${TR(871,eur(b))}`:'')}</p><button class="${b>-1e15?'':'go'}" data-a="defi" data-v="jour" style="width:100%;margin-top:10px${b>-1e15?';background:#2b4159':''}">${b>-1e15?TR(872):TR(873)}</button>`};
const fDefis=()=>ouvrir(`${tete(TR(875))}<p class="s d">${TR(874)}</p>${Object.entries(DEFIS).filter(([k])=>k!=='jour').map(([k,D])=>{const m=mieux(k);return`<div style="border-top:1px solid var(--trait);padding-top:12px"><div class="rg"><h3>${D.nom}</h3>${m<9?`<b class="plus s">${MEDAILLES[m]||TR(878)}</b>`:''}</div><p class="s" style="margin-block:4px">${D.txt}</p><p class="s d">${TR(876,nomV(D.hub),D.ds[0],D.ds[1],D.ds[2])}</p><button data-a="defi" data-v="${k}" style="margin-top:8px">${TR(877)}</button></div>`}).join('')}`);
const fDefi=id=>ouvrir(`${tete(DEFIS[id].nom)}<p>${DEFIS[id].txt}</p><label for="dnom">${TR(879)}</label><input class="ch" id="dnom" maxlength="18" autocomplete="off" value="${esc(hasard())}"><p class="s moins" id="dmsg" role="alert"></p><button class="go" data-a="defiok" data-v="${id}">${TR(880)}</button>`);

// ================= classement des joueurs
const PRE=['Air','Aéro','Ailes','Vols','Ciel'];
const nomPseudo=p=>PRE[p[0]]+' '+SUI[p[1]]+' '+p[2],hz=n=>Math.floor(Math.random()*n);
let pseudo=null;try{pseudo=JSON.parse(localStorage.getItem('compagnie-pseudo'))}catch{}
if(!(Array.isArray(pseudo)&&PRE[pseudo[0]]&&SUI[pseudo[1]]&&Number.isInteger(pseudo[2])))pseudo=null;
const tabJ=j=>'j'+j,tabA=j=>'a'+j,ptsA=s=>Math.floor(s/1e3);
let vueT='',memT={};
// Un score publié sans réseau attend ici et part au retour de la connexion
const attente={lire(){try{return JSON.parse(localStorage.getItem('compagnie-attente'))||[]}catch{return[]}},ecrire(L){try{localStorage.setItem('compagnie-attente',JSON.stringify(L))}catch{}}};
async function publier(){
  if(!EN_LIGNE||!joueur||!pseudo)return 'compte';const u=joueur,L=attente.lire(),R=[];let etat='ok';
  for(const x of L){if(x.u!==u.uid){R.push(x);continue}try{await Comptes.publier(u,x.t,pseudo,x.s,x.h);delete memT[x.t]}catch(e){if(/permission/.test(e?.code||'')){etat='ferme';if(!/^[ja]/.test(x.t))R.push(x)}else{etat='reseau';R.push(x)}}}
  attente.ecrire(R);return etat;
}
function fPublier(t){
  vueT=t||vueT;if(!joueur)return ouvrir(`${tete(TR(765))}<p>${TR(881)}</p><button class="go" data-a="versCompte">${TR(442)}</button><button data-a="fermer">${TR(456)}</button>`);
  pseudo??=[hz(PRE.length),hz(SUI.length),1+hz(99)];
  ouvrir(`${tete(TR(765))}<p>${TR(882)}</p><p class="gros" style="font-size:28px">${nomPseudo(pseudo)}</p><button data-a="autrePseudo">${TR(883)}</button><p class="s d">${TR(884)}</p><button class="go" data-a="publierok">${TR(885)}</button><p class="s" id="pmsg" role="status"></p>`);
}
const justes=()=>parties.filter(p=>!p.x?.ach);   // les compagnies avec achat d'argent ou d'avions restent hors classement
const scoreDe=t=>t==='monde'?{s:Math.max(0,...justes().map(parAn)),h:justes().sort((a,b)=>parAn(b)-parAn(a))[0]?.hub}:t[0]==='a'?{s:Math.max(0,...parties.map(p=>p.x?.pi?.jd===jourN()&&t===tabA(jourJ())?p.x.pi.jq|0:0)),h:volJour().c}:{s:Math.round(scoreJ(+t.slice(1))),h:hubJour(+t.slice(1))};
async function fClassement(t){
  vueF=null;vueT=t=t||vueT||tabJ(jourJ());const j=jourJ(),hier=jourJ(new Date(Date.now()-864e5));
  const P=puces('classement',t,[[tabJ(j),TR(348)],[tabA(j),TR(2004)],['monde',TR(887)],[tabJ(hier),TR(886)]]),H=tete(TR(471))+P+`<p class="s d">${t==='monde'?TR(1203,Caisse.prete()||parties.some(p=>p.x?.ach)?` ${TR(1197)}`:''):t[0]==='a'?TR(2176,AVIONS[volJour().t].nom,nomV(volJour().c)):TR(889,dateJ(+t.slice(1)),nomV(hubJour(+t.slice(1))))}</p>`;
  const moi=scoreDe(t),bouton=moi.s>0&&(t==='monde'||t===tabJ(j)||t===tabA(j))?`<button class="go" data-a="publier" data-v="${t}">${t==='monde'?TR(890,nb(moi.s)):t[0]==='a'?TR(2177,ptsA(moi.s)):TR(891,eur(moi.s))}</button>`:t===tabJ(j)?`<button class="go" data-a="defi" data-v="jour">${TR(873)}</button>`:'';
  ouvrir(`${H}<div id="cl"><p>${TR(453)}</p></div>${bouton}`);
  let L=memT[t]&&Date.now()-memT[t].q<12e4?memT[t].L:null,err='';
  if(!L)try{L=await Promise.race([Comptes.meilleurs(t),new Promise((_,n)=>setTimeout(()=>n({code:'lent'}),12000))]);memT[t]={L,q:Date.now()}}catch(e){err=/permission/.test(e?.code||'')?TR(892):TR(893)}
  if(vueT!==t||!$('cl')||!dlg.open)return;
  $('cl').innerHTML=err?`<p>${err}</p>`:L.length?`<table><tbody>${L.filter(x=>Array.isArray(x.p)&&PRE[x.p[0]]&&SUI[x.p[1]]&&VILLES[x.h]).map((x,i)=>`<tr class="${x.u===joueur?.uid?'moi':''}"><td>${i+1}. ${nomPseudo([x.p[0],x.p[1],x.p[2]|0])}<br><span class="s d">${t[0]==='a'?NIVP[x.s%10]||'':nomV(x.h)}</span></td><td class="n">${t==='monde'?nb(+x.s||0):t[0]==='a'?TR(2178,ptsA(+x.s||0)):eur(+x.s||0)}</td></tr>`).join('')}</tbody></table>`:`<p>${TR(894)}</p>`;
}
// ================= choix de la langue
const fLangue=()=>ouvrir(tete('Langue · Language')+'<div class="langs">'+Object.entries(LANGUES).map(([k,n])=>`<button data-a="langue" data-v="${k}" lang="${k}" class="p" aria-pressed="${k===LANGUE}">${n}</button>`).join('')+'</div>');

// ================= actions
const av=id=>S.avions.find(x=>x.id==id);
const fini=()=>{leverFin(S);garder();jeu()};
const ACT={
  fermer:()=>dlg.close(),
  afaire:()=>fAfaire(), debuts:()=>fDebuts(), debutOk:i=>{const D=debuts(),x=D?.L[+i];if(!x||!x.ok||x.pris)return;S.x.gd.f.push(+i);S.caisse+=x.d[4];noter(S,TR(2237,x.d[1]));son('ding');fini();if(S.x.gd.f.length>=ETD.length){if(dlg.open)dlg.close();confettis();ouvrir(`${tete(TR(2257))}<p>${TR(2260)}</p><button class="go" data-a="fermer">${TR(786)}</button>`)}else fDebuts(false)}, routine:v=>{const T=[];if(v!=='ctl'){const{L}=aReviser(24);if(L.length){S.caisse-=prixRev(L);L.forEach(x=>x.u=0);noter(S,TR(1361,L.length));T.push(TR(1361,L.length))}}if(v==='tout'&&S.x.ct?.L.length){repartirC(S);T.push(TR(2080))}fini();son('ding');fAfaire(T.join(' ')||' ')},
  essai:()=>{lancerPil.go=essai;let vu=0;try{vu=localStorage.getItem('compagnie-pilote3')}catch{}if(vu)return essai();try{localStorage.setItem('compagnie-pilote3','1')}catch{}aideVol()},
  creer0:creer, creer1:()=>{dlg.close();creer()},retour0:accueil,accueil:()=>{if(dlg.open)dlg.close();accueil()},
  installer:()=>installer(),
  reprendre:id=>{S=parties.find(p=>p.pid===id);if(S)entrer()},
  effacer:id=>{const p=parties.find(x=>x.pid===id);ouvrir(`${tete(TR(896,esc(p.nom)))}<p>${TR(895)}</p><button class="go" data-a="effacerok" data-v="${id}">${TR(468)}</button>`)},
  effacerok:id=>{parties=parties.filter(p=>p.pid!==id);morts[id]=Date.now();ecrireTout();sale.add(id);pousser();dlg.close();accueil()},
  modeC:v=>{const m=$('mail').value;mode=v;vCompte();$('mail').value=m},
  oubli:async()=>{const m=$('mail').value.trim(),c=$('cmsg');if(!m){c.textContent=TR(897);$('mail').focus();return}c.textContent=TR(453);
    try{await Comptes.oubli(m);c.textContent=TR(898)}catch(x){c.textContent=Comptes.mot(x)}},
  sortir:async()=>{await Promise.race([envoyer(),new Promise(r=>setTimeout(r,4000))]);await Comptes.sortir()},
  supCompte:()=>ouvrir(`${tete(TR(902))}<p>${TR(899)}</p><label for="mdps">${TR(900)}</label><input class="ch" id="mdps" type="password" autocomplete="current-password"><p class="s" id="codem" role="status"></p><button class="go" data-a="supCompteOk">${TR(901)}</button>`),
  supCompteOk:async()=>{const m=$('codem'),k=cleDe(joueur);m.textContent=TR(453);base=null;try{await Comptes.supprimer($('mdps').value);await Stockage.ecrire('{"parties":[]}',k)}catch(x){m.textContent=Comptes.mot(x);relier()}},
  hasard:()=>{neuf.nom=$('nom').value=hasard();majCreer()},
  peindre:v=>{const[k,i]=v.split(':');neuf[k]=+i;majCreer()}, mode:v=>{neuf.mode=v;majCreer()},
  regHub:v=>{regHub=v;$('qhub').value='';listeHub()}, choisirHub:c=>{neuf.hub=c;mapHub.cadrer([c]);const y=$('lhub').scrollTop;majCreer();$('lhub').scrollTop=y},
  fonder:()=>{neuf.nom=neuf.nom.trim()||hasard();if(nomPris(neuf.nom)){$('nomsg').textContent=TR(903);$('nom').focus();$('nom').scrollIntoView({block:'center'});return}S=nouvellePartie(neuf);S.pid=nouvelId();garder();entrer()},
  code0:()=>{ouvrir(`${tete(TR(905))}<label for="code">${TR(904)}</label><textarea id="code" rows="5" spellcheck="false" autocomplete="off"></textarea><p class="s" id="codem" role="status"></p><button class="go" data-a="restaurer">${TR(450)}</button>`)},
  code:async()=>{const c=await versCode(S);ouvrir(`${tete(TR(909))}<p>${TR(906)}</p><textarea id="code" rows="6" readonly aria-label="${TR(907)}"></textarea><p class="s" id="codem" role="status"></p><button class="go" data-a="copier">${TR(908)}</button>`);$('code').value=c},
  copier:async()=>{const t=$('code'),m=x=>{const e=$('codem');if(e)e.textContent=x};try{await navigator.clipboard.writeText(t.value);m(TR(910))}catch{t.select();m(TR(911))}},
  restaurer:async()=>{const p=await depuisCode($('code').value);if(!p){const e=$('codem');if(e)e.textContent=TR(912);return}
    if(parties.some(x=>x.pid===p.pid))p.pid=nouvelId();S=p;garder();dlg.close();entrer()},
  onglet:v=>{if(dlg.open)dlg.close();if(v==='dev'){sousC='dev';v='compagnie'}if(v==='cargo'){sousC='cargo';v='compagnie'}if(v==='banque'){sousC='gest';v='compagnie'}if(v==='vs'){sousM='vs';v='missions'}if(v==='chap'){sousM='mis';v='missions'}if(v==='pil')v='piloter';if(v==='ere'||v==='ctl'||v==='def'||v==='tal'||v==='gc'){sousM=v;if(v==='gc'){sousM='vs';sousV='gc'}v='missions'}if(v==='perte'){tri='perte';v='lignes'}tab=v;jeu()}, cacher:()=>{cacheInfo=S.mois;dessus()}, tri:v=>{tri=v;jeu()}, fam:v=>{fam=v;marc.q='';marc.n=12;const y=$('defile').scrollTop;jeu();$('defile').scrollTop=y},plusA:()=>{marc.n+=12;listeMarche()}, courbe:v=>{courbe=v;jeu()},
  pourquoi:fPourquoi, dest:fDest, ville:v=>fVille(...v.split(':')), ligne:k=>fLigne(k), avion:id=>fAvion(id), choix:fChoix, modele:fModele,
  lancerL:v=>{const[o,c,px,t,id]=v.split(':'),x=id?S.avions.find(a=>a.id==id&&!a.l&&!a.vs):nouvelAvion(S,t,'loc'),n=S.lignes.length;if(!x||existe(o,c)||interdit(S,t)||!peut(t,o,c)||S.caisse<REGLES.ouverture+(id?0:x.paye))return;S.caisse-=REGLES.ouverture+(id?0:x.paye);S.lignes.push({...nouvelleLigne(o,c),prix:+px});x.l=cle(o,c);if(!id)S.avions.push(x);fini();son('ding');
    if(n)return fLigne(cle(o,c));if(dlg.open)dlg.close();if(tab==='carte')mapJeu.cadrer([...S.hubs,...S.lignes.map(l=>l.c)])},
  expansion:()=>fExpansion(), expC:v=>{const x=expL[+v];x.ok=!x.ok;expVue()},
  expGo:()=>{const L=expL.filter(x=>x.ok&&!existe(x.o,x.c));if(!L.length||coutN(L)>S.caisse)return;for(const x of L){const q=nouvelAvion(S,x.t,'loc');S.caisse-=REGLES.ouverture+q.paye;q.l=cle(x.o,x.c);S.lignes.push({...nouvelleLigne(x.o,x.c),prix:x.prix});S.avions.push(q)}noter(S,TR(2179,L.length));fini();son('fete');ouvrir(`${tete(TR(1684))}<p>${TR(2180,L.length)}</p><button class="go" data-a="fermer">${TR(786)}</button>`)},
  jouerQ:()=>{videOK=S.pid+S.mois;dlg.close();ACT.jouer('1')},
  ouvrirL:v=>{const[o,c,px]=v.split(':');if(existe(o,c)||S.caisse<REGLES.ouverture)return;S.caisse-=REGLES.ouverture;S.lignes.push({...nouvelleLigne(o,c),prix:+px});fini();if(tab==='carte')mapJeu.cadrer([...S.hubs,...S.lignes.map(l=>l.c)]);fLigne(cle(o,c))},
  mettre:id=>{av(id).l=vueF;fini();fLigne(vueF,false)}, louerici:t=>{const x=nouvelAvion(S,t,'loc');if(S.caisse<x.paye||interdit(S,t))return;S.caisse-=x.paye;x.l=vueF;S.avions.push(x);fini();fLigne(vueF)}, retirer:id=>{av(id).l=null;fini();fLigne(vueF,false)},
  conseil:()=>{const l=ligne(S,vueF);l.prix=prixConseil(S,l);fini();fLigne(vueF,false)},
  pub:()=>{const l=ligne(S,vueF),c=coutPub(S,l);if(l.pub||S.caisse<c)return;S.caisse-=c;l.pub=3;l.age=Math.min(l.age,6);fini();fLigne(vueF,false)},
  fermerL:()=>ouvrir(`${tete(TR(914))}<p>${TR(913,nomL(ligne(S,vueF)),eur(REGLES.ouverture))}</p><button class="go" data-a="fermerLok">${TR(704)}</button>`),
  fermerLok:()=>{avionsDe(S,vueF).forEach(x=>x.l=null);S.lignes=S.lignes.filter(l=>l.k!==vueF);delete S.conc[vueF];dlg.close();fini()},
  acquerir:v=>{const[t,m]=v.split(':'),x=nouvelAvion(S,t,m);if(S.caisse<x.paye||interdit(S,t))return;S.caisse-=x.paye;S.avions.push(x);fini();
    const P=S.lignes.filter(l=>peut(t,l.o,l.c)),G=apports(S,x,P),L=P.map((l,i)=>({...l,g:G[i]})).sort((a,b)=>b.g-a.g);
    ouvrir(`${tete(AVIONS[t].nom+(m==='loc'?` ${TR(917)}`:` ${TR(918)}`))+avionSVG(t,S,S.nom)+(L.length?`<p>${TR(919)}</p><div>${L.map(l=>`<button class="dest" data-a="envoyer" data-v="${x.id}:${l.k}"><b>${nomL(l)}</b><b class="n ${cl(l.g)}">${TR(840,sg(l.g))}<span class="s d">${pl(avionsDe(S,l.k).length,TXT[526])}</span></button>`).join('')}</div>`:`<p>${TR(920)}</p>`)}<button class="go" data-a="dest">${TR(915)}</button><button data-a="avion" data-v="${x.id}">${TR(916)}</button>`)},
  envoyer:v=>{const i=v.indexOf(':'),k=v.slice(i+1);av(v.slice(0,i)).l=k;fini();fLigne(k)},
  cabine:v=>{const[id,k]=v.split(':'),x=av(id);if(x.cab===k)return;if(!x.neuf)S.caisse-=AVIONS[x.t].l;x.cab=k;fini();fAvion(id,false)},
  toutreviser:v=>{const{L}=aReviser(+v);if(!L.length)return;S.caisse-=prixRev(L);L.forEach(x=>x.u=0);noter(S,TR(1361,L.length));fini();son('ding')},
  reviser:id=>{const x=av(id);S.caisse-=AVIONS[x.t].l*REGLES.revision;x.u=0;fini();fAvion(id,false)},
  rendre:id=>{const x=av(id);if(x.neuf)return ACT.rendreok(id);ouvrir(tete(x.achat?TR(921):TR(922))+`<p>${nomA(x)}${x.l?TR(923,nomL(ligne(S,x.l))):''}. ${x.achat?TR(924,eur(cote(x))):TR(925)}</p><button class="go" data-a="rendreok" data-v="${id}">${x.achat?TR(744):TR(745)}</button>`)},
  rendreok:id=>{const x=av(id);S.caisse+=x.neuf?x.paye:x.achat?cote(x):0;S.avions=S.avions.filter(y=>y!==x);dlg.close();fini()},
  service:k=>{S.service=k;fini()}, revauto:()=>{S.revauto=!S.revauto;fini()},
  amel:k=>{const p=AMELIOS[k].prix;if(S.amel.includes(k)||S.caisse<p)return;S.caisse-=p;S.amel.push(k);noter(S,TR(926,AMELIOS[k].nom));fini()},
  sauver:()=>{const r=sauver(S);if(!r)return;noter(S,TR(1221));remplirMissions(S);fini();ouvrir(`${tete(TR(1223))}<p>${TR(1222,r.lignes,r.avions,eur(S.dette))}</p><h3>${TR(1225)}</h3><ul style="margin:0;padding-inline-start:20px"><li>${TR(1226)}</li><li>${TR(1227)}</li><li>${TR(1228)}</li><li>${TR(1229)}</li></ul><button class="go" data-a="fermer">${TR(773,nomMois(S.mois))}</button>`)},
  emprunt:v=>{if(S.fin)return;S.dette+=v*1e6;S.caisse+=v*1e6;fini()}, rembourse:()=>{const m=Math.max(0,Math.min(S.dette,S.caisse));S.dette-=m;S.caisse-=m;fini()},
  sons:()=>{sonsOn=!sonsOn;try{localStorage.setItem('compagnie-sons',sonsOn?1:0)}catch{}son('ding');jeu()},
  partager:async()=>{const d=S.x.defi,t=TR(927,dateJ(d.j),nomV(S.hub),eur(d.s));const dit=m=>{const e=$('pmsg');if(e)e.textContent=m;else ouvrir(tete(TR(928))+`<p>${m}</p>`)};
    if(window.Tel?.texte)return Tel.texte(t);
    if(navigator.share)try{return await navigator.share({text:t})}catch(e){if(e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(t);dit(TR(929))}catch{ouvrir(tete(TR(928))+`<textarea rows="5" readonly>${esc(t)}</textarea>`)}},
  langues:fLangue, langue:async k=>{if(k===LANGUE)return dlg.close();if(S)garder();try{localStorage.setItem('compagnie-langue',k)}catch{}await Promise.race([envoyer(),new Promise(r=>setTimeout(r,1500))]);location.reload()},
  classement:fClassement, publier:fPublier, autrePseudo:()=>{pseudo=[hz(PRE.length),hz(SUI.length),1+hz(99)];fPublier()},
  versCompte:()=>{dlg.close();if(S)accueil();mode='creer';vCompte();$('dcompte').open=true;$('compte').scrollIntoView();$('mail')?.focus()},
  publierok:async()=>{const m=$('pmsg'),x=scoreDe(vueT),t=vueT;try{localStorage.setItem('compagnie-pseudo',JSON.stringify(pseudo))}catch{}if(!(x.s>0))return;attente.ecrire([...attente.lire().filter(y=>y.t!==t||y.u!==joueur.uid),{u:joueur.uid,t,s:x.s,h:x.h}]);m.textContent=TR(453);
    const r=await Promise.race([publier(),new Promise(r=>setTimeout(()=>r('reseau'),12000))]);if(r==='ok')return fClassement(t);if($('pmsg'))$('pmsg').textContent=r==='ferme'?TR(892):TR(930)},
  volet:v=>{sousC=v;$('defile').scrollTop=0;jeu()}, voletM:v=>{sousM=v;$('defile').scrollTop=0;jeu()}, album:fAlbum, allies:fAllies, defis:fDefis, defi:fDefi,
  diriger:k=>{const D=S.x.dir,i=D.indexOf(k);if(i>=0)D.splice(i,1);else{D.push(k);direction(S)}fini();son('ding')}, main:()=>{const l=ligne(S,vueF);if(l.moi)delete l.moi;else l.moi=1;fini();fLigne(vueF,false)},
  batir:k=>{const p=prixB(S,k);if(S.caisse<p||nivB(S,k)>=maxB(S))return;const a=nomAer(S)[0];S.caisse-=p;S.x.aer[k]=nivB(S,k)+1;const b=nomAer(S)[0];noter(S,TR(1048,BATS[k].nom,nivB(S,k)));if(b!==a)noter(S,TR(1116,b));fini();son('ding');if(b!==a)confettis()},
  reclamer:()=>{const o=reclamer(S);if(!o)return;fini();son('fete');ouvrir(`${tete(TR(1058))}<h3>${o.nom}</h3><p class="gros n plus">+${eur(o.m)}</p><p>${et(o.e)}</p><p>${TR(1087,o.suite.nom)}</p><button class="go" data-a="fermer">${TR(786)}</button>`);confettis()},
  changer:i=>{const x=S.x;if(x.ch===S.mois||!x.mis[i])return;const[m]=x.mis.splice(+i,1);x.ch=S.mois;x.der1=m.t;if(!nouvelleMission(S,Math.random))x.mis.splice(+i,0,m);fini()},
  talent:k=>{const e=TALENTS[k].e;if(tal(S,k)||S.x.et<e)return;S.x.et-=e;S.x.tal.push(k);noter(S,TR(931,TALENTS[k].nom));if(k==='bureau')remplirMissions(S);fini()},
  renom:()=>{const e=prixRen(S);if(S.x.et<e)return;S.x.et-=e;S.x.ren++;fini()},
  filiale:k=>{const p=prixF(S,k),f=S.x.fil[k];if(S.caisse<p||nivF(S,k)>=MAXF)return;S.caisse-=p;if(f)f.n++;else S.x.fil[k]={n:1,f:1};noter(S,(f?`${TR(932)} `:`${TR(933)} `)+FILIALES[k].nom+'.');fini()},
  vendreF:k=>ouvrir(`${tete(TR(935))}<p>${TR(934,FILIALES[k].nom,eur(venteF(S,k)))}</p><button class="go" data-a="vendreFok" data-v="${k}">${TR(744)}</button>`),
  vendreFok:k=>{if(!S.x.fil[k])return;S.caisse+=venteF(S,k);delete S.x.fil[k];noter(S,TR(936,FILIALES[k].nom));dlg.close();fini()},
  signer:c=>{if(S.x.al.length>=maxAl(S)||S.rep<repAl(S)||estAl(S,c))return;S.x.al.push({c,n:24});for(const k in S.conc)if(S.conc[k].r===c)delete S.conc[k];noter(S,TR(937,COMPAGNIES[c][0]));dlg.close();fini()},
  camp:()=>{const p=prixCamp(S);if(S.caisse<p)return;S.caisse-=p;for(const l of actives(S)){l.pub=3;l.age=Math.min(l.age,6)}noter(S,TR(938));fini()},
  hubA:h=>{hubA=h;jeu()}, batirH:k=>{const p=prixH(S,hubA,k);if(S.caisse<p||nivH(S,hubA,k)>=maxB(S)||!S.hubs.includes(hubA)||hubA===S.hub)return;S.caisse-=p;((S.x.ah??={})[hubA]??={})[k]=nivH(S,hubA,k)+1;noter(S,TR(1496,nomV(hubA),BATS[k].nom,nivH(S,hubA,k)));fini();son('ding')},
  ouvrirCargo:()=>{if(rang(S)<NIVFRET||S.x.fr)return;S.x.fr=fret0();fini();son('ding')}, cargo:m=>fCargo(m),
  cargoPlus:v=>{const[m,t,n]=v.split(':');if(ajouterC(S,m,t,+n)){fini();fCargo(m,false)}}, cargoMoins:v=>{const[m,t,n]=v.split(':');if(retirerC(S,m,t,+n)){fini();fCargo(m,false)}},
  budgetI:v=>{const[g,b]=v.split(':');if(!S.x.inf?.[g]||+b>3)return;S.x.inf[g].b=+b;fini()}, offensive:g=>{if(offensive(S,g)){noter(S,TR(1497,REGIONS[g]));fini();son('ding')}},
  bloquer:n=>{if(bloquer(S,+n)){noter(S,TR(1498,n));fini()}},
  confort:()=>fConfort(), confortH:h=>{hC=+h;fConfort(false)}, confortK:k=>{const L=S.x.co[hC],i=L.indexOf(k);i<0?L.push(k):L.splice(i,1);fini();fConfort(false)},
  voletP:v=>{sousP=v;$('defile').scrollTop=0;jeu()},voletV:v=>{sousV=v;jeu()}, leg:r=>fLeg(r), legOk:v=>{const[r,a]=v.split(':');if(lancerLeg(S,r,+a)){dlg.close();fini();son('ding')}},
  lancerE:i=>{const o=S.x.er?.o[+i];if(o)ouvrir(`${tete(TR(1685))+regle(o.L)}<p>${TR(1683)}</p><button class="go" data-a="lancerEok" data-v="${i}">${TR(1684)}</button>`)}, lancerEok:i=>{if(lancerE(S,+i)){noter(S,TR(1686,S.x.er.c.n));dlg.close();fini();son('fete')}},
  finEre:()=>ouvrir(`${tete(TR(1689))}<p>${TR(1687)}</p><button class="go" data-a="finEreOk">${TR(1688)}</button>`), finEreOk:()=>{if(!S.x.er?.c)return;S.x.er.c=null;offresE(S);dlg.close();fini()},
  pouvoir:k=>{if(acheterP(S,k)){noter(S,TR(1690,POUVOIRS[k].nom,nivP(S,k)));fini();son('ding')}},
  ctl:v=>{const[n,j]=v.split(':').map(Number),i=S.x.ct?.L[n];if(!i)return;const w=i.w.reduce((a,b)=>a+b,0),t=i.q.reduce((a,b)=>a+b,0);if(libreC(S)[j]>0&&t<w+1&&(i.q[j]<i.w[j]||!i.w[j]&&i.q[j]<2))i.q[j]++;else i.q[j]=0;fini()}, ctlAuto:()=>{repartirC(S);fini()}, ctlVide:()=>{for(const i of S.x.ct.L)i.q=[0,0,0];fini()},
  ...ACTP,
  urg:v=>fUrg(v),urgGo:async v=>{await chargerPistes();lancerPil(Urg.vol(Urg.de(v),nvPi))},piloterOnglet:()=>{dlg.close();tab='piloter';sousP='def';jeu();setTimeout(()=>document.querySelector('[data-a=urg]')?.closest('.sec').scrollIntoView({block:'start'}),60)},volMien:async()=>{await chargerPistes();const L=S.lignes.filter(l=>S.avions.some(a=>a.l===l.k&&!a.neuf)),l=L[Math.floor(Math.random()*L.length)],t=S.avions.find(a=>a.l===l.k&&!a.neuf).t,de=l.o||S.hubs[0],o={t,c:l.c,o:de,r:null,e:0,te:['jour','jour','soir','nuit','gris','pluie'][Math.floor(Math.random()*6)],ve:['calme','moyen','moyen'][Math.floor(Math.random()*3)],pn:0,as:nvPi,g:1+Math.floor(Math.random()*9e5),ph:'tout'},V=volLibre({...o,c:de});V.o={...o,o:de};V.mi=Route.mission(S,V);V.arr=volLibre({...V.o,ph:'app'});V.arr.mien=l.k;fMission(V)},carnet:()=>fCarnet(),tour:v=>fTour(v),tourV:async v=>{const[id,i,ph]=v.split(':');await chargerPistes();const V=Tour.vol(S,Tour.de(id),+i,ph,nvPi);if(ph==='tout')fMission(V);else lancerPil(V)},
  piloter:v=>{if(v==='re'){if(!dernP)return;if(dernP.k==='jour')return lanceJour();return lancerPil(dernP.k==='lic'?volLicence(S,Math.min(MAXLIC-1,S.x.pi.n)):dernP)}if(v==='ligne')return volP&&lancerPil(volP);if(v==='lic')return lancerPil(volLicence(S,S.x.pi.n));lancerPil(volCelebre(+v.split(':')[1]))}, pilGo:()=>lancerPil.go(),
  atelier:()=>{atVu=S.mois;if(S.x.gd)S.x.gd.a=1;fAtelier()}, atTout:()=>{const a=calculMois(S).net;let n=0;for(const p of plansV)if(p.reg&&ligne(S,p.k)){appliquerP(S,p.reg?{...p.reg,k:p.k}:p);n++}const g=calculMois(S).net-a;fini();son('ding');fAtelier(TR(1779,pl(n,TXT[518]),sg(g)))},
  atUn:k=>{const p=plansV.find(y=>y.k===k),a=calculMois(S).net;if(p?.t==='stop'&&!confirmeAt[k]){confirmeAt[k]=1;const b=[...dlg.querySelectorAll('[data-a=atUn]')].find(y=>y.dataset.v===k);if(b)b.textContent=TR(1780);return}if(!p||!appliquerP(S,p))return;const g=calculMois(S).net-a;fini();son('ding');fAtelier(TR(1781,sg(g)))},
  atLigne:()=>{const l=ligne(S,vueF),p=l&&planL(S,l);if(!p)return;if(p.t==='stop')return ACT.fermerL();if(appliquerP(S,p)){fini();son('ding');fLigne(l.k)}},
  eclair:i=>{if(lancerC(S,+i)){noter(S,TR(1782));fini();son('ding')}}, eclairX:()=>{offresC(S);S.x.ec.j=S.mois;fini()},
  signerG:id=>{if(signerG(S,+id)){noter(S,TR(1691));fini();son('ding')}}, contreA:()=>{if(contreAttaque(S)){noter(S,TR(1692));fini();son('ding')}},
  vsp:id=>fVs(id), vspOk:v=>{const[i,a]=v.split(':');if(lancerVs(S,+i,+a)){dlg.close();fini();son('ding')}},
  recherche:k=>{if(lancerR(S,k)){noter(S,TR(1355,RECH[k].nom));fini();son('ding')}},
  chantier:k=>{const C=CHANTIERS[k];if(enCours(S)||S.x.ch2[k]!==undefined||S.caisse<C.prix||rang(S)<C.rang)return;S.caisse-=C.prix;S.x.ch2[k]=C.n;noter(S,TR(939,C.nom));fini()},
  defiok:id=>{const n=$('dnom').value.trim()||hasard();if(nomPris(n)){$('dmsg').textContent=TR(903);return}const h=q=>Math.floor(Math.random()*q),t=h(COULEURS_LIBRES);const o={nom:n,teinte:t,teinte2:(t+1+h(COULEURS_LIBRES-1))%COULEURS_LIBRES,motif:h(MOTIFS_LIBRES)};S=id==='jour'?partieJour(jourJ(),o):partieDefi(id,o);S.pid=nouvelId();garder();dlg.close();entrer()},
  hub2:()=>{ouvrir(`${tete(TR(941))}<p class="s d">${TR(940,eur0(REGLES.hub))}</p><input type="search" enterkeyhint="search" id="h-q" placeholder="${TR(627)}" aria-label="${TR(627)}"><div id="h-l"></div>`);listeHub2('')},
  hub2ok:c=>{if(S.caisse<REGLES.hub||S.hubs.length>rang(S))return;S.caisse-=REGLES.hub;S.hubs.push(c);noter(S,TR(942,nomV(c)));dlg.close();fini()},
  boutique:()=>{if(Caisse.visible())fBoutique()},achat:id=>{const x=ARTICLES.find(a=>a.id===id);if(!Caisse.prete()||avantage(x)&&enDefiJour(S))return;avantage(x)&&!S.x.ach?ouvrir(`${tete(TR(1186))}<p><b>${x.nom}</b>, ${Caisse.prix(x)}</p><p class="pech">${horsC}</p><p class="s d">${TR(1207)}</p><button class="go" data-a="achatOk" data-v="${id}">${TR(1196)}</button><button data-a="boutique">${TR(783)}</button>`):ACT.achatOk(id)}, achatOk:id=>{const x=ARTICLES.find(a=>a.id===id);x.choix?fChoixAvion(x):payer(id)},achatM:v=>{const[i,t]=v.split(':');payer(i,t)},
  deco:()=>{if(Droits.a('directeur'))fDeco()}, decor:v=>{const[k,i]=v.split(':');if(!Droits.a('directeur')||!['teinte','teinte2','motif','liv'].includes(k))return;S[k]=+i;fini();fDeco(false)},
  decider:i=>{const m=choisir(S,+i);noter(S,m);fini();ouvrir(`${tete(TR(945))}<p>${m}</p><p>${TR(944,eur(S.caisse))}</p><button class="go" data-a="fermer">${TR(786)}</button>`)},
  jouer:v=>{if(+v>3&&!Droits.a('directeur'))return;if(S.fin)return fRapport([S.der]);if(S.choix)return fChoix();if(!actives(S).length&&videOK!==S.pid+S.mois)return fVide();son('vol');enVol=true;$('jouer').disabled=$('trois').disabled=true;
    envol(async()=>{const R=[];for(let i=0;i<+v;i++){if(i)await new Promise(r=>setTimeout(r)); // l'écran respire entre deux mois
      const f0=S.x.defi?.f;R.push(jouerMois(S,tirage(S)));if(S.fin||S.choix||S.caisse<0||S.x.defi?.f!==f0)break}enVol=false;$('jouer').disabled=$('trois').disabled=false;fini();fRapport(R);fete(R)})}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||enVol)return;const id=b.id;ACT[b.dataset.a](b.dataset.v);if(id&&$(id)&&document.activeElement===document.body)$(id).focus({preventScroll:true})});
document.addEventListener('input',e=>{const t=e.target,i=t.id;
  if(i==='nom'){neuf.nom=t.value;$('nomsg').textContent='';$('apercu').innerHTML=avionSVG('A21N',neuf,neuf.nom);$('lancer').textContent=TR(484,t.value.trim()||TR(485),nomV(neuf.hub))}
  else if(i==='qhub')listeHub();
  else if(i==='l-a'||i==='l-v')listeLib(i,plat(t.value.trim()));
  else if(i==='h-q')listeHub2(plat(t.value.trim()));
  else if(i==='m-q'){marc.q=t.value;marc.n=12;listeMarche()} else if(i==='m-m'||i==='m-t'){marc[i.slice(2)]=t.value;marc.n=12;listeMarche()}
  else if(i==='prix'){ligne(S,vueF).prix=+t.value;estime()} else if(i==='vols'){ligne(S,vueF).f=t.value/100;estime()}
  else if(i?.startsWith('d-')){dOpt[i.slice(2)]=t.value;listeDest()}
  else if(i==='a-l'){av(t.dataset.id).l=t.value||null;fini()}});
document.addEventListener('change',e=>{if(e.target.id==='voir')$('mdp').type=e.target.checked?'text':'password';if(e.target.id==='prix'||e.target.id==='vols')fini()});
// Touche loupe ou Entrée du clavier : on range le clavier pour montrer les résultats
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.type==='search'){e.preventDefault();e.target.blur()}});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
let larg=0;const obsB=new ResizeObserver(()=>{if(S&&tab==='bilan'&&larg!==$('corps').clientWidth){larg=$('corps').clientWidth;barres()}});obsB.observe($('corps'));

// Touche « retour » d'Android : fermer la feuille, puis revenir à la carte, puis à l'accueil. Renvoie false pour quitter.
window.retourAppli=()=>{if(enVol)return true;{const v=document.getElementById('vol3');if(v){v.querySelector('#v3-x')?.click();return true}}if(dlg.open){dlg.close();return true}if(!$('jeu').hidden){if(tab!=='carte'){$('o-carte').click();return true}ACT.quitter?ACT.quitter():accueil();return true}if(!$('creer').hidden){accueil();return true}return false};
// ================= mise à jour toute seule (site et site installé ; dans l'application, le Play Store s'en charge)
// La nouvelle version se télécharge en arrière-plan. Elle s'installe quand on quitte l'écran, ou tout de suite avec le bouton,
// puis la compagnie ouverte est reprise. VERSION est remplie par build.js avec le numéro de sw.js.
const VERSION=64;let versionPrete=false;window.versionJeu=()=>VERSION;
const calme1=()=>!enVol&&$('creer').hidden&&!($('accueil').hidden?false:[...document.querySelectorAll('#accueil input')].some(i=>i.value&&i.type!=='checkbox'));
function installer(){if(!calme1())return;if(S)garder();try{sessionStorage.setItem('suite',S?S.pid+' '+Date.now():'')}catch{}location.reload()}
async function verifierVersion(){
  try{const n=Math.max(0,...(await caches.keys()).map(k=>+(/^compagnie-v(\d+)$/.exec(k)?.[1]||0)));if(n<=VERSION||versionPrete)return;versionPrete=true;
    let d=0;try{d=+sessionStorage.getItem('majv')===n;sessionStorage.setItem('majv',n)}catch{}if(d)return; // déjà essayé : ne jamais recharger en boucle
    if(document.hidden||!$('accueil').hidden&&!dlg.open&&calme1())return installer(); // rien en cours : tout de suite
    document.body.insertAdjacentHTML('beforeend',`<div id="maj" role="status"><span>${TR(1362)}</span><button class="go" data-a="installer">${TR(1363)}</button></div>`)}catch{}
}
async function suivreVersions(){
  try{const r=await navigator.serviceWorker.register('sw.js'),voir=()=>{if(navigator.onLine)r?.update().catch(()=>{});verifierVersion()};
    navigator.serviceWorker.addEventListener('controllerchange',verifierVersion);
    addEventListener('visibilitychange',()=>{if(!document.hidden)voir();else if(versionPrete&&$('maj'))installer()});
    addEventListener('online',voir);setInterval(voir,9e5)}catch{}
}
// ================= démarrage
if(LANGUE!=='fr'){document.querySelectorAll('[data-t]').forEach(e=>e.innerHTML=TXT[e.dataset.t])}
document.title=TR(946);for(const i of['qhub']){$(i).placeholder=TR(627);$(i).setAttribute('aria-label',TR(627))}$('heros').alt=TR(947);
(async()=>{
  const c=await charger(null);parties=c.parties;morts=c.morts;
  if(!c.l){let v=null;try{v=valider(JSON.parse(await Stockage.lire('compagnie-v1')))}catch{}if(v)parties.push(v)}
  if(!EN_LIGNE){accueil();if(window.claude?.use)await relier();else{sync='local';etat()}return}
  // On attend de savoir si le joueur est déjà connecté avant d'afficher le formulaire
  let vu=false;const sans=()=>{if(!vu){vu=true;sync='local';accueil()}};setTimeout(sans,1200);
  Comptes.surChange(u=>{if(!u&&!joueur)return sans();vu=true;changerJoueur(u)});
  if('serviceWorker' in navigator&&!EDITION.boutique)suivreVersions();
})();
}
