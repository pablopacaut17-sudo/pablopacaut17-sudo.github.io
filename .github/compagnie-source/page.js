// Écrans et actions
{
const FNB={},nb=(x,d=0)=>(FNB[LOC+d]??=new Intl.NumberFormat(LOC,{minimumFractionDigits:d,maximumFractionDigits:d})).format(x);
const eurB=x=>{const a=Math.abs(x),s=x<0&&Math.round(a/1e3)?'−':'';return s+(a>=9.9995e9?nb(a/1e9,a<1e11?2:1)+'\u00a0Md€':a>=999500?nb(a/1e6,a<1e8?2:1)+'\u00a0M€':nb(Math.round(a/1e3))+'\u00a0k€')};
const eur=x=>iso(eurB(x));
const eur0=x=>iso(x%1e6||Math.abs(x)>=9.9995e9?eur(x):nb(x/1e6)+'\u00a0M€');
const iso=t=>DROITE?'\u2066'+t+'\u2069':t;
const sg=x=>iso((x>0?'+':'')+eur(x)), cl=x=>x<0?'moins':'plus', cap=s=>s[0].toUpperCase()+s.slice(1), pct=x=>iso(nb(x*100)+'\u00a0%'), pl=plur, bas=s=>LANGUE==='de'?s:s.toLowerCase();
const PAYS={};let noms=null;try{noms=new Intl.DisplayNames([LOC],{type:'region'})}catch{}
const pays=c=>{const p=VILLES[c][6];return PAYS[p]??=(()=>{try{return noms.of(p)}catch{return p}})()};
const REC={},rech=c=>REC[c]??=plat(nomV(c)+' '+pays(c)+' '+(LANGUE==='fr'?'':VILLES[c][0]+' ')+(VILLES_EN[c]||'')+' '+c+' '+VILLES[c][7].nom),trouve=(c,q)=>{const r=rech(c);return r.startsWith(q)||r.includes(' '+q)||r.includes('-'+q)||c.toLowerCase()===q};
const parTaille=(x,y)=>VILLES[y][3]-VILLES[x][3]||nomV(x).localeCompare(nomV(y),LOC);
const heures=h=>{const m=Math.round(h*60);return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')};
const plat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').replace(/[-'’‘–.]/g,' ').replace(/ +/g,' ').trim();
let S=null,tab='carte',enVol=false,parties=[],tri='net',fam='Tous',courbe='net',cacheInfo=-1,neuf=null;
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
  if(joueur){el.innerHTML=`<div class="cie" style="margin-top:18px"><p class="s">Connecté avec</p><b style="overflow-wrap:anywhere">${esc(joueur.email)}</b><div class="fx" style="margin-top:10px"><button data-a="sortir" style="background:#2b4159">Me déconnecter</button><button data-a="supCompte" style="background:none;text-decoration:underline">Supprimer mon compte</button></div></div>`;return}
  const n=mode==='creer';
  el.innerHTML=`<form id="fcompte" class="cie" style="margin-top:18px;display:grid;gap:10px"><div class="puces" style="padding:0"><button type="button" data-a="modeC" data-v="entrer" aria-pressed="${!n}">Se connecter</button><button type="button" data-a="modeC" data-v="creer" aria-pressed="${n}">Créer un compte</button></div>
  <label for="mail">E-mail</label><input class="ch" id="mail" name="email" type="email" autocomplete="username" autocapitalize="none" spellcheck="false" required>
  <label for="mdp">Mot de passe${n?' (8 caractères ou plus)':''}</label><input class="ch" id="mdp" name="password" type="password" autocomplete="${n?'new-password':'current-password'}" ${n?'minlength="8"':''} required>
  <label class="s" style="display:flex;gap:8px;align-items:center;min-height:32px"><input type="checkbox" id="voir" style="width:20px;height:20px">Afficher le mot de passe</label>
  ${n?'<label class="s" style="display:flex;gap:8px;align-items:flex-start;min-height:44px"><input type="checkbox" id="age" required style="width:22px;height:22px;flex:none"><span>J’ai 15 ans ou plus, ou l’accord d’un parent, et j’ai lu la page <a href="confidentialite.html">Confidentialité</a>.</span></label>':''}
  <p class="s" id="cmsg" role="status" style="font-weight:600"></p><button class="go grand" id="cgo">${n?'Créer mon compte':'Retrouver ma compagnie'}</button>${n?'<p class="s">Choisis un mot de passe que tu n’utilises nulle part ailleurs.</p>':'<button type="button" data-a="oubli" style="background:none;text-decoration:underline">Mot de passe oublié ?</button>'}</form>`;
}
document.addEventListener('submit',async e=>{
  if(e.target.id!=='fcompte')return;e.preventDefault();const m=$('mail').value.trim(),p=$('mdp').value,b=$('cgo');b.disabled=true;$('cmsg').textContent='Un instant…';
  try{await Comptes[mode](m,p)}catch(x){if($('cmsg')){$('cmsg').textContent=Comptes.mot(x);b.disabled=false}}
});
async function changerJoueur(u){
  if(S&&u&&joueur&&u.uid===joueur.uid)return;
  clearTimeout(minut);const anonymes=!joueur?parties:[];joueur=u;base=null;sale=new Set();sync=u?'attente':'local';mode='entrer';if(dlg.open)dlg.close();
  const c=await charger(u);if(joueur!==u)return;parties=c.parties;morts=c.morts;accueil();
  if(u){await relier();publier();if(joueur===u&&anonymes.length)proposer(anonymes)}
}
function proposer(L){
  ouvrir(tete('Garder ces compagnies ?')+`<p>${L.map(p=>'<b>'+esc(p.nom)+'</b>').join(', ')} : sur cet appareil, sans compte. Ajouter à ton compte ?</p><button class="go" data-a="adopter">Ajouter à mon compte</button><button data-a="fermer">Pas maintenant</button>`);
  ACT.adopter=async()=>{for(const p of L)if(!parties.some(x=>x.pid===p.pid)){parties.push(p);sale.add(p.pid)}ecrireTout();await Stockage.ecrire(JSON.stringify({parties:[]}),cleDe(null));envoyer();dlg.close();accueil()};
}
function plusRecente(p){ouvrir(tete('Une version plus récente existe')+`<p>Tu as joué ailleurs jusqu’en ${nomMois(p.mois,1)}. La reprendre ?</p><button class="go" data-a="recente">Reprendre la plus récente</button><button data-a="fermer">Garder celle-ci</button>`);ACT.recente=()=>{parties[parties.findIndex(x=>x.pid===p.pid)]=p;S=p;garder();dlg.close();jeu()}}
const ETATS={
  ok:()=>EN_LIGNE?'Tout est enregistré sur ton compte : connecte-toi sur n’importe quel appareil pour retrouver tes compagnies.':'Tes compagnies sont reliées à ton compte Claude : tu les retrouves en rouvrant ce lien, sur n’importe quel appareil.',
  attente:()=>'Recherche de tes compagnies…',
  coupe:()=>'Pas de liaison avec le serveur. Tu peux jouer : tout est gardé ici et sera envoyé au retour de la connexion.',
  local:()=>EN_LIGNE?'Sans compte, tes compagnies restent dans ce navigateur seulement.':'Tes compagnies restent dans ce navigateur : rouvre ce lien au même endroit pour les retrouver. Pour changer d’appareil, garde ton code de sauvegarde (onglet Bilan).'};
function etat(){$('etat').textContent=ETATS[sync]()}

// ================= accueil et création
const montrer=id=>{for(const x of['accueil','creer','jeu'])$(x).hidden=x!==id;scrollTo(0,0)};
function accueil(){
  S=null;montrer('accueil');parties.sort((a,b)=>(b.t||0)-(a.t||0));
  $('cies').innerHTML=parties.map((p,i)=>`<div class="cie">${avionSVG('A320',p,p.nom)}<div class="rg"><div><h3>${esc(p.nom)}</h3><p class="s">${nomV(p.hub)} · ${cap(nomMois(p.mois,1))}</p></div><b class="n">${eur(p.caisse)}</b></div><div class="fx" style="margin-top:10px"><button class="${i?'':'go'}" data-a="reprendre" data-v="${p.pid}" style="flex:1;${i?'background:#2b4159':''}">${p.fin?'Voir la fin':'Reprendre'}</button><button data-a="effacer" data-v="${p.pid}" style="background:#2b4159">Supprimer</button></div></div>`).join('');
  majEv();$('jour').innerHTML=(evJ?`<div class="cie" style="margin-bottom:12px"><h3>${evJ.ico} ${evJ.nom}</h3><p class="s">Jusqu’au ${dateF(evJ.fin)} : des missions spéciales dans chacune de tes compagnies.</p></div>`:'')+carteJour()+(EN_LIGNE?'<button data-a="classement" style="width:100%;margin-top:8px;background:#2b4159">Classement des joueurs</button>':'');$('blangue').innerHTML='<span aria-hidden="true">🌐</span> '+LANGUES[LANGUE];
  const inv=EN_LIGNE&&!joueur;$('neuve').textContent=parties.length?'Créer une autre compagnie':inv?'Jouer sans compte':'Créer ma compagnie';$('neuve').className='grand'+(parties.length?'':' go');if(!parties.length)$('neuve').textContent='Jouer maintenant';$('dcompte').hidden=!EN_LIGNE;$('dcompte').open=!!joueur;$('scompte').hidden=!!joueur;vCompte();etat();
  try{const[id,t]=(sessionStorage.getItem('suite')||'').split(' ');if(id&&parties.some(p=>p.pid===id)){sessionStorage.removeItem('suite');if(Date.now()-t<864e5)ACT.reprendre(id)}}catch{}
}
const DEB=['Air','Aéro','Ailes','Vols','Ciel'],SUI=['Mirabelle','Cigogne','Mistral bleu','Corail','Papaye','Zinnia','Tournesol','Marmotte','Sirocco','Lagune','Myrtille','Grand Large','Comète','Caramel','Baobab','Jasmin'];
const hasard=()=>{const r=L=>L[Math.floor(Math.random()*L.length)];let n;do n=r(DEB)+' '+r(SUI);while(n.length>18||nomPris(n));return n};
let mapHub=null,regHub='EU';
const niveau=c=>{const a=aisance(c)*(VILLES[c][7].piste<1800?.45:1);return a>12500?['Facile',0]:a>8500?['Moyen',1]:a>4500?['Difficile',2]:['Très difficile',3]};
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
  $('fiche').innerHTML=`<div class="rg"><h3>${nomV(v.hub)}</h3><b>${niveau(v.hub)[0]}</b></div><p class="s">${esc(V[7].nom)}, ${pays(v.hub)} · piste de ${nb(V[7].piste)} m · altitude ${nb(V[7].alt)} m · ${pl(pr,'destination')} à moins de 4 000 km${v.hub==='LYS'?' · conseillé pour débuter':''}</p><div class="jl">${j('Clients',H.dem/9.4)}${j('Taxes',H.taxe/1.27)}${j('Frais de siège',H.siege/1.25)}</div>`;
  $('modes').innerHTML=Object.entries(MODES).map(([k,m])=>`<button id="md${k}" data-a="mode" data-v="${k}" aria-pressed="${v.mode===k}"><b>${m.nom}</b><br><span class="s">${m.txt}</span></button>`).join('');
  $('lancer').textContent=`Fonder ${v.nom.trim()||'ma compagnie'} à ${V[0]}`;listeHub();mapHub.trace();
}
function listeHub(){
  const q=plat($('qhub').value.trim());
  $('rhub').innerHTML=Object.entries(REGIONS).map(([k,n])=>`<button id="rg${k}" data-a="regHub" data-v="${k}" aria-pressed="${!q&&regHub===k}">${n}</button>`).join('');
  $('lhub').innerHTML=Object.keys(VILLES).filter(c=>q?trouve(c,q):VILLES[c][5]===regHub).sort(parTaille).slice(0,60).map(c=>`<button class="dest" data-a="choisirHub" data-v="${c}" ${verrou('hub',c)?'disabled':''}><span><b>${nomV(c)}${c===neuf.hub?' (choisi)':''}</b> <span class="s">${pays(c)}</span></span><span class="s">${verrou('hub',c)?'Version complète':niveau(c)[0]}</span></button>`).join('')||'<p style="padding:12px 0">Aucune ville trouvée. Essaie un autre nom.</p>';
}

