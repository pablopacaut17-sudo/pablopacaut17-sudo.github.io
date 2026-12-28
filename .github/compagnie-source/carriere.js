// Jouer longtemps : chapitres de carrière, aéroport à construire, compagnies à dépasser, trophée de l'année, cadeau du jour.
// Tout est rangé dans S.x : car (chapitre en cours), cg (buts déjà atteints), aer (niveaux des bâtiments), dp (meilleure place), leg (repères du niveau Légende).

// ---------- l'aéroport du siège (aménagement imaginaire d'un vrai aéroport)
const BATS={
  term:{nom:'Salles d’embarquement',base:6e6,txt:'Taxes 4 % moins chères au départ de ton siège, par niveau.'},
  piste:{nom:'Pistes et parkings avions',base:8e6,txt:'1 % de vols en plus sur toutes tes lignes, par niveau.'},
  bout:{nom:'Boutiques et restaurants',base:5e6,txt:'Chaque passager de ton siège dépense plus.'},
  gare:{nom:'Gare et métro',base:9e6,txt:'2 % de clients en plus au départ de ton siège, par niveau.'},
  tour:{nom:'Tour de contrôle',base:7e6,txt:'Grèves et météo annulent 10 % de vols en moins, par niveau.'},
  parc:{nom:'Hôtels et parkings',base:6e6,txt:'Un revenu de plus pour chaque passager de ton siège.'}
};
const MAXB=5,nivB=(S,k)=>S.x?.aer?.[k]||0,totB=S=>Object.keys(BATS).reduce((x,k)=>x+nivB(S,k),0);
const prixB=(S,k)=>Math.round(BATS[k].base*2.2**nivB(S,k)/1e6)*1e6,maxB=S=>Math.min(MAXB,1+rang(S));
const NOMSA=[['Aérodrome',0],['Aéroport régional',4],['Aéroport national',10],['Aéroport international',18],['Carrefour mondial',26]];
const nomAer=S=>NOMSA.filter(x=>totB(S)>=x[1]).at(-1);
const paxSiege=S=>S.der?S.der.lignes.reduce((x,r)=>x+(r.k.startsWith(S.hub+'-')?r.pax:0),0):0;
const gainB=S=>Math.round(paxSiege(S)*(2.2*nivB(S,'bout')+1.7*nivB(S,'parc')));

// ---------- chapitres : trois buts chacun, puis une récompense à récupérer
const BUTS={
  gain:['Gagner {0} en un mois',S=>Math.max(0,...S.hist.map(h=>h.net)),1],
  lignes:['Lignes ouvertes en même temps : {0}',S=>actives(S).length],
  pax:['Passagers en un mois : {0}',S=>Math.max(0,...S.hist.map(h=>h.pax))],
  rep:['Réputation : {0}',S=>S.rep],
  pays:['Pays desservis depuis le début : {0}',S=>S.x.pays.length],
  aer:['Niveaux construits dans ton aéroport : {0}',totB],
  avions:['Avions dans ta flotte : {0}',S=>S.avions.length],
  hubs:['Hubs ouverts : {0}',S=>S.hubs.length],
  amel:['Améliorations achetées : {0}',S=>S.amel.length],
  loin:['Une ligne bénéficiaire de plus de {0} km',S=>Math.max(0,...net(S).filter(x=>x.net>0).map(x=>x.d))],
  gros:['Un avion d’au moins {0} sièges en service',S=>Math.max(0,...S.avions.filter(x=>x.l).map(x=>AVIONS[x.t].s))],
  regions:['Régions du monde desservies : {0}',S=>new Set(actives(S).map(l=>VILLES[l.c][5])).size],
  fil:['Filiales créées : {0}',S=>Object.keys(S.x.fil).length],
  al:['Alliances en cours : {0}',S=>S.x.al.length],
  crise:['Crises mondiales traversées : {0}',S=>S.x.crok||0],
  mis:['Missions réussies : {0}',S=>S.x.ok||0],
  val:['Valeur de la compagnie : {0}',S=>Math.max(0,valeur(S)),1],
  chant:['Grands chantiers terminés : {0}',S=>Object.values(S.x.ch2).filter(v=>v===0).length],
  dep:['Vraies compagnies dépassées : {0}',S=>S.x.dp?CLASSEMENT.length+1-S.x.dp:0],
  tal:['Talents acquis : {0}',S=>S.x.tal.length]
};
const CHAPITRES=[
  ['Le premier décollage',[['lignes',3],['pax',1e4],['gain',5e5]]],
  ['On commence à te connaître',[['lignes',8],['rep',60],['mis',2]]],
  ['Chez toi',[['aer',2],['avions',12],['pays',8]]],
  ['Un deuxième hub',[['hubs',2],['amel',5],['gain',8e6]]],
  ['Cap sur le long-courrier',[['loin',8000],['gros',250],['regions',4]]],
  ['Bien plus qu’une compagnie',[['fil',3],['al',2],['dep',10]]],
  ['Tenir dans la tempête',[['crise',1],['mis',12],['aer',9]]],
  ['Le grand réseau',[['hubs',4],['pays',30],['lignes',30]]],
  ['Bâtisseur',[['chant',1],['aer',15],['tal',6]]],
  ['Un géant du ciel',[['pax',8e5],['dep',40],['crise',2]]],
  ['Le carrefour du monde',[['aer',24],['chant',3],['rep',75]]],
  ['Au sommet',[['dep',60],['pays',60],['val',2e9]]]
];
function chapitre(S){ // le chapitre en cours, ou un niveau Légende calculé sur tes propres records
  const x=ext(S),i=x.car;if(i<CHAPITRES.length)return{i,nom:CHAPITRES[i][0],B:CHAPITRES[i][1]};
  if(!x.leg||x.leg.i!==i){const a=(v,p)=>Math.ceil(v/p)*p;x.leg={i,p:a(BUTS.pax[1](S)*1.12,1e4),v:a(Math.max(1e9,valeur(S))*1.3,1e8),m:(x.ok||0)+8}}
  return{i,leg:i-CHAPITRES.length+1,nom:'Légende, niveau '+(i-CHAPITRES.length+1),B:[['pax',x.leg.p],['val',x.leg.v],['mis',x.leg.m]]};
}
const etoilesC=i=>Math.min(12,3+i),primeC=(S,i)=>Math.round(Math.max(1e6*(1+i),(S.der?.rec||0)*.08)/1e5)*1e5;
function butsC(S){const x=ext(S),C=chapitre(S);return C.B.map(([k,n],j)=>{const v=BUTS[k][1](S);if(v>=n&&!(x.cg>>j&1))x.cg|=1<<j;return{k,n,v,ok:!!(x.cg>>j&1)}})}
const chapFini=S=>!(S.x?.defi?.id==='jour'&&!S.x.defi.f)&&butsC(S).every(b=>b.ok);
function reclamer(S){if(!chapFini(S))return null;const x=ext(S),C=chapitre(S),e=etoilesC(C.i),m=primeC(S,C.i);x.car++;x.cg=0;x.et+=e;x.nm+=e;S.caisse+=m;noter(S,'Chapitre terminé : '+C.nom+'.');return{nom:C.nom,e,m,suite:chapitre(S)}}