// ================= jeu
const ICO={piloter:'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18ZM3.500 13h5l1.500 2h4l1.500-2h5M12 7v3',missions:'M7 4h10v6a5 5 0 0 1-10 0ZM7 6H4v1a4 4 0 0 0 4 4M17 6h3v1a4 4 0 0 1-4 4M12 15v4M8 20h8',carte:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3ZM9 3v15M15 6v15',lignes:'M5 19a2 2 0 1 0 0-.1M19 5a2 2 0 1 0 0-.1M7 18C10 8 14 16 17 6',flotte:'M3 13l7-3V4.500a1.500 1.500 0 0 1 3 0V10l8 4v2l-8-2v4l2 2H8l2-2v-4l-7 1Z',compagnie:'M4 21V7l8-4 8 4v14ZM9 21v-5h6v5M8 10h2M14 10h2',bilan:'M4 20h16M6 20v-7M11 20V6M16 20v-10'};
const NOMT={carte:'Carte',lignes:'Lignes',flotte:'Avions',piloter:'Piloter',missions:'Missions',compagnie:'Siège',bilan:'Bilan'};
let sousM='mis',sousC='gest';
let mapJeu=null,dernTab='';
const nomA=x=>AVIONS[x.t].nom+' n° '+x.id, libres=()=>S.avions.filter(x=>!x.l&&!x.vs);
// Avions en vol au même moment, d'après les vrais temps de vol et le nombre de vols réglé. gab : taille dessinée
const trafic=l=>{const A=avionsDe(S,l.k),d=dist(l.o,l.c),h=A.reduce((x,a)=>x+rotations(d,a.t,S)*l.f*2*duree(d,a.t),0)/720,s=Math.max(0,...A.map(a=>AVIONS[a.t].s));return{actif:A.length,vol:A.length?Math.max(1,Math.min(A.length,5,Math.round(h))):0,esc:.7+5*(1-l.f),gab:s>350?1.25:s>220?1.1:s>90?.9:.7}};
function entrer(){majEv();leverFin(S);if(!S.fin)remplirMissions(S);montrer('jeu');tab='carte';dernTab='';cacheInfo=-1;
  mapJeu??=Carte($('cjeu'),()=>S?{hubs:S.hubs,lignes:bloc(()=>S.lignes.map(l=>({...l,...trafic(l),perd:S.der&&parK(S.der.lignes,l.k)?.net<0})))(),teinte:S.teinte}:{hubs:[],lignes:[]},c=>{if(enVol||!S)return;c[0]==='@'?fLigne(c.slice(1)):toucherVille(c)});
  if(!$('dessus'))$('cjeu').insertAdjacentHTML('beforeend','<div id="dessus"></div>');
  jeu();mapJeu.cadrer([...S.hubs,...S.lignes.map(l=>l.c)]);if(S.fin)fRapport([S.der].filter(Boolean));
  if(S.x.nouv){delete S.x.nouv;garder();if(!S.fin)fNouv()}
  else{const o=prendreCadeau(S);if(o){garder();jeu();fCadeau(o);confettis()}}
}
const danger=()=>{const m=S.hist.length&&!S.fin?faillite(S):-1;return m<0?'':`<b>Danger :</b> à ce rythme, c’est la faillite en ${nomMois(m,1)}.`};
const perte=p=>S.hist.length&&!S.fin&&p.net<0,alerte=p=>`<button class="pech" data-a="pourquoi" style="display:block;width:100%;text-align:start;margin-block:12px;font-weight:400"><span>${danger()||`Tu vas perdre <b>${eur(-p.net)}</b> ce mois-ci.`}</span> <b style="text-decoration:underline;white-space:nowrap">Voir pourquoi</b></button>`;
// Longues listes : le début tout de suite, la suite quand on descend
let lotT='',lotN=0,lotR=[],lotF=null,lotO=null;
function lot(L,f,n){lotF=f;const k=Math.max(n,lotN);lotR=L.slice(k);lotN=Math.min(k,L.length);return L.slice(0,k).map(f).join('')+(lotR.length?`<div id="lot" data-n="${n}" style="height:60px"></div>`:'')}
function lotSuite(){const e=$('lot');lotO?.disconnect();if(!e)return;lotO=new IntersectionObserver(E=>{if(!E.some(x=>x.isIntersecting))return;const n=+e.dataset.n,T=lotR.splice(0,n);lotN+=T.length;e.insertAdjacentHTML('beforebegin',T.map(lotF).join(''));if(!lotR.length){lotO.disconnect();e.remove()}else{lotO.unobserve(e);lotO.observe(e)}},{root:$('defile'),rootMargin:'999999px 0px 900px 0px'});lotO.observe(e)}
const jeu=()=>bloc(jeu_)();
function jeu_(){
  $('cie').textContent=S.nom;$('date').textContent=cap(nomMois(S.mois,1))+' · '+RANGS[rang(S)][0];$('caisse').textContent=eur(S.caisse);$('btq').disabled=!Caisse.visible();$('btq').setAttribute('aria-label','En caisse '+eur(S.caisse)+', réputation '+S.rep+' sur 100'+(Caisse.visible()?'. Ouvrir la boutique':''));$('panier').toggleAttribute('hidden',!Caisse.visible());$('rep').textContent='réputation '+S.rep+'/100';
  $('onglets').innerHTML=Object.keys(NOMT).map(t=>`<button role="tab" id="o-${t}" data-a="onglet" data-v="${t}" aria-selected="${t===tab}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[t]}"/></svg>${NOMT[t]}${t==='missions'&&aDepenser()?'<i class="pt" role="img" aria-label="étoiles à dépenser"></i>':''}</button>`).join('');
  const p=calculMois(S);$('prev').textContent=sg(p.net);$('prev').className='n '+cl(p.net);$('jouer').textContent=S.fin?'Faillite : que faire ?':S.choix?'Répondre':'Jouer '+nomMois(S.mois);$('trois').hidden=!S.hist.length||!!S.choix||!!S.fin;
  $('cjeu').hidden=tab!=='carte';$('defile').hidden=tab==='carte';
  if(tab==='carte'){dessus();if(perte(p))$('dessus').insertAdjacentHTML('beforeend',alerte(p));mapJeu.trace()}
  else{if(lotT!==tab+tri){lotT=tab+tri;lotN=0}$('corps').innerHTML={lignes:vLignes,flotte:vFlotte,piloter:vPil,missions:vMissions,compagnie:vCompagnie,bilan:vBilan}[tab](p);if(['lignes','bilan'].includes(tab)&&perte(p))$('corps').insertAdjacentHTML('afterbegin',alerte(p));if(tab==='bilan')barres()}
  {const b=$('corps').querySelector('.puces [aria-pressed=true]');if(b)b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.offsetLeft-70}
  if(dernTab!==tab){$('defile').scrollTop=0;dernTab=tab}if(tab==='lignes'||tab==='flotte')lotSuite();else lotO?.disconnect();
}
function dessus(){
  const et=[[S.lignes.length,'Ouvre ta première ligne : touche une ville ou parcours la liste','dest','','Choisir une ville'],[S.avions.length,'Loue un avion pour cette ligne','ligne',S.lignes[0]?.k,'Voir les avions conseillés'],[1,'','','',''],[actives(S).length,'Affecte ton avion à la ligne','ligne',S.lignes[0]?.k,'Régler la ligne'],[S.hist.length,'Tout est prêt : joue ton premier mois','jouer','1','Jouer le mois']];
  const i=et.findIndex(e=>!e[0]),I=i===0?idees(S,S.hub):[];let h='';
  if(I.length)h+=`<div class="guide"><p class="s">Premiers pas, 1 sur 4</p><b>Choisis ta première ligne. Les plus rentables pour toi :</b>${I.map(x=>idee(S.hub,x)).join('')}${coutL(I[0])<=S.caisse?`<button class="go" data-a="lancerL" data-v="${S.hub}:${I[0].c}:${I[0].prix}:${I[0].t}" style="width:100%;white-space:normal">Lancer ${nomV(I[0].c)}, avion compris</button>`:''}<button data-a="dest" ${coutL(I[0])<=S.caisse?'style="width:100%;background:#e9edf2;color:#0b1622"':''}>Voir toutes les villes</button></div>`;else
  if(i>=0)h+=`<div><p class="s">Premiers pas, ${[1,2,0,3,4][i]} sur 4</p><b>${et[i][1]}</b><br><button style="margin-inline-end:6px" data-a="${et[i][2]}" data-v="${et[i][3]||''}">${et[i][4]}</button>${i===4&&aInaug()?`<button data-a="inaug" data-v="${aInaug().k}" style="background:#e9edf2;color:#0b1622">✈️ Piloter le premier vol</button>`:''}</div>`;
  if(S.info&&cacheInfo!==S.mois)h+=`<div class="rg"><div><b>${esc(S.info.t)}</b><p class="s">${esc(S.info.d)}</p></div><button class="x" data-a="cacher" aria-label="Fermer l’actualité">×</button></div>`;
  if(i<0&&!S.fin&&(S.x.defi?.id!=='jour'||S.x.defi.f)&&calculMois(S).net>=0){const C=chapitre(S),n=butsC(S).filter(b=>b.ok).length;if(ere(S)&&n<3)h+=`<button class="pas" data-a="onglet" data-v="ere"><span><b>${ERES[ere(S).L[0]].ico} ${ERES[ere(S).L[0]].nom}</b></span><b>encore ${ere(S).m} mois</b></button>`;else h+=`<button class="pas" data-a="onglet" data-v="chap"><span><b>${C.nom}</b></span><b>${n===3?'Récompense à prendre':n+' sur 3'}</b></button>`;}
  {const D=i<0?debuts():null;if(D){const p=D.pr[0],s=p||D.L.find(x=>!x.pris);h+=`<button class="pas" data-a="debuts"><span>🧭 <b>${s.d[1]}</b></span><b>${p?'Prime à prendre':D.n+' sur '+ETD.length}</b></button>`}}
  if(i<0&&!S.fin){const n=aFaire().length;if(n)h+=`<button class="pas" data-a="afaire"><span><b>📋 À faire</b></span><b class="n">${n}</b></button>`}
  $('dessus').innerHTML=h;
}
// Les débuts guidés : huit étapes, une petite prime chacune, dans l'ordre qu'on veut. Seulement pour une jeune compagnie, hors défis.
const ETD=[['🗺️','Ouvre une deuxième ligne','Deux lignes, c’est deux fois plus de chances de gagner de l’argent.',()=>S.lignes.length>1,5e4,'dest','','Ouvrir'],['🛠️','Regarde les conseils pour tes lignes','Le jeu compare tes prix, tes vols et tes avions, puis corrige en un geste.',()=>S.x.gd.a,5e4,'atelier','','Analyser'],['🧑‍✈️','Fais ta première leçon de pilotage','Une minute, une seule chose à apprendre.',()=>S.x.pi?.ec>0,1e5,'ecole','0','Piloter'],['📷','Visite ton aéroport en 3D','Fais le tour, sans piloter.',()=>S.x.gd.v,5e4,'visite','','Visiter'],['✈️','Fais voler trois avions','Une flotte se construit petit à petit.',()=>S.avions.filter(a=>!a.neuf&&a.l).length>2,1e5,'onglet','flotte','Voir ma flotte'],['⬆️','Achète ta première amélioration','Elle sert à toute la compagnie, pour toujours.',()=>S.amel.length>0,1e5,'onglet','dev','Choisir'],['🎁','Prends la récompense de ton premier chapitre','Trois objectifs à remplir, à ton rythme.',()=>S.x.car>0,1e5,'onglet','chap','Voir'],['💶','Gagne trois millions d’euros en un mois','Le vrai départ de ta compagnie.',()=>S.hist.some(h=>h.net>=3e6),15e4,'onglet','lignes','Voir mes lignes']];
function debuts(){if(S.fin||S.x.defi||!S.hist.length||S.hist.length>48)return null;if(!S.x.gd){if(S.hist.length>24||S.lignes.length>8)return null;S.x.gd={f:[]}}const G=S.x.gd,L=ETD.map((d,i)=>({d,i,pris:G.f.includes(i),ok:!!d[3]()}));return G.f.length>=ETD.length?null:{L,n:G.f.length,pr:L.filter(x=>x.ok&&!x.pris)}}
function fDebuts(haut=true){const D=debuts();if(!D)return dlg.open&&dlg.close();ouvrir(tete('Tes débuts')+`<p class="s d">Huit étapes pour bien démarrer, dans l’ordre que tu veux. Chacune rapporte une prime.</p>`+jauge(D.n,ETD.length)+D.L.map(({d,i,pris,ok})=>`<div class="li afa"${pris?' style="opacity:.6"':''}><span aria-hidden="true">${pris?'✅':d[0]}</span><div><b>${d[1]}</b><p class="s d">${pris?'C’est fait.':d[2]}</p></div>${pris?'':ok?`<button class="go" data-a="debutOk" data-v="${i}">+${eur(d[4])}</button>`:`<button data-a="${d[5]}" data-v="${d[6]}">${d[7]}</button>`}</div>`).join('')+'<button data-a="fermer">Retour</button>',haut)}
// Ce qui mérite l'attention, du plus urgent au plus agréable
let atVu=-1;
// Vol inaugural : la plus récente ligne jeune, avec un avion, que le joueur n'a pas encore inaugurée
const inaugOK=l=>l.age<6&&!l.iv&&avionsDe(S,l.k).length>0,aInaug=()=>S.lignes.findLast?S.lignes.findLast(inaugOK):[...S.lignes].reverse().find(inaugOK);
function aFaire(p=calculMois(S)){
  const x=S.x,L=[],aj=(ico,t,s,a,v,b,r)=>L.push({ico,t,s,a,v,b,r}),horsL=S.lignes.filter(l=>!avionsDe(S,l.k).length),sol=libres().length,rv=aReviser(24),pe=p.lignes.filter((r,i)=>r.net<0&&S.lignes[i].age>2&&avionsDe(S,S.lignes[i].k).length).length,jourJ=x.defi?.id==='jour'&&!x.defi.f;
  if(S.choix)aj('❗','Une décision t’attend','','choix','','Répondre');
  if(p.net<0&&S.hist.length)aj('📉','Tu vas perdre de l’argent ce mois-ci',eur(p.net),'pourquoi','','Voir pourquoi');
  if(chapFini(S))aj('🎁','Récompense à prendre',chapitre(S).nom,'onglet','chap','Prendre');
  if(rv.L.length)aj('🔧','Avions à réviser',nb(rv.tous.length)+' · '+eur(prixRev(rv.L)),'routine','rev','Réviser',1);
  if(x.ct?.L.length&&!x.ct.L.some(y=>y.q.some(q=>q)))aj('🚨','Incidents à régler',nb(x.ct.L.length),'onglet','ctl','Voir',1);
  if(horsL.length)aj('🕳️','Lignes sans avion',nb(horsL.length),'ligne',horsL[0].k,'Régler');
  if(sol)aj('🛬','Avions au sol',nb(sol),'onglet','flotte','Placer');
  if(pe)aj('🔻','Lignes qui perdent de l’argent',nb(pe),'onglet','perte','Voir');
  if(atVu!==S.mois&&actives(S).some(l=>l.age>2))aj('🛠️','Vérifier les réglages de tes lignes','','atelier','','Analyser');
  if(S.dette>0&&S.caisse>S.dette*3)aj('🏦','Tu peux rembourser ta dette',eur(S.dette),'onglet','banque','Rembourser');
  if(S.avions.length>3&&x.vs?.o.length&&x.vs.c.length<maxVs(S)&&x.vs.o.some(o=>S.avions.some(a=>okVs(S,o,a))))aj('🎫','Vols spéciaux proposés',nb(x.vs.o.length),'onglet','vs','Choisir');
  if(rang(S)>=RANGG&&x.gc?.o.length&&x.gc.c.length<maxG(S))aj('📑','Grands contrats proposés',nb(x.gc.o.length),'onglet','gc','Choisir');
  if(!jourJ&&x.ec&&!x.ec.c)aj('⚡','Un défi éclair à choisir','','onglet','def','Choisir');
  if(x.sv?.c&&!ligne(S,cle(x.sv.o,x.sv.c)))aj('🆘','Ligne à sauver',nomV(x.sv.o)+' – '+nomV(x.sv.c),'onglet','def','Voir');
  if(x.er&&!ere(S)&&rang(S)>=RANGE)aj('👑','Une ère à choisir','Niveau '+(x.er.n+1),'onglet','ere','Choisir');
  if(Object.keys(TALENTS).some(k=>!tal(S,k)&&TALENTS[k].e<=x.et))aj('⭐','Des étoiles à dépenser',plur(x.et,'étoile'),'onglet','tal','Voir');
  if(rang(S)>=NIVFRET&&!x.fr)aj('📦','Lance ta branche cargo','','onglet','cargo','Voir');
  if(x.pi?.jr!==jourN())aj('🛬','Atterrissage du jour',AVIONS[volJour().t].nom+' · '+nomV(volJour().c),'pjour','','Piloter');
  {const l=aInaug();if(l)aj('🎀','Vol inaugural','Pose toi-même le premier vol vers '+nomV(l.c)+'.','inaug',l.k,'Piloter')}
  if(actives(S).length&&x.pi?.m!==S.mois)aj('🧑‍✈️','Pilote le vol du mois','Jusqu’à 3 étoiles, une fois par mois.','onglet','pil','Piloter');
  return L;
}
function fAfaire(fait=''){
  const L=aFaire(),r=L.filter(o=>o.r).length;
  ouvrir(tete('Tes priorités')+(fait?`<p class="bon"><b>C’est fait.</b> ${fait}</p>`:'')+(L.length?`${r?`<button class="go" data-a="routine" data-v="tout">Réviser les avions et envoyer les équipes</button>`:''}${L.map(o=>`<div class="li afa"><span aria-hidden="true">${o.ico}</span><div><b>${o.t}</b>${o.s?`<p class="s d">${o.s}</p>`:''}</div><button data-a="${o.a}" data-v="${o.v}">${o.b}</button></div>`).join('')}`:'<p>Tout est en ordre. Tu peux jouer le mois suivant.</p>')+'<button data-a="fermer">Retour</button>',!fait);
}
const barreL=r=>`<div class="jauge"><i class="${r.taux<.7?'bas':''}" style="width:${r.taux*100}%"></i></div>`;
// Piloter
const TNIV=['Gaz automatiques, conseils à chaque instant, ailes qui se remettent à plat.','Comme un vrai copilote : gaz automatiques au choix, annonces à bord, sans conseils.','Tout à la main : gaz, palonnier, volets, train, freins. Le plus proche de la réalité. Plus de points.'];
const MEDP=n=>n>=90?'🥇':n>=70?'🥈':n>=50?'🥉':'';
const cond=V=>[V.gs>3.3?`pente de ${nb(V.gs,1)}°`:'',V.raf>2.6?'fortes rafales':V.raf>1.2?'rafales':'vent calme',V.ciel==='nuit'?'de nuit':'',V.mouille?'piste mouillée':'',V.brume?'brume':'',V.panne?'panne d’un moteur':'',V.k==='lic'&&V.n>3&&V.n%5===4?'décollage':V.k==='lic'&&V.n>5&&V.n%3===2?'approche complète':'',(V.k==='lic'?V.n<20:nvPi<2)?'gaz automatiques':'tu gères les gaz'].filter(Boolean).join(', ');
let volP=null;
const NTE={jour:'beau temps',soir:'au coucher du soleil',nuit:'de nuit',gris:'ciel couvert',pluie:'sous la pluie',neige:'sous la neige',brouillard:'dans le brouillard',orage:'sous l’orage'},NVE={calme:'vent calme',moyen:'vent moyen',fort:'vent fort',tempete:'tempête'};
const blocDecor=()=>{const n=Decor.gardes().length,o=Decor.occupe();return`<div class="bloc" style="margin-top:14px"><h3 style="margin:0">Vrais décors</h3><p class="s">Aérogares, parkings, voies, routes, villes, bois et rivages : les vrais, d’après OpenStreetMap. Il faut du réseau la première fois, environ 4–8 Mo par aéroport. Ensuite, ils marchent hors ligne.</p>${puces('decorM',String(Decor.actif),[['1','Oui'],['0','Non']])}${Decor.actif?`<button data-a="decorT" style="width:100%;background:var(--bg)">${o?'Arrêter le téléchargement':'Garder mes destinations hors ligne'}</button><p class="s d" id="decT" role="status" style="margin-top:6px">${n?`Aéroports déjà gardés : ${n}.`:''}</p>`:''}</div>`};
const decorT=async()=>{const m=t=>{const e=$('decT');if(e)e.textContent=t};if(Decor.occupe()){Decor.stop();return setTimeout(jeu,200)}if(!navigator.onLine)return m('Pas de connexion internet. Réessaie dans un moment.');const G=new Set(Decor.gardes()),L=[...new Set([...S.hubs,...S.lignes.map(l=>l.c)])].filter(c=>!G.has(c));if(!L.length)return m('Toutes tes destinations sont déjà gardées.');
  await chargerPistes();const P=Decor.telecharger(L,(n,t,p)=>m(`Téléchargement : ${n} sur ${t}`+(p?` · ${Math.round(p*100)} %`:'')));jeu();try{const n=await P;if(tab==='piloter'&&S)jeu();m(n<L.length?`Aéroports gardés : ${n}. Touche encore le bouton pour la suite.`:'Toutes tes destinations sont gardées.')}catch{if(tab==='piloter'&&S)jeu();m('Téléchargement arrêté. Ce qui est déjà reçu est gardé.')}};
const blocEcole=p=>{const n=p.ec|0;return`<div class="sec" style="margin-top:14px"><h2>École de pilotage</h2><p class="s d">${n>5?'Diplôme obtenu. Tu peux refaire chaque leçon.':'Six leçons d’une minute, une seule chose à la fois.'}</p><div class="bloc" style="padding-block:4px">${LECONS.map((l,i)=>`<div class="rg" style="padding-block:7px"><span><b>${i+1}. ${l.n}</b><br><span class="s d">${l.d}</span></span><button ${i===n?'class="go" ':''}data-a="ecole" data-v="${i}" ${i>n?'disabled':''} style="flex:none;min-width:92px${i===n?'':';background:var(--bg)'}">${i<n?'Refaire':'Voler'}</button></div>`).join('')}</div></div>`};
const blocJour=p=>{const V=volJour(),f=p.jd===V.jd?p.jb|0:0,s=serie(p),fait=p.jr===V.jd;return`<div class="bloc" style="margin-top:14px"><div class="rg"><h3 style="margin:0">Atterrissage du jour</h3>${s?`<b class="n" style="flex:none">🔥 ${s}</b>`:''}</div><p><b>${AVIONS[V.t].nom}</b>, arrivée à ${nomV(V.c)}</p><p class="s d">${NTE[V.te][0].toUpperCase()+NTE[V.te].slice(1)}, ${NVE[V.ve]}. Le même vol pour tout le monde, un nouveau chaque jour.</p>${f?`<p class="s"><b>Ton meilleur score : ${MEDP(f)} ${f}/100</b></p>`:''}<button class="go" data-a="pjour" style="width:100%;margin-top:8px">${f?'Faire mieux':'Prendre les commandes'}</button>${f>=50?'<button data-a="pjourP" style="width:100%;margin-top:8px;background:var(--bg)">Partager mon score</button>':''}${EN_LIGNE?`<button data-a="classement" data-v="${tabA(jourJ())}" style="width:100%;margin-top:8px;background:var(--bg)">Classement des joueurs</button>`:''}<p class="s d" id="pjm" role="status" style="margin-top:6px">${fait?`Série en cours : ${plur(s,'jour')}. Reviens demain pour la garder.`:s?`Réussis aujourd’hui pour garder ta série : ${plur(s,'jour')}.`:'2 étoiles par jour réussi, 6 tous les sept jours de suite.'}</p></div>`};
function fCarnet(){const p=S.x.pi||PI0(),A=p.ap||[],X=c=>(VILLES[c][2]+180)/360*1000,Y=c=>(90-VILLES[c][1])/180*500,L=A.filter(c=>VILLES[c]),P=new Map();for(const c of L)P.set(pays(c),(P.get(pays(c))||0)+1);const li=(a,b)=>`<div class="rg s" style="padding-block:5px"><span class="d">${a}</span><b style="text-align:end">${b}</b></div>`;
  ouvrir(tete('Mon carnet de pilote')+`<svg viewBox="0 10 1000 440" role="img" aria-label="Aéroports où tu t’es posé" style="display:block;width:100%;border-radius:12px;background:#0d2440"><image href="terre.jpg" width="1000" height="500"/>${L.map(c=>`<circle cx="${X(c).toFixed(1)}" cy="${Y(c).toFixed(1)}" r="7" fill="#ffd21f" stroke="#0b1622" stroke-width="2"/>`).join('')}</svg>`
  +li('Atterrissages',nb(p.t||0))+li('Dont parfaits',nb(p.or||0))+li('Aéroports',`${nb(L.length)} / ${nb(Object.keys(VILLES).length)}`)+li('Pays',nb(P.size))+li('Avions pilotés',`${nb((p.av||[]).length)} / ${nb(Object.keys(AVIONS).length)}`)+(p.km?li('Distance en vols complets',nb(Math.round(p.km))+' km'):'')+(p.dx&&AVIONS[p.dx[2]]?li('Toucher le plus doux',(`${nb(p.dx[0])} pieds par minute`)+`<br><span class="s d">${nomV(p.dx[1])}, ${AVIONS[p.dx[2]].nom}</span>`):'')
  +(L.length?`<h3>Derniers aéroports</h3><p class="s">${L.slice(-12).reverse().map(nomV).join(', ')}</p>`:'<p>Pose-toi une fois pour remplir ta carte.</p>')+'<button data-a="fermer">Retour</button>')}
const blocUrg=p=>`<div class="sec" style="margin-top:14px"><h2>Situations d’urgence</h2><p class="s d">Une panne à gérer, comme au simulateur des compagnies. 3 étoiles la première fois.</p><div class="bloc" style="padding-block:4px">${URG.map(u=>{const b=p.ur?.[u.id]||0;return`<div class="rg" style="padding-block:7px"><span><b>${u.n}</b><br><span class="s d">${u.a} · ${nomV(u.c)}${b?` · ${MEDP(b)} ${b}`:''}</span></span><button data-a="urg" data-v="${u.id}" style="flex:none;min-width:92px;background:var(--bg)">${b?'Refaire':'Voler'}</button></div>`}).join('')}</div></div>`;
const fUrg=id=>{const u=Urg.de(id);ouvrir(tete(u.n)+`<p>${u.q}</p><p class="s d">${u.a} · ${nomV(u.c)}</p><h3>Que faire</h3><ol class="s" style="margin:0;padding-inline-start:20px;line-height:1.6">${u.l.map(x=>`<li>${x}</li>`).join('')}</ol><button class="go" data-a="urgGo" data-v="${id}">Prendre les commandes</button><button data-a="fermer">Retour</button>`)};
const blocTours=p=>`<div class="sec" style="margin-top:14px"><h2>Les grands tours</h2><p class="s d">De vrais trajets, étape par étape. Il faut 50 sur 100 pour passer à la suivante.</p><div class="gr">${TOURS.map(t=>{const L=p.tr?.[t.id]||[],n=Tour.n(t);return`<div><div class="rg"><h3>${t.n}</h3><b class="n" style="flex:none">${L.length>=n?'🏆':`${L.length}/${n}`}</b></div><p class="s d">${t.d}</p>${jauge(L.length,n,'cl')}<button data-a="tour" data-v="${t.id}">${L.length>=n?'Revoir le tour':L.length?'Continuer':'Partir'}</button></div>`}).join('')}</div></div>`;
async function fTour(id){await chargerPistes();if(!S)return;S.x.pi??=PI0();const t=Tour.de(id),L=S.x.pi.tr?.[id]||[],n=Tour.n(t),k=L.length,c=t.L;ouvrir(tete(t.n)+Tour.carte(t,k)+`<p class="s d">${AVIONS[Tour.av(t)].nom} · ${nb(Math.round(Tour.km(t)))} km · ${k<n?`Étape ${k+1} sur ${n}`:`Tour terminé, moyenne ${Math.round(L.reduce((a,b)=>a+b,0)/n)}/100`}</p>`+(k<n?(V=>`<h3>${nomV(c[k])} → ${nomV(c[k+1])}</h3><p class="s">${nb(Math.round(dist(c[k],c[k+1])))} km · Piste de ${nb(piste(c[k+1]).l)} m · ${cap(NTE[V.o.te])}, ${NVE[V.o.ve]}</p><button class="go" data-a="tourV" data-v="${id}:${k}:fin">Faire l’atterrissage</button><button data-a="tourV" data-v="${id}:${k}:tout">Faire le vol complet</button>`)(Tour.vol(S,t,k,'fin',nvPi)):'')+(k?`<h3>Étapes réussies</h3>${L.map((v,i)=>`<button class="dest" data-a="tourV" data-v="${id}:${i}:fin"><span><b>${nomV(c[i+1])}</b> <span class="s d">${c[i+1]}</span></span><span class="n">${MEDP(v)} ${v}</span></button>`).reverse().join('')}`:'')+'<button data-a="fermer">Retour</button>')}
let sousP='vol';
// une seule chose à faire, choisie pour toi
const pourToi=p=>{const c=(t,d,b)=>`<div class="bloc" style="margin-top:12px;border:2px solid var(--vif)"><p class="s d" style="margin:0">À faire maintenant</p><p style="margin:2px 0"><b>${t}</b></p><p class="s d">${d}</p>${b}</div>`,n=p.ec|0;if(n<6)return c(`Leçon ${n+1} : ${LECONS[n].n}`,LECONS[n].d,`<button class="go" data-a="ecole" data-v="${n}" style="width:100%;margin-top:8px">Voler</button>`);
  const t=TOURS.filter(t=>{const k=p.tr?.[t.id]?.length||0;return k&&k<Tour.n(t)}).sort((a,b)=>p.tr[b.id].length/Tour.n(b)-p.tr[a.id].length/Tour.n(a))[0];if(t){const k=p.tr[t.id].length;return c(t.n,`Étape ${k+1} sur ${Tour.n(t)}`+` · ${nomV(t.L[k])} → ${nomV(t.L[k+1])}`,`<button class="go" data-a="tour" data-v="${t.id}" style="width:100%;margin-top:8px">Continuer</button>`)}
  const u=URG.find(u=>!p.ur?.[u.id]);if(!p.tr)return c(TOURS[1].n,TOURS[1].d,`<button class="go" data-a="tour" data-v="${TOURS[1].id}" style="width:100%;margin-top:8px">Partir</button>`);if(u)return c(u.n,u.q,`<button class="go" data-a="urg" data-v="${u.id}" style="width:100%;margin-top:8px">Voler</button>`);return''};
function vPil(){
  if(!S.x.pi){S.x.pi=PI0()}const p=S.x.pi,g=grade(p.xp),s=GRADES[g+1],l=volP?.k==='ligne'&&volP.mm===S.mois&&volP.pid===S.pid?volP:(volP=volLigne(S))&&Object.assign(volP,{mm:S.mois,pid:S.pid}),n=p.n,E=n<MAXLIC?volLicence(S,n):null,C=celebres();
  const M=menu('voletP',sousP,[['vol','Voler'],['tours','Tours'],['def','Défis'],['ecole','École'],['reg','Réglages']]);
  return`<div class="rg" style="margin-bottom:10px"><h2>Piloter</h2><b style="font-size:20px">${et(S.x.et)}</b></div>${M}`+({
  vol:()=>`<img src="cockpit.webp" width="1080" height="630" alt="" style="display:block;width:100%;height:112px;object-fit:cover;object-position:50% 20%;border-radius:12px;margin-bottom:10px">${pourToi(p)}<div class="sec" style="margin-top:14px"><h2>Vol libre</h2><p class="s d">Les ${nb(Object.keys(AVIONS).length)} avions du jeu et les ${nb(Object.keys(VILLES).length)} aéroports, avec leurs vraies pistes, vus du cockpit.</p><div class="bloc"><div class="rg s"><span>Avions pilotés</span><b class="n">${nb(p.av?.length||0)} / ${nb(Object.keys(AVIONS).length)}</b></div><div class="rg s"><span>Aéroports au carnet</span><b class="n">${nb(p.ap?.length||0)} / ${nb(Object.keys(VILLES).length)}</b></div><button class="go" data-a="libre" style="width:100%;margin-top:8px">Choisir mon vol</button>${S.lignes.some(l=>S.avions.some(a=>a.l===l.k&&!a.neuf))?`<button data-a="volMien" style="width:100%;margin-top:8px;background:var(--bg)">Vol complet sur une de mes lignes</button><p class="s d" style="margin-top:6px">${p.mv===S.mois?'Recette du mois déjà gagnée. Tu peux voler autant que tu veux.':'Réussis-le et ta compagnie garde l’argent des billets, une fois par mois.'}</p>`:''}</div></div>${blocJour(p)}<h3>Vol du mois</h3>${l?`<div class="bloc"><p><b>${AVIONS[l.t].nom}</b>, arrivée à ${nomV(l.c)}</p><p class="s d">Piste de ${nb(piste(l.c).l)} m · ${cond(l)}</p><button class="go" data-a="piloter" data-v="ligne" style="width:100%;margin-top:8px">Prendre les commandes</button><p class="s d" style="margin-top:6px">${p.m===S.mois?'Récompense du mois déjà gagnée. Tu peux voler autant que tu veux.':'Jusqu’à 3 étoiles, une fois par mois.'}</p></div>`:'<p class="s d">Mets un avion sur une ligne pour piloter ton premier vol.</p>'}<div class="bloc" style="margin-top:14px"><div class="rg"><b>${GRADES[g][1]}</b><b class="n">${nb(p.xp)} points</b></div>${jauge(s?p.xp-GRADES[g][0]:1,s?s[0]-GRADES[g][0]:1,'cl')}<p class="s d">${s?`Prochain grade à ${nb(s[0])} points : ${bas(s[1])}. `:''}Atterrissages : ${nb(p.t)}, dont ${nb(p.or)} parfaits.</p><button data-a="carnet" style="width:100%;margin-top:8px;background:var(--bg)">Mon carnet et ma carte</button></div>`,
  tours:()=>blocTours(p),
  def:()=>`${blocUrg(p)}<div class="sec"><h2>Licences</h2><p class="s d">Trente examens de plus en plus durs. Il faut 60 sur 100. Obtenues : ${n} sur ${MAXLIC}.</p>${E?`<div class="bloc"><div class="rg"><b>Examen ${n+1} : ${nomV(E.c)}</b><b style="flex:none">${et(3+Math.floor(n/5))}</b></div><p class="s">${AVIONS[E.t].nom}, piste de ${nb(piste(E.c).l)} m</p><p class="s d">${cond(E)}</p><button data-a="piloter" data-v="lic" style="width:100%;margin-top:8px;background:var(--bg)">Passer l’examen</button></div>`:'<p class="plus"><b>Toutes les licences sont obtenues.</b></p>'}</div><div class="sec"><h2>Aéroports célèbres</h2><p class="s d">Les plus redoutés du monde, avec leurs vraies pistes.</p><div class="gr">${C.map((c,i)=>{const P=piste(c[0]),b=p.ex[c[0]]||0,V=volCelebre(i);return`<div><div class="rg"><h3>${nomCel(c[0])}</h3><b class="n" style="flex:none">${b?MEDP(b)+' '+b:''}</b></div><p class="s">Piste de ${nb(P.l)} m${P.a>1e3?`, à ${nb(P.a)} m d’altitude`:''}${c[3]>5?`, montée de ${nb(c[3],1)} %`:''}</p><p class="s d">${AVIONS[V.t].nom} · ${cond(V)}</p><button data-a="piloter" data-v="cel:${i}">Atterrir</button></div>`}).join('')}</div></div>`,
  ecole:()=>blocEcole(p),
  reg:()=>`<h3>Ton niveau</h3>${puces('nvPi',String(nvPi),NIVP.map((n,i)=>[String(i),n]))}<p class="s d">${TNIV[nvPi]}</p>${chSens()}<h3>Graphismes</h3>${puces('gfx',String(GFX),[['0','Automatique'],['1','Rapide'],['2','Beau']])}<p class="s d">${['Le jeu s’adapte à ton téléphone.','Image plus simple : à choisir si ça saccade.','Image la plus nette : pour un téléphone récent.'][GFX]}</p>${(()=>{try{const[f,n]=(localStorage.getItem('compagnie-fps')||'').split(',').map(Number);return f?`<p class="s">Ton dernier vol : <b>${nb(f)} images par seconde</b>, netteté ${nb(n)} %. ${f>=40?'C’est fluide.':f>=25?'C’est correct.':'C’est lent : essaie Rapide.'}</p>`:''}catch{return''}})()}${blocDecor()}`
  })[sousP]()+`<p class="s d" style="margin-top:14px">Simulation de jeu, pas un entraînement de pilote. Un vol raté ne coûte rien à ta compagnie.</p>`;
}
const RATES={court:['Posé avant la piste','Garde deux lumières blanches et deux rouges, et ne descends pas trop tôt.'],long:['Posé après la piste','Vise la zone verte, au début de la piste.'],dur:['Trop dur !','Lève doucement le nez juste avant de toucher, vers 30 pieds.'],bout:['Sorti au bout de la piste','Pose-toi plus tôt, moins vite, et freine dès que les roues touchent.'],remise:['Remise de gaz','Bonne décision : mieux vaut recommencer qu’un mauvais atterrissage.']};
let dernP=null,lib=null,bilH='',bilV=null;
const RATE3={court:['Posé hors de la piste','Garde deux lumières blanches et deux rouges : tu étais trop bas.'],long:['Posé après la piste','Vise les deux grands rectangles blancs, au début de la piste.'],dur:['Trop dur !','Tire doucement le manche juste avant de toucher, vers 30 pieds.'],bout:['Sorti au bout de la piste','Pose-toi plus tôt et moins vite, freine et inverse la poussée.'],remise:['Remise de gaz','Bonne décision : mieux vaut recommencer qu’un mauvais atterrissage.'],sortie:['Sorti sur le côté','Garde l’avion au milieu : vise l’axe bien avant de toucher.'],aile:['Une aile a touché le sol','Remets les ailes à plat avant de toucher.'],ventre:['Posé sur le ventre','Sors le train : touche GEAR, avant 1 000 pieds.'],nez:['La roue avant a touché en premier','Garde le nez un peu levé quand tu touches.'],relief:['Tu as touché le relief','Reste sur la pente : surveille le losange rose, à droite de l’horizon.'],perdu:['Trop loin de la piste','Suis les barres vertes : elles montrent où aller.'],bas:['Montée trop faible','Gaz à fond, puis lève le nez vers 12 à 15 degrés.'],stop:['Décollage interrompu','Arrêté sur la piste : bon réflexe en cas de panne avant V1.']};
const LIG3={do:v=>'Douceur : '+nb(v)+' pieds par minute',en:v=>'Toucher : '+nb(v)+' m après le seuil',ce:v=>'Écart à l’axe : '+v+' m',vi:v=>'Vitesse : '+v+' nœuds',st:()=>'Approche stabilisée',re:v=>'Piste restante : '+nb(v)+' m',ax:v=>'Écart à l’axe : '+v+' m',ro:v=>'Rotation à '+v+' nœuds',as:v=>'Nez levé à '+v+'°',tr:()=>'Train rentré',de:v=>'Écart en montée : '+nb(v)+' m'};
const REM3={bo:'Tu as rebondi.',qt:'La queue a touché la piste.',de:'L’avion n’était pas aligné avec la piste.'};
function fLecon(V,s,r){
  const p0=S.x.pi?.ec|0,G=gagnerP(S,V,r.n),ok=r.n>=50,i=V.le,L=LECONS[i];fini();bilV=[V,s];son(ok?'fete':'bas');
  ouvrir(bilH=tete(ok?i===5?'Diplôme obtenu !':'Leçon réussie':'Presque !')+(ok?`<p style="font-size:40px;line-height:1;margin:0">${i===5?'🎓':'✅'}</p><p>${i===5?'Tu sais poser un avion de ligne. Les examens et le vol libre t’attendent.':`« ${L.n} » est acquis.`}</p>`:`<p>${r.n?'Il faut 50 points. Essaie encore, tu y es presque.':(RATE3[s.fin]||RATE3.perdu)[1]}</p>`)+(L.pose&&r.n?`<p class="n"><b>${r.n}/100</b></p>`:'')+(G.length?`<p class="bon"><b>Gagné : ${G.join(', ')}</b></p>`:'')
  +(ok&&i<5?`<button class="go" data-a="ecole" data-v="${i+1}">Leçon ${i+2} : ${LECONS[i+1].n}</button><button data-a="ecole" data-v="${i}">Recommencer</button>`:`<button class="go" data-a="ecole" data-v="${i}">Recommencer</button>`)+(s.film?.length>40&&s.ta?'<button data-a="revoir">Revoir l’atterrissage</button>':'')+'<button data-a="fermer">Retour</button>');if(ok&&i===5)confettis();
}
function fBilan3(V,s,r){
  if(V.urg)Urg.note(V,s,r);
  if(V.k==='ecole')return fLecon(V,s,r);
  if(s.complet&&V.mi){gagnerP(S,V,r.n,s);gagnerT(S,V,r.tx);V.mi.dep=r.n;fini();return lancerPil({...V.arr,mi:V.mi,desc:1})}
  const d=V.ph==='dec',G=[...gagnerP(S,V,r.n,s),...gagnerT(S,V,r.tx)],tr=V.tour&&!d?Tour.gagner(S,V,r.n):null,ok=r.n>=50,suite=d&&V.o?.ph==='tout'&&s.fin==='envol';if(tr?.e)G.push(plur(tr.e,'étoile'));if(V.mien&&!d&&r.n>=50&&S.x.pi.mv!==S.mois){const l=S.lignes.find(l=>l.k===V.mien);if(l){S.x.pi.mv=S.mois;const q=Math.round(V.mi.pax*l.prix*(.5+r.n/200)*(.6+(V.mi.cf??100)/250));S.caisse+=q;G.push(`${eur(q)} de billets`);if(r.n>=70&&!l.pub){l.pub=2;G.push('Publicité offerte 2 mois vers '+nomV(l.c))}}}if(V.iv&&r.n>=50){const l=ligne(S,V.iv);if(l&&!l.iv){l.iv=1;const q=r.n>=90?4:r.n>=70?3:2;S.rep=Math.min(100,S.rep+q);G.push('+'+q+' de réputation');if(r.n>=70&&!l.pub){l.pub=2;G.push('Publicité offerte 2 mois vers '+nomV(l.c))}}}{const e=Urg.gagner(S,V,r.n);if(e)G.push(plur(e,'étoile'))}fini();bilV=[V,s];son(tr?.fin||r.n>=70?'fete':r.n?'ding':'bas');
  ouvrir(bilH=tete(V.urg&&r.n?'Tout le monde est sauf !':r.n?d?(r.n>=90?'Décollage parfait !':r.n>=70?'Beau décollage':'Décollage à améliorer'):r.n>=90?'Atterrissage parfait !':r.n>=70?'Bel atterrissage':ok?'Atterrissage correct':'Atterrissage à améliorer':(RATE3[s.fin]||RATE3.perdu)[0])
  +(r.n?`<p style="font-size:44px;font-weight:700;line-height:1;margin:0" class="n">${MEDP(r.n)} ${r.n}<span class="s d"> /100</span></p>${r.l.map(([k,v,q,m])=>`<div class="rg s" style="padding-block:4px"><span>${LIG3[k](v)}</span><b class="n">${q}/${m}</b></div>`).join('')}${r.q&&REM3[r.q]?`<p class="pech">${REM3[r.q]}</p>`:''}`:`<p>${(RATE3[s.fin]||RATE3.perdu)[1]}</p>`)
  +(r.tx?`<p><b>${r.tx.porte?`Arrivé à la porte ${r.tx.porte}`:'Arrivé à la porte'} : ${r.tx.n}/100</b></p>`:'')
  +(V.mi&&!d?(B=>`<h3>Ta mission</h3>${B.map(b=>`<p class="s" style="margin:4px 0">${b[1]?'✅':'❌'} ${b[0]}</p>`).join('')}<p><b>${`Confort des passagers : ${Math.round(V.mi.cf??100)} %`}</b><br><b>${B.every(b=>b[1])?'Mission accomplie !':B.filter(b=>b[1]).length+' objectifs sur '+B.length}</b></p>`)(butsM(V,{s,r})):'')
  +(r.n&&s.td&&!d?`<p class="s">Un passager : <i>${r.q==='bo'?'« On s’est posés deux fois, non ? »':s.td.fpm<150?'« On est au sol ? Je n’ai rien senti. »':s.td.fpm<300?'« Très bel atterrissage, merci ! »':s.td.fpm<520?'« Un peu ferme, mais on est bien arrivés. »':'« Mon café est sur ma chemise. »'}</i></p>`:'')
  +(G.length?`<p class="bon"><b>Gagné : ${G.join(', ')}</b></p>`:'')+(V.k==='lic'?`<p>${r.n>=60?'Licence obtenue.':'Il faut 60 points pour cette licence.'}</p>`:'')
  +(V.iv?`<p>${r.n>=50?`🎀 La ligne vers ${nomV(V.c)} est inaugurée. Les passagers applaudissent.`:'Il faut 50 points pour inaugurer la ligne. Recommence quand tu veux.'}</p>`:'')
  +(V.tour&&!d?`<p>${tr?.fin?`<b>🏆 Tour terminé : ${tr.t.n} !</b>`:tr?'Étape réussie.':'Il faut 50 points pour valider cette étape.'}</p>${tr?`<button class="go" data-a="tour" data-v="${V.tour.id}">${tr.fin?'Voir le tour':'Étape suivante'}</button>`:''}`:'')
  +(s.film?.length>40&&(s.ta||s.air)?`<button data-a="revoir">${d?'Revoir le décollage':'Revoir l’atterrissage'}</button>`:'')+(suite?`<p>Vol vers ${nomV(V.o.c)} : ${nb(Math.round(dist(V.c,V.o.c)))} km. La croisière est passée, tu arrives en approche.</p><button class="go" data-a="arrivee">Commencer l’approche</button>`:`${V.iv&&r.n>=50?'<button class="go" data-a="fermer">Continuer</button>':''}<button ${V.iv&&r.n>=50?'':'class="go"'} data-a="piloter" data-v="re">${r.n>=60&&V.k==='lic'?'Examen suivant':'Recommencer'}</button>${V.urg?'<button data-a="piloterOnglet">Une autre urgence</button>':''}${V.k==='libre'&&!V.tour&&!V.urg?'<button data-a="libre">Changer de vol</button>':''}${V.k==='jour'&&r.n>=50?'<button data-a="pjourP">Partager mon score</button><p class="s" id="pjm" role="status"></p>':''}${V.k==='jour'&&r.n>0&&EN_LIGNE?`<button data-a="publier" data-v="${tabA(jourJ())}">Entrer au classement</button>`:''}`)+(V.iv&&r.n>=50?'':`<button data-a="fermer">Retour</button>`));if(r.n>=90||tr?.fin)confettis();
}
// un atterrissage sans compagnie, depuis l'accueil
async function essai(){
  if(dlg.open)dlg.close();await chargerPistes();const t=Object.keys(AVIONS).find(t=>AVIONS[t].nom==='Airbus A320neo'),V=volLibre({t,c:'NCE',r:0,e:0,ph:'fin',te:'jour',ve:'calme',as:0,pn:0,g:1+Math.floor(Math.random()*999)});
  piloter3D(V,{},(s,r)=>{if(!s){if(r==='3d')ouvrir(tete('Piloter')+'<p>Ton téléphone n’affiche pas la 3D. Le reste du jeu marche.</p>');return}bilV=[V,s];son(r.n>=70?'fete':r.n?'ding':'bas');
    ouvrir(bilH=tete(r.n>=90?'Atterrissage parfait !':r.n>=70?'Bel atterrissage':r.n>=50?'Atterrissage correct':r.n?'Atterrissage à améliorer':(RATE3[s.fin]||RATE3.perdu)[0])+(r.n?`<p style="font-size:44px;font-weight:700;line-height:1;margin:0" class="n">${MEDP(r.n)} ${r.n}<span class="s d"> /100</span></p>`:`<p>${(RATE3[s.fin]||RATE3.perdu)[1]}</p>`)+`<p>Dans ta compagnie, tu pilotes tes propres avions sur 4 211 aéroports.</p><button class="go" data-a="creer1">Créer ma compagnie</button>${s.film?.length>40&&s.ta?'<button data-a="revoir">Revoir l’atterrissage</button>':''}<button data-a="essai">Recommencer</button>`);if(r.n>=90)confettis()});
}
function lancerPil(V,ec){
  const go=async()=>{dlg.close();const A=document.createElement('div');await chargerPistes();A.remove();const W=en3D(typeof V==='function'?V=V():V);dernP=V;piloter3D(W,S,(s,r)=>{if(r==='3d')return piloter(V.gs?V:{...V,gs:3,pp:0,raf:1,vent:2,dec:'plaine',auto:true,aide:1},S,(s2,r2)=>{if(s2)fBilan3({...V,ph:'fin'},{...s2,fin:s2.fin},{n:r2.n,l:[]});else jeu()});if(s)fBilan3(W,s,r);else jeu()})};lancerPil.go=go;
  let vu=1;try{vu=localStorage.getItem('compagnie-pilote3')}catch{}if(vu||ec||S.x.pi?.ec)return go();try{localStorage.setItem('compagnie-pilote3','1')}catch{}aideVol();
}
const aideVol=()=>ouvrir(tete('Comment piloter')+`<p><b>Le manche</b>, en bas à droite : tire vers le bas pour monter, pousse vers le haut pour descendre, à gauche et à droite pour tourner. Petits gestes, puis relâche.</p><p><b>Les barres vertes</b> sur l’horizon montrent où aller : garde-les croisées au centre.</p><p><b>Vers 30 pieds</b>, tire doucement pour toucher en douceur.</p><details><summary><b>Tous les boutons</b></summary><p><b>La manette</b>, à gauche : plus haut, plus de gaz. Sur la piste, tout en bas, elle inverse la poussée pour freiner.</p><p><b>Les quatre lumières</b> à côté de la piste : deux blanches et deux rouges, tu es sur la bonne pente. Trop de blanches, trop haut. Trop de rouges, trop bas.</p><p><b>FLAPS</b> sort les volets, <b>GEAR</b> le train, <b>BRK</b> freine, <b>AP</b> est le pilote automatique, <b>A/THR</b> règle les gaz tout seul, <b>SPLR</b> les aérofreins, <b>TOGA</b> met les gaz à fond.</p></details><button class="go" data-a="pilGo">C’est parti</button>`);
// Vol libre : tous les avions, tous les aéroports
function lib0(){if(lib)return lib;try{lib=JSON.parse(localStorage.getItem('compagnie-libre'))}catch{}if(!lib||!AVIONS[lib.t]||!VILLES[lib.c]||!TEMPS[lib.te]||!VENTS[lib.ve])lib={t:S.avions.find(a=>!a.neuf)?.t||'A320',c:S.hubs[0],o:null,r:null,e:0,ph:'fin',te:'jour',ve:'calme',pn:0};if(!VILLES[lib.o])lib.o=null;lib.as=nvPi;return lib}
function fLibre(){
  const o=lib0(),F=ficheVol(o.t),A=F.A,ap=aeroport(o.c),dec=o.ph==='dec'||o.ph==='roul',L=[];ap.P.forEach((p,r)=>[0,1].forEach(e=>L.push([r,e,p])));const P=o.r!=null&&ap.P[o.r]||ap.P[0],d=o.ph==='tout'?dist(o.o||S.hubs[0],o.c):0;try{localStorage.setItem('compagnie-libre',JSON.stringify({...o,o:o.o,mt:undefined}))}catch{}
  if(o.ph==='tout'&&(o.o||S.hubs[0])===o.c){o.o=S.hubs.find(h=>h!==o.c)||(o.c==='CDG'?'LYS':'CDG');return fLibre()}const ch=(t,v,a)=>`<button class="dest lib-c" data-a="${a}"><span><span class="s d">${t}</span><br><b>${v}</b></span><span class="s d">Changer</span></button>`;
  ouvrir(tete('Vol libre')+ch('Avion',A.nom,'libA')+(o.ph==='tout'?ch('Départ',nomV(o.o||S.hubs[0])+' · '+(o.o||S.hubs[0]),'libO'):'')+ch(dec?'Décollage de':'Arrivée à',nomV(o.c)+' · '+o.c,'libV')
  +`<p class="s d">${F.pub?`Vitesse d’approche publiée : ${F.vref} nœuds.`:`Vitesse d’approche estimée d’après un avion voisin : ${F.vref} nœuds.`} Piste de ${nb(P.l)} m sur ${nb(P.w)} m${ap.al>300?`, à ${nb(ap.al)} m d’altitude`:''}.</p>${pisteCourte(o.t,P.l,dec)?'<p class="pech"><b>Piste trop courte pour cet avion en vrai. Tu peux essayer.</b></p>':''}${P.inc?'<p class="s d">Cap de piste non publié pour cet aéroport.</p>':''}`
  +`<h3>Vol</h3>${puces('libP',o.ph,[['tout','Vol complet'],['fin','Atterrissage'],['app','Approche complète'],['dec','Décollage'],['roul','Roulage et décollage']])}${o.ph==='tout'||o.ph==='roul'?`<p class="s d">${Decor.actif?'Tu pars de la porte et tu roules sur les vraies voies, quand le plan de l’aéroport les donne.':'Le roulage demande les vrais décors : remets-les dans l’onglet Piloter.'}</p>`:''}<h3>Temps</h3>${puces('libT',o.te,[['reel','En direct'],['jour','Jour'],['soir','Soir'],['nuit','Nuit'],['gris','Couvert'],['pluie','Pluie'],['brouillard','Brouillard'],['neige','Neige'],['orage','Orage']])}${o.te==='reel'?'<p class="s d" id="metT" role="status">Météo en cours de lecture…</p>':''}${o.te==='reel'?'':`<h3>Vent</h3>${puces('libW',o.ve,[['calme','Calme'],['moyen','Moyen'],['fort','Fort'],['tempete','Tempête']])}`}`
  +(L.length>2||P.n[0]?`<h3>Piste</h3>${puces('libR',o.r==null?'':o.r+'.'+o.e,[['','Au choix du jeu'],...L.map(([r,e,p])=>[r+'.'+e,p.n[e]||'?'])])}`:'')+(F.nm>1?`<h3>Panne</h3>${puces('libN',String(o.pn||0),[['0','Aucune'],['1','Un moteur']])}`:'')
  +`<h3>Niveau</h3>${puces('libL',String(nvPi),NIVP.map((n,i)=>[String(i),n]))}${d>A.r?'<p class="pech"><b>Trop loin pour cet avion : vol complet impossible.</b></p>':''}<button class="go" data-a="libGo" ${d>A.r?'disabled':''}>Prendre les commandes</button><button data-a="visiteL" data-v="${o.c}">Visiter cet aéroport en 3D</button><button data-a="aideV">Comment piloter</button>`);
  if(o.te==='reel'){const go=$('feuille').querySelector('[data-a=libGo]'),dis=go.disabled;go.disabled=true;const L=o.ph==='tout'?[o.o||S.hubs[0],o.c]:[o.c];Promise.all(L.map(c=>Meteo.lire(c))).then(M=>{if(!$('metT')||lib!==o)return;o.mt=Object.fromEntries(M.map(m=>[m.c,m]));$('metT').innerHTML=M.map(m=>(L.length>1?'<b>'+nomV(m.c)+'</b> · ':'')+txtMeteo(m)).join('<br>')+' <span class="d">MET Norway</span>';go.disabled=dis}).catch(()=>{if($('metT'))$('metT').textContent='Météo indisponible pour l’instant. Choisis un autre temps.'})}
  for(const b of $('feuille').querySelectorAll('.puces [aria-pressed=true]'))b.parentNode.scrollLeft=b.offsetLeft-b.parentNode.offsetLeft-60;
}
let libQ='c';
const listeLib=(i,q)=>{const p=S.x.pi||PI0();$('l-l').innerHTML=i==='l-a'?Object.keys(AVIONS).filter(t=>!q||plat(AVIONS[t].nom).includes(q)).sort((a,b)=>AVIONS[b].s-AVIONS[a].s).slice(0,300).map(t=>`<button class="dest" data-a="libA2" data-v="${t}"><span><b>${AVIONS[t].nom}</b> <span class="s d">${AVIONS[t].y}</span></span><span class="s d">${p.av?.includes(t)?'✓':''}</span></button>`).join('')||'<p>Aucun avion trouvé.</p>':Object.keys(VILLES).filter(c=>!q||trouve(c,q)).sort(parTaille).slice(0,60).map(c=>`<button class="dest" data-a="libV2" data-v="${c}"><span><b>${nomV(c)}</b> <span class="s d">${pays(c)} · ${c}</span></span><span class="s d">${p.ap?.includes(c)?'✓':nb(VILLES[c][7].piste||0)+' m'}</span></button>`).join('')||'<p>Aucune ville trouvée.</p>'};
const chLib=(t,i,pl)=>{ouvrir(tete(t)+`<input type="search" enterkeyhint="search" id="${i}" placeholder="${pl}" aria-label="${pl}"><div id="l-l"></div>`);listeLib(i,'')};
const SENSM=['Douce','Normale','Vive'],chSens=()=>`<h3>Manche</h3>${puces('sensI',String(sensI),[['0','À l’écran'],['1','Incliner le téléphone']])}${sensI?'<p class="s d">Tiens ton téléphone comme tu veux au départ : c’est le neutre. Penche-le pour tourner, ramène le haut vers toi pour monter. Touche le manche pour refaire le neutre.</p>':''}<h3>Sensibilité du manche</h3>${puces('sensM',String(sensM),SENSM.map((n,i)=>[String(i),n]))}`;
const lanceEcole=i=>lancerPil(()=>volEcole(i),1),lanceJour=()=>{const J=volJour();lancerPil(()=>({...volLibre({...J,r:null,e:0,ph:'fin',as:nvPi,pn:0,g:J.jd}),k:'jour',jd:J.jd,o:null}))};
// La mission d'un vol complet, avant de partir
let misV=null;
function fMission(V){misV=V;const m=V.mi,F=ficheVol(V.t),pi=W=>aeroport(W.c).P[W.r]?.n[W.e]||'—',te=W=>W.o?.mt?.[W.c]?txtMeteo(W.o.mt[W.c]):NTE[W.o?.te]?cap(NTE[W.o.te])+'.':'',rg=(a,b)=>`<div class="rg s" style="padding-block:5px"><span class="d">${a}</span><b style="text-align:end">${b}</b></div>`;
  ouvrir(tete('Ta mission')+`<p><b>Vol ${m.no}</b> · ${F.nom}<br>Emmène ${nb(m.pax)} passagers de ${nomV(V.c)} à ${nomV(V.o.c)}, de la porte à la porte.</p>`
  +rg('Départ',nomV(V.c)+' · '+V.c+' · '+pi(V))+rg('Arrivée',nomV(V.o.c)+' · '+V.o.c+' · '+pi(V.arr))+rg('Distance',nb(m.km)+' km')+rg('Durée prévue',hm(m.du))+rg('Altitude de croisière','FL'+String(m.fl).padStart(3,'0')+' · '+nb(Math.round(m.fl*30.48/10)*10)+' m')+rg('Carburant, environ',nb(m.carb,1)+' t')+(te(V)?rg('Temps au départ',te(V)):'')+(te(V.arr)?rg('Temps à l’arrivée',te(V.arr)):'')
  +`<h3>Le déroulement</h3><ol class="s" style="margin:0;padding-inline-start:20px;line-height:1.6"><li>Mets l’avion en route : batteries, pompes, moteurs, puis le tracteur te recule.</li><li>Roule de la porte à la piste, en suivant la ligne verte.</li><li>Décolle : gaz à fond, tire doucement, rentre le train.</li><li>Montée : le pilote automatique prend la main.</li><li>Croisière : regarde dehors, accélère le temps. Attention, un imprévu peut arriver.</li><li>Descente vers ta destination.</li><li>Approche et atterrissage : volets, train, puis pose-toi.</li><li>Roule jusqu’à la porte.</li></ol><h3>Tes objectifs</h3>${butsM(V,null).map(b=>`<p class="s" style="margin:4px 0">○ ${b[0]}</p>`).join('')}<button class="go" data-a="missionGo">Monter à bord</button><button data-a="libre">Changer le vol</button>`)}
const butsM=(V,q)=>[['Un décollage noté 60 ou plus',q&&(V.mi.dep||0)>=60],['Toucher la piste à moins de 300 pieds par minute',q&&q.s.td&&q.s.td.fpm<300&&q.r.n>0],['Ne jamais s’incliner à plus de 30°',q&&(V.mi.inc||0)<=30.5],['Prendre les bonnes décisions en cas d’imprévu',q&&!(V.mi.iv||[]).some(e=>!e[1])],['Garder le confort des passagers à 80 % ou plus',q&&(V.mi.cf??100)>=80],['Amener les passagers jusqu’à la porte',q&&(!!q.r.tx||!!V.mi.sp)]];
const ACTP={gfx:v=>{GFX=+v;try{localStorage.setItem('compagnie-gfx',v);localStorage.removeItem('compagnie-gfx-auto')}catch{}jeu()},visite:(v,f)=>{const c=v||S.hub;if(S.x.gd)S.x.gd.v=1;if(dlg.open)dlg.close();visiter(c,S,S.avions.find(a=>!a.neuf)?.t||'A320',f)},visiteL:v=>ACTP.visite(v,fLibre),visiteV:v=>{const[o,c]=v.split(':');ACTP.visite(c,()=>fVille(o,c))},visiteK:k=>ACTP.visite(ligne(S,k).c,()=>fLigne(k)),inaug:async k=>{const l=ligne(S,k),x=l&&avionsDe(S,k)[0];if(!x)return;lancerPil(()=>({...volLibre({t:x.t,c:l.c,r:null,e:0,ph:'fin',te:'jour',ve:'calme',as:nvPi,pn:0,g:1+Math.floor(Math.random()*9e5)}),iv:k}))},pilLigne:async k=>{const l=ligne(S,k),x=avionsDe(S,k)[0];if(!l||!x)return;await chargerPistes();lib0();Object.assign(lib,{t:x.t,c:l.c,o:l.o,r:null,ph:'tout'});fLibre()},decorM:v=>{Decor.regler(+v);jeu()},decorT:()=>decorT(),ecole:v=>{const i=+v;if(i<=(S.x.pi?.ec|0))lanceEcole(i)},pjour:()=>lanceJour(),pjourP:async()=>{const p=S.x.pi,V=volJour(),t=`Atterrissage du jour ✈️ ${AVIONS[V.t].nom}, ${nomV(V.c)} : ${MEDP(p.jb)} ${p.jb}/100${serie(p)>1?` 🔥 ${serie(p)}`:''}. Tu fais mieux ? https://pablopacaut17-sudo.github.io/compagnie-aerienne/`,dit=m=>{const e=(dlg.open?dlg:document).querySelector('#pjm');if(e)e.textContent=m};try{if(window.Tel?.texte)Tel.texte(t);else if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(t);dit('Copié. Colle-le où tu veux.')}}catch(e){if(e.name!=='AbortError')dit(t)}},
  sensI:async v=>{sensI=+v;if(sensI&&typeof DeviceOrientationEvent!=='undefined'&&DeviceOrientationEvent.requestPermission)try{if(await DeviceOrientationEvent.requestPermission()!=='granted')sensI=0}catch{sensI=0}try{localStorage.setItem('compagnie-incline',sensI)}catch{}if(dlg.open)fLibre();else jeu()},
  revoir:()=>{const[V,s]=bilV;dlg.close();revoir(V,s,S,()=>ouvrir(bilH))},sensM:v=>{sensM=+v;try{localStorage.setItem('compagnie-manche',v)}catch{}if(dlg.open)fLibre();else jeu()},libre:async()=>{await chargerPistes();fLibre()},libA:()=>chLib('Choisis un avion','l-a','Chercher un avion'),libV:()=>{libQ='c';chLib('Choisis un aéroport','l-v','Chercher une ville')},libO:()=>{libQ='o';chLib('Choisis un aéroport','l-v','Chercher une ville')},libA2:v=>{lib.t=v;fLibre()},libV2:v=>{lib[libQ]=v;if(libQ==='c')lib.r=null;fLibre()},
  libP:v=>{lib.ph=v;fLibre()},libT:v=>{lib.te=v;fLibre()},libW:v=>{lib.ve=v;fLibre()},libR:v=>{if(v===''){lib.r=null}else[lib.r,lib.e]=v.split('.').map(Number);fLibre()},libN:v=>{lib.pn=+v;fLibre()},libL:v=>{nvPi=+v;lib.as=nvPi;try{localStorage.setItem('compagnie-niveau',v)}catch{}fLibre()},nvPi:v=>{nvPi=+v;try{localStorage.setItem('compagnie-niveau',v)}catch{}jeu()},aideV:()=>{lancerPil.go=()=>fLibre();aideVol()},
  libGo:()=>{const o={...lib0(),as:nvPi,g:Math.floor(Math.random()*1e6)};if(o.ph==='tout'){const V=volLibre({...o,c:o.o||S.hubs[0],r:null});V.o={...o,o:V.c,ph:'tout'};V.mi=Route.mission(S,V);V.arr=volLibre({...V.o,ph:'app'});fMission(V)}else lancerPil(volLibre(o))},missionGo:()=>{if(misV)lancerPil(misV)},arrivee:()=>{const o=dernP.o;lancerPil(volLibre({...o,ph:'app'}))}};
// L'atelier des lignes
const txtP=(l,p)=>p.t==='reg'?[p.prix!==l.prix?`Prix : ${nb(l.prix)} → ${nb(p.prix)} €`:'',Math.abs(p.f-l.f)>.01?`Vols : ${Math.round(l.f*100)} → ${Math.round(p.f*100)} %`:''].filter(Boolean).join(' · '):p.t==='pub'?`Une publicité pour la relancer, ${eur(p.c)}`:p.t==='plus'?`Ajouter un ${AVIONS[p.m].nom}, dépôt ${eur(p.c)}`:p.t==='swap'?`Remplacer par un ${AVIONS[p.m].nom}, dépôt ${eur(p.c)}`:'Aucun avion ne la rend rentable : la supprimer';
const BTP={reg:'Régler',pub:'Lancer',plus:'Ajouter',swap:'Remplacer',stop:'Supprimer'};
let plansV=[];const confirmeAt={};
function blocAt(){
  const L=actives(S);if(!L.length||L.every(l=>l.age<2))return'';
  if(L.length>60)return`<div class="bloc"><b>Améliorer mes lignes</b><p class="s">Le jeu vérifie chaque ligne et te dit quoi changer.</p><button class="go" data-a="atelier" style="width:100%;margin-top:8px">Analyser mes lignes</button></div>`;
  const P=plansL(S),g=P.reduce((a,p)=>a+p.g,0);
  return P.length?`<div class="bloc"><div class="rg"><b>Améliorer mes lignes</b><b class="n plus">${sg(g)}</b></div><p class="s">Tu peux gagner plus chaque mois sur ${pl(P.length,'ligne')}.</p><button class="go" data-a="atelier" style="width:100%;margin-top:8px">Voir quoi changer</button></div>`:'<div class="bloc"><b>Tes lignes sont bien réglées</b><p class="s">Rien à changer ce mois-ci.</p></div>';
}
function fAtelier(av){
  vueF=null;ouvrir(tete('Améliorer mes lignes')+'<p>Analyse de tes lignes…</p>');
  setTimeout(()=>{if(!dlg.open)return;const P=plansV=plansL(S),R=P.filter(p=>p.reg),g=R.reduce((a,p)=>a+p.reg.g,0),X=P.filter(p=>p.t!=='reg').concat(P.filter(p=>p.t==='reg')).slice(0,40);
    ouvrir(tete('Améliorer mes lignes')+(av?`<p class="bon"><b>C’est fait.</b> ${av}</p>`:'')+(P.length?`${R.length?`<button class="go" data-a="atTout">Régler prix et vols partout : ${sg(g)} par mois</button><p class="s d">Gratuit. ${pl(R.length,'ligne')} à régler.</p>`:''}${X.map(p=>{const l=ligne(S,p.k),d=p.t!=='reg'&&p.t!=='stop'&&S.caisse<p.c;return`<div class="li"><div class="rg"><div><b>${nomL(l)}</b><p class="s">${txtP(l,p)}</p><p class="s n ${p.g>0?'plus':''}">${sg(p.g)} par mois</p></div><button data-a="atUn" data-v="${p.k}" style="flex:none" ${d?'disabled':''}>${BTP[p.t]}</button></div></div>`}).join('')}${P.length>40?`<p class="s d">Et ${pl(P.length-40,'autre')}.</p>`:''}`:'<p>Tes lignes sont bien réglées. Reviens après quelques mois, ou ouvre une nouvelle ligne.</p>'),false)},60);
}
const maitrise=l=>{const n=nivL(l),m=l.mx||0;return`<div><b>Maîtrise : ${n} sur 5</b>${jauge(n>4?1:m,n>4?1:PALM[n],'cl')}<p class="s d">${n?`+${nb(n*1.5,1)} % de clients ici. `:''}${n<5?`Encore ${PALM[n]-m} mois en bénéfice et remplis à 80 %.`:''}</p></div>`};
// Les défis éclair et la ligne à sauver
const valC_=(t,v)=>ECLAIRS[t].u==='€'?eur(v):nb(v,ECLAIRS[t].u?1:0)+(ECLAIRS[t].u?' %':''),regC=o=>o.p?` <b>${REGIONS[o.p]}</b>`:'';
const palC=(o,f)=>`<div class="ctl3">${[2,1,0].map(i=>{const k=2-i;return`<div class="${f!==undefined&&f>=o.b[k]?'ok':''}"><span class="s">${MEDAILLES[i]}</span><b class="n">${valC_(o.t,o.b[k])}</b><span class="s">${et(MEDE[k][0])}</span></div>`}).join('')}</div>`;
function vDef(){
  if(horsE(S))return'<p>Ces défis sont fermés pendant le défi du jour.</p>';
  const x=S.x;if(S.hist.length<4)return'<p>Tes premiers défis arrivent après quatre mois de jeu.</p>';if(!x.ec){offresC(S);garder()}if(!x.sv&&S.lignes.length>3){offreS(S);garder()}const E=x.ec,c=E.c,v=x.sv;
  return`<h3>Défi éclair</h3><p class="s d">Trois mois pour viser bronze, argent ou or. Chaque médaille d’or rend les suivants plus durs. Médailles : ${E.md}, dont ${E.or} en or.</p>`
  +(c?`<div class="bloc evt"><div class="rg"><h3>${ECLAIRS[c.t].ico} ${ECLAIRS[c.t].nom}</h3><b class="s" style="flex:none">encore ${c.m} mois</b></div><p class="s">${ECLAIRS[c.t].txt}${regC(c)}</p>${palC(c,c.f)}<p>En ce moment : <b class="n">${valC_(c.t,c.f)}</b></p>${jauge(c.f,c.b[2],'cl')}</div>`
  :`<div class="gr">${E.o.map((o,i)=>`<div><h3>${ECLAIRS[o.t].ico} ${ECLAIRS[o.t].nom}</h3><p class="s">${ECLAIRS[o.t].txt}${regC(o)}</p>${palC(o)}<button data-a="eclair" data-v="${i}">Relever ce défi</button></div>`).join('')}</div>${E.j===S.mois?'':'<button data-a="eclairX" style="width:100%;margin-top:10px">Voir d’autres défis</button>'}`)
  +`<div class="sec"><h2>Ligne à sauver</h2><p class="s d">Une vraie liaison difficile. Trouve le bon avion, le bon prix et le bon nombre de vols. Lignes sauvées : ${v?.ok||0}.</p>${v?.c?`<div class="bloc"><div class="rg"><h3>${nomV(v.o)} – ${nomV(v.c)}</h3><b style="flex:none">${et(5)}</b></div><p class="s">${nb(dist(v.o,v.c))} km. Gagne de l’argent dessus pendant ${BUTS_S} mois. Encore ${v.n} mois.</p>${jauge(v.f,BUTS_S,'cl')}${ligne(S,cle(v.o,v.c))?`<button class="go" data-a="ligne" data-v="${cle(v.o,v.c)}">Régler la ligne</button>`:`<button class="go" data-a="ville" data-v="${v.o}:${v.c}">Ouvrir cette ligne</button>`}</div>`:'<p>La prochaine arrive bientôt.</p>'}</div>`;
}
function vLignes(p){
  const C=conseils(S).filter(c=>VERS(c[1])==='onglet'),R=S.lignes.map((l,i)=>({l,r:p.lignes[i],n:avionsDe(S,l.k).length}));
  R.sort({net:(a,b)=>b.r.net-a.r.net,taux:(a,b)=>a.r.taux-b.r.taux,perte:(a,b)=>a.r.net-b.r.net,dist:(a,b)=>a.r.d-b.r.d}[tri]);
  return `<div class="rg"><h2>${S.lignes.length?pl(S.lignes.length,'ligne'):'Tes lignes'}</h2><button class="go" data-a="dest">Ouvrir une ligne</button></div>${S.lignes.length>2?'<button data-a="expansion" style="width:100%;margin-top:10px">Ouvrir plusieurs lignes d’un coup</button>':''}`
  +blocAt()+(C.length?`<div class="bloc"><b>Conseils</b>${C.slice(0,4).map(c=>`<button class="lg s" data-a="${VERS(c[1])}" data-v="${c[1]}">${c[0]}</button>`).join('')}</div>`:'')
  +(S.contrat?`<div class="bloc"><b>Contrat vers ${nomV(S.contrat.c)}</b>${suivi(S.contrat)}</div>`:'')
  +(R.length?`${R.length>2?`<div class="puces">${[['net','Bénéfice'],['perte','Les moins rentables'],['taux','Les moins remplies'],['dist','Distance']].map(([k,n])=>`<button data-a="tri" data-v="${k}" aria-pressed="${tri===k}">${n}</button>`).join('')}</div>`:''}<div style="margin-top:8px">${lot(R,({l,r,n})=>`<div class="li"><button class="lg" data-a="ligne" data-v="${l.k}"><span class="rg"><h3>${S.hubs.length>1?nomL(l):nomV(l.c)}</h3><b class="n ${n?cl(r.net):'d'}">${n?sg(r.net):'Sans avion'}</b></span><span class="rg s d"><span>${nb(r.d)} km · ${pl(n,'avion')}${S.conc[l.k]?' · concurrence':''}${l.pub?' · publicité':''}</span><span class="n">${nb(l.prix)} €</span></span>${n?barreL(r)+`<span class="rg s d"><span>Rempli à ${pct(r.taux)}${nivL(l)?' · Maîtrise '+nivL(l):''}</span><b class="${['plus','plus','','moins'][noteL(r)]}">${NOTES[noteL(r)]}</b></span>`:''}</button></div>`,40)}</div>`
  :`<div class="bloc"><p>Aucune ligne pour l’instant. ${pl(Object.keys(VILLES).length-1,'destination')} t’attendent.</p></div>`);
}
const VERS=k=>NOMT[k]||k==='dev'?'onglet':'ligne';
const suivi=c=>`<p class="s">${nb(c.fait)} passagers sur ${nb(c.but)}, encore ${c.n} mois. Prime : ${eur(c.prime)}.</p><div class="jauge" style="background:var(--bg)"><i style="width:${Math.min(100,c.fait/c.but*100)}%"></i></div>`;
// Révisions groupées : les avions qui en ont besoin (24 mois et plus) ou toute la flotte ; si l'argent manque, les plus usés d'abord
const prixRev=L=>L.reduce((t,x)=>t+AVIONS[x.t].l*REGLES.revision,0);
function aReviser(min){const tous=S.avions.filter(x=>!x.neuf&&x.u>=min).sort((a,b)=>b.u-a.u);let c=S.caisse;return{tous,L:tous.filter(x=>{const p=AVIONS[x.t].l*REGLES.revision;return c>=p&&(c-=p,true)})}}
function vRevisions(){
  const a=aReviser(24),b=aReviser(6);if(!b.tous.length)return'';
  const bt=(r,v,t,go)=>`<button class="${go?'go':''}" data-a="toutreviser" data-v="${v}" style="width:100%;margin-top:8px${go?'':';background:var(--bg)'}" ${r.L.length?'':'disabled'}>${t(eur(prixRev(r.L.length?r.L:r.tous)))}</button>`;
  return`<div class="bloc" style="margin-block:0 14px"><h3>Entretien</h3><p>${a.tous.length?`Avions à réviser : ${a.tous.length}`:'Aucun avion à réviser pour l’instant.'}</p><p class="s d">Au-delà de 24 mois de vol sans révision, un avion annule de plus en plus de vols.</p>${a.tous.length?bt(a,24,p=>`Tout réviser (${p})`,1):''}${b.tous.length>a.tous.length?bt(b,6,p=>`Réviser toute la flotte (${p})`):''}${(a.tous.length?a:b).L.length<(a.tous.length?a:b).tous.length?'<p class="s" style="margin-top:8px">Ta caisse ne suffit pas pour tous : les plus usés passent d’abord.</p>':''}<button data-a="revauto" style="width:100%;margin-top:8px;background:var(--bg)">Révisions automatiques : ${S.revauto?'oui':'non'}</button></div>`;
}
function vFlotte(){
  const F=['Tous',...new Set(Object.values(AVIONS).map(x=>x.fam))],P={};S.avions.forEach(x=>(P[x.t]??=[]).push(x));
  return (S.avions.length?`<h2>${pl(S.avions.length,'avion')}</h2>`+vRevisions()+lot(Object.entries(P),([t,L])=>`<div class="li"><div class="rg"><h3>${AVIONS[t].nom}</h3><span class="s d">${L.length>1?L.length+' appareils':''}</span></div>${L.map(x=>`<button class="dest" data-a="avion" data-v="${x.id}"><span>n° ${x.id} · ${x.l?nomL(ligne(S,x.l)):x.vs?'en vol spécial':'<b class="moins">au sol</b>'}</span><span class="s d">${CABINES[x.cab].nom}${x.u>=24&&!x.neuf?' · à réviser':''}</span></button>`).join('')}</div>`,4):'')
  +`<div class="${S.avions.length?'sec':''}"><h2>Marché des avions</h2><p class="s d">Louer demande ${nb(B.depot(S),1).replace(',0','')} loyers de dépôt, non remboursés. Plus ta flotte est grande, plus les loueurs en demandent. Acheter supprime le loyer. Un avion d’occasion a 8 ans : moins cher, mais plus d’entretien.</p><input type="search" id="m-q" value="${esc(marc.q)}" placeholder="Chercher un avion" aria-label="Chercher un avion" style="margin-top:10px"><div class="puces" style="margin-top:6px">${F.map(f=>`<button data-a="fam" data-v="${f}" aria-pressed="${fam===f}">${f}</button>`).join('')}</div><div class="rg" style="margin-top:4px"><select id="m-m" aria-label="Constructeur"><option value="">Tous les constructeurs</option>${[...new Set(Object.values(AVIONS).map(x=>x.mar))].sort().map(m=>`<option ${marc.m===m?'selected':''}>${m}</option>`).join('')}</select><select id="m-t" aria-label="Trier">${[['sel','Sélection'],['l','Les moins chers'],['s','Plus de sièges'],['r','Vont le plus loin'],['y','Les plus récents'],['yy','Les plus anciens']].map(([k,n])=>`<option value="${k}" ${marc.t===k?'selected':''}>${n}</option>`).join('')}</select></div><div id="marche">${marche()}</div>`
  +`<p class="s d" style="margin-top:14px">Uniquement de vrais avions de ligne. Dimensions, sièges et autonomie typiques ; coûts simplifiés pour le jeu.</p></div>`;
}
let marc={q:'',m:'',t:'sel',n:12};
const listeMarche=()=>{$('marche').innerHTML=marche()};
function marche(){
  const q=plat(marc.q.trim()),L=Object.entries(AVIONS).filter(([t,x])=>!interdit(S,t)&&(q||fam==='Tous'||x.fam===fam)&&(!marc.m||x.mar===marc.m)&&(!q||plat(x.nom).replace(/[- ]/g,'').includes(q.replace(/[- ]/g,''))));
  const f={l:(a,b)=>a.l-b.l,s:(a,b)=>b.s-a.s,r:(a,b)=>b.r-a.r,y:(a,b)=>b.y-a.y,yy:(a,b)=>a.y-b.y}[marc.t];if(f)L.sort((a,b)=>f(a[1],b[1]));
  return `<p class="s d" style="margin-top:8px">${pl(L.length,'modèle')}</p><div class="gr">`+L.slice(0,marc.n).map(([t,A])=>{return `<div><button class="lg" data-a="modele" data-v="${t}" style="background:none">${avionSVG(t,S,S.nom)}<h3 style="margin-top:6px">${A.nom}</h3><span class="s">${A.s} sièges · ${nb(A.r)} km · piste ${nb(A.p)} m</span><br><span class="s">Loyer <b class="n">${eur(A.l)}</b>/mois · <u>fiche et photo</u></span></button>${verrou('avion',t)?'<b class="s">Version complète</b>':''}${boutonsAchat(t)}</div>`}).join('')+`</div>${L.length>marc.n?'<button data-a="plusA" style="width:100%;margin-top:12px">Voir plus d’avions</button>':''}`;
}
function vCompagnie(){
  const r=rang(S),mx=Math.max(0,...S.hist.map(h=>h.pax)),sv=RANGS[r+1],pf=plafond(S);
  const moi=parAn(S),rg0=place(S),cls=[...CLASSEMENT.map((x,i)=>{const m=mR(S,x,i);return{...x,m,r:i+(m*1e6<moi?2:1)}}),{nom:S.nom,m:moi/1e6,r:rg0,moi:1}].sort((a,b)=>a.r-b.r).filter(x=>x.r<=10||Math.abs(x.r-rg0)<=4);
  const P=menu('volet',sousC,[['gest','Gestion'],['dev','Développer'],['aer','Aéroport'],['cargo','Cargo'],['monde','Monde'],['rangs','Classement']]);
  if(sousC==='dev')return P+vDev();if(sousC==='aer')return P+vAer();if(sousC==='cargo')return P+vCargo();if(sousC==='monde')return P+vMonde();
  if(sousC==='rangs')return P+`  <div style="margin-top:14px">${EN_LIGNE?'<button class="go" data-a="classement" data-v="monde" style="width:100%;margin-bottom:22px">Classement des joueurs</button>':''}${S.x.ach?'<p class="pech s" style="margin-bottom:14px">Cette compagnie a reçu un achat de la boutique : elle est hors du classement des joueurs.</p>':''}<h2>Classement mondial</h2>${vTitre()}${vRivale()}<p class="s d">Vraies compagnies, avec leur dernier total publié de passagers par an (2024 à 2026 selon la compagnie). Le tien porte sur tes 12 derniers mois.</p><table><tbody>${cls.map((x,i)=>`${i&&x.r-cls[i-1].r>1?'<tr><td colspan="2">…</td></tr>':''}<tr class="${x.moi?'moi':''}"><td>${x.moi&&x.r>CLASSEMENT.length?'Hors classement':x.r+'.'} ${esc(x.nom)}</td><td class="n">${nb(x.m,x.m<1?2:1)} M</td></tr>`).join('')}</tbody></table></div>`;
  return P+`${avionSVG('A350',S,S.nom)}<h2>${RANGS[r][0]}</h2>${sv?`<p class="s d">Prochain rang, ${bas(sv[0])} : ${nb(sv[1])} passagers en un mois (record : ${nb(mx)}).</p><div class="jauge"><i style="width:${Math.min(100,mx/sv[1]*100)}%"></i></div>`:'<p class="s d">Tu es tout en haut.</p>'}<p>Valeur de la compagnie : <b>${eur(valeur(S))}</b></p>
  ${Droits.a('directeur')?`<div class="sec"><h2>Bureau du directeur</h2><div class="fx" style="margin-top:10px"><button data-a="jouer" data-v="12" ${S.choix||S.fin?'disabled':''}>Jouer 12 mois</button><button data-a="deco">Décorer mes avions</button></div></div>`:''}
  ${Caisse.visible()?'<div class="sec"><h2>Boutique</h2><p class="s d">De l’argent du jeu, des avions ou des outils en plus. Rien n’est obligatoire : tout le jeu se joue sans payer.</p><button data-a="boutique" style="margin-top:8px">Voir la boutique</button></div>':''}
  <div class="sec"><h2>Ton équipe de direction</h2><p class="s d">Elle règle ta compagnie à ta place chaque mois. Tu peux l’arrêter quand tu veux.</p>${actives(S).length<MINDIR&&!S.x.dir.length?`<p class="s" style="margin-top:6px">À partir de ${MINDIR} lignes avec un avion. Tu en as ${actives(S).length}.</p>`:`<div class="gr">${Object.entries(DIRS).map(([k,d])=>`<div><div class="rg"><h3>${d.nom}</h3>${dirA(S,k)?'<b class="plus s" style="flex:none;white-space:nowrap">En poste</b>':''}</div><p class="s">${d.txt}</p><button data-a="diriger" data-v="${k}" ${dirA(S,k)?'':'class="go"'}>${dirA(S,k)?'Arrêter':`Engager · ${eur(salaire(S))}/mois`}</button></div>`).join('')}</div>`}</div>
  <div class="sec"><h2>Service à bord</h2><div class="opt" style="margin-top:10px">${Object.entries(SERVICES).map(([k,x])=>`<button data-a="service" data-v="${k}" aria-pressed="${S.service===k}"><b>${x.nom}</b><br><span class="s d">${x.txt}</span></button>`).join('')}</div></div>
  <div class="sec"><h2>Confort à bord</h2><p class="s d">Repas, Wi-Fi, bagages… Chaque attention a un coût, et les voyageurs n’attendent pas la même chose sur un vol court ou long.</p><button data-a="confort" style="margin-top:8px">Régler le confort</button></div>
  <div class="sec"><h2>Kérosène</h2><p>Prix du moment : <b class="${S.fuel>1.03?'moins':S.fuel<.97?'plus':''}">${Math.round(S.fuel*100)} %</b> de la normale.</p>${S.x.kh?.length>1?barresP(S.x.kh,170):''}${S.x.ku?.n>0?`<p class="s">Ton prix est bloqué à <b>${Math.round(S.x.ku.p*100)} %</b> pendant encore ${S.x.ku.n} mois.</p>`:`<p class="s d">Bloque le prix quand il est bas. S’il baisse encore ensuite, tu paies quand même le prix du contrat.</p><div class="fx" style="margin-top:8px">${Object.entries(CONTRATSK).map(([n,q])=>`<button data-a="bloquer" data-v="${n}">${n} mois à ${Math.round(S.fuel*q*100)} %</button>`).join('')}</div>`}</div>
  <div class="sec"><h2>Tes hubs</h2><p class="s d">Plusieurs lignes au départ d’un même hub attirent des clients en correspondance. Ton rang permet ${pl(r+1,'hub')}.</p>${S.hubs.map((h,i)=>`<div class="li rg"><b>${nomV(h)}</b><span class="s d">${i?'':'siège · '}${pl(S.lignes.filter(l=>l.o===h).length,'ligne')} · +${pct(reseau(S,h))}</span></div>`).join('')}<button data-a="hub2" ${S.hubs.length>r||S.caisse<REGLES.hub?'disabled':''}>Ouvrir un hub (${eur0(REGLES.hub)})</button>${S.hubs.length>r?'<p class="s d" style="margin-top:6px">Monte en rang pour en ouvrir un de plus.</p>':''}</div>
  <div class="sec"><h2>Banque</h2><p>Dette : <b>${eur(S.dette)}</b>. Tu peux devoir jusqu’à ${eur0(pf)}, à 0,7 % d’intérêts par mois.</p>${S.fin?'<p class="pech" style="margin-top:8px">La banque ne prête plus à une compagnie en faillite.</p>':''}<div class="fx" style="margin-top:10px"><button data-a="emprunt" data-v="2.5" ${S.fin||S.dette+2.5e6>pf?'disabled':''}>Emprunter 2,5 M€</button><button data-a="emprunt" data-v="10" ${S.fin||S.dette+1e7>pf?'disabled':''}>Emprunter 10 M€</button><button data-a="rembourse" ${S.fin||!S.dette||S.caisse<=0?'disabled':''}>Rembourser ${S.dette?eur(Math.max(0,Math.min(S.dette,S.caisse))):''}</button></div></div>
  <div class="sec"><h2>Entretien</h2><p class="s d">Au-delà de 24 mois de vol sans révision, un avion annule de plus en plus de vols.</p><button data-a="revauto" style="margin-top:8px">Révisions automatiques : ${S.revauto?'oui':'non'}</button></div>
  <div class="sec"><h2>Réglages</h2><div class="fx" style="margin-top:8px"><button data-a="sons">Sons et vibrations : ${sonsOn?'oui':'non'}</button><button data-a="langues">🌐 ${LANGUES[LANGUE]}</button></div></div>
  <div class="sec"><h2>Journal</h2>${S.journal.slice(0,12).map(j=>`<div class="li s"><span class="d">${cap(nomMois(j.m,1))}</span><br>${esc(j.t)}</div>`).join('')||'<p class="d">Les événements marquants s’écriront ici.</p>'}</div>`;
}
const COUTS=[['carb','Carburant'],['vol','Équipages et entretien'],['revis','Révisions'],['aero','Aéroports'],['serv','Service à bord'],['adm','Ventes, navigation et assurances'],['part','Alliances et influence'],['loyer','Loyers des avions'],['siege','Siège et hubs'],['inter','Intérêts']];
const grC=()=>Math.max(0,...S.hist.slice(-12).map(h=>Math.abs(h[courbe])))/(courbe==='pax'?1e3:1e6)>=1000;
function vBilan(){
  const H=S.hist,D=S.der,top=D?[...D.lignes].filter(l=>l.places&&ligne(S,l.k)).sort((a,b)=>b.net-a.net):[];
  return (H.length?`<h2>Mois par mois</h2><div class="puces">${[['net','Bénéfices'],['pax','Passagers'],['caisse','Caisse']].map(([k,n])=>`<button data-a="courbe" data-v="${k}" aria-pressed="${courbe===k}">${n}</button>`).join('')}</div><p class="s d">${grC()?(courbe==='pax'?'En millions':'En milliards d’euros'):courbe==='pax'?'En milliers':'En millions d’euros'}, 12 derniers mois.</p><svg id="barres" role="img" aria-label="Graphique des 12 derniers mois"></svg>
   ${D?`<h3>${cap(nomMois(D.m,1))} en détail</h3>${[['rec','Billets vendus'],['fret','Fret'],['fil','Filiales, aéroports, cargo et aides'],...COUTS].filter(([k])=>D[k]).map(([k,n])=>`<div class="rg s" style="padding-block:5px"><span>${n}</span><b class="n">${['rec','fret','fil'].includes(k)?'':'−'}${eur(D[k])}</b></div>`).join('')}<div class="rg" style="padding-block:6px"><b>Résultat</b><b class="n ${cl(D.net)}">${sg(D.net)}</b></div><p class="s d">Impôt de janvier, ${Math.round(tauxImpot(S)*100)} % des bénéfices de l’année : ${eur(Math.max(0,S.x.ben)*tauxImpot(S))} à prévoir pour l’instant.</p>`:''}
   ${top.length>1?`<div class="sec"><h2>Palmarès des lignes</h2>${top.slice(0,5).map(l=>{const x=ligne(S,l.k);return`<button class="dest" data-a="ligne" data-v="${l.k}"><b>${nomL(x)}</b><b class="n ${cl(l.net)}">${sg(l.net)}</b><span class="s d">${pct(l.taux)} de remplissage</span><span class="s d n">total ${sg(x.tot)}</span></button>`}).join('')}</div>`:''}`
  :`<div class="bloc"><h2>Rien à montrer encore</h2><p style="margin-top:8px">Joue ton premier mois : tes bénéfices s’afficheront ici.</p></div>`)
  +(H.length?`<div class="sec"><h2>Historique</h2><table><thead><tr><th>Mois</th><th>Passagers</th><th>Bénéfice</th><th>Caisse</th></tr></thead><tbody>${[...H].reverse().slice(0,36).map(h=>`<tr><td>${cap(nomMois(h.m)).slice(0,4)} ${27+Math.floor(h.m/12)}</td><td class="n">${nb(h.pax)}</td><td class="n ${cl(h.net)}">${sg(h.net)}</td><td class="n">${eur(h.caisse)}</td></tr>`).join('')}</tbody></table></div>`:'')
  +`<div class="sec"><h2>Ta partie</h2><p class="s d">${sync==='ok'?'Enregistrée toute seule sur ton compte'+(EN_LIGNE?'.':' Claude.'):sync==='coupe'?'Gardée ici, elle sera envoyée sur ton compte au retour de la connexion.':'Enregistrée toute seule dans ce navigateur.'} Le code permet de la reprendre ailleurs.</p><div class="fx" style="margin-top:12px"><button data-a="code">Mon code de sauvegarde</button><button data-a="accueil">Mes compagnies</button></div></div>`;
}
function barres(){
  const el=$('barres');if(!el)return;const D=S.hist.slice(-12),V0=D.map(h=>h[courbe]/(courbe==='pax'?1e3:1e6)),gr=grC(),V=V0.map(v=>gr?v/1e3:v),W=el.clientWidth,H=190,mx=Math.max(.1,...V),mn=Math.min(0,...V),bas=H-(mn<0?42:24),k=(bas-20)/(mx-mn),z=20+mx*k,pas=W/12;
  el.setAttribute('viewBox',`0 0 ${W} ${H}`);
  el.innerHTML=D.map((h,i)=>{const x=i*pas,v=V[i],b=Math.max(2,Math.abs(v)*k),n=v<0;return`<rect x="${x+2}" y="${n?z:z-b}" width="${pas-4}" height="${b}" rx="3" fill="${n?'var(--vif)':'var(--plus)'}"/><text x="${x+pas/2}" y="${n?z+b+14:z-b-5}" text-anchor="middle" font-size="13" font-weight="600" fill="var(--ink)">${nb(v,Math.abs(v)<9.95?1:0).replace('-','−')}</text><text x="${x+pas/2}" y="${H-4}" text-anchor="middle" font-size="13" fill="var(--doux)">${[...nomMois(h.m)][0].toUpperCase()}</text>`}).join('')+`<path d="M0 ${z}H${W}" stroke="var(--ink)"/>`;
}