// ---------- la prochaine vraie compagnie à dépasser
const rivale=S=>{const p=S.x?.dp?Math.min(S.x.dp,place(S)):place(S),c=CLASSEMENT[Math.min(CLASSEMENT.length,p-1)-1];return c&&{nom:c.nom,p:Math.min(CLASSEMENT.length,p-1),but:Math.round(c.m*1e6),fait:parAn(S)}};

// ---------- chaque mois
function carriereMois(S,r){
  const x=ext(S),don=(e,t,d,m=0)=>{x.et+=e;x.nm+=e;S.caisse+=m;r.msg.push([t,d+(e?` ${plur(e,'étoile')}.`:''),m,1])};
  const p=place(S);if(!x.dp)x.dp=Math.min(p,CLASSEMENT.length+1);
  else if(p<x.dp){const L=CLASSEMENT.slice(p-1,x.dp-1).map(c=>c.nom);x.dp=p;don(Math.min(3,L.length),'Classement mondial','Tu dépasses '+L.slice(0,3).join(', ')+(L.length>3?'…':'')+' : te voilà à la place '+p+'.')}
  if(S.mois%12===11&&S.hist.length>=24){
    const a=S.hist.slice(-12),b=S.hist.slice(-24,-12),so=(L,k)=>L.reduce((q,h)=>q+h[k],0),c=so(a,'pax')/Math.max(1,so(b,'pax'))-1,g=so(a,'net')>0,i=!g?-1:c>=.3?0:c>=.12?1:c>=.03?2:-1;
    if(i>=0)don(3-i,'Trophée de l’année',MEDAILLES[i]+'. '+Math.round(c*100)+' % de passagers en plus que l’an dernier.');
  }
  butsC(S);
}

// ---------- cadeau du jour : sauter un jour ne fait rien perdre
const CADEAUX=[['m',.03],['e',1],['m',.05],['e',2],['m',.08],['e',3],['me',.12]];
const montantC=(S,q)=>Math.round(Math.max(q*8e6,(S.der?.rec||0)*q)/1e5)*1e5;
const lireC=()=>{try{const c=JSON.parse(localStorage.getItem('compagnie-cadeau'));return c&&Number.isInteger(c.n)&&Number.isInteger(c.d)?c:{d:0,n:0}}catch{return{d:0,n:0}}};
const cadeauPret=S=>S.hist.length>0&&!S.fin&&S.x.defi?.id!=='jour'&&lireC().d<jourJ();
function prendreCadeau(S){if(!cadeauPret(S))return null;const c=lireC(),[t,q]=CADEAUX[c.n%7],o={i:c.n%7,e:t==='e'?q:t==='me'?5:0,m:t==='e'?0:montantC(S,q)};try{localStorage.setItem('compagnie-cadeau',JSON.stringify({d:jourJ(),n:c.n+1}))}catch{return null}S.x.et+=o.e;S.x.nm+=o.e;S.caisse+=o.m;return o}