// Où va l'argent, puis les causes de perte et quoi faire
const ouVa=r=>{const e=r.rec+r.fret+r.fil,L=[['Argent encaissé','',e,1],['Faire voler les avions','Carburant, équipages, aéroports, service',r.carb+r.vol+r.aero+r.serv+r.revis],['Loyers des avions','',r.loyer],['Frais généraux','Siège, ventes, banque',r.siege+r.adm+r.part+r.inter]],mx=Math.max(1,...L.map(x=>x[2]));
  return`<div>${L.map(([n,d,v,p])=>`<div style="padding-block:5px"><div class="rg"><span>${n}${d?`<br><span class="s d">${d}</span>`:''}</span><b class="n" style="flex:none;white-space:nowrap">${iso((p?'+':'−')+eur(v))}</b></div><div class="jauge"><i class="${p?'':'bas'}" style="width:${v/mx*100}%"></i></div></div>`).join('')}</div>${e>0?`<p><b>Pour 100 € encaissés, tu dépenses ${nb((e-r.net)/e*100)} €.</b></p>`:''}`};
const causes=(C,t='Ce qui te coûte le plus, et quoi faire')=>`<h3>${t}</h3>${C.map(c=>`<div class="bloc" style="margin:0"><b>${c.t}</b><p style="margin-top:4px">${c.d}</p>${c.a?`<button data-a="${c.a}" data-v="${c.k}" style="margin-top:10px;background:var(--bg)">${c.b}</button>`:''}</div>`).join('')}`;
function fPourquoi(){
  vueF=null;const p=calculMois(S),C=p.net<0?diagnostic(S,p):[];
  ouvrir(tete(p.net<0?'Pourquoi tu perds de l’argent':'Où va ton argent')+`<div><p class="gros n ${cl(p.net)}">${sg(p.net)}</p><p class="d">Prévision pour ${nomMois(S.mois)}</p></div>${(d=>d?`<p class="pech">${d} Règle tes lignes, rends un avion ou emprunte à la banque.</p>`:'')(danger())}${C.length?causes(C):''}<h3>Le compte du mois</h3>${ouVa(p)}`);
}
// ================= feuilles
let vueF=null;
const ouvrir=(h,haut=true)=>{$('feuille').innerHTML=h;dlg.classList.toggle('haute',h.includes('type="search"'));if(!dlg.open)dlg.showModal();if(haut)dlg.scrollTop=0};
const tete=t=>`<div class="rg"><h2>${t}</h2><button class="x" data-a="fermer" aria-label="Fermer">×</button></div>`;
const existe=(o,c)=>S.lignes.find(l=>(l.o===o&&l.c===c)||(l.o===c&&l.c===o));
const listeHub2=q=>{$('h-l').innerHTML=Object.keys(VILLES).filter(c=>!S.hubs.includes(c)&&!verrou('hub',c)&&(!q||trouve(c,q))).sort(parTaille).slice(0,40).map(c=>`<button class="dest" data-a="hub2ok" data-v="${c}"><span><b>${nomV(c)}</b> <span class="s d">${pays(c)}</span></span><span class="s d">${niveau(c)[0]}</span></button>`).join('')||'<p>Aucune ville trouvée.</p>'};
let dOpt={o:null,q:'',r:'',tri:'dist'};
function fDest(){
  if(!S.hubs.includes(dOpt.o))dOpt.o=S.hub;dOpt.q='';
  ouvrir(tete('Où voler ?')+`${S.hubs.length>1?`<label>Au départ de<select id="d-o">${S.hubs.map(h=>`<option value="${h}" ${h===dOpt.o?'selected':''}>${nomV(h)}</option>`).join('')}</select></label>`:''}
   <input type="search" enterkeyhint="search" id="d-q" placeholder="Chercher une ville" aria-label="Chercher une ville"><div class="rg"><select id="d-r" aria-label="Région"><option value="">Toutes les régions</option>${Object.entries(REGIONS).map(([k,n])=>`<option value="${k}" ${k===dOpt.r?'selected':''}>${n}</option>`).join('')}</select><select id="d-tri" aria-label="Trier">${[['dist','Les plus proches'],['pot','Le plus de clients'],['nom','Par nom']].map(([k,n])=>`<option value="${k}" ${k===dOpt.tri?'selected':''}>${n}</option>`).join('')}</select></div>
   <p class="s d">Ouvrir une ligne coûte ${eur(REGLES.ouverture)}.</p><div id="d-i"></div><div id="d-l"></div>`);listeDest();
}
let numI=0;
function listeDest(){
  // la liste d'abord, les conseils juste après : l'écran s'ouvre sans attendre
  const nI=++numI,avecI=!dOpt.q.trim()&&!dOpt.r&&S.caisse>=REGLES.ouverture;if(!avecI)$('d-i').innerHTML='';
  else setTimeout(()=>{if(nI!==numI||!S||!$('d-i'))return;const I=idees(S,dOpt.o);$('d-i').innerHTML=I.length?`<div class="bon"><b>Conseillées pour toi</b>${I.map(x=>idee(dOpt.o,x)).join('')}</div>`:''},60);
  bloc(listeVilles)();
}
function listeVilles(){
  const o=dOpt.o,q=plat(dOpt.q.trim()),max=Math.max(0,...S.avions.map(x=>AVIONS[x.t].r));
  const pr=new Set(S.lignes.map(l=>l.o+l.c)),L=Object.keys(VILLES).filter(c=>c!==o&&!pr.has(o+c)&&!pr.has(c+o)&&(!q||trouve(c,q))&&(q||!dOpt.r||VILLES[c][5]===dOpt.r)).map(c=>({c,d:dist(o,c),p:potentiel(S,o,c)}));
  L.sort({dist:(a,b)=>a.d-b.d,pot:(a,b)=>b.p-a.p,nom:(a,b)=>nomV(a.c).localeCompare(nomV(b.c),LOC)}[dOpt.tri]);
  if(q)L.sort((a,b)=>plat(nomV(b.c)).startsWith(q)-plat(nomV(a.c)).startsWith(q)||VILLES[b.c][3]-VILLES[a.c][3]);
  $('d-l').innerHTML=`<p class="s d">${!L.length?'Aucune ville trouvée. Vérifie l’orthographe, ou essaie le code de l’aéroport.':pl(L.length,'aéroport')}${L.length>60?', les 60 premiers affichés':''}</p>`+L.slice(0,60).map(x=>`<button class="dest" data-a="ville" data-v="${o}:${x.c}"><span><b>${nomV(x.c)}</b> <span class="s d">${pays(x.c)}</span></span><span class="n">${nb(x.d)} km</span><span class="s d">${nb(Math.round(x.p/100)*100)} clients ce mois-ci</span><span class="s d">${x.d>16000?'Hors de portée':max&&x.d>max?'Trop loin pour ta flotte':''}</span></button>`).join('')||'';
}
function toucherVille(c){
  if(S.hubs.includes(c)){tab='compagnie';return jeu()}
  const L=S.lignes.filter(l=>l.c===c);if(L.length)return fLigne(L[0].k);
  const o=[...S.hubs].sort((a,b)=>dist(a,c)-dist(b,c))[0];fVille(o,c);
}
const coutL=p=>REGLES.ouverture+AVIONS[p.t].l*B.depot(S);
const avis=p=>!p?'<p class="pech">Ta caisse ne permet pas encore de louer un avion pour cette ligne.</p>':p.net>0?`<div class="bon"><p><b>Bonne idée :</b> avec un ${AVIONS[p.t].nom} et un billet à ${p.prix} €, cette ligne te rapporterait environ <b>${eur(p.net)}</b> par mois.</p><p class="s" style="margin-top:4px">${p.x?'Tu as déjà cet avion au sol.':'Dépôt pour louer l’avion : '+eur(AVIONS[p.t].l*B.depot(S))+'.'} Moyenne sur un an, une fois la ligne connue.</p></div>`:`<p class="pech"><b>Attention :</b> même avec l’avion le mieux adapté, cette ligne te ferait perdre environ <b>${eur(-p.net)}</b> par mois.</p>`;
const idee=(o,x)=>`<button class="dest" data-a="ville" data-v="${o}:${x.c}"><b>${nomV(x.c)}</b><b class="n plus">${sg(x.net)}/mois</b><span class="s d">${AVIONS[x.t].nom}</span></button>`;
// personne ne vole : on prévient avant de perdre un mois
let videOK='';
function fVide(){
  const I=S.lignes.length?[]:idees(S,S.hub),l=S.lignes[0],x=I[0];
  ouvrir(tete('Aucun avion ne vole')+`<p>Si tu joues ce mois maintenant, tu perds <b>${eur(-calculMois(S).net)}</b> de frais et tu ne gagnes rien.</p>${x&&coutL(x)<=S.caisse?`<button class="go" data-a="lancerL" data-v="${S.hub}:${x.c}:${x.prix}:${x.t}" style="white-space:normal">Lancer ${nomV(x.c)}, avion compris</button>`:l?`<button class="go" data-a="ligne" data-v="${l.k}">Mettre un avion sur ${nomL(l)}</button>`:'<button class="go" data-a="dest">Choisir une ville</button>'}<button data-a="jouerQ">Jouer quand même</button>`);
}
// Expansion : les meilleures lignes à ouvrir depuis tous les hubs, avion compris, en une fois
let expL=[],expT=0;
const coutN=L=>L.reduce((a,x,i)=>a+REGLES.ouverture+AVIONS[x.t].l*B.depot(Object.assign(Object.create(S),{avions:{length:S.avions.length+i}})),0); // le dépôt monte avec la flotte
async function fExpansion(){
  const n=++expT,id=S.pid;expL=[];ouvrir(tete('Ouvrir plusieurs lignes')+'<div id="exp"><p>Le jeu cherche les meilleures lignes…</p></div>');
  const C=[];for(const o of S.hubs){await new Promise(r=>setTimeout(r));if(n!==expT||!$('exp')||S?.pid!==id)return;
    const deja=new Set(S.lignes.flatMap(l=>[l.c,l.o])),V=bloc(()=>Object.keys(VILLES).filter(c=>!deja.has(c)&&!S.hubs.includes(c)).map(c=>[c,dist(o,c)]).filter(x=>x[1]>300&&x[1]<11000).map(([c,d])=>[c,potentiel(S,o,c)*Math.min(prixRef(d),420)]).sort((a,b)=>b[1]-a[1]).slice(0,14))();
    for(const[c]of V){await new Promise(r=>setTimeout(r));if(n!==expT||!$('exp')||S?.pid!==id)return;const m=meilleurs(S,{...nouvelleLigne(o,c),age:3},1,A=>A.neuf&&A.s>=40)[0];if(m&&m.net>0)C.push({o,c,...m,net:prudent(m.net)})}}
  C.sort((a,b)=>b.net-a.net);const vus=new Set();for(const x of C){if(vus.has(x.c))continue;vus.add(x.c);expL.push(x);if(expL.length>11)break}
  const r=S.caisse*.7;for(const x of expL){x.ok=1;if(coutN(expL.filter(y=>y.ok))>r)x.ok=0}expVue();
}
function expVue(){
  const e=$('exp');if(!e)return;const L=expL.filter(x=>x.ok),q=coutN(L);
  let g=0;if(L.length){const a=mures(S.lignes),f=[...a,...L.map(x=>({...nouvelleLigne(x.o,x.c),age:3,prix:x.prix}))];g=prudent(moyenne(S,f,[...S.avions,...L.map(x=>({t:x.t,l:cle(x.o,x.c),cab:'S',age:0,u:0}))],4)-moyenne(S,a,S.avions,4))}
  e.innerHTML=expL.length?`<p class="s d">Les plus rentables depuis tes hubs, avec l’avion à louer. Touche une ligne pour la retirer ou l’ajouter.</p>${expL.map((x,i)=>`<button class="dest" data-a="expC" data-v="${i}" aria-pressed="${!!x.ok}"><span><b>${x.ok?'✅':'⬜'} ${nomV(x.o)} – ${nomV(x.c)}</b><br><span class="s d">${AVIONS[x.t].nom} · ${eur(coutL(x))}</span></span><b class="n plus">${sg(x.net)}/mois</b></button>`).join('')}<div class="rg" style="margin-top:10px"><span>Bénéfice en plus, tout compris</span><b class="n ${cl(g)}">${sg(g)}/mois</b></div><button class="go" data-a="expGo" ${!L.length||q>S.caisse?'disabled':''}>Ouvrir ces lignes : ${L.length} (${eur(q)})</button>${q>S.caisse?'<p class="pech s">Pas assez d’argent pour tout : retire une ligne.</p>':''}`:'<p>Aucune nouvelle ligne rentable pour l’instant. Améliore tes lignes, ou ouvre un nouveau hub.</p>';
}
function fVille(o,c){
  vueF=null;const d=dist(o,c),ok=Object.keys(AVIONS).filter(t=>peut(t,o,c)),T={a:'Clientèle d’affaires, stable toute l’année.',s:'Très demandée l’été, calme l’hiver.',h:'Demandée surtout en hiver.'},pj=ok.length?projet(S,o,c):null;
  ouvrir(tete(nomV(o)+' – '+nomV(c))+(ok.length&&S.caisse>=REGLES.ouverture?avis(pj):'')+ficheAero(c)+`<p>À ${nb(d)} km de ${nomV(o)}. ${T[VILLES[c][4]]} Prix du marché : <b>${prixRef(d)} €</b> l’aller.</p><p>Environ <b>${nb(Math.round(potentiel(S,o,c)/100)*100)}</b> clients possibles en ${nomMois(S.mois)}. Une ligne neuve en attire 70 % le premier mois, 85 % le deuxième.</p>
  ${surLigne(o,c)}${evenements(S.mois)[c]?`<p class="pech s"><b>Ce mois-ci :</b> ${esc(evenements(S.mois)[c].nom)}, ${Math.round((evenements(S.mois)[c].x-1)*100)} % de clients en plus.</p>`:''}
  <p class="s d">${ok.length?pl(ok.length,'modèle')+' sur '+Object.keys(AVIONS).length+' peuvent faire cette ligne, selon leur autonomie et la longueur des pistes. Une fois la ligne ouverte, le jeu te propose les plus rentables.':'Aucun avion ne peut faire cette ligne : trop loin, ou piste trop courte.'}</p>${S.hubs.length>1?`<div class="fx">${S.hubs.filter(h=>h!==o&&!existe(h,c)).map(h=>`<button data-a="ville" data-v="${h}:${c}">Depuis ${nomV(h)}</button>`).join('')}</div>`:''}
  ${pj?.net>0&&(pj.x||coutL(pj)<=S.caisse)&&S.caisse>=REGLES.ouverture?`<button class="go" data-a="lancerL" data-v="${o}:${c}:${pj.prix}:${pj.t}${pj.x?':'+pj.x.id:''}" style="white-space:normal">${pj.x?`Ouvrir et y mettre mon ${AVIONS[pj.t].nom} (${eur(REGLES.ouverture)})`:`Ouvrir et louer un ${AVIONS[pj.t].nom} (${eur(coutL(pj))})`}</button>`:''}
  <button data-a="visiteV" data-v="${o}:${c}">Visiter cet aéroport en 3D</button>
  <button class="${pj?.net>0&&(pj.x||coutL(pj)<=S.caisse)?'':'go'}" data-a="ouvrirL" data-v="${o}:${c}:${pj?.net>0?pj.prix:prixRef(d)}" ${!ok.length||S.caisse<REGLES.ouverture?'disabled':''}>${pj?.net>0&&(pj.x||coutL(pj)<=S.caisse)?'Ouvrir la ligne sans avion':'Ouvrir la ligne'} (${eur(REGLES.ouverture)})</button>`);photo(VILLES[c][7].wiki);
}
const surLigne=(o,c)=>{const L=presentes(o,c);return`<p class="s">${L.length?'<b>Déjà sur cette ligne :</b> '+L.map(x=>esc(COMPAGNIES[x][0])).join(', ')+'. Dans le jeu, elles prennent une part des clients.':desservie(o,c)?'<b>Ligne déjà exploitée</b> en vrai par une petite compagnie.':'<b>Personne ne fait cette ligne</b> en direct : pas de concurrent, mais moins de voyageurs habituels.'} <span class="d">${RELEVE[1]===2014?'Relevé OpenFlights de 2014.':'Relevé mondial de septembre 2026.'}</span></p>`};
const lignesReelles=c=>{const cies=new Set();let n=0;for(const k in RESEAU)if(k.slice(0,3)===c||k.slice(3)===c){n++;RESEAU[k].forEach(x=>cies.add(x))}return[n,[...cies]]};
// ---------- fiches réelles : aéroports, avions, photos de Wikimedia Commons
const ligneF=(a,b)=>`<div class="rg s" style="padding-block:5px;border-top:1px solid var(--trait)"><span class="d">${a}</span><b class="n" style="white-space:normal;text-align:end">${b}</b></div>`;
function ficheAero(c){const i=VILLES[c][7];return`<div class="photo" id="photo" hidden></div><div><p><b>${esc(i.nom)}</b></p><p class="s d">${nomV(c)}, ${pays(c)}</p><div style="margin-top:8px">${ligneF('Codes',c+' · '+esc(i.icao))}${ligneF('Altitude',nb(i.alt)+' m')}${ligneF('Piste la plus longue',i.piste?nb(i.piste)+' m'+(i.rev?'':', non revêtue'):'inconnue')}${i.np?ligneF('Pistes',i.np):''}${(([n,L])=>n?ligneF('Lignes directes en '+RELEVE[1],nb(n))+(L.length?ligneF('Compagnies présentes',L.length>4?nb(L.length):L.map(x=>esc(COMPAGNIES[x][0])).join(', ')):''):'')(lignesReelles(c))}</div></div>`}
const memPhoto={};
async function photo(titre){
  if(!titre||!navigator.onLine)return;const api=async p=>(await fetch('https://en.wikipedia.org/w/api.php?origin=*&format=json&formatversion=2&action=query&redirects=1&'+new URLSearchParams(p))).json();
  try{
    const f=memPhoto[titre]??=(async()=>{for(const t of[titre,titre.replace(/[- ][^- ]*$/,'')]){const p=(await api({prop:'pageimages',piprop:'name',titles:t})).query.pages[0];if(p.missing||!p.pageimage||/\.(svg|png|gif)$/i.test(p.pageimage))continue;
      const i=(await api({prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:640,titles:'File:'+p.pageimage})).query.pages[0].imageinfo[0],m=i.extmetadata||{},txt=x=>new DOMParser().parseFromString(x?.value||'','text/html').body.textContent.trim().slice(0,60);
      return{src:i.thumburl,page:i.descriptionurl,titre:p.title,par:txt(m.Artist),lic:txt(m.LicenseShortName)}}return null})();
    const x=await f,b=$('photo');if(!x||!b||b.dataset.t&&b.dataset.t!==titre||!/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(x.src))return;
    const im=new Image();im.alt='Photo : '+x.titre;im.onload=()=>{b.replaceChildren(im,leg);b.hidden=false};
    const leg=document.createElement('a');leg.href=x.page;leg.target='_blank';leg.rel='noopener';leg.className='s';leg.textContent=x.titre+(x.par?' · photo '+x.par:'')+(x.lic?' · '+x.lic:'')+' · Wikimedia Commons';im.src=x.src;
  }catch{memPhoto[titre]=undefined}
}
const WIKI=n=>({'Superjet 100':'Sukhoi Superjet 100','Breguet 763 Deux-Ponts':'Breguet Deux-Ponts','Aérospatiale N 262 Frégate':'Nord 262','Sud-Est SE.161 Languedoc':'SNCASE Languedoc','De Havilland Twin Otter Classic 300-G':'De Havilland Canada DHC-6 Twin Otter','Hindustan HAL-748':'Hawker Siddeley HS 748','Short SC.7 Skyvan':'Short SC.7 Skyvan','De Havilland Trident 1E':'Hawker Siddeley Trident','Handley Page Jetstream 1':'Handley Page Jetstream','PZL M28 Skytruck':'PZL M28 Skytruck','IAI Arava':'IAI Arava','Tupolev Tu-134A':'Tupolev Tu-134'})[n]||n.replace('Iliouchine','Ilyushin').replace(/^De Havilland (Dash|DHC)/,'De Havilland Canada $1').replace(/ TriStar$/,' TriStar').replace(/^Lockheed L-1011.*/,'Lockheed L-1011 TriStar').replace(/^BAC One-Eleven.*/,'BAC One-Eleven').replace(/^Tupolev Tu-154.*/,'Tupolev Tu-154').replace(/^Sud Aviation Caravelle.*/,'Sud Aviation Caravelle').replace(/^McDonnell Douglas MD-8\d$/,'McDonnell Douglas MD-80').replace(/^Hawker Siddeley Trident.*/,'Hawker Siddeley Trident').replace(/^Vickers Viscount.*/,'Vickers Viscount').replace(/^De Havilland Comet.*/,'De Havilland Comet').replace(/^Bombardier CRJ[12]00/,'Bombardier CRJ100/200').replace(/^Bombardier CRJ(?!100\/)(\d+)/,'Bombardier CRJ700 series').replace(/^Fokker F28.*/,'Fokker F28 Fellowship').replace(/^Fokker F27.*/,'Fokker F27 Friendship');
function boutonsAchat(t){const A=AVIONS[t],b=(m,n,k)=>`<button data-a="acquerir" data-v="${t}:${m}" ${S.caisse<A.l*k||verrou('avion',t)||interdit(S,t)?'disabled':''}>${n}<br><span class="s n">${eur(A.l*k)}</span></button>`;
  return`<div class="tri">${b('loc','Louer',B.depot(S))}${b('occ','Occasion',REGLES.occasion)}${A.neuf?b('neuf','Neuf',REGLES.neuf):'<span class="s d" style="align-self:center;text-align:center">Plus produit</span>'}</div>`}
const MOT={h:'2 turbopropulseurs ou moteurs à hélice',H:'4 moteurs à hélice',m:'1 moteur à hélice',n:'3 moteurs à hélice',j:'2 réacteurs sous les ailes',r:'2 réacteurs à l’arrière',t:'3 réacteurs',q:'4 réacteurs',Q:'4 réacteurs à l’arrière',p:'4 réacteurs',c:'4 réacteurs, supersonique'};
function utile(t){
  const L=S.lignes.filter(l=>peut(t,l.o,l.c));if(!S.lignes.length)return'';
  if(!L.length)return`<p class="pech">Aucune de tes lignes ne lui convient : il resterait au sol et te coûterait ${eur(AVIONS[t].l)} par mois.</p>`;
  const G=apports(S,{t,cab:'S',age:0,u:0},L),m=L.map((l,i)=>({l,g:G[i]})).sort((a,b)=>b.g-a.g)[0];
  return m.g>0?`<p class="bon">Loué, il serait le plus utile ici : <b>${nomL(m.l)}</b>, environ <b>${sg(m.g)}</b> par mois.</p>`:`<p class="pech"><b>Attention :</b> loué, il te ferait perdre de l’argent sur toutes tes lignes actuelles. Au mieux ${sg(m.g)} par mois.</p>`;
}
function fModele(t){
  vueF=null;const A=AVIONS[t],m=x=>nb(x,1)+' m';
  ouvrir(tete(A.nom)+`<div class="photo" id="photo" hidden></div>${avionSVG(t,S,S.nom)}<div>${ligneF(A.y>2026?'Entrée en service prévue':'En service depuis',A.y)}${ligneF('Propulsion',MOT[A.k])}${ligneF('Sièges, cabine standard',A.s)}${ligneF('Autonomie',nb(A.r)+' km')}${ligneF('Vitesse de croisière',nb(A.vr)+' km/h')}${ligneF('Consommation'+(A.fs?'':' estimée'),nb(A.f,1)+' kg de kérosène par km')}${ligneF('Longueur',m(A.L))}${ligneF('Envergure',m(A.E))}${ligneF('Hauteur',m(A.H))}${ligneF('Piste nécessaire',nb(A.p)+' m')}${ligneF('Loyer',eur(A.l)+' par mois')}</div>${utile(t)}${boutonsAchat(t)}${A.y<1980?'<p class="s">Modèle historique : presque plus aucun ne vole avec des passagers aujourd’hui. Il est gourmand et cher à entretenir.</p>':''}<p class="s d">${A.ve?'Fiche comparée aux données publiées sur Wikipédia (constructeurs, Jane’s).':'Valeurs typiques, pas encore comparées à une fiche publiée.'} Tout est arrondi et change selon la version. Loyers, prix et piste : ordres de grandeur.</p>`);
  photo(WIKI(A.nom));
}
let repere={};
function fLigne(k,haut=true){
  const l=ligne(S,k);if(!l)return dlg.open&&dlg.close();if(!dlg.open||repere.k!==k){const r=calculLigne(S,l);repere={k,net:r.places?r.net:null}}vueF=k;const d=dist(l.o,l.c),ref=prixRef(d),av=avionsDe(S,k),li=libres().filter(x=>peut(x.t,l.o,l.c)),loin=libres().length-li.length,c=S.conc[k];
  ouvrir(tete(nomL(l))+(c?`<p class="pech"><b>${COMPAGNIES[c.r][0]}</b> renforce ses vols ici dans ta partie (concurrence simulée), autour de ${nb(Math.round(ref*c.p))} €. Passe sous son prix pour garder tes clients.</p>`:'')
  +`<div id="est"></div>${av.length&&calculLigne(S,l).net<0?`<p class="pech" id="aide">${causeL(S,l)}</p>`:''}${(p=>p?`<button class="go" data-a="atLigne">Améliorer : ${sg(p.g)} par mois<br><span class="s" style="font-weight:400">${txtP(l,p)}</span></button>`:'')(planL(S,l))}${surLigne(l.o,l.c)}<div><label for="prix" class="rg"><b>Prix du billet</b><span class="n" id="pv" style="font-size:24px;font-weight:700"></span></label><input type="range" id="prix" min="${Math.round(ref*.5)}" max="${ref*2}" value="${l.prix}"><div class="rg"><p class="s d">Prix du marché : ${ref} €</p>${a(S,'tarif')&&av.length?'<button data-a="conseil">Meilleur prix</button>':''}</div></div>
  <div><label for="vols" class="rg"><b>Nombre de vols</b><span class="n" id="vv"></span></label><input type="range" id="vols" min="20" max="100" step="5" value="${Math.round(l.f*100)}"></div>
  ${av.length?maitrise(l):''}<div id="det"></div>
  <div><b>Avions sur la ligne</b>${av.map(x=>`<div class="rg" style="padding-top:8px"><span>${nomA(x)}<br><span class="s d">${sieges(x)} sièges · ${heures(duree(d,x.t))} de vol</span></span><button data-a="retirer" data-v="${x.id}">Retirer</button></div>`).join('')||'<p class="s d">Aucun pour l’instant.</p>'}</div>
  ${li.length?`<div><b>Disponibles au sol</b>${li.map(x=>`<div class="rg" style="padding-top:8px"><span>${nomA(x)}<br><span class="s d">${sieges(x)} sièges</span></span><button class="go" data-a="mettre" data-v="${x.id}">Ajouter</button></div>`).join('')}</div>`:`<div><p class="s d">${loin?'Tes avions au sol ne peuvent pas faire cette ligne : autonomie ou piste trop courte.':'Aucun avion libre.'}</p><button data-a="onglet" data-v="flotte" style="margin-top:6px">Voir le marché</button></div>`}
  <div><b>Les plus rentables à louer ici</b>${(M=>meilleurs(S,l,6).map(m=>({t:m.t,net:apports(S,{t:m.t,cab:'S',age:0,u:0},[l],M)[0]})))({}).sort((x,y)=>y.net-x.net).slice(0,4).filter(m=>m.net>0||!av.length).map(m=>`<div class="rg" style="padding-top:8px"><span>${AVIONS[m.t].nom}<br><span class="s d">${AVIONS[m.t].s} sièges · <span class="${cl(m.net)}">${sg(m.net)}/mois</span> à plein régime</span></span><button data-a="louerici" data-v="${m.t}" ${verrou('avion',m.t)?'disabled':''}>Louer<br><span class="s n">${eur(AVIONS[m.t].l*B.depot(S))}</span></button></div>`).join('')||`<p class="s d">${av.length?'Un avion de plus ne rapporterait rien ici pour l’instant.':'Ta caisse ne permet aucun dépôt pour cette distance.'}</p>`}</div>
  ${dirA(S,'tarif')||dirA(S,'vols')?`<div class="bloc" style="margin:0"><p class="s">${l.moi?'Tu règles cette ligne toi-même.':'Ton équipe règle cette ligne chaque mois.'}</p><button data-a="main" style="margin-top:8px;background:var(--bg)">${l.moi?'La confier à l’équipe':'Garder la main sur cette ligne'}</button></div>`:''}
  ${inaugOK(l)?`<div class="bloc" style="margin:0"><p><b>🎀 Vol inaugural</b></p><p class="s d">Pose-toi à ${nomV(l.c)} : ta réputation monte, et la publicité est offerte si tu réussis bien.</p><button class="go" data-a="inaug" data-v="${k}" style="width:100%;margin-top:8px">Piloter le premier vol</button></div>`:''}<div class="fx">${av.length?`<button data-a="pilLigne" data-v="${k}">Piloter cette ligne</button>`:''}<button data-a="visiteK" data-v="${k}">Visiter ${nomV(l.c)} en 3D</button></div>
  <div class="fx"><button data-a="pub" ${l.pub||S.caisse<coutPub(S,l)?'disabled':''}>${l.pub?'Publicité : encore '+l.pub+' mois':(l.age>24?'Relancer la ligne : publicité':'Publicité')+', +22 % de clients pendant 3 mois ('+eur(coutPub(S,l))+')'}</button><button data-a="fermerL">Supprimer la ligne</button></div>`,haut);estime();
}
function estime(){
  const l=ligne(S,vueF);if(!l||!$('est'))return;const r=calculLigne(S,l);$('pv').textContent=nb(l.prix)+' €';if($('aide'))$('aide').hidden=r.net>=0;$('vv').textContent=r.places?nb(r.rot)+' allers-retours/mois':Math.round(l.f*100)+' %';
  $('est').innerHTML=r.places?`<div class="rg"><span>Résultat prévu</span><b class="n ${cl(r.net)}" style="font-size:28px">${sg(r.net)}</b></div>${barreL(r)}<div class="rg s d"><span>${nb(r.pax)} passagers pour ${nb(r.places)} places</span><b class="n">${pct(r.taux)}</b></div>${r.dem>r.places*1.05?`<p class="s">${nb(Math.round((r.dem-r.places*.97)/100)*100)} clients restent à quai.</p>`:''}${repere.net!=null&&Math.abs(r.net-repere.net)>=1e3?`<p class="${r.net>repere.net?'bon':'pech'}" style="margin-top:8px">Avant : ${sg(repere.net)}. Maintenant : <b>${sg(r.net)}</b> par mois.</p>`:''}`:'<p>Ajoute un avion pour voir la prévision.</p>';
  $('det').innerHTML=r.places?`<b>Le compte de la ligne</b>${[['rec','Billets vendus'],['fret','Fret'],...COUTS].filter(([k])=>r[k]).map(([k,n])=>`<div class="rg s" style="padding-block:4px"><span>${n}</span><b class="n">${iso((['rec','fret'].includes(k)?'+':'−')+eur(r[k]))}</b></div>`).join('')}`:'';
}
function fAvion(id,haut=true){
  const x=S.avions.find(y=>y.id==id);if(!x)return;vueF=null;const A=AVIONS[x.t],L=S.lignes.filter(l=>peut(x.t,l.o,l.c)||l.k===x.l);
  if(x.vs){const o=S.x.vs?.c.find(c=>c.id===x.vs),lv=!o&&S.x.lv?.find(c=>'L'+c.r===x.vs);if(lv)return ouvrir(tete(nomA(x))+avionSVG(x.t,S,S.nom)+`<p>En vol sur une route de légende, ${nomV(lv.r.slice(0,3))} – ${nomV(lv.r.slice(3))}. Retour dans ${lv.n} mois.</p>`);return ouvrir(tete(nomA(x))+avionSVG(x.t,S,S.nom)+`<p>En vol spécial vers ${o?nomV(o.c):''}. Retour dans ${o?o.n:1} mois.</p>`,haut)}
  ouvrir(tete(nomA(x))+avionSVG(x.t,S,S.nom)+`<p>${x.achat?'Acheté, revente '+eur(cote(x)):'Loué '+eur(A.l)+' par mois'} · ${x.age<12?'moins d’un an':pl(Math.floor(x.age/12),'an')} · ${x.u} mois depuis la révision.</p>
  <label><b>Ligne</b><select id="a-l" data-id="${x.id}" style="margin-top:6px"><option value="">Au sol</option>${L.map(l=>`<option value="${l.k}" ${l.k===x.l?'selected':''}>${nomL(l)}</option>`).join('')}</select></label>
  <div><b>Cabine</b><p class="s d">${x.neuf?'Gratuit avant le premier vol.':'Changer coûte '+eur(A.l)+'.'}</p><div class="opt" style="margin-top:8px">${Object.entries(CABINES).map(([k,c])=>`<button data-a="cabine" data-v="${x.id}:${k}" aria-pressed="${x.cab===k}" ${!x.neuf&&S.caisse<A.l&&x.cab!==k?'disabled':''}><b>${c.nom}, ${Math.round(A.s*c.s)} sièges</b><br><span class="s d">${c.txt}</span></button>`).join('')}</div></div>
  <div class="fx"><button data-a="dest">Ouvrir une ligne pour lui</button>${x.neuf?'':`<button data-a="reviser" data-v="${x.id}" ${x.u<6||S.caisse<A.l*1.5?'disabled':''}>Réviser (${eur(A.l*REGLES.revision)})</button>`}<button data-a="rendre" data-v="${x.id}">${x.neuf?'Annuler la commande':x.achat?'Vendre':'Rendre'}</button></div>`,haut);
}
function fChoix(){
  const x=S.choix;if(!x)return;vueF=null;
  if(x.id==='contrat')return ouvrir(tete('Un contrat à saisir')+`<p>Un voyagiste cherche une compagnie pour <b>${nomV(x.c)}</b> : ${nb(x.but)} passagers en ${x.n} mois, toutes tes lignes vers cette ville comptent.</p><p>Prime : <b>${eur(x.m)}</b>. En cas d’échec, 6 points de réputation en moins.</p><button class="go" data-a="decider" data-v="0">Signer</button><button data-a="decider" data-v="1">Refuser</button>`);
  if(x.id==='annee'){const rec=S.hist.slice(-12).reduce((a,h)=>a+h.rec,0)/12;return ouvrir(tete('Ton objectif pour '+(2027+Math.floor(S.mois/12)))+`<p>Combien de passagers veux-tu transporter dans l’année ? L’an dernier : ${nb(parAn(S))}.</p>${ETAN.map(([n,e,q],i)=>`<button data-a="decider" data-v="${i}" style="text-align:start;font-weight:400"><span class="rg"><b>${n}</b><b>${et(e)}</b></span>${nb(x.b[i])} passagers<br><span class="s d">Prime d’environ ${eur(rec*q)}.${i?' Si tu échoues : '+4*i+' points de réputation en moins.':' Rien à perdre.'}</span></button>`).join('')}`)}
  if(x.id==='crise'){const C=CRISES[x.c];return ouvrir(tete(C.nom)+`<p>${C.txt}</p><p class="s d">En caisse : ${eur(S.caisse)}. Tenir jusqu’au bout rapporte ${et(4)}</p>${REPONSES.map(([n,t,q],i)=>`<button data-a="decider" data-v="${i}" ${q&&S.caisse<x.m*q?'disabled':''} style="text-align:start;font-weight:400"><span class="rg"><b>${n}</b><b class="n">${q?eur(x.m*q):'Gratuit'}</b></span><span class="s d">${t}</span></button>`).join('')}<p class="s d">Pendant une crise, tu peux réduire le nombre de vols, rendre des avions loués ou emprunter davantage à la banque.</p>`)}
  const D=DECISIONS[x.id];ouvrir(tete(D[0])+`<p>${D[1]}</p><p class="s d">Montant en jeu : ${eur(x.m)}.</p>${D[2].map((o,i)=>`<button class="${i?'':'go'}" data-a="decider" data-v="${i}">${o[0]}</button>`).join('')}`);
}
const finBloc=()=>`<div class="bloc" style="margin:0"><h2>Faillite</h2><p style="margin-top:8px">Le découvert dépasse ${eur(-REGLES.decouvert)} : la banque arrête tout après ${S.mois} mois.</p>${peutSauver(S)?`<p style="margin-top:8px">La banque te propose un plan de sauvetage, une seule fois par compagnie :</p><ul style="margin:8px 0;padding-inline-start:20px"><li>Ton découvert est effacé et tu repars avec 5 M€.</li><li>La moitié de ta dette est effacée.</li><li>Tes prix sont remis au bon niveau. Les lignes encore en perte sont fermées et leurs avions loués sont rendus.</li><li>Tu perds 15 points de réputation.</li></ul><button class="go" data-a="sauver" style="width:100%">Accepter le plan de sauvetage</button>`:`<p style="margin-top:8px">${enDefi(S)?'Le plan de sauvetage n’existe pas pendant un défi. Tu peux le recommencer.':'Le plan de sauvetage a déjà servi pour cette compagnie. Tu peux en fonder une nouvelle avec ce que tu as appris.'}</p>`}</div>`;
function fRapport(R){
  vueF=null;const r=R.at(-1);if(!r)return ouvrir(tete('Faillite')+finBloc()+'<button class="go" data-a="accueil">Mes compagnies</button>');
  const tot=R.reduce((x,y)=>x+y.net,0),px=R.reduce((x,y)=>x+y.pax,0),A=r.lignes.filter(l=>l.places&&ligne(S,l.k)).sort((x,y)=>y.net-x.net),mx=Math.max(1,...A.map(l=>Math.abs(l.net))),msg=R.flatMap(x=>x.msg||[]);
  ouvrir(tete(cap(R.length>1?nomMois(R[0].m)+' à '+nomMois(r.m,1):nomMois(r.m,1)))+`<div><p class="gros n ${cl(tot)}">${sg(tot)}</p><p class="d">${nb(px)} passagers transportés. En caisse : ${eur(S.caisse)}.</p></div>`
  +(S.fin?finBloc()+(C=>C.length?causes(C.slice(0,3),'Ce qui t’a mené à la faillite').replace(/<button[\s\S]*?<\/button>/g,''):'')(diagnostic(S,r)):'')
  +(tot<0&&danger()?`<p class="pech">${danger()}</p>`:'')
  +(tot<0&&!S.fin?(C=>C.length?causes(C.slice(0,2)):'')(diagnostic(S,r.net<0?undefined:r))+'<button data-a="pourquoi">Tout comprendre sur mes pertes</button>':'')
  +msg.map(m=>`<p class="pech"><b>${m[0]} :</b> ${m[1]}${m[2]>0?' Prime de '+eur(m[2])+'.':m[2]<0?' Coût : '+eur(-m[2])+'.':''}</p>`).join('')
  +(S.x.defi?.id==='jour'&&S.x.defi.f===S.mois&&!S.fin?`<div class="bloc" style="margin:0;text-align:center"><b>Défi du jour, ${dateJ(S.x.defi.j)}</b><p class="gros n" style="margin-block:8px">${eur(S.x.defi.s)}</p><button class="go" data-a="partager" style="width:100%">Partager mon score</button>${EN_LIGNE?`<button data-a="publier" data-v="${tabJ(S.x.defi.j)}" style="width:100%;margin-top:8px;background:var(--bg)">Entrer au classement</button>`:''}<p class="s" id="pmsg" role="status"></p></div>`:'')
  +(A.length?`<div>${A.slice(0,8).map(l=>`<div style="padding-block:5px"><div class="rg"><span>${S.hubs.length>1?nomL(ligne(S,l.k)):nomV(ligne(S,l.k).c)} <span class="s d">· ${pct(l.taux)}</span></span><b class="n ${cl(l.net)}">${sg(l.net)}</b></div><div class="jauge"><i class="${l.net<0?'bas':''}" style="width:${Math.abs(l.net)/mx*100}%"></i></div></div>`).join('')}${A.length>8?`<p class="s d">Et ${pl(A.length-8,'autre')}, dans l’onglet Lignes.</p>`:''}</div>`:'<p>Aucun avion n’a volé, mais les frais courent.</p>')
  +(S.fin?`<button data-a="accueil">Mes compagnies</button>`
   :(S.info?`<p class="s"><b>En ${nomMois(S.mois)} :</b> ${esc(S.info.t)}. ${esc(S.info.d)}</p>`:'')+(S.caisse<0?`<p class="moins"><b>Attention :</b> au-delà de ${eur(-REGLES.decouvert)} de découvert, c’est la faillite.</p>`:'')+`<button class="go" data-a="${S.choix?'choix':'fermer'}">${S.choix?'Une décision t’attend':'Continuer en '+nomMois(S.mois)}</button>`));
}
function fDeco(haut=true){
  vueF=null;const co=k=>TEINTES.map((t,i)=>`<button data-a="decor" data-v="${k}:${i}" aria-label="${t[0]}" aria-pressed="${S[k]===i}" style="background:${t[1]}"></button>`).join('');
  ouvrir(tete('Décorer mes avions')+`<div class="coller">${avionSVG('A21N',S,S.nom)}</div><h3>Livrée</h3><div class="livs">${LIVREES.map((n,i)=>`<button data-a="decor" data-v="liv:${i}" aria-pressed="${(S.liv|0)===i}">${avionSVG('A320',{...S,liv:i},'',0)}<span class="s">${n}</span></button>`).join('')}</div><h3>Dessin sur la queue</h3><div class="motifs">${MOTIFS.map((m,i)=>`<button data-a="decor" data-v="motif:${i}" aria-label="${m}" aria-pressed="${S.motif===i}"><svg viewBox="-20 -18 40 36" width="46" height="42"><path d="M-18 17L-2-17H16L10 17Z" fill="${TEINTES[S.teinte][1]}"/>${motif(i,S.teinte===S.teinte2?'#fff':TEINTES[S.teinte2][1])}</svg></button>`).join('')}</div><h3>Couleur principale</h3><div class="teintes">${co('teinte')}</div><h3>Deuxième couleur</h3><div class="teintes">${co('teinte2')}</div><button class="go" data-a="fermer">Terminé</button>`,haut);
}
const horsC='Cette compagnie ne comptera plus dans le classement mondial des joueurs, pour rester juste avec ceux qui n’achètent rien.';
function fBoutique(){
  vueF=null;const ok=Caisse.prete(),jj=enDefiJour(S);
  ouvrir(tete('Boutique')+(ok?'':'<p class="pech"><b>Bientôt disponible.</b> Les achats ne sont pas ouverts : rien ne peut être payé pour l’instant. Prix prévus.</p>')
  +[...ARTICLES].sort((a,b)=>!!b.unique-!!a.unique).map(x=>{const eu=x.unique&&Droits.a(x.id),non=jj&&avantage(x);return`<div style="border-top:1px solid var(--trait);padding-block:12px"><div class="rg"><h3>${x.nom}</h3><b class="n">${eu?'Acquis':Caisse.prix(x)}</b></div><p class="s">${x.txt}</p>${x.unique?`<div class="livs" style="margin-top:8px">${[2,4,5,6].map(i=>`<div>${avionSVG('A320',{...S,liv:i,motif:7+i},'',0)}<span class="s d">${LIVREES[i]}</span></div>`).join('')}</div>`:''}${avantage(x)?`<p class="s d">${non?'Pas pendant le défi du jour : tout le monde y joue avec les mêmes moyens.':'Compagnie retirée du classement mondial des joueurs.'}</p>`:''}${eu?'':`<button data-a="achat" data-v="${x.id}" ${ok&&!non?'':'disabled'} style="margin-top:8px">${ok?'Acheter pour '+Caisse.prix(x):'Bientôt'}</button>`}</div>`}).join('')
  +'<p class="s d">Prix en euros réels. L’argent et les avions du jeu sont fictifs : ils n’ont aucune valeur réelle et ne s’échangent pas. Pas de tirage au sort. Si tu es mineur, demande à un parent.</p>');
}
function fChoixAvion(x){
  ouvrir(tete('Choisis ton avion')+`<p class="s d">Le paiement vient après ton choix.</p>`+Object.entries(AVIONS).filter(([t,a])=>x.choix(a)&&!interdit(S,t)).sort((a,b)=>b[1].s-a[1].s).map(([t,a])=>`<button class="dest" data-a="achatM" data-v="${x.id}:${t}"><b>${a.nom}</b><span class="n">${a.s} sièges</span><span class="s d">${nb(a.r)} km d’autonomie</span></button>`).join(''));
}
async function payer(id,modele){
  const xa=ARTICLES.find(a=>a.id===id);if(!Caisse.prete()||!xa||avantage(xa)&&enDefiJour(S))return;const m=S;let r;try{r=await window.AchatsAndroid.acheter(id)}catch{}
  if(!r?.ok)return ouvrir(tete('Achat non effectué')+'<p>Rien n’a été débité.</p><button data-a="boutique">Retour à la boutique</button>');
  const t=livrer(m,id,modele);noter(m,'Boutique : '+t);S=m;fini();await r.fini?.();ouvrir(tete('Merci !')+`<p>${t}</p><button class="go" data-a="fermer">Continuer</button>`);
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
const menu=(a,v,L,pt={})=>`<div class="menu">${L.map(([k,n])=>`<button data-a="${a}" data-v="${k}" aria-pressed="${v===k}">${n}${pt[k]?'<i class="pt" role="img" aria-label="à faire"></i>':''}</button>`).join('')}</div>`;
const puces=(a,v,L)=>`<div class="puces" style="margin-bottom:8px">${L.map(([k,n])=>`<button data-a="${a}" data-v="${k}" aria-pressed="${v===k}">${n}</button>`).join('')}</div>`;
const ET='<svg class="et" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.600 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8Z"/></svg>';
const et=n=>`<span class="n">${ET}${n}<span class="sr"> ★${''}</span></span>`;
const aDepenser=()=>chapFini(S)||S.x.et>=Math.min(prixRen(S),...Object.keys(TALENTS).filter(k=>!tal(S,k)).map(k=>TALENTS[k].e));
const jauge=(v,b,c='')=>`<div class="jauge ${c}"><i style="width:${Math.max(0,Math.min(100,v/b*100))}%"></i></div>`;
function vMissions(){
  const x=S.x,P=menu('voletM',sousM,[['mis','En cours'],['ere','Ères'],['def','Défis'],['ctl','Contrôle'],['vs','Vols et contrats'],['tal','Talents'],['alb','Album'],['tro','Trophées'],['obj','Objectifs']],{mis:chapFini(S),ere:S.x.er&&!ere(S)&&rang(S)>=RANGE,def:S.x.ec&&!S.x.ec.c,ctl:S.x.ct?.L.length&&!S.x.ct.L.some(y=>y.q.some(q=>q)),tal:S.x.et>=Math.min(1e9,...Object.keys(TALENTS).filter(k=>!tal(S,k)).map(k=>TALENTS[k].e))});
  const T=`<div class="rg" style="margin-bottom:12px"><h2>${{mis:'Missions',ere:'Ères',def:'Défis',ctl:'Centre de contrôle',vs:'Vols et contrats',tal:'Talents',alb:'Album du monde',tro:'Trophées',obj:'Objectifs'}[sousM]}</h2><b style="font-size:20px">${et(x.et)}</b></div>`;
  return P+T+({mis:vMis,ere:vEre,def:vDef,ctl:vCtl,vs:vVols,tal:vTal,alb:vAlb,tro:vTro,obj:vObj})[sousM]();
}
function vMis(){
  const x=S.x,d=x.defi,D=d&&d.id!=='jour'&&DEFIS[d.id],cr=x.cr&&CRISES[x.cr.id],an=x.an;let h='';
  if(cr)h+=`<div class="pech" style="margin-bottom:12px"><b>${cr.nom}</b><p class="s">${cr.txt} Mois ${x.cr.i+1} sur ${cr.ph.length}. Tu as choisi : ${bas(REPONSES[x.cr.o][0])}.</p></div>`;
  if(D){const v=D.val(S),q=D.ds.findIndex(n=>S.mois<n);h+=`<div class="bloc" style="margin-top:0"><b>Défi : ${D.nom}</b><p class="s">${D.txt}</p>${jauge(d.f?1:v,d.f?1:D.but,'cl')}<p class="s d">${d.f?`Réussi en ${d.f} mois${d.m>=0?', médaille : '+bas(MEDAILLES[d.m]):''}. Tu peux continuer à jouer.`:`${D.eur?eur(v)+' sur '+eur(D.but):nb(Math.max(0,v))+(d.id==='dette'?' M€ remboursés':'')+' sur '+nb(D.but)} · ${q<0?'plus de médaille possible, mais le défi reste ouvert':bas(MEDAILLES[q])+' possible encore '+(D.ds[q]-S.mois)+' mois'}`}</p></div>`}
  if(d?.id==='jour')h+=`<div class="bloc" style="margin-top:0"><b>Défi du jour, ${dateJ(d.j)}</b><p class="s">${DEFIS.jour.txt}</p>${jauge(d.f||S.mois,DUREEJ,'cl')}<p class="s d">${d.f?'Terminé : '+eur(d.s)+'. Tu peux continuer à jouer.':'Valeur actuelle : '+eur(valeur(S))+', encore '+(DUREEJ-S.mois)+' mois.'}</p>${d.f?'<button data-a="partager" style="margin-top:8px">Partager mon score</button>':''}</div>`;
  if(an)h+=`<div class="bloc" style="margin-top:0"><b>Objectif de l’année : ${bas(ETAN[an.i][0])}</b>${jauge(an.fait,an.but,'cl')}<p class="s d">${nb(an.fait)} passagers sur ${nb(an.but)}, encore ${an.n} mois. ${et(ETAN[an.i][1])}</p></div>`;
  if(S.contrat)h+=`<div class="bloc" style="margin-top:0"><b>Contrat vers ${nomV(S.contrat.c)}</b>${suivi(S.contrat)}</div>`;
  const enD=D&&!d.f;h=(enD||d?.id==='jour'&&!d.f?'':vChap()+vSem()+vEv())+h+(enD?vChap():'')+(d?.id==='jour'&&!d.f?'':vRivale());
  const F=(m,v)=>m.t==='loin'||MISSIONS[m.t].eur?eurF(v):nb(v);
  h+=x.mis.map((m,i)=>{const M=MISSIONS[m.t];return`<div class="li"><div class="rg"><h3>${M.nom(m)}</h3><b>${et(m.e)}</b></div><p class="s" style="margin-top:4px">${M.txt(m)}</p>${jauge(m.fait,m.but)}<div class="rg s d"><span>${m.but>1?F(m,Math.max(0,m.fait))+' sur '+F(m,m.but)+' · ':''}encore ${m.n} mois · ${eur(m.m)}</span>${x.ch===S.mois?'':`<button data-a="changer" data-v="${i}" class="s" style="flex:none">Changer</button>`}</div></div>`}).join('')
    ||`<p>${S.hist.length<2?'Tes premières missions arrivent après deux mois de jeu.':'De nouvelles missions arrivent le mois prochain.'}</p>`;
  return h+`<p class="s d" style="margin-top:14px">Chaque mission réussie donne de l’argent et des étoiles. Les étoiles achètent des talents, pour toujours. Tu peux changer une mission par mois.</p>`;
}
const vTal=()=>`<p class="s d">Des avantages permanents, payés en étoiles.</p><div class="gr">${Object.entries(TALENTS).map(([k,x])=>`<div><div class="rg"><h3>${x.nom}</h3>${tal(S,k)?'<b class="plus s">Acquis</b>':''}</div><p class="s">${x.txt}</p>${tal(S,k)?'':`<button data-a="talent" data-v="${k}" ${S.x.et<x.e?'disabled':''}>Prendre · ${et(x.e)}</button>`}</div>`).join('')}<div><div class="rg"><h3>Renommée</h3>${S.x.ren?`<b class="plus s">Niveau ${S.x.ren}</b>`:''}</div><p class="s">1 % de clients en plus partout, à chaque niveau. Sans limite.</p><button data-a="renom" ${S.x.et<prixRen(S)?'disabled':''}>Monter · ${et(prixRen(S))}</button></div></div>`;
function vAlb(){
  const x=S.x,TP=new Set(Object.values(VILLES).map(v=>v[6])).size,l=(k,t,n,tot,s)=>`<div class="li"><button class="lg" data-a="album" data-v="${k}"><span class="rg"><h3>${t}</h3><b class="n">${n} sur ${tot}</b></span>${jauge(n,tot)}<span class="s d">${s} · <u>voir la liste</u></span></button></div>`;
  const suiv=k=>{const p=PALIERS[k].find(([q])=>x[k].length<q);return p?`À ${p[0]} : ${et(p[1])}`:'Tous les paliers sont gagnés'};
  return`<p class="s d">Tout ce que ta compagnie a fait voler ou desservi depuis sa création.</p>`+l('pays','Pays desservis',x.pays.length,TP,suiv('pays'))+l('mod','Modèles d’avions',x.mod.length,Object.keys(AVIONS).length,suiv('mod'))+l('lieux','Aéroports uniques',x.lieux.length,LIEUX().length,'Une étoile chacun')+`<div class="li"><h3>Souvenirs d’événements</h3>${x.sou.length?`<p style="font-size:34px;line-height:1.3">${x.sou.map(k=>{const e=EVENTS.find(e=>k.startsWith(e.k));return e?`<span role="img" aria-label="${e.nom}">${e.ico}</span>`:''}).join(' ')}</p>`:'<p class="s d">Réussis les trois buts d’un événement de saison pour gagner le premier.</p>'}</div>`;
}
const vObj=()=>`<div class="sec"><h2>Objectifs</h2><p class="s d">${S.obj.length} atteints sur ${OBJECTIFS.length}.</p><ul class="obj">${[...OBJECTIFS].sort((a,b)=>S.obj.includes(a[0])-S.obj.includes(b[0])).map(o=>{const k=S.obj.includes(o[0]);return`<li><svg viewBox="0 0 24 24" fill="none" stroke-width="3" stroke="${k?'var(--plus)':'var(--trait)'}" role="img" aria-label="${k?'Atteint':'À faire'}">${k?'<path d="M4 12l5 5L20 6"/>':'<circle cx="12" cy="12" r="9"/>'}</svg><span class="${k?'d':''}" style="flex:1">${o[1]}</span><span class="s n d">${eur(o[3])}</span></li>`}).join('')}</ul></div>`;
const vTro=()=>`<div><p class="s d">${totT(S)} gagnés sur ${Object.keys(TROPHEES).length*5}. Chaque rang donne des étoiles : bronze, argent, or, platine, puis diamant.</p>${Object.entries(TROPHEES).map(([k,L])=>{const n=nivT(S,k),b=L[Math.min(4,n)],v=valT(S,k),eu=BUTS[k]?.[2];return`<div class="li"><div class="rg"><h3 style="font-size:1rem">${nomT(k,b)}</h3><span class="tro" role="img" aria-label="${n?RANGST[n-1]:'À faire'}">${RANGST.map((_,i)=>`<i class="${i<n?'t'+i:''}"></i>`).join('')}</span></div>${n>4?'<b class="plus s">Terminé</b>':jauge(v,b)+`<p class="rg s d"><span>${RANGST[n]}</span><span class="n">${eu?eur(v):nb(Math.floor(v))} · ${et(ETT[n])}</span></p>`}</div>`}).join('')}</div>`;
function vSem(){
  const w=semaineS(S);if(!w)return'';const f=lundi();f.setDate(f.getDate()+6);
  return`<div class="bloc" style="margin-top:0"><div class="rg"><p class="s d">Jusqu’au ${dateF(f)}</p><b>${et(8)}</b></div><h3>Les buts de la semaine</h3>${w.k.map((k,i)=>{const ok=w.r>>i&1;return`<div style="padding-block:5px"><div class="rg s"><span>${ok?'<b class="plus">✓</b> ':''}${SEM[k][0].replace('{0}',nb(w.b[i]))}</span>${ok?'':`<b class="n">${nb(w.f[i])}</b>`}</div>${ok?'':jauge(w.f[i],w.b[i],'cl')}</div>`}).join('')}<p class="s d" style="margin-top:6px">${w.r===7?'Semaine parfaite. De nouveaux buts arrivent lundi.':'3 étoiles par but, 8 de plus pour les trois.'}</p></div>`;
}
const vRivale=()=>{const r=S.hist.length>2&&rivale(S);return r?`<div class="bloc"><b>Prochaine à dépasser : ${esc(r.nom)}</b>${jauge(r.fait,r.but,'cl')}<p class="s d">${nb(r.fait)} passagers par an sur ${nb(r.but)}. Place ${r.p} du classement mondial, et une étoile à gagner.</p></div>`:''};
// petites barres d'un prix, mois par mois ; la ligne marque la normale (100)
const barresP=(L,mx)=>`<div class="prix" role="img" aria-label="${L.map(v=>v+'\u00a0%').join(', ')}"><u style="bottom:${100/mx*100}%"></u>${L.map((v,i)=>`<i style="height:${Math.min(100,v/mx*100)}%" class="${v>=100?'h':''}${i===L.length-1?' z':''}"></i>`).join('')}</div>`;
let hubA=null;
function vAutreHub(){
  const L=S.hubs.filter(h=>h!==S.hub);if(!L.length)return'<div class="sec"><h2>Tes autres hubs</h2><p class="s d">Ouvre un deuxième hub dans Gestion : tu pourras y construire aussi.</p></div>';
  if(!L.includes(hubA))hubA=L[0];const mx=maxB(S);
  return`<div class="sec"><h2>Tes autres hubs</h2>${puces('hubA',hubA,L.map(h=>[h,nomV(h)]))}<div class="gr">${BATSH.map(k=>{const n=nivH(S,hubA,k),p=prixH(S,hubA,k);return`<div><div class="rg"><h3>${BATS[k].nom}</h3>${n?`<b class="s">Niveau ${n}</b>`:''}</div>${jauge(n,MAXB)}${n>=MAXB?'<b class="plus s">Terminé</b>':n>=mx?`<p class="s d">À partir du rang : ${bas(RANGS[mx][0])}. ${eur0(p)}.</p>`:`<button data-a="batirH" data-v="${k}" ${S.caisse<p?'disabled':''}>Construire · ${eur0(p)}</button>`}</div>`}).join('')}</div><p class="s d" style="margin-top:8px">Mêmes effets que dans ton siège, pour les lignes qui partent de ce hub.</p></div>`;
}
function vCargo(){
  if(rang(S)<NIVFRET)return`<h2>Cargo</h2><p>Loue des avions-cargos et transporte des fleurs, du saumon ou de l’électronique.</p><p class="s d">À partir du rang : ${bas(RANGS[NIVFRET][0])}.</p>`;
  const f=S.x.fr;if(!f)return`<h2>Cargo</h2><p>Huit marchés, huit prix qui bougent chaque mois. Place tes avions-cargos quand un prix monte, retire-les avant qu’il ne s’effondre.</p><p class="s d">Plus tu mets d’avions sur un marché, plus tu fais baisser son prix.</p><button class="go" data-a="ouvrirCargo" style="margin-top:12px">Créer ma branche cargo</button>`;
  const g=gainFr(S);
  return`<div class="rg"><h2>Cargo</h2><b class="n ${cl(g)}">${sg(g)}/mois</b></div><p class="s d">Vrais avions-cargos et vraies routes de fret. Prix simulés.</p><div class="gr">${Object.entries(MARCHES).map(([m,M])=>{const p=Math.round(f.p[m]*100),d=p-Math.round((f.h[m].at(-2)??f.p[m])*100),gm=gainM(S,m),N=Object.entries(f.n[m]);
    return`<div><div class="rg"><h3>${M.ico} ${M.nom}</h3><b class="n ${p>=100?'plus':'moins'}">${p} % ${d>1?'↗':d<-1?'↘':'→'}</b></div><p class="s d">${nomV(M.o)} – ${nomV(M.c)}, ${nb(dM(m))} km</p>${barresP(f.h[m].map(v=>Math.round(v*100)),200)}${N.length?`<p class="rg s"><span>${N.map(([t,n])=>n+' × '+CARGOS[t].nom).join(', ')}</span><b class="n ${cl(gm)}">${sg(gm)}</b></p>`:''}<button data-a="cargo" data-v="${m}">${N.length?'Gérer les avions':'Placer des avions'}</button></div>`}).join('')}</div>`;
}
function fCargo(m,haut=true){
  const M=MARCHES[m],f=S.x.fr,T=Object.keys(CARGOS).filter(t=>peutM(m,t));vueF=null;
  ouvrir(tete(M.ico+' '+M.nom)+`<p>${nomV(M.o)} – ${nomV(M.c)}. Prix : <b>${Math.round(f.p[m]*100)} %</b> de la normale. Résultat actuel : <b class="${cl(gainM(S,m))}">${sg(gainM(S,m))}/mois</b></p><p class="s d">Un avion demande 3 loyers de dépôt, perdus quand tu le rends.</p>${T.map(t=>{const n=f.n[m][t]||0,e=gainM(S,m,1,t)-gainM(S,m);
    return`<div class="li"><div class="rg"><h3>${CARGOS[t].nom}</h3><b>${n}</b></div><p class="s d">${nb(CARGOS[t].t)} tonnes · loyer ${eur(CARGOS[t].l)}/mois</p><p class="s">Un de plus rapporterait <b class="${cl(e)}">${sg(e)}/mois</b> au prix d’aujourd’hui.</p><div class="fx" style="margin-top:8px">${[1,5].map(q=>`<button data-a="cargoPlus" data-v="${m}:${t}:${q}" ${S.caisse<caution(t,q)?'disabled':''}>+${q} · ${eur0(caution(t,q))}</button>`).join('')}${n?[1,5].filter(q=>q===1||n>=5).map(q=>`<button data-a="cargoMoins" data-v="${m}:${t}:${q}">Rendre ${q}</button>`).join(''):''}</div></div>`}).join('')}`,haut);
}
function vMonde(){
  const x=S.x;if(!x.inf)return`<h2>Influence mondiale</h2><p>Cinq régions à conquérir, et des rivales qui attaquent.</p><p class="s d">À partir du rang : ${bas(RANGS[RANGINF][0])}.</p>`;
  const rec=S.der?.rec||0,po=prixOff(S);
  return`<h2>Influence mondiale</h2><p class="s d">Au-dessus de 50, tu gagnes des clients dans la région. En dessous, tu en perds. À 80, tu la domines.</p><p class="rg" style="margin-top:8px"><span>Budget chaque mois</span><b class="n">${eur(coutI(S,rec))}</b></p><div class="gr">${Object.entries(REGIONS).map(([g,n])=>{const i=x.inf[g],c=cibleI(S,g),e=Math.round((effI(S,g)-1)*100);
    return`<div><div class="rg"><h3>${n}</h3><b class="n ${i.v>=50?'plus':'moins'}">${Math.round(i.v)}${i.v>=80?' 👑':''}</b></div>${jauge(i.v,100,i.v<50?'cl ko':'cl')}<p class="s">${e>=0?'+':'−'}${Math.abs(e)} % de clients · se dirige vers ${Math.round(c)}</p><p class="s d">${paysServis(S,g)} pays desservis sur ${PAYSR[g].size}</p><div class="fx">${[0,1,2,3].map(b=>`<button data-a="budgetI" data-v="${g}:${b}" aria-pressed="${i.b===b}" style="flex:1;padding-inline:4px">${['Rien','Léger','Fort','Total'][b]}</button>`).join('')}</div><button data-a="offensive" data-v="${g}" ${i.o||S.caisse<po?'disabled':''}>${i.o?'Offensive lancée ce mois-ci':`Offensive, +12 · ${eur0(po)}`}</button></div>`}).join('')}</div><p class="s d" style="margin-top:10px">Chaque cran de budget coûte ${iso(nb(PRIXI*100,1)+'\u00a0%')} de tes ventes. L’influence monte aussi avec le nombre de pays desservis et ta réputation.</p>`;
}
const jaugeE=(t,v,b,eu)=>`<div style="padding-block:5px"><div class="rg s"><span>${v>=b?'<b class="plus">✓</b> ':''}${t}</span><b class="n" style="flex:none">${eu?eur(v):nb(Math.max(0,Math.floor(v)))}</b></div>${jauge(v,b,'cl')}</div>`;
const libE=([k,n])=>BUTSX[k][0].replace('{0}',BUTSX[k][1]?eur0(n):nb(n)),regle=(L,court)=>L.map(k=>`<p class="s">${ERES[k].ico} ${court?'':`<b>${ERES[k].nom}</b><br>`}${ERES[k].txt}</p>`).join('');
function vEre(){
  const x=S.x,e=x.er;if(rang(S)<RANGE)return`<p>Des périodes aux règles plus dures, avec des couronnes à gagner. Chaque victoire ouvre un niveau plus difficile, sans fin.</p><p class="s d">À partir du rang : ${bas(RANGS[RANGE][0])}.</p>`;
  if(!e){offresE(S);garder();return vEre()}const c=e.c;
  return(c?`<div class="bloc evt" style="margin-top:0"><div class="rg"><p class="s d">Niveau ${c.n} · encore ${c.m} mois</p><b>👑 ${couE(c.n)}</b></div>${regle(c.L)}${c.L.includes('ferme')?`<p class="s">Région fermée en ce moment : <b>${REGIONS[regE(S)]}</b></p>`:''}${c.b.map((b,i)=>jaugeE(libE(b),c.f[i],b[1],BUTSX[b[0]][1])).join('')}<p class="s d">Il faut 3 objectifs sur 4 pour gagner l’ère. Les 4 donnent toutes les couronnes.</p><button data-a="finEre">Abandonner cette ère</button></div>`
  :`<p class="s d">18 mois avec des règles plus dures. Choisis ton ère, de niveau ${e.n+1}.</p><div class="gr">${e.o.map((o,i)=>`<div><div class="rg"><h3>${o.L.map(k=>ERES[k].nom).join(' + ')}</h3><b style="flex:none">👑 ${couE(e.n+1)}</b></div>${regle(o.L,o.L.length<2)}<ul class="s" style="margin:0;padding-inline-start:20px">${o.b.map(b=>`<li>${libE(b)}</li>`).join('')}</ul><button data-a="lancerE" data-v="${i}">Commencer cette ère</button></div>`).join('')}</div>`)
  +`<div class="sec"><div class="rg"><h2>Pouvoirs</h2><b>👑 ${x.cou}</b></div><p class="s d">Payés en couronnes, gardés pour toujours. Ères gagnées : ${e.n}, dont ${e.p} parfaites.</p><div class="gr">${Object.entries(POUVOIRS).map(([k,P])=>{const n=nivP(S,k),q=prixP(S,k);return`<div><div class="rg"><h3>${P.nom}</h3>${n?`<b class="s">Niveau ${n}</b>`:''}</div><p class="s">${P.txt}</p>${jauge(n,MAXP,'cl')}${n>=MAXP?'<b class="plus s">Terminé</b>':`<button data-a="pouvoir" data-v="${k}" ${x.cou<q?'disabled':''}>Monter · 👑 ${q}</button>`}</div>`}).join('')}</div></div>`;
}
function vCtl(){
  if(rang(S)<RANGC)return`<p>Pannes, orages, valises perdues : chaque mois, envoie les bonnes équipes au bon endroit.</p><p class="s d">À partir du rang : ${bas(RANGS[RANGC][0])}.</p>`;
  if(horsE(S))return'<p>Le centre de contrôle est fermé pendant le défi du jour.</p>';
  if(!S.x.ct){incidentsC(S);garder()}const T=S.x.ct,l=libreC(S),c=capaC(S);if(!T.L.length)return'<p>Aucun incident ce mois-ci.</p>';
  return`<p class="s d">Il y a plus de besoins que d’équipes : choisis. Un incident perdu coûte de l’argent, et de la réputation s’il est grave. Si tu ne touches à rien, le jeu répartit pour toi, avec 20 points de chances en moins.</p><div class="ctl">${METIERS.map((m,j)=>`<div><span aria-hidden="true">${ICOM[j]}</span><b class="n">${l[j]}/${c[j]}</b><span class="s">${m}</span></div>`).join('')}</div>
  <div class="fx"><button data-a="ctlAuto" style="flex:1">Répartir pour moi</button><button data-a="ctlVide" style="flex:1">Tout retirer</button></div>
  <div class="gr">${T.L.map((i,n)=>{const p=chanceI(S,i);return`<div><div class="rg"><h3>${INCIDENTS[i.t].nom}</h3><b class="n ${p>=80?'plus':p<50?'moins':''}">${p} %</b></div><p class="s d">${nomL(ligne(S,i.l)||{o:S.hub,c:S.hub})}</p><p class="s"><b class="${i.g>1?'moins':''}">${['Gênant','Sérieux','Grave'][i.g-1]}</b> · ${eur(-Math.round((S.der?.rec||0)*PERTEI[i.g-1]))}${i.g>2?' · '+et(1):''}</p><div class="tri">${METIERS.map((m,j)=>`<button data-a="ctl" data-v="${n}:${j}" ${i.w[j]||i.q[j]?'':'class="d"'} aria-label="${m} : ${i.q[j]}/${i.w[j]}" ${!l[j]&&!i.q[j]?'disabled':''}>${ICOM[j]} ${i.q[j]}/${i.w[j]}</button>`).join('')}</div></div>`}).join('')}</div>
  <p class="s d" style="margin-top:12px">Touche un métier pour ajouter une équipe, puis encore pour la retirer. Une équipe d’un autre métier aide un peu. Réglés : ${nb(T.ok)}. Mois parfaits de suite : ${T.s}.</p>`;
}
let sousV='dem';
const vVols=()=>puces('voletV',sousV,[['dem','Vols spéciaux'],['gc','Grands contrats'],['leg','Routes de légende']])+({dem:vVs,gc:vGC,leg:vLeg})[sousV]();
const txtG=o=>`<p class="s">${GC[o.t].txt.replace('{0}',GC[o.t].eu?eur0(o.but):nb(o.but))}</p>${o.t==='jeux'||o.t==='pont'?`<p class="s">Région : <b>${REGIONS[o.p]}</b></p>`:''}${o.t==='pont'?`<p class="s">Lignes demandées : <b>${o.q}</b>. Tu en as ${versR(S,o.p)}.</p>`:''}${o.t==='neuve'?`<p class="s">Avions demandés : <b>${o.q}</b>. Tu en as ${S.avions.filter(a=>a.l&&AVIONS[a.t].neuf).length}.</p>`:''}`;
function vGC(){
  if(rang(S)<RANGG)return`<p>De très gros contrats, avec une vraie pénalité en cas d’échec.</p><p class="s d">À partir du rang : ${bas(RANGS[RANGG][0])}.</p>`;
  if(!S.x.gc){S.x.gc={o:[],c:[],ok:0,n:0};remplirG(S);garder()}const G=S.x.gc,mx=maxG(S);
  return`<p class="s d">Gros gains, mais une pénalité si tu échoues. Réussis : ${G.ok}. En cours : ${G.c.length} sur ${mx}.</p><div class="gr">${G.c.map(o=>`<div style="border-inline-start:4px solid var(--plus)"><div class="rg"><h3>${GC[o.t].ico} ${GC[o.t].nom}</h3><b style="flex:none">${et(o.e)}</b></div>${txtG(o)}${jauge(o.fait,o.but,'cl')}<p class="rg s d"><span>${GC[o.t].eu?eur(o.fait):nb(o.fait)}</span><span>encore ${o.n} mois</span></p></div>`).join('')}${G.o.map(o=>`<div><div class="rg"><h3>${GC[o.t].ico} ${GC[o.t].nom}</h3><b style="flex:none">${et(o.e)}</b></div>${txtG(o)}<p class="s">Durée : ${o.n} mois. Prime : <b class="plus">${eur(o.m)}</b>. Pénalité : <b class="moins">${eur(o.d)}</b>.</p><button data-a="signerG" data-v="${o.id}" ${G.c.length>=mx?'disabled':''}>Signer</button></div>`).join('')}</div>`;
}
const besoinL=z=>{const G=GENRES[z.g];return`Il faut un avion d’au moins ${G.s} sièges, capable de faire ${nb(dist(z.o,z.c))} km.`+(G.y?` Modèle de ${G.y} au plus tard.`:'')+(G.c?' Il doit être supersonique.':'')};
function vLeg(){
  if(S.avions.length<4)return'<p>À partir de 4 avions.</p>';const L=legL(),lg=S.x.lg||{},lv=S.x.lv||[];
  return`<p class="s d">De vraies liaisons célèbres, à voler une fois avec un avion à la hauteur. Réussies : ${Object.keys(lg).length} sur ${L.length}. En vol : ${lv.length} sur 3.</p>${Object.entries(GENRES).map(([k,G])=>`<div class="li"><div class="rg"><h3>${G.ico} ${G.nom}</h3><b style="flex:none">${et(G.e)}</b></div><div class="villes">${L.filter(z=>z.g===k).map(z=>{const v=legC(S,z.r);return`<button data-a="leg" data-v="${z.r}" ${lg[z.r]||v?'disabled':''}>${lg[z.r]?'✓ ':v?'✈ ':''}${nomV(z.o)} – ${nomV(z.c)}</button>`}).join('')}</div></div>`).join('')}`;
}
function fLeg(r){
  const z=legL().find(y=>y.r===r);if(!z)return;const G=GENRES[z.g],V={};vueF=null;
  for(const a of S.avions.filter(a=>okLeg(S,z,a)).sort((a,b)=>!!a.l-!!b.l||chance(b,S)-chance(a,S)))V[a.t]??=a;const A=Object.values(V).slice(0,20),M=A.length?[]:Object.keys(AVIONS).filter(t=>okT(z,t)).sort((a,b)=>AVIONS[a].l-AVIONS[b].l).slice(0,4);
  ouvrir(tete(nomV(z.o)+' – '+nomV(z.c))+`<p><b>${G.ico} ${G.nom}</b></p><p>${besoinL(z)}</p><p>Durée : ${G.n} mois. Récompense : ${plur(G.e,'étoile')}.</p>${(S.x.lv||[]).length>=3?'<p>Trois avions volent déjà sur ces routes. Attends le retour du premier.</p>':A.length?A.map(a=>`<button class="dest" data-a="legOk" data-v="${r}:${a.id}"><span><b>${AVIONS[a.t].nom}</b> <span class="s d">${a.l?nomL(ligne(S,a.l)):'au sol'}</span></span><span class="n">${Math.round(chance(a,S)*100)} %</span></button>`).join(''):`<p>Aucun de tes avions ne convient. Ces modèles iraient :</p><ul style="margin:0;padding-inline-start:20px">${M.map(t=>`<li>${AVIONS[t].nom}, ${eur(AVIONS[t].l)} par mois</li>`).join('')}</ul><button data-a="onglet" data-v="flotte">Voir le marché des avions</button>`}`);
}
function vTitre(){
  const v=S.x.rv;if(!v)return'';const m=mR(S,CLASSEMENT[0],0),p=place(S);
  return`<div class="bloc"><div class="rg"><b>👑 Titre mondial</b><b class="n">${v.ti}</b></div><p class="s">${p===1?'Tu es première. Plus proche rivale':'Première compagnie du monde'} : <b>${esc(CLASSEMENT[0].nom)}</b></p>${jauge(parAn(S)/1e6,m,'cl'+(p>1?' ko':''))}<p class="s d">${nb(parAn(S))} passagers par an pour toi, ${nb(m*1e6)} pour elle. Sa croissance est simulée.</p><button data-a="contreA" ${v.a>0||S.caisse<prixCA(S)?'disabled':''}>${v.a>0?'Prochaine contre-attaque dans '+v.a+' mois':'Contre-attaquer, −5 % · '+eur0(prixCA(S))}</button></div>`;
}
function vVs(){
  const x=S.x;if(S.avions.length<4)return'<p>Des vols à la demande, avec un avion bien choisi. À partir de 4 avions.</p>';
  if(!x.vs){x.vs={o:[],c:[],ok:0,n:0};remplirVs(S);garder()}
  const v=x.vs;
  return`<p class="s d">Choisis le bon avion pour chaque demande. Il quitte sa ligne pendant le vol, puis y retourne seul. Réussis : ${v.ok}. En cours : ${v.c.length} sur ${maxVs(S)}.</p>${v.c.map(o=>{const a=av(o.av);return`<div class="li"><h3>${VOLS[o.t].ico} ${VOLS[o.t].nom}</h3><p class="s">${nomV(o.c)} · ${a?AVIONS[a.t].nom:''} · retour dans ${o.n} mois · ${o.p} % de chances</p></div>`}).join('')}<div class="gr">${v.o.map(o=>{const V=VOLS[o.t],n=S.avions.filter(a=>okVs(S,o,a)).length;
    return`<div><div class="rg"><h3>${V.ico} ${V.nom}</h3><b style="flex:none">${et(V.e)}</b></div><p class="s">${nomV(o.c)}, ${pays(o.c)} · ${nb(dist(S.hub,o.c))} km · ${o.n} mois</p><p class="s">Il faut un avion d’au moins ${o.s} sièges${V.c?' '+V.c:''}, capable d’y aller et de s’y poser.</p><p class="rg s"><b class="n plus">${sg(o.m)}</b><span class="d">${o.l>1?`Encore ${o.l} mois pour répondre`:'Dernier mois pour répondre'}</span></p><button data-a="vsp" data-v="${o.id}" ${v.c.length>=maxVs(S)?'disabled':''}>${n?`Choisir un avion (${n})`:'Aucun avion adapté'}</button></div>`}).join('')}</div>`;
}
function fVs(id){
  const o=S.x.vs.o.find(y=>y.id==id);if(!o)return;const V=VOLS[o.t],G={};vueF=null;
  // un seul choix par modèle : l'avion au sol d'abord, puis le plus fiable
  for(const a of S.avions.filter(a=>okVs(S,o,a)).sort((a,b)=>!!a.l-!!b.l||chance(b,S)-chance(a,S)))G[a.t]??=a;const L=Object.values(G).sort((a,b)=>!!a.l-!!b.l||AVIONS[a.t].s-AVIONS[b.t].s).slice(0,20);
  const M=L.length?[]:Object.keys(AVIONS).filter(t=>AVIONS[t].s>=o.s&&peut(t,S.hub,o.c)&&(V.ok?V.ok({t}):AVIONS[t].y>=1980)).sort((a,b)=>AVIONS[a].l-AVIONS[b].l).slice(0,3);
  ouvrir(tete(V.ico+' '+V.nom)+`<p>${nomV(o.c)}, ${nb(dist(S.hub,o.c))} km depuis ${nomV(S.hub)}. Durée : ${o.n} mois. Récompense : <b>${eur(o.m)}</b> et ${plur(V.e,'étoile')}.</p>${L.length?`<p class="s d">Un avion révisé et récent a plus de chances de réussir.</p>${L.map(a=>`<button class="dest" data-a="vspOk" data-v="${o.id}:${a.id}"><span><b>${AVIONS[a.t].nom}</b> <span class="s d">${a.l?nomL(ligne(S,a.l)):'au sol'}</span></span><span class="n">${Math.round(chance(a,S)*100)} %</span></button>`).join('')}`:`<p>Aucun de tes avions ne convient. ${V.cab?'Il doit aussi avoir une cabine Affaires : change-la dans l’onglet Avions. ':''}Ces modèles iraient :</p><ul style="margin:0;padding-inline-start:20px">${M.map(t=>`<li>${AVIONS[t].nom}, ${eur(AVIONS[t].l)} par mois</li>`).join('')}</ul><button data-a="onglet" data-v="flotte">Voir le marché des avions</button>`}`);
}
let hC=0;
function fConfort(haut=true){
  const x=S.x;vueF=null;if(!x.co){x.co=[[],[],[]];nouvGouts(S);garder()}
  const sansC=Object.assign(Object.create(S),{x:{...x,co:x.co.map((L,i)=>i===hC?[]:L)}}),g=calculMois(S).net-calculMois(sansC).net,n=actives(S).filter(l=>tranche(dist(l.o,l.c))===hC).length;
  ouvrir(tete('Confort à bord')+puces('confortH',''+hC,DUREES.map((t,i)=>[''+i,t]))+`<p class="s d">${pl(n,'ligne')} dans cette tranche. Les goûts changent chaque année en janvier.</p><p class="rg"><span>Effet de tes choix ici</span><b class="n ${cl(g)}">${sg(g)}/mois</b></p><div class="opt">${Object.entries(CONFORT).map(([k,c])=>`<button data-a="confortK" data-v="${k}" aria-pressed="${x.co[hC].includes(k)}"><b>${c.nom}</b><br><span class="s d">${c.c>0?'Coûte':'Rapporte'} ${Math.abs(c.c)} € par passager · ${c.c>0?AVIS[avisC(S,k,hC)]:valC(S,k,hC)<-4?'Agace beaucoup':valC(S,k,hC)<-2?'Agace un peu':'Bien accepté'}</span></button>`).join('')}</div>`,haut);
}
function vAer(){
  const t=totB(S),mx=maxB(S),su=NOMSA.find(x=>x[1]>t),g=gainB(S);
  return`<div style="margin-top:14px">${aeroportSVG(S)}<h2 style="margin-top:14px">${nomAer(S)[0]}</h2><p class="d">${esc(VILLES[S.hub][7].nom)}</p><button class="go" data-a="visite" data-v="${S.hub}" style="width:100%;margin-block:8px">Visiter mon vrai aéroport en 3D</button>${su?jauge(t,su[1])+`<p class="s d">Prochaine étape, ${bas(su[0])} : ${t} niveaux sur ${su[1]}.</p>`:'<p class="s d">Ton aéroport est au sommet.</p>'}
  <div class="rg" style="margin-top:8px"><span>Revenu de l’aéroport</span><b class="n plus">${sg(g)}/mois</b></div><p class="s d">Vrai aéroport, aménagement imaginaire. Plus tu ouvres de lignes au départ de ton siège, plus il rapporte.</p></div>
  <div class="gr" style="margin-top:14px">${Object.entries(BATS).map(([k,b])=>{const n=nivB(S,k),p=prixB(S,k);return`<div><div class="rg"><h3>${b.nom}</h3>${n?`<b class="s">Niveau ${n}</b>`:''}</div><p class="s">${b.txt}</p>${jauge(n,MAXB)}${n>=MAXB?'<b class="plus s">Terminé</b>':n>=mx?`<p class="s d">À partir du rang : ${bas(RANGS[mx][0])}. ${eur0(p)}.</p>`:`<button data-a="batir" data-v="${k}" ${S.caisse<p?'disabled':''}>Construire · ${eur0(p)}</button>`}</div>`}).join('')}</div>`+vAutreHub();
}
const libB=b=>BUTS[b.k][0].replace('{0}',BUTS[b.k][2]?eur0(b.n):nb(b.n));
const dateF=d=>d.toLocaleDateString(LOC,{day:'numeric',month:'long'});
function vEv(){
  const e=evenementS(S);if(!e)return'';const mes=new Set(actives(S).map(l=>l.c));
  return`<div class="bloc evt" style="margin-top:0"><p class="s d">Événement, jusqu’au ${dateF(evJ.fin)}</p><h3>${evJ.ico} ${evJ.nom}</h3><p class="s">15 % de clients en plus vers ces villes. Chaque but donne 2 étoiles, et les trois ensemble un souvenir.</p>${e.b.map((b,i)=>{const ok=e.r>>i&1;return`<div style="padding-block:5px"><div class="rg s"><span>${ok?'<b class="plus">✓</b> ':''}${BUTSE[i].replace('{0}',nb(b))}</span>${ok?'':`<b class="n">${nb(e.f[i])}</b>`}</div>${ok?'':jauge(e.f[i],b,'cl')}</div>`}).join('')}<div class="villes">${evJ.v.filter(c=>!S.hubs.includes(c)).map(c=>{const l=S.lignes.find(l=>l.c===c);return`<button data-a="${l?'ligne':'ville'}" data-v="${l?l.k:S.hub+':'+c}">${mes.has(c)?'✓ ':''}${nomV(c)}</button>`}).join('')}</div></div>`;
}
function vChap(){
  const C=chapitre(S),B=butsC(S),ok=B.every(b=>b.ok),n=B.filter(b=>b.ok).length;
  return`<div class="bloc" style="margin-top:0"><div class="rg"><p class="s d">${C.leg?'Après l’histoire':`Chapitre ${C.i+1} sur ${CHAPITRES.length}`}</p><b>${et(etoilesC(C.i))}</b></div><h3>${C.nom}</h3><div style="margin-top:6px">${B.map(b=>`<div style="padding-block:5px"><div class="rg s"><span>${b.ok?'<b class="plus">✓</b> ':''}${libB(b)}</span>${b.ok?'':`<b class="n" style="flex:none">${BUTS[b.k][2]?eur(Math.max(0,b.v)):nb(Math.floor(b.v))}</b>`}</div>${b.ok?'':jauge(b.v,b.n,'cl')}</div>`).join('')}</div>${ok?`<button class="go" data-a="reclamer" style="width:100%;margin-top:10px">Prendre ma récompense : ${eur(primeC(S,C.i))}</button>`:`<p class="s d" style="margin-top:6px">${n} sur 3. Récompense : ${eur(primeC(S,C.i))}.</p>`}</div>`;
}
function fCadeau(o){
  vueF=null;ouvrir(tete('Cadeau du jour')+`<div class="cad">${CADEAUX.map(([t,q],i)=>`<div class="${i<o.i?'pris':i===o.i?'la':''}"><span class="s">Jour ${i+1}</span><b>${t!=='m'?et(t==='e'?q:5):''}${t==='me'?' · ':''}${t!=='e'?`<span class="n">${eur(montantC(S,q))}</span>`:''}</b></div>`).join('')}</div><p class="bon">Tu reçois ${o.m?`<b>${eur(o.m)}</b>`:''}${o.e?' '+et(o.e):''}</p><p class="s d">Un cadeau par jour où tu joues. Si tu sautes un jour, tu ne perds rien.</p><button class="go" data-a="fermer">Merci !</button>`);
}
const fNouv=()=>ouvrir(tete('Bienvenue dans le cockpit')+`<p>Tu pilotes maintenant <b>en vraie vue cockpit</b>, avec les instruments d’un avion de ligne.</p><p><b>Vol libre :</b> les ${nb(Object.keys(AVIONS).length)} avions du jeu, sur les ${nb(Object.keys(VILLES).length)} aéroports, avec leurs vraies pistes.</p><p><b>Comme en vrai :</b> décollage, approche, volets, train, vent de travers, pilote automatique, pannes.</p><p><b>Carnet de pilote :</b> chaque nouvel avion et chaque nouvel aéroport est noté.</p><button class="go" data-a="onglet" data-v="pil">Piloter</button>`);
function vDev(){
  const x=S.x,ce=enCours(S),r=rang(S),peutAl=x.al.length<maxAl(S);
  return `<div style="margin-top:14px"><h2>Améliorations</h2><div class="gr">${Object.entries(AMELIOS).map(([k,x])=>{const o=S.amel.includes(k);return`<div><div class="rg"><h3>${x.nom}</h3>${o?'<b class="plus s">Acquise</b>':''}</div><p class="s">${x.txt}</p>${o?'':`<button data-a="amel" data-v="${k}" ${S.caisse<x.prix?'disabled':''}>Acheter · ${eur0(x.prix)}</button>`}</div>`}).join('')}</div></div>
  <div class="sec"><h2>Recherche</h2><p class="s d">Avec les années, tout coûte plus cher. La recherche te garde en avance : 8 domaines, ${MAXR} niveaux chacun. Après le niveau 10, l’effet est trois fois plus petit. ${maxLabo(S)?`Laboratoires occupés : ${x.labo.length} sur ${maxLabo(S)}.`:`À partir du rang : ${bas(RANGS[2][0])}.`}</p><div class="gr">${Object.entries(RECH).map(([k,q])=>{const n=nivR(S,k),y=cherche(S,k);return`<div><div class="rg"><h3>${q.nom}</h3>${n?`<b class="s">Niveau ${n}</b>`:''}</div><p class="s">${q.txt}</p>${jauge(n,MAXR)}${y?`<p class="s">Encore ${y.n} mois de recherche.</p>`:n>=MAXR?'<b class="plus s">Terminé</b>':`<button data-a="recherche" data-v="${k}" ${x.labo.length>=maxLabo(S)||S.caisse<prixR(S,k)?'disabled':''}>Chercher · ${eur0(prixR(S,k))}, ${moisR(S,k)} mois</button>`}</div>`}).join('')}</div></div>
  <div class="sec"><h2>Filiales</h2><p class="s d">Des sociétés à toi, qui rapportent chaque mois et aident tes avions. Leur santé change : elles peuvent aussi perdre de l’argent. ${MAXF} niveaux.</p><div class="gr">${Object.entries(FILIALES).map(([k,F])=>{const n=nivF(S,k),g=gainF(S,k),f=x.fil[k];return`<div><div class="rg"><h3>${F.nom}</h3>${n?`<b class="s">Niveau ${n}</b>`:''}</div><p class="s">${F.txt} ${F.plus}</p>${n?`<div>${jauge(f.f-.35,1.25,'cl'+(f.f<.7?' ko':''))}<p class="rg s"><span>${f.f<.7?'En difficulté':f.f<1?'Fragile':f.f<1.25?'En forme':'En plein essor'}</span><b class="n ${cl(g)}">${sg(g)}/mois</b></p></div>`:''}<div class="fx">${n<MAXF?`<button data-a="filiale" data-v="${k}" ${S.caisse<prixF(S,k)?'disabled':''} style="flex:1;padding-inline:8px">${n?'Développer':'Créer'} · ${eur0(prixF(S,k))}</button>`:''}${n?`<button data-a="vendreF" data-v="${k}" style="padding-inline:12px">Vendre</button>`:''}</div></div>`}).join('')}</div></div>
  <div class="sec"><h2>Alliances</h2><p class="s d">Un partenaire amène 6 % de clients en plus vers chaque ville qu’il dessert vraiment, et ne te fait plus concurrence. Il prend 1,2 % de tes recettes, pendant 24 mois. Accords imaginaires, valables dans ta partie seulement.</p>${x.al.map(y=>`<div class="li rg"><b>${COMPAGNIES[y.c][0]}</b><span class="s d">encore ${y.n} mois</span></div>`).join('')}<button data-a="allies" ${peutAl&&S.rep>=repAl(S)?'':'disabled'} style="margin-top:10px">Chercher un partenaire</button><p class="s d" style="margin-top:6px">${!peutAl?`Tu as ${pl(x.al.length,'alliance')}, le maximum à ton rang.`:S.rep<repAl(S)?`Il te faut ${repAl(S)} de réputation, tu en as ${S.rep}.`:`${x.al.length} sur ${maxAl(S)} à ton rang.`}</p></div>
  <div class="sec"><h2>Campagne mondiale</h2><p class="s d">Une publicité sur toutes tes lignes à la fois : 22 % de clients en plus pendant 3 mois, et les vieilles lignes repartent.</p><button data-a="camp" style="margin-top:8px" ${actives(S).some(l=>!l.pub)&&S.caisse>=prixCamp(S)?'':'disabled'}>Lancer · ${eur(prixCamp(S))}</button></div>
  <div class="sec"><h2>Grands chantiers</h2><p class="s d">Longs et très chers, mais définitifs. Un seul à la fois.</p><div class="gr">${Object.entries(CHANTIERS).map(([k,C])=>{const e=x.ch2[k];return`<div><div class="rg"><h3>${C.nom}</h3>${e===0?'<b class="plus s">Terminé</b>':et(C.e)}</div><p class="s">${C.txt}</p>${e===0?'':e>0?`<div>${jauge(C.n-e,C.n,'cl')}<p class="s">Encore ${e} mois de travaux.</p></div>`:r<C.rang?`<p class="s d">À partir du rang : ${bas(RANGS[C.rang][0])}. ${eur0(C.prix)}.</p>`:`<button data-a="chantier" data-v="${k}" ${ce||S.caisse<C.prix?'disabled':''}>Lancer · ${eur0(C.prix)}, ${C.n} mois</button>`}</div>`}).join('')}</div></div>`;
}
function fAlbum(k){
  const x=S.x;vueF=null;let h;
  if(k==='pays'){const L=[...new Set(Object.values(VILLES).map(v=>v[6]))].map(c=>[c,nomP(c)]).sort((a,b)=>x.pays.includes(b[0])-x.pays.includes(a[0])||a[1].localeCompare(b[1],LOC));h=tete('Pays desservis')+`<div>${L.map(([c,n])=>`<div class="rg" style="padding-block:6px;border-top:1px solid var(--trait)"><span class="${x.pays.includes(c)?'':'d'}">${n}</span>${x.pays.includes(c)?'<b class="plus s">Desservi</b>':''}</div>`).join('')}</div>`}
  else if(k==='mod')h=tete('Modèles exploités')+(x.mod.length?`<div class="mods">${x.mod.map(t=>`<button data-a="modele" data-v="${t}">${avionSVG(t,S,S.nom)}<span class="s">${AVIONS[t].nom}</span></button>`).join('')}</div>`:'<p>Fais voler un premier avion.</p>');
  else h=tete('Aéroports uniques')+`<p class="s d">D’après les vraies données des aéroports du jeu.</p><div>${LIEUX().map(l=>`<div class="rg" style="padding-block:8px;border-top:1px solid var(--trait)"><span><b>${nomV(l.c)}</b> <span class="s d">${pays(l.c)}<br>${l.t.replace('-','−')}</span></span>${x.lieux.includes(l.c)?'<b class="plus s">Visité</b>':`<span class="s d n">${nb(dist(S.hub,l.c))} km</span>`}</div>`).join('')}</div>`;
  ouvrir(h);
}
const fAllies=()=>ouvrir(tete('Choisir un partenaire')+`<p class="s d">Vraies compagnies présentes à tes hubs, d’après leurs lignes réelles. Accord imaginaire, pour 24 mois.</p><div>${candidats(S).map(c=>`<button class="dest" data-a="signer" data-v="${c.c}"><b>${COMPAGNIES[c.c][0]}</b><b class="s">Signer</b><span class="s d">${c.mes?'dessert '+(c.mes>1?c.mes+' de tes villes':'une de tes villes'):'ne dessert encore aucune de tes villes'}</span></button>`).join('')||'<p>Aucune compagnie disponible à tes hubs.</p>'}</div>`);
// Défis, depuis l'accueil
const mieux=id=>Math.min(9,...parties.filter(p=>p.x?.defi?.id===id&&p.x.defi.f).map(p=>p.x.defi.m<0?8:p.x.defi.m));
const dateJ=j=>new Date(Math.floor(j/1e4),Math.floor(j/100)%100-1,j%100).toLocaleDateString(LOC,{day:'numeric',month:'long'});
const scoreJ=j=>Math.max(-1e15,...parties.filter(p=>p.x?.defi?.id==='jour'&&p.x.defi.j===j&&p.x.defi.f).map(p=>p.x.defi.s));
const carteJour=()=>{const j=jourJ(),h=hubJour(j),b=scoreJ(j);return`<p class="s">Défi du jour, ${dateJ(j)}</p><h3>Départ : ${nomV(h)}, ${pays(h)}</h3><p class="s" style="margin-top:4px">${eur0(CAISSEJ)} et un an pour bâtir la compagnie qui vaut le plus cher. Le même départ pour tous les joueurs.${b>-1e15?' Ton meilleur score : <b>'+eur(b)+'</b>.':''}</p><button class="${b>-1e15?'':'go'}" data-a="defi" data-v="jour" style="width:100%;margin-top:10px${b>-1e15?';background:#2b4159':''}">${b>-1e15?'Faire mieux':'Jouer le défi du jour'}</button>`};
const fDefis=()=>ouvrir(tete('Défis')+`<p class="s d">Un départ imposé, un but, et une médaille selon ta vitesse. Chaque défi crée une nouvelle compagnie : les tiennes ne bougent pas.</p>`+Object.entries(DEFIS).filter(([k])=>k!=='jour').map(([k,D])=>{const m=mieux(k);return`<div style="border-top:1px solid var(--trait);padding-top:12px"><div class="rg"><h3>${D.nom}</h3>${m<9?`<b class="plus s">${MEDAILLES[m]||'Réussi'}</b>`:''}</div><p class="s" style="margin-block:4px">${D.txt}</p><p class="s d">Départ : ${nomV(D.hub)}. Or en ${D.ds[0]} mois, argent en ${D.ds[1]}, bronze en ${D.ds[2]}.</p><button data-a="defi" data-v="${k}" style="margin-top:8px">Relever ce défi</button></div>`}).join(''));
const fDefi=id=>ouvrir(tete(DEFIS[id].nom)+`<p>${DEFIS[id].txt}</p><label for="dnom"><b>Nom de ta compagnie</b></label><input class="ch" id="dnom" maxlength="18" autocomplete="off" value="${esc(hasard())}"><p class="s moins" id="dmsg" role="alert"></p><button class="go" data-a="defiok" data-v="${id}">Commencer le défi</button>`);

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
  vueT=t||vueT;if(!joueur)return ouvrir(tete('Entrer au classement')+`<p>Il faut un compte gratuit pour entrer au classement : une adresse e-mail et un mot de passe, rien d’autre.</p><button class="go" data-a="versCompte">Créer un compte</button><button data-a="fermer">Pas maintenant</button>`);
  pseudo??=[hz(PRE.length),hz(SUI.length),1+hz(99)];
  ouvrir(tete('Entrer au classement')+`<p>Ton pseudo public :</p><p class="gros" style="font-size:28px">${nomPseudo(pseudo)}</p><button data-a="autrePseudo">Un autre pseudo</button><p class="s d">Les autres joueurs verront ce pseudo, ta ville de départ et ton score. Jamais ton e-mail, ni le nom de ta compagnie.</p><button class="go" data-a="publierok">Publier mon score</button><p class="s" id="pmsg" role="status"></p>`);
}
const justes=()=>parties.filter(p=>!p.x?.ach);   // les compagnies avec achat d'argent ou d'avions restent hors classement
const scoreDe=t=>t==='monde'?{s:Math.max(0,...justes().map(parAn)),h:justes().sort((a,b)=>parAn(b)-parAn(a))[0]?.hub}:t[0]==='a'?{s:Math.max(0,...parties.map(p=>p.x?.pi?.jd===jourN()&&t===tabA(jourJ())?p.x.pi.jq|0:0)),h:volJour().c}:{s:Math.round(scoreJ(+t.slice(1))),h:hubJour(+t.slice(1))};
async function fClassement(t){
  vueF=null;vueT=t=t||vueT||tabJ(jourJ());const j=jourJ(),hier=jourJ(new Date(Date.now()-864e5));
  const P=puces('classement',t,[[tabJ(j),'Défi du jour'],[tabA(j),'Atterrissage'],['monde','Mondial'],[tabJ(hier),'Hier']]),H=tete('Classement des joueurs')+P+`<p class="s d">${t==='monde'?'Passagers transportés en un an, meilleur total de chaque joueur.'+(Caisse.prete()||parties.some(p=>p.x?.ach)?' Les compagnies avec un achat d’argent ou d’avions n’y entrent pas.':''):t[0]==='a'?`Atterrissage du jour : ${AVIONS[volJour().t].nom}, ${nomV(volJour().c)}. Niveau Pilote : 10 points de plus. Commandant : 20 points de plus.`:dateJ(+t.slice(1))+' · '+nomV(hubJour(+t.slice(1)))+'. Valeur de la compagnie après un an.'}</p>`;
  const moi=scoreDe(t),bouton=moi.s>0&&(t==='monde'||t===tabJ(j)||t===tabA(j))?`<button class="go" data-a="publier" data-v="${t}">${t==='monde'?`Publier mon total : ${nb(moi.s)}`:t[0]==='a'?`Publier mon score : ${ptsA(moi.s)} points`:`Publier mon score : ${eur(moi.s)}`}</button>`:t===tabJ(j)?'<button class="go" data-a="defi" data-v="jour">Jouer le défi du jour</button>':'';
  ouvrir(H+'<div id="cl"><p>Un instant…</p></div>'+bouton);
  let L=memT[t]&&Date.now()-memT[t].q<12e4?memT[t].L:null,err='';
  if(!L)try{L=await Promise.race([Comptes.meilleurs(t),new Promise((_,n)=>setTimeout(()=>n({code:'lent'}),12000))]);memT[t]={L,q:Date.now()}}catch(e){err=/permission/.test(e?.code||'')?'Le classement ouvre bientôt.':'Pas de connexion internet. Le classement s’affichera au retour du réseau.'}
  if(vueT!==t||!$('cl')||!dlg.open)return;
  $('cl').innerHTML=err?`<p>${err}</p>`:L.length?`<table><tbody>${L.filter(x=>Array.isArray(x.p)&&PRE[x.p[0]]&&SUI[x.p[1]]&&VILLES[x.h]).map((x,i)=>`<tr class="${x.u===joueur?.uid?'moi':''}"><td>${i+1}. ${nomPseudo([x.p[0],x.p[1],x.p[2]|0])}<br><span class="s d">${t[0]==='a'?NIVP[x.s%10]||'':nomV(x.h)}</span></td><td class="n">${t==='monde'?nb(+x.s||0):t[0]==='a'?ptsA(+x.s||0)+' points':eur(+x.s||0)}</td></tr>`).join('')}</tbody></table>`:'<p>Personne encore. Sois le premier !</p>';
}
// ================= choix de la langue
const fLangue=()=>ouvrir(tete('Langue · Language')+'<div class="langs">'+Object.entries(LANGUES).map(([k,n])=>`<button data-a="langue" data-v="${k}" lang="${k}" class="p" aria-pressed="${k===LANGUE}">${n}</button>`).join('')+'</div>');