// ---------- dessin de l'aéroport : il grandit avec chaque bâtiment
function aeroportSVG(S){
  const n=k=>nivB(S,k),c=TEINTES[S.teinte]?.[1]||'#cf3314',c2=TEINTES[S.teinte2]?.[1]||c,R=(x,y,w,h,f,r=0,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;let s='';
  const fen=(x,y,w,h,px,py,f='#ffe9a8')=>{let q='';for(let a=x+3;a+3<x+w;a+=px)for(let b=y+4;b+3<y+h;b+=py)q+=R(a,b,px-3,py-4,f);return q};
  const av=(x,y,k=1,q=1)=>`<g transform="translate(${x} ${y}) scale(${k*q} ${k})"><path d="M0 0c-3-5 2-7 8-7h34c7 0 12 3 14 6-3 3-8 4-14 4H8C4 3 1 3 0 0Z" fill="#fff"/><path d="M2-5-5-17h7L12-6Z" fill="${c}"/><path d="M20 0l-9 9h6L33 0Z" fill="#c6ced6"/><path d="M10-3h36" stroke="${c2}" stroke-width="1.600"/><circle cx="26" cy="5" r="2.200" fill="#4a5661"/></g>`;
  // collines et ville
  s+=`<path d="M0 104Q60 78 130 98T270 88T400 100V130H0Z" fill="#8fb98a"/><path d="M0 112Q90 94 200 108T400 106V140H0Z" fill="#78a874"/>`;
  // gare et métro
  if(n('gare')){const w=44+n('gare')*9;s+=R(6,112-n('gare')*2,w,20+n('gare')*2,'#b9c3cc',3)+`<path d="M6 ${112-n('gare')*2}q${w/2} -${10+n('gare')*2} ${w} 0Z" fill="#7d8c99"/>`+R(0,128,70+n('gare')*10,3,'#4a5661');for(let i=0;i<Math.min(4,n('gare'));i++)s+=R(4+i*20,120,18,8,c,2)+R(6+i*20,122,14,3,'#dff1ff')}
  // hôtels et parkings
  for(let i=0;i<n('parc');i++){const h=26+i*9+(i%2)*6,x=378-i*19;s+=R(x,132-h,16,h,['#d9c7a8','#c4cfd8','#e2d6c2','#b7c4d0','#d3dbe2'][i])+fen(x,132-h,16,h,6,8,'#5b7388')}
  // terminal
  const tw=70+n('term')*30,tx=104,th=20+n('term')*3;s+=R(tx,132-th,tw,th,'#eef3f7',3)+R(tx+3,136-th,tw-6,th-10,'#7fb3d5',2)+`<path d="M${tx-4} ${133-th}Q${tx+tw/2} ${114-th-n('term')*2} ${tx+tw+4} ${133-th}Z" fill="${c}"/>`;for(let a=tx+12;a<tx+tw-4;a+=13)s+=R(a,136-th,1.5,th-10,'#eef3f7');
  // boutiques : des enseignes allumées
  for(let i=0;i<n('bout');i++)s+=R(tx+6+i*17,122,14,10,['#e39a12','#b3265e','#19a5a0','#6a3d9a','#2350b8'][i],1)+R(tx+8+i*17,126,10,6,'#ffe9a8');
  // tour de contrôle
  const H=24+n('tour')*11,X=92;s+=R(X-3,132-H,6,H,'#d3dbe2')+`<path d="M${X-9} ${132-H}h18l-3-9h-12Z" fill="#3d6d8f"/>`+R(X-10,121-H,20,3,'#4a5661',1)+(n('tour')?R(X-.7,111-H,1.4,10,'#4a5661')+`<circle cx="${X}" cy="${110-H}" r="1.8" fill="#e0312a"/>`:'');
  // tarmac, pistes, avions
  s+=R(0,132,400,68,'#6d7982');const p=Math.min(3,1+Math.floor(n('piste')/2));for(let i=0;i<p;i++){const y=184-i*13;s+=R(0,y,400,9,'#454f57');for(let a=6;a<400;a+=26)s+=R(a,y+4,13,1.300,'#f4f6f6')}
  const q=Math.min(5,Math.max(1,Math.ceil(S.lignes.filter(l=>l.o===S.hub).length/4)));for(let i=0;i<q;i++)s+=av(112+i*54,143,.8);
  s+=av(60,192,.95);if(n('piste')>1)s+=av(300,44,.8);if(n('piste')>3)s+=av(70,34,.6);
  return`<svg viewBox="0 0 400 200" role="img" aria-label="${nomAer(S)[0]}" style="display:block;width:100%;border-radius:14px"><defs><linearGradient id="cielA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa9e0"/><stop offset="1" stop-color="#dff1fb"/></linearGradient></defs><rect width="400" height="200" fill="url(#cielA)"/><g fill="#fff" opacity=".85"><ellipse cx="330" cy="26" rx="30" ry="7"/><ellipse cx="350" cy="20" rx="18" ry="7"/><ellipse cx="160" cy="42" rx="26" ry="6"/></g>${s}</svg>`;
}