// ================= actions
const av=id=>S.avions.find(x=>x.id==id);
const fini=()=>{leverFin(S);garder();jeu()};
const ACT={
  fermer:()=>dlg.close(),
  afaire:()=>fAfaire(), debuts:()=>fDebuts(), debutOk:i=>{const D=debuts(),x=D?.L[+i];if(!x||!x.ok||x.pris)return;S.x.gd.f.push(+i);S.caisse+=x.d[4];noter(S,'Prime de débutant : '+x.d[1]+'.');son('ding');fini();if(S.x.gd.f.length>=ETD.length){if(dlg.open)dlg.close();confettis();ouvrir(tete('Tes débuts')+'<p><b>Bravo, tu connais tout l’essentiel.</b> À toi de faire grandir ta compagnie.</p><button class="go" data-a="fermer">Continuer</button>')}else fDebuts(false)}, routine:v=>{const T=[];if(v!=='ctl'){const{L}=aReviser(24);if(L.length){S.caisse-=prixRev(L);L.forEach(x=>x.u=0);noter(S,'Avions révisés : '+L.length+'.');T.push('Avions révisés : '+L.length+'.')}}if(v==='tout'&&S.x.ct?.L.length){repartirC(S);T.push('Équipes envoyées sur les incidents.')}fini();son('ding');fAfaire(T.join(' ')||' ')},
  essai:()=>{lancerPil.go=essai;let vu=0;try{vu=localStorage.getItem('compagnie-pilote3')}catch{}if(vu)return essai();try{localStorage.setItem('compagnie-pilote3','1')}catch{}aideVol()},
  creer0:creer, creer1:()=>{dlg.close();creer()},retour0:accueil,accueil:()=>{if(dlg.open)dlg.close();accueil()},
  installer:()=>installer(),
  reprendre:id=>{S=parties.find(p=>p.pid===id);if(S)entrer()},
  effacer:id=>{const p=parties.find(x=>x.pid===id);ouvrir(tete('Supprimer '+esc(p.nom)+' ?')+`<p>La compagnie et tout son historique seront perdus.</p><button class="go" data-a="effacerok" data-v="${id}">Supprimer</button>`)},
  effacerok:id=>{parties=parties.filter(p=>p.pid!==id);morts[id]=Date.now();ecrireTout();sale.add(id);pousser();dlg.close();accueil()},
  modeC:v=>{const m=$('mail').value;mode=v;vCompte();$('mail').value=m},
  oubli:async()=>{const m=$('mail').value.trim(),c=$('cmsg');if(!m){c.textContent='Écris d’abord ton e-mail ci-dessus.';$('mail').focus();return}c.textContent='Un instant…';
    try{await Comptes.oubli(m);c.textContent='Si un compte existe à cette adresse, un e-mail vient de partir. Regarde aussi dans les indésirables.'}catch(x){c.textContent=Comptes.mot(x)}},
  sortir:async()=>{await Promise.race([envoyer(),new Promise(r=>setTimeout(r,4000))]);await Comptes.sortir()},
  supCompte:()=>ouvrir(tete('Supprimer ton compte ?')+`<p>Ton compte et toutes tes compagnies seront effacés pour toujours.</p><label for="mdps">Ton mot de passe, pour confirmer</label><input class="ch" id="mdps" type="password" autocomplete="current-password"><p class="s" id="codem" role="status"></p><button class="go" data-a="supCompteOk">Tout supprimer</button>`),
  supCompteOk:async()=>{const m=$('codem'),k=cleDe(joueur);m.textContent='Un instant…';base=null;try{await Comptes.supprimer($('mdps').value);await Stockage.ecrire('{"parties":[]}',k)}catch(x){m.textContent=Comptes.mot(x);relier()}},
  hasard:()=>{neuf.nom=$('nom').value=hasard();majCreer()},
  peindre:v=>{const[k,i]=v.split(':');neuf[k]=+i;majCreer()}, mode:v=>{neuf.mode=v;majCreer()},
  regHub:v=>{regHub=v;$('qhub').value='';listeHub()}, choisirHub:c=>{neuf.hub=c;mapHub.cadrer([c]);const y=$('lhub').scrollTop;majCreer();$('lhub').scrollTop=y},
  fonder:()=>{neuf.nom=neuf.nom.trim()||hasard();if(nomPris(neuf.nom)){$('nomsg').textContent='Ce nom est celui d’une vraie entreprise. Inventes-en un autre.';$('nom').focus();$('nom').scrollIntoView({block:'center'});return}S=nouvellePartie(neuf);S.pid=nouvelId();garder();entrer()},
  code0:()=>{ouvrir(tete('Reprendre avec un code')+`<label for="code">Colle ton code de sauvegarde</label><textarea id="code" rows="5" spellcheck="false" autocomplete="off"></textarea><p class="s" id="codem" role="status"></p><button class="go" data-a="restaurer">Retrouver ma compagnie</button>`)},
  code:async()=>{const c=await versCode(S);ouvrir(tete('Ton code de sauvegarde')+`<p>Copie-le dans tes notes. Sur un autre appareil, ouvre le jeu et choisis « J’ai un code de sauvegarde ».</p><textarea id="code" rows="6" readonly aria-label="Code"></textarea><p class="s" id="codem" role="status"></p><button class="go" data-a="copier">Copier</button>`);$('code').value=c},
  copier:async()=>{const t=$('code'),m=x=>{const e=$('codem');if(e)e.textContent=x};try{await navigator.clipboard.writeText(t.value);m('Code copié.')}catch{t.select();m('Copie refusée : le code est sélectionné, copie-le à la main.')}},
  restaurer:async()=>{const p=await depuisCode($('code').value);if(!p){const e=$('codem');if(e)e.textContent='Ce code n’est pas valide. Vérifie qu’il est complet.';return}
    if(parties.some(x=>x.pid===p.pid))p.pid=nouvelId();S=p;garder();dlg.close();entrer()},
  onglet:v=>{if(dlg.open)dlg.close();if(v==='dev'){sousC='dev';v='compagnie'}if(v==='cargo'){sousC='cargo';v='compagnie'}if(v==='banque'){sousC='gest';v='compagnie'}if(v==='vs'){sousM='vs';v='missions'}if(v==='chap'){sousM='mis';v='missions'}if(v==='pil')v='piloter';if(v==='ere'||v==='ctl'||v==='def'||v==='tal'||v==='gc'){sousM=v;if(v==='gc'){sousM='vs';sousV='gc'}v='missions'}if(v==='perte'){tri='perte';v='lignes'}tab=v;jeu()}, cacher:()=>{cacheInfo=S.mois;dessus()}, tri:v=>{tri=v;jeu()}, fam:v=>{fam=v;marc.q='';marc.n=12;const y=$('defile').scrollTop;jeu();$('defile').scrollTop=y},plusA:()=>{marc.n+=12;listeMarche()}, courbe:v=>{courbe=v;jeu()},
  pourquoi:fPourquoi, dest:fDest, ville:v=>fVille(...v.split(':')), ligne:k=>fLigne(k), avion:id=>fAvion(id), choix:fChoix, modele:fModele,
  lancerL:v=>{const[o,c,px,t,id]=v.split(':'),x=id?S.avions.find(a=>a.id==id&&!a.l&&!a.vs):nouvelAvion(S,t,'loc'),n=S.lignes.length;if(!x||existe(o,c)||interdit(S,t)||!peut(t,o,c)||S.caisse<REGLES.ouverture+(id?0:x.paye))return;S.caisse-=REGLES.ouverture+(id?0:x.paye);S.lignes.push({...nouvelleLigne(o,c),prix:+px});x.l=cle(o,c);if(!id)S.avions.push(x);fini();son('ding');
    if(n)return fLigne(cle(o,c));if(dlg.open)dlg.close();if(tab==='carte')mapJeu.cadrer([...S.hubs,...S.lignes.map(l=>l.c)])},
  expansion:()=>fExpansion(), expC:v=>{const x=expL[+v];x.ok=!x.ok;expVue()},
  expGo:()=>{const L=expL.filter(x=>x.ok&&!existe(x.o,x.c));if(!L.length||coutN(L)>S.caisse)return;for(const x of L){const q=nouvelAvion(S,x.t,'loc');S.caisse-=REGLES.ouverture+q.paye;q.l=cle(x.o,x.c);S.lignes.push({...nouvelleLigne(x.o,x.c),prix:x.prix});S.avions.push(q)}noter(S,'Nouvelles lignes ouvertes : '+L.length+'.');fini();son('fete');ouvrir(tete('C’est parti')+`<p>Nouvelles lignes ouvertes : ${L.length}. Il leur faut trois mois pour se faire connaître.</p><button class="go" data-a="fermer">Continuer</button>`)},
  jouerQ:()=>{videOK=S.pid+S.mois;dlg.close();ACT.jouer('1')},
  ouvrirL:v=>{const[o,c,px]=v.split(':');if(existe(o,c)||S.caisse<REGLES.ouverture)return;S.caisse-=REGLES.ouverture;S.lignes.push({...nouvelleLigne(o,c),prix:+px});fini();if(tab==='carte')mapJeu.cadrer([...S.hubs,...S.lignes.map(l=>l.c)]);fLigne(cle(o,c))},
  mettre:id=>{av(id).l=vueF;fini();fLigne(vueF,false)}, louerici:t=>{const x=nouvelAvion(S,t,'loc');if(S.caisse<x.paye||interdit(S,t))return;S.caisse-=x.paye;x.l=vueF;S.avions.push(x);fini();fLigne(vueF)}, retirer:id=>{av(id).l=null;fini();fLigne(vueF,false)},
  conseil:()=>{const l=ligne(S,vueF);l.prix=prixConseil(S,l);fini();fLigne(vueF,false)},
  pub:()=>{const l=ligne(S,vueF),c=coutPub(S,l);if(l.pub||S.caisse<c)return;S.caisse-=c;l.pub=3;l.age=Math.min(l.age,6);fini();fLigne(vueF,false)},
  fermerL:()=>ouvrir(tete('Supprimer cette ligne ?')+`<p>${nomL(ligne(S,vueF))}. Ses avions reviennent au sol. La rouvrir coûtera ${eur(REGLES.ouverture)}.</p><button class="go" data-a="fermerLok">Supprimer la ligne</button>`),
  fermerLok:()=>{avionsDe(S,vueF).forEach(x=>x.l=null);S.lignes=S.lignes.filter(l=>l.k!==vueF);delete S.conc[vueF];dlg.close();fini()},
  acquerir:v=>{const[t,m]=v.split(':'),x=nouvelAvion(S,t,m);if(S.caisse<x.paye||interdit(S,t))return;S.caisse-=x.paye;S.avions.push(x);fini();
    const P=S.lignes.filter(l=>peut(t,l.o,l.c)),G=apports(S,x,P),L=P.map((l,i)=>({...l,g:G[i]})).sort((a,b)=>b.g-a.g);
    ouvrir(tete(AVIONS[t].nom+(m==='loc'?' loué':' acheté'))+avionSVG(t,S,S.nom)+(L.length?`<p>Où l’envoyer ?</p><div>${L.map(l=>`<button class="dest" data-a="envoyer" data-v="${x.id}:${l.k}"><b>${nomL(l)}</b><b class="n ${cl(l.g)}">${sg(l.g)}/mois</b><span class="s d">${pl(avionsDe(S,l.k).length,'avion')}</span></button>`).join('')}</div>`:'<p>Il ne lui manque qu’une destination.</p>')+`<button class="go" data-a="dest">Ouvrir une nouvelle ligne</button><button data-a="avion" data-v="${x.id}">Choisir sa cabine</button>`)},
  envoyer:v=>{const i=v.indexOf(':'),k=v.slice(i+1);av(v.slice(0,i)).l=k;fini();fLigne(k)},
  cabine:v=>{const[id,k]=v.split(':'),x=av(id);if(x.cab===k)return;if(!x.neuf)S.caisse-=AVIONS[x.t].l;x.cab=k;fini();fAvion(id,false)},
  toutreviser:v=>{const{L}=aReviser(+v);if(!L.length)return;S.caisse-=prixRev(L);L.forEach(x=>x.u=0);noter(S,'Avions révisés : '+L.length+'.');fini();son('ding')},
  reviser:id=>{const x=av(id);S.caisse-=AVIONS[x.t].l*REGLES.revision;x.u=0;fini();fAvion(id,false)},
  rendre:id=>{const x=av(id);if(x.neuf)return ACT.rendreok(id);ouvrir(tete(x.achat?'Vendre cet avion ?':'Rendre cet avion ?')+`<p>${nomA(x)}${x.l?', sur '+nomL(ligne(S,x.l)):''}. ${x.achat?'Tu récupères '+eur(cote(x))+'.':'Tu ne paies plus son loyer, le dépôt est perdu.'}</p><button class="go" data-a="rendreok" data-v="${id}">${x.achat?'Vendre':'Rendre'}</button>`)},
  rendreok:id=>{const x=av(id);S.caisse+=x.neuf?x.paye:x.achat?cote(x):0;S.avions=S.avions.filter(y=>y!==x);dlg.close();fini()},
  service:k=>{S.service=k;fini()}, revauto:()=>{S.revauto=!S.revauto;fini()},
  amel:k=>{const p=AMELIOS[k].prix;if(S.amel.includes(k)||S.caisse<p)return;S.caisse-=p;S.amel.push(k);noter(S,'Amélioration achetée : '+AMELIOS[k].nom+'.');fini()},
  sauver:()=>{const r=sauver(S);if(!r)return;noter(S,'Plan de sauvetage accepté');remplirMissions(S);fini();ouvrir(tete('Compagnie sauvée')+`<p>Lignes fermées : ${r.lignes}. Avions rendus : ${r.avions}. Dette restante : ${eur(S.dette)}.</p><h3>Pour ne pas y revenir</h3><ul style="margin:0;padding-inline-start:20px"><li>Avant d’ouvrir une ligne, regarde le résultat prévu. S’il est en rouge, change le prix, le nombre de vols ou l’avion.</li><li>Garde de quoi payer deux mois de frais avant de louer un avion de plus.</li><li>Un emprunt donne du temps, mais ne répare pas une ligne qui perd de l’argent. Corrige-la ou ferme-la.</li><li>Si la prévision du mois est en rouge, touche-la : le jeu t’explique pourquoi.</li></ul><button class="go" data-a="fermer">${'Continuer en '+nomMois(S.mois)}</button>`)},
  emprunt:v=>{if(S.fin)return;S.dette+=v*1e6;S.caisse+=v*1e6;fini()}, rembourse:()=>{const m=Math.max(0,Math.min(S.dette,S.caisse));S.dette-=m;S.caisse-=m;fini()},
  sons:()=>{sonsOn=!sonsOn;try{localStorage.setItem('compagnie-sons',sonsOn?1:0)}catch{}son('ding');jeu()},
  partager:async()=>{const d=S.x.defi,t=`Défi du jour ${dateJ(d.j)} ✈️ Départ : ${nomV(S.hub)}. Ma compagnie vaut ${eur(d.s)} après un an. Tu fais mieux ? https://pablopacaut17-sudo.github.io/compagnie-aerienne/`;const dit=m=>{const e=$('pmsg');if(e)e.textContent=m;else ouvrir(tete('Partager')+`<p>${m}</p>`)};
    if(window.Tel?.texte)return Tel.texte(t);
    if(navigator.share)try{return await navigator.share({text:t})}catch(e){if(e.name==='AbortError')return}
    try{await navigator.clipboard.writeText(t);dit('Score copié : colle-le dans un message.')}catch{ouvrir(tete('Partager')+`<textarea rows="5" readonly>${esc(t)}</textarea>`)}},
  langues:fLangue, langue:async k=>{if(k===LANGUE)return dlg.close();if(S)garder();try{localStorage.setItem('compagnie-langue',k)}catch{}await Promise.race([envoyer(),new Promise(r=>setTimeout(r,1500))]);location.reload()},
  classement:fClassement, publier:fPublier, autrePseudo:()=>{pseudo=[hz(PRE.length),hz(SUI.length),1+hz(99)];fPublier()},
  versCompte:()=>{dlg.close();if(S)accueil();mode='creer';vCompte();$('dcompte').open=true;$('compte').scrollIntoView();$('mail')?.focus()},
  publierok:async()=>{const m=$('pmsg'),x=scoreDe(vueT),t=vueT;try{localStorage.setItem('compagnie-pseudo',JSON.stringify(pseudo))}catch{}if(!(x.s>0))return;attente.ecrire([...attente.lire().filter(y=>y.t!==t||y.u!==joueur.uid),{u:joueur.uid,t,s:x.s,h:x.h}]);m.textContent='Un instant…';
    const r=await Promise.race([publier(),new Promise(r=>setTimeout(()=>r('reseau'),12000))]);if(r==='ok')return fClassement(t);if($('pmsg'))$('pmsg').textContent=r==='ferme'?'Le classement ouvre bientôt.':'Pas de connexion. Ton score partira tout seul au retour du réseau.'},
  volet:v=>{sousC=v;$('defile').scrollTop=0;jeu()}, voletM:v=>{sousM=v;$('defile').scrollTop=0;jeu()}, album:fAlbum, allies:fAllies, defis:fDefis, defi:fDefi,
  diriger:k=>{const D=S.x.dir,i=D.indexOf(k);if(i>=0)D.splice(i,1);else{D.push(k);direction(S)}fini();son('ding')}, main:()=>{const l=ligne(S,vueF);if(l.moi)delete l.moi;else l.moi=1;fini();fLigne(vueF,false)},
  batir:k=>{const p=prixB(S,k);if(S.caisse<p||nivB(S,k)>=maxB(S))return;const a=nomAer(S)[0];S.caisse-=p;S.x.aer[k]=nivB(S,k)+1;const b=nomAer(S)[0];noter(S,'Aéroport : '+BATS[k].nom+', niveau '+nivB(S,k)+'.');if(b!==a)noter(S,'Ton aéroport devient : '+b+'.');fini();son('ding');if(b!==a)confettis()},
  reclamer:()=>{const o=reclamer(S);if(!o)return;fini();son('fete');ouvrir(tete('Chapitre terminé')+`<h3>${o.nom}</h3><p class="gros n plus">+${eur(o.m)}</p><p>${et(o.e)}</p><p>Le prochain chapitre : <b>${o.suite.nom}</b></p><button class="go" data-a="fermer">Continuer</button>`);confettis()},
  changer:i=>{const x=S.x;if(x.ch===S.mois||!x.mis[i])return;const[m]=x.mis.splice(+i,1);x.ch=S.mois;x.der1=m.t;if(!nouvelleMission(S,Math.random))x.mis.splice(+i,0,m);fini()},
  talent:k=>{const e=TALENTS[k].e;if(tal(S,k)||S.x.et<e)return;S.x.et-=e;S.x.tal.push(k);noter(S,'Nouveau talent : '+TALENTS[k].nom+'.');if(k==='bureau')remplirMissions(S);fini()},
  renom:()=>{const e=prixRen(S);if(S.x.et<e)return;S.x.et-=e;S.x.ren++;fini()},
  filiale:k=>{const p=prixF(S,k),f=S.x.fil[k];if(S.caisse<p||nivF(S,k)>=MAXF)return;S.caisse-=p;if(f)f.n++;else S.x.fil[k]={n:1,f:1};noter(S,(f?'Filiale développée : ':'Nouvelle filiale : ')+FILIALES[k].nom+'.');fini()},
  vendreF:k=>ouvrir(tete('Vendre cette filiale ?')+`<p>${FILIALES[k].nom}. Tu récupères ${eur(venteF(S,k))}, et tu perds ses avantages.</p><button class="go" data-a="vendreFok" data-v="${k}">Vendre</button>`),
  vendreFok:k=>{if(!S.x.fil[k])return;S.caisse+=venteF(S,k);delete S.x.fil[k];noter(S,'Filiale vendue : '+FILIALES[k].nom+'.');dlg.close();fini()},
  signer:c=>{if(S.x.al.length>=maxAl(S)||S.rep<repAl(S)||estAl(S,c))return;S.x.al.push({c,n:24});for(const k in S.conc)if(S.conc[k].r===c)delete S.conc[k];noter(S,'Alliance avec '+COMPAGNIES[c][0]+'.');dlg.close();fini()},
  camp:()=>{const p=prixCamp(S);if(S.caisse<p)return;S.caisse-=p;for(const l of actives(S)){l.pub=3;l.age=Math.min(l.age,6)}noter(S,'Campagne mondiale lancée.');fini()},
  hubA:h=>{hubA=h;jeu()}, batirH:k=>{const p=prixH(S,hubA,k);if(S.caisse<p||nivH(S,hubA,k)>=maxB(S)||!S.hubs.includes(hubA)||hubA===S.hub)return;S.caisse-=p;((S.x.ah??={})[hubA]??={})[k]=nivH(S,hubA,k)+1;noter(S,nomV(hubA)+' : '+BATS[k].nom+', niveau '+nivH(S,hubA,k)+'.');fini();son('ding')},
  ouvrirCargo:()=>{if(rang(S)<NIVFRET||S.x.fr)return;S.x.fr=fret0();fini();son('ding')}, cargo:m=>fCargo(m),
  cargoPlus:v=>{const[m,t,n]=v.split(':');if(ajouterC(S,m,t,+n)){fini();fCargo(m,false)}}, cargoMoins:v=>{const[m,t,n]=v.split(':');if(retirerC(S,m,t,+n)){fini();fCargo(m,false)}},
  budgetI:v=>{const[g,b]=v.split(':');if(!S.x.inf?.[g]||+b>3)return;S.x.inf[g].b=+b;fini()}, offensive:g=>{if(offensive(S,g)){noter(S,'Offensive : '+REGIONS[g]+'.');fini();son('ding')}},
  bloquer:n=>{if(bloquer(S,+n)){noter(S,'Prix du kérosène bloqué pour '+n+' mois.');fini()}},
  confort:()=>fConfort(), confortH:h=>{hC=+h;fConfort(false)}, confortK:k=>{const L=S.x.co[hC],i=L.indexOf(k);i<0?L.push(k):L.splice(i,1);fini();fConfort(false)},
  voletP:v=>{sousP=v;$('defile').scrollTop=0;jeu()},voletV:v=>{sousV=v;jeu()}, leg:r=>fLeg(r), legOk:v=>{const[r,a]=v.split(':');if(lancerLeg(S,r,+a)){dlg.close();fini();son('ding')}},
  lancerE:i=>{const o=S.x.er?.o[+i];if(o)ouvrir(tete('Commencer cette ère ?')+regle(o.L)+`<p>Elle dure 18 mois. Si tu échoues, tu ne perds pas de niveau.</p><button class="go" data-a="lancerEok" data-v="${i}">C’est parti</button>`)}, lancerEok:i=>{if(lancerE(S,+i)){noter(S,'Nouvelle ère, niveau '+S.x.er.c.n+'.');dlg.close();fini();son('fete')}},
  finEre:()=>ouvrir(tete('Abandonner cette ère ?')+`<p>Tu ne gagnes aucune couronne, et tu gardes ton niveau.</p><button class="go" data-a="finEreOk">Abandonner</button>`), finEreOk:()=>{if(!S.x.er?.c)return;S.x.er.c=null;offresE(S);dlg.close();fini()},
  pouvoir:k=>{if(acheterP(S,k)){noter(S,'Pouvoir : '+POUVOIRS[k].nom+', niveau '+nivP(S,k)+'.');fini();son('ding')}},
  ctl:v=>{const[n,j]=v.split(':').map(Number),i=S.x.ct?.L[n];if(!i)return;const w=i.w.reduce((a,b)=>a+b,0),t=i.q.reduce((a,b)=>a+b,0);if(libreC(S)[j]>0&&t<w+1&&(i.q[j]<i.w[j]||!i.w[j]&&i.q[j]<2))i.q[j]++;else i.q[j]=0;fini()}, ctlAuto:()=>{repartirC(S);fini()}, ctlVide:()=>{for(const i of S.x.ct.L)i.q=[0,0,0];fini()},
  ...ACTP,
  urg:v=>fUrg(v),urgGo:async v=>{await chargerPistes();lancerPil(Urg.vol(Urg.de(v),nvPi))},piloterOnglet:()=>{dlg.close();tab='piloter';sousP='def';jeu();setTimeout(()=>document.querySelector('[data-a=urg]')?.closest('.sec').scrollIntoView({block:'start'}),60)},volMien:async()=>{await chargerPistes();const L=S.lignes.filter(l=>S.avions.some(a=>a.l===l.k&&!a.neuf)),l=L[Math.floor(Math.random()*L.length)],t=S.avions.find(a=>a.l===l.k&&!a.neuf).t,de=l.o||S.hubs[0],o={t,c:l.c,o:de,r:null,e:0,te:['jour','jour','soir','nuit','gris','pluie'][Math.floor(Math.random()*6)],ve:['calme','moyen','moyen'][Math.floor(Math.random()*3)],pn:0,as:nvPi,g:1+Math.floor(Math.random()*9e5),ph:'tout'},V=volLibre({...o,c:de});V.o={...o,o:de};V.mi=Route.mission(S,V);V.arr=volLibre({...V.o,ph:'app'});V.arr.mien=l.k;fMission(V)},carnet:()=>fCarnet(),tour:v=>fTour(v),tourV:async v=>{const[id,i,ph]=v.split(':');await chargerPistes();const V=Tour.vol(S,Tour.de(id),+i,ph,nvPi);if(ph==='tout')fMission(V);else lancerPil(V)},
  piloter:v=>{if(v==='re'){if(!dernP)return;if(dernP.k==='jour')return lanceJour();return lancerPil(dernP.k==='lic'?volLicence(S,Math.min(MAXLIC-1,S.x.pi.n)):dernP)}if(v==='ligne')return volP&&lancerPil(volP);if(v==='lic')return lancerPil(volLicence(S,S.x.pi.n));lancerPil(volCelebre(+v.split(':')[1]))}, pilGo:()=>lancerPil.go(),
  atelier:()=>{atVu=S.mois;if(S.x.gd)S.x.gd.a=1;fAtelier()}, atTout:()=>{const a=calculMois(S).net;let n=0;for(const p of plansV)if(p.reg&&ligne(S,p.k)){appliquerP(S,p.reg?{...p.reg,k:p.k}:p);n++}const g=calculMois(S).net-a;fini();son('ding');fAtelier(`${pl(n,'ligne')} : ${sg(g)} par mois.`)},
  atUn:k=>{const p=plansV.find(y=>y.k===k),a=calculMois(S).net;if(p?.t==='stop'&&!confirmeAt[k]){confirmeAt[k]=1;const b=[...dlg.querySelectorAll('[data-a=atUn]')].find(y=>y.dataset.v===k);if(b)b.textContent='Confirmer';return}if(!p||!appliquerP(S,p))return;const g=calculMois(S).net-a;fini();son('ding');fAtelier(`${sg(g)} par mois.`)},
  atLigne:()=>{const l=ligne(S,vueF),p=l&&planL(S,l);if(!p)return;if(p.t==='stop')return ACT.fermerL();if(appliquerP(S,p)){fini();son('ding');fLigne(l.k)}},
  eclair:i=>{if(lancerC(S,+i)){noter(S,'Défi éclair commencé.');fini();son('ding')}}, eclairX:()=>{offresC(S);S.x.ec.j=S.mois;fini()},
  signerG:id=>{if(signerG(S,+id)){noter(S,'Grand contrat signé.');fini();son('ding')}}, contreA:()=>{if(contreAttaque(S)){noter(S,'Contre-attaque lancée.');fini();son('ding')}},
  vsp:id=>fVs(id), vspOk:v=>{const[i,a]=v.split(':');if(lancerVs(S,+i,+a)){dlg.close();fini();son('ding')}},
  recherche:k=>{if(lancerR(S,k)){noter(S,'Recherche lancée : '+RECH[k].nom+'.');fini();son('ding')}},
  chantier:k=>{const C=CHANTIERS[k];if(enCours(S)||S.x.ch2[k]!==undefined||S.caisse<C.prix||rang(S)<C.rang)return;S.caisse-=C.prix;S.x.ch2[k]=C.n;noter(S,'Chantier lancé : '+C.nom+'.');fini()},
  defiok:id=>{const n=$('dnom').value.trim()||hasard();if(nomPris(n)){$('dmsg').textContent='Ce nom est celui d’une vraie entreprise. Inventes-en un autre.';return}const h=q=>Math.floor(Math.random()*q),t=h(COULEURS_LIBRES);const o={nom:n,teinte:t,teinte2:(t+1+h(COULEURS_LIBRES-1))%COULEURS_LIBRES,motif:h(MOTIFS_LIBRES)};S=id==='jour'?partieJour(jourJ(),o):partieDefi(id,o);S.pid=nouvelId();garder();dlg.close();entrer()},
  hub2:()=>{ouvrir(tete('Un nouveau hub')+`<p class="s d">${eur0(REGLES.hub)}, puis 300 k€ de frais par mois.</p><input type="search" enterkeyhint="search" id="h-q" placeholder="Chercher une ville" aria-label="Chercher une ville"><div id="h-l"></div>`);listeHub2('')},
  hub2ok:c=>{if(S.caisse<REGLES.hub||S.hubs.length>rang(S))return;S.caisse-=REGLES.hub;S.hubs.push(c);noter(S,'Nouveau hub : '+nomV(c)+'.');dlg.close();fini()},
  boutique:()=>{if(Caisse.visible())fBoutique()},achat:id=>{const x=ARTICLES.find(a=>a.id===id);if(!Caisse.prete()||avantage(x)&&enDefiJour(S))return;avantage(x)&&!S.x.ach?ouvrir(tete('Avant d’acheter')+`<p><b>${x.nom}</b>, ${Caisse.prix(x)}</p><p class="pech">${horsC}</p><p class="s d">Tes autres compagnies n’ont aucun changement.</p><button class="go" data-a="achatOk" data-v="${id}">J’ai compris, continuer</button><button data-a="boutique">Retour à la boutique</button>`):ACT.achatOk(id)}, achatOk:id=>{const x=ARTICLES.find(a=>a.id===id);x.choix?fChoixAvion(x):payer(id)},achatM:v=>{const[i,t]=v.split(':');payer(i,t)},
  deco:()=>{if(Droits.a('directeur'))fDeco()}, decor:v=>{const[k,i]=v.split(':');if(!Droits.a('directeur')||!['teinte','teinte2','motif','liv'].includes(k))return;S[k]=+i;fini();fDeco(false)},
  decider:i=>{const m=choisir(S,+i);noter(S,m);fini();ouvrir(tete('C’est décidé')+`<p>${m}</p><p>En caisse : ${eur(S.caisse)}.</p><button class="go" data-a="fermer">Continuer</button>`)},
  jouer:v=>{if(+v>3&&!Droits.a('directeur'))return;if(S.fin)return fRapport([S.der]);if(S.choix)return fChoix();if(!actives(S).length&&videOK!==S.pid+S.mois)return fVide();son('vol');enVol=true;$('jouer').disabled=$('trois').disabled=true;
    envol(async()=>{const R=[];for(let i=0;i<+v;i++){if(i)await new Promise(r=>setTimeout(r)); // l'écran respire entre deux mois
      const f0=S.x.defi?.f;R.push(jouerMois(S,tirage(S)));if(S.fin||S.choix||S.caisse<0||S.x.defi?.f!==f0)break}enVol=false;$('jouer').disabled=$('trois').disabled=false;fini();fRapport(R);fete(R)})}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled||enVol)return;const id=b.id;ACT[b.dataset.a](b.dataset.v);if(id&&$(id)&&document.activeElement===document.body)$(id).focus({preventScroll:true})});
document.addEventListener('input',e=>{const t=e.target,i=t.id;
  if(i==='nom'){neuf.nom=t.value;$('nomsg').textContent='';$('apercu').innerHTML=avionSVG('A21N',neuf,neuf.nom);$('lancer').textContent=`Fonder ${t.value.trim()||'ma compagnie'} à ${nomV(neuf.hub)}`}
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
const VERSION=0;let versionPrete=false;window.versionJeu=()=>VERSION;
const calme1=()=>!enVol&&$('creer').hidden&&!($('accueil').hidden?false:[...document.querySelectorAll('#accueil input')].some(i=>i.value&&i.type!=='checkbox'));
function installer(){if(!calme1())return;if(S)garder();try{sessionStorage.setItem('suite',S?S.pid+' '+Date.now():'')}catch{}location.reload()}
async function verifierVersion(){
  try{const n=Math.max(0,...(await caches.keys()).map(k=>+(/^compagnie-v(\d+)$/.exec(k)?.[1]||0)));if(n<=VERSION||versionPrete)return;versionPrete=true;
    let d=0;try{d=+sessionStorage.getItem('majv')===n;sessionStorage.setItem('majv',n)}catch{}if(d)return; // déjà essayé : ne jamais recharger en boucle
    if(document.hidden||!$('accueil').hidden&&!dlg.open&&calme1())return installer(); // rien en cours : tout de suite
    document.body.insertAdjacentHTML('beforeend','<div id="maj" role="status"><span>Nouvelle version prête</span><button class="go" data-a="installer">Mettre à jour</button></div>')}catch{}
}
async function suivreVersions(){
  try{const r=await navigator.serviceWorker.register('sw.js'),voir=()=>{if(navigator.onLine)r?.update().catch(()=>{});verifierVersion()};
    navigator.serviceWorker.addEventListener('controllerchange',verifierVersion);
    addEventListener('visibilitychange',()=>{if(!document.hidden)voir();else if(versionPrete&&$('maj'))installer()});
    addEventListener('online',voir);setInterval(voir,9e5)}catch{}
}
// ================= démarrage
if(LANGUE!=='fr'){document.querySelectorAll('[data-t]').forEach(e=>e.innerHTML=TXT[e.dataset.t])}
document.title='Crée ta compagnie aérienne';for(const i of['qhub']){$(i).placeholder='Chercher une ville';$(i).setAttribute('aria-label','Chercher une ville')}$('heros').alt='Avion de ligne en vol au-dessus des Alpes';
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
