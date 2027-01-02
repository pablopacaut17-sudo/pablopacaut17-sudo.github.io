// La vie d'une grande compagnie : missions, objectif annuel, crises, filiales, alliances, talents, album et défis.
// Tout est rangé dans S.x. Les anciennes parties reçoivent un S.x neuf la première fois.
const X0=()=>({mis:[],nm:0,ch:-1,et:0,tal:[],fil:{},al:[],pays:[],mod:[],lieux:[],pal:[],ben:0,an:null,cr:null,dc:0,defi:null,ch2:{},ren:0,car:0,cg:0,aer:{},dp:0,crok:0,dir:[],sou:[],ev:null,ach:0,rech:{},labo:[],tro:{},sem:null,fr:null,vs:null,inf:null,ku:null,co:null,go:null,ah:null,kh:null,er:null,ct:null,gc:null,lg:null,lv:null,rv:null,pv:null,cou:0,cot:0,ec:null,sv:null,pi:null,v3:1});
const ext=S=>{if(!S.x)S.x=X0();return S.x};
const nomP=(()=>{const D=new Intl.DisplayNames([LOC],{type:'region'}),M={};return c=>M[c]??=(()=>{try{return D.of(c)}catch{return c}})()})();

// ---------- talents : on les achète avec les étoiles gagnées
const TALENTS={
  nego:{nom:TR(239),e:4,txt:TR(240)},
  marque:{nom:TR(241),e:5,txt:TR(242)},
  ponct:{nom:TR(243),e:6,txt:TR(244)},
  accueil:{nom:TR(245),e:6,txt:TR(246)},
  bureau:{nom:TR(247),e:7,txt:TR(248)},
  sangfroid:{nom:TR(249),e:8,txt:TR(250)},
  fisc:{nom:TR(251),e:9,txt:TR(252)},
  diplo:{nom:TR(253),e:10,txt:TR(254)},
  as:{nom:TR(1499),e:15,txt:TR(1500)},
  chef:{nom:TR(1501),e:20,txt:TR(1502)},
  archi:{nom:TR(1503),e:25,txt:TR(1504)},
  nego2:{nom:TR(1505),e:30,txt:TR(1506)},
  savant:{nom:TR(1507),e:40,txt:TR(1508)},
  etoile:{nom:TR(1509),e:60,txt:TR(1510)}
};
const prixRen=S=>6+2*ext(S).ren;   // renommée : sans limite, 1 % de clients en plus à chaque fois
const tal=(S,k)=>!!S.x&&S.x.tal.includes(k);

// ---------- filiales : un vrai placement, avec des hauts et des bas
const FILIALES={
  cargo:{nom:TR(255),base:18e6,txt:TR(256),plus:''},
  atelier:{nom:TR(257),base:14e6,txt:TR(258),plus:TR(259)},
  eco:{nom:TR(260),base:22e6,txt:TR(261),plus:TR(262)},
  hotel:{nom:TR(263),base:25e6,txt:TR(264),plus:TR(265)},
  ecole:{nom:TR(266),base:16e6,txt:TR(267),plus:TR(268)},
  jets:{nom:TR(269),base:30e6,txt:TR(270),plus:TR(271)}
};
const nivF=(S,k)=>S.x?.fil[k]?.n||0;
const prixF=(S,k)=>Math.round(FILIALES[k].base*1.95**nivF(S,k)/1e6)*1e6;
const capF=(S,k)=>{let t=0;for(let i=0;i<nivF(S,k);i++)t+=FILIALES[k].base*1.95**i;return t};
const TAUXF={cargo:.018,atelier:.017,eco:.018,hotel:.019,ecole:.016,jets:.021};
function gainF(S,k){
  const f=S.x?.fil[k];if(!f)return 0;let q=f.f;
  if(k==='hotel')q*=[.7,.8,.9,1,1.05,1.15,1.4,1.4,1.05,.85,.7,1][S.mois%12];
  if(k==='cargo')q*=S.x.cr?1.35:1;else if(S.x.cr)q*=.7;
  return Math.round(capF(S,k)*TAUXF[k]*(q-.18));
}
const venteF=(S,k)=>Math.round(capF(S,k)*.6*Math.min(1.2,S.x.fil[k].f)/1e5)*1e5;

const MAXF=6;
// ---------- grands chantiers : longs, très chers, définitifs
const CHANTIERS={
  siege:{nom:TR(272),prix:60e6,n:10,e:3,rang:2,txt:TR(273)},
  terminal:{nom:TR(274),prix:18e7,n:16,e:5,rang:3,txt:TR(275)},
  solaire:{nom:TR(276),prix:45e7,n:20,e:7,rang:4,txt:TR(277)},
  musee:{nom:TR(278),prix:9e8,n:22,e:9,rang:4,txt:TR(279)},
  aeroport:{nom:TR(280),prix:25e8,n:30,e:15,rang:5,txt:TR(281)},
  train:{nom:TR(1511),prix:6e9,n:24,e:15,rang:5,txt:TR(1512)},
  hydro:{nom:TR(1513),prix:15e9,n:30,e:20,rang:6,txt:TR(1514)},
  campus:{nom:TR(1515),prix:3e10,n:30,e:25,rang:6,txt:TR(85)},
  ville:{nom:TR(1516),prix:6e10,n:36,e:40,rang:6,txt:TR(1517)}
};
const fini=(S,k)=>S.x?.ch2?.[k]===0;
const enCours=S=>Object.keys(ext(S).ch2).find(k=>S.x.ch2[k]>0);
const prixCamp=S=>Math.max(5e5,Math.round(((S.der?.rec||0)*.12)/1e5)*1e5);

// ---------- alliances avec de vraies compagnies (accords fictifs)
let memVol=null;
const villesDe=c=>{if(!memVol){memVol={};for(const k in RESEAU)for(const x of RESEAU[k]){const s=memVol[x]??=new Set();s.add(k.slice(0,3));s.add(k.slice(3))}}return memVol[c]||new Set()};
const maxAl=S=>1+Math.floor(rang(S)/2)+(tal(S,'diplo')?1:0);
function candidats(S){
  const n={};for(const h of S.hubs)for(const k in RESEAU)if(k.slice(0,3)===h||k.slice(3)===h)for(const c of RESEAU[k])n[c]=(n[c]||0)+1;
  const mes=[...new Set(S.lignes.map(l=>l.c))];
  return Object.keys(n).filter(c=>!ext(S).al.some(x=>x.c===c)).map(c=>({c,ici:n[c],mes:mes.filter(v=>villesDe(c).has(v)).length})).sort((a,b)=>b.mes-a.mes||b.ici-a.ici).slice(0,8);
}
const repAl=S=>Math.min(80,52+6*ext(S).al.length);
const aide=S=>S.x?.defi?.id==='nord'&&!S.x.defi.f?15e4*actives(S).filter(l=>VILLES[l.c][3]<1).length:0;
const estAl=(S,c)=>!!S.x&&S.x.al.some(x=>x.c===c);
const partAl=(S,r)=>S.x?Math.round((r.rec+r.fret)*.012*S.x.al.length):0;

// ---------- effets sur les règles de base
const B={
  dem:(S,l,d)=>{if(!S.x)return 1;const t=VILLES[l.c][4];return EE.dem(S,l)*(S.x.defi?1.11:1)*(evV.has(l.c)&&evActif(S)?1.15:1)*(1+.01*(S.x.ren||0))*(tal(S,'marque')?1.05:1)*(1+.01*effR(S,'cabine'))*(fini(S,'musee')?1.04:1)*(fini(S,'aeroport')&&l.o===S.hub?1.15:1)*(d<1500?1+.02*nivF(S,'eco'):1)*(t==='a'?1:1+.02*nivF(S,'hotel'))*(1+.02*nivH(S,l.o,'gare'))*effI(S,VILLES[l.c][5])*(1+.06*Math.min(3,S.x.al.filter(x=>villesDe(x.c).has(l.c)).length))},
  vol:S=>(1-.02*nivF(S,'atelier'))*(1+Math.min(.25,S.mois/12*.0175))*(1-.015*effR(S,'maint'))*EE.vol(S),
  rot:S=>(tal(S,'ponct')?1.04:1)*(1+.01*nivF(S,'ecole'))*(1+.01*effR(S,'horaire'))*(1+.01*nivB(S,'piste'))*EE.rot(S),
  loyer:S=>(tal(S,'nego')?.94:1)*EE.loyer(S),
  rep:S=>(tal(S,'accueil')?5:0)+(fini(S,'siege')?3:0)+(fini(S,'musee')?3:0)+nivF(S,'jets')+effR(S,'accueil')+EE.rep(S),
  fuel:S=>(fini(S,'solaire')?.9:1)*(1-.015*effR(S,'moteur')),
  depot:S=>Math.min(8,REGLES.depot+Math.max(0,S.avions.length-8)*.08)
};
const tauxImpot=S=>({detente:.18,normal:.27,expert:.31,extreme:.35})[S.mode]-(tal(S,'fisc')?.05:0);

// ---------- missions
const paysDe=l=>VILLES[l.c][6];
const alea=(L,rnd)=>L[Math.floor(rnd()*L.length)];
const primeM=S=>Math.max(3e5,(S.der?.rec||0)*.035);
const lignesOk=(S,r)=>r.lignes.filter(x=>x.places);
const MISSIONS={
  pays:{si:S=>S.avions.length>0,cree(S,rnd){const vus=new Set(S.lignes.map(paysDe)),h=S.hub;
      const L=[...new Set(Object.keys(VILLES).filter(c=>VILLES[c][3]>=2&&dist(h,c)<4500+rang(S)*2500&&VILLES[c][6]!==VILLES[h][6]).map(c=>VILLES[c][6]))].filter(p=>!vus.has(p));if(!L.length)return null;
      return{p:alea(L,rnd),but:Math.round((4+rang(S)*4)*(1+rnd()))*1e3,n:8,e:2}},
    nom:m=>TR(282,nomP(m.p)),txt:m=>TR(283,nbF(m.but)),
    fait:(S,r,m)=>m.fait+lignesOk(S,r).reduce((x,y)=>x+(paysDe(ligne(S,y.k))===m.p?y.pax:0),0)},
  plein:{si:S=>S.lignes.length>=4,cree:(S,rnd)=>({but:Math.max(3,Math.round(actives(S).length*(.45+rnd()*.25))),n:6,e:1}),
    nom:()=>TR(284),txt:m=>TR(285,m.but),direct:1,fait:(S,r)=>lignesOk(S,r).filter(x=>x.taux>=.9).length},
  marque:{si:S=>S.avions.length>=5,cree(S,rnd){const L=['ATR','Embraer','Airbus','Boeing','Bombardier','COMAC','De Havilland','Fokker'].filter(x=>S.avions.filter(a=>AVIONS[a.t].mar===x).length<4&&Object.keys(AVIONS).some(t=>AVIONS[t].mar===x&&AVIONS[t].y>=1980&&!interdit(S,t)));if(!L.length)return null;const p=alea(L,rnd);return{p:p.replace(' ','_'),but:S.avions.filter(a=>AVIONS[a.t].mar===p).length+1+Math.round(rnd()*2),n:7,e:1}},
    nom:m=>(/^[AE]/.test(m.p)?TR(286,m.p):TR(287,m.p.replace('_',' '))),txt:m=>TR(288,m.but),direct:1,fait:(S,r,m)=>S.avions.filter(a=>a.l&&AVIONS[a.t].mar===m.p.replace('_',' ')).length},
  loin:{si:S=>rang(S)>=1&&S.x?.defi?.id!=='helices',cree:(S,rnd)=>({q:alea([6000,7500,9000,11000],rnd),but:Math.round((2+rang(S)*1.5)*(1+rnd())*1e5/5e4)*5e4,n:9,e:2}),
    nom:()=>TR(289),txt:m=>TR(290,eurF(m.but),nbF(m.q)),direct:1,fait:(S,r,m)=>Math.max(0,...lignesOk(S,r).filter(x=>x.d>=m.q).map(x=>x.net))},
  ancien:{si:S=>S.avions.length>=6,cree:()=>({but:4,n:9,e:2}),nom:()=>TR(291),txt:m=>TR(292,m.but),
    fait:(S,r,m)=>m.fait+(S.avions.some(a=>a.l&&AVIONS[a.t].y<1970)?1:0)},
  petits:{si:S=>S.lignes.length>=5,cree:(S,rnd)=>({but:S.lignes.filter(l=>VILLES[l.c][3]<1).length+2+Math.round(rnd()),n:8,e:2}),
    nom:()=>TR(293),txt:m=>TR(294,m.but),direct:1,fait:(S,r)=>lignesOk(S,r).filter(x=>VILLES[ligne(S,x.k).c][3]<1).length},
  cher:{si:S=>S.rep>=50&&S.lignes.length>=4,cree:(S,rnd)=>({q:alea([108,112,116],rnd),but:1,n:7,e:2}),nom:()=>TR(295),
    txt:m=>TR(296,m.q),direct:1,
    fait:(S,r,m)=>{if(!r.pax)return 0;const c=lignesOk(S,r).reduce((x,y)=>x+ligne(S,y.k).prix/prixRef(y.d)*y.pax,0)/r.pax;return c*100>=m.q&&r.pax/r.places>=.75?1:0}},
  record:{si:S=>S.hist.length>=6&&Math.max(...S.hist.map(h=>h.pax))>=2e3,cree:S=>({but:Math.ceil(Math.max(...S.hist.map(h=>h.pax))*1.12/1e3)*1e3,n:8,e:2}),nom:()=>TR(297),txt:m=>TR(298,nbF(m.but)),direct:1,fait:(S,r)=>r.pax},
  duel:{si:S=>Object.keys(S.conc).length>0,cree(S,rnd){const k=alea(Object.keys(S.conc),rnd);return{p:k,but:3,n:6,e:2}},nom:m=>TR(299,nomV(m.p.slice(0,3)),nomV(m.p.slice(4))),
    txt:m=>TR(300,m.but),fait:(S,r,m)=>m.fait+(lignesOk(S,r).some(x=>x.k===m.p&&x.taux>=.8)?1:0)},
  region:{si:S=>S.lignes.length>=3,cree(S,rnd){const p=alea(Object.keys(REGIONS),rnd);return{p,but:Math.round((8+rang(S)*14)*(1+rnd()))*1e3,n:7,e:2}},nom:m=>TR(301,REGIONS[m.p]),
    txt:m=>TR(302,nbF(m.but)),fait:(S,r,m)=>m.fait+lignesOk(S,r).reduce((x,y)=>x+(VILLES[ligne(S,y.k).c][5]===m.p?y.pax:0),0)},
  estime:{si:S=>S.rep<80,cree:S=>({but:Math.min(92,S.rep+8),n:7,e:1}),nom:()=>TR(303),txt:m=>TR(304,m.but),direct:1,fait:S=>S.rep},
  lieu:{si:S=>S.avions.length>=4,cree(S,rnd){const L=LIEUX().filter(x=>!ext(S).lieux.includes(x.c)&&!S.lignes.some(l=>l.c===x.c)&&dist(S.hub,x.c)<5000+rang(S)*2500);return L.length?{p:alea(L,rnd).c,but:2,n:9,e:3}:null},
    nom:m=>TR(305,nomV(m.p)),txt:m=>TR(306,LIEUX().find(x=>x.c===m.p)?.t||'',m.but),fait:(S,r,m)=>m.fait+(lignesOk(S,r).some(x=>ligne(S,x.k).c===m.p)?1:0)},
  gagne:{si:S=>S.hist.length>=5&&Math.max(...S.hist.map(h=>h.net))>4e5,cree:(S,rnd)=>({but:Math.ceil(Math.max(...S.hist.slice(-24).map(h=>h.net))*(1.08+rnd()*.12)/1e5)*1e5,n:9,e:2}),eur:1,nom:()=>TR(1256),txt:m=>TR(1257,eurF(m.but)),direct:1,fait:(S,r)=>r.net},
  vert:{si:S=>actives(S).length>=6,cree:S=>({q:actives(S).length,but:1,n:7,e:3}),nom:()=>TR(1258),txt:m=>TR(1259,m.q),direct:1,fait:(S,r,m)=>{const L=lignesOk(S,r);return L.length>=m.q&&L.every(x=>x.net>=0)?1:0}},
  ouvre:{si:S=>S.lignes.length>=2,cree:(S,rnd)=>({but:2+Math.min(4,rang(S))+Math.round(rnd()),n:7,e:2}),nom:()=>TR(1260),txt:m=>TR(1261,m.but),fait:(S,r,m)=>m.fait+S.lignes.filter(l=>l.age===1).length},
  serie:{si:S=>S.hist.length>=3,cree:()=>({but:6,n:11,e:2}),nom:()=>TR(1262),txt:m=>TR(1263,m.but),fait:(S,r,m)=>r.net>0?m.fait+1:0},
  moderne:{si:S=>S.avions.length>=5,cree:(S,rnd)=>({but:S.avions.filter(x=>x.l&&AVIONS[x.t].neuf).length+2+Math.round(rnd()*2),n:8,e:2}),nom:()=>TR(1264),txt:m=>TR(1265,m.but),direct:1,fait:S=>S.avions.filter(x=>x.l&&AVIONS[x.t].neuf).length},
  grands:{si:S=>rang(S)>=3,cree(S,rnd){const q=alea([200,250,300],rnd);return{q,but:S.avions.filter(x=>x.l&&AVIONS[x.t].s>=q).length+2,n:9,e:3}},nom:()=>TR(1266),txt:m=>TR(1267,m.but,m.q),direct:1,fait:(S,r,m)=>S.avions.filter(x=>x.l&&AVIONS[x.t].s>=m.q).length},
  affaires:{si:S=>S.avions.length>=5,cree:(S,rnd)=>({but:S.avions.filter(x=>x.l&&x.cab==='A').length+2+Math.round(rnd()),n:7,e:1}),nom:()=>TR(1268),txt:m=>TR(1269,m.but),direct:1,fait:S=>S.avions.filter(x=>x.l&&x.cab==='A').length},
  petitprix:{si:S=>S.lignes.length>=5&&S.hist.at(-1)?.net>0,cree:(S,rnd)=>({q:alea([90,93,96],rnd),but:1,n:7,e:3}),nom:()=>TR(1270),txt:m=>TR(1271,m.q),direct:1,
    fait:(S,r,m)=>{if(!r.pax||r.net<=0)return 0;return lignesOk(S,r).reduce((x,y)=>x+ligne(S,y.k).prix/prixRef(y.d)*y.pax,0)/r.pax*100<=m.q?1:0}},
  vedette:{si:S=>S.der&&S.lignes.length>=4,cree:(S,rnd)=>({but:Math.ceil(Math.max(3e3,...net(S).map(x=>x.pax))*(1.15+rnd()*.25)/1e3)*1e3,n:9,e:2}),nom:()=>TR(1272),txt:m=>TR(1273,nbF(m.but)),direct:1,fait:(S,r)=>Math.max(0,...r.lignes.map(x=>x.pax))},
  maison:{si:S=>S.hubs.length>=2&&S.der,cree(S,rnd){const v=net(S).filter(x=>!x.k.startsWith(S.hub+'-')).reduce((x,y)=>x+y.pax,0);return{but:Math.ceil(Math.max(8e3,v*(1.15+rnd()*.25))/1e3)*1e3,n:8,e:2}},nom:()=>TR(1274),txt:m=>TR(1275,nbF(m.but)),direct:1,fait:(S,r)=>r.lignes.filter(x=>!x.k.startsWith(S.hub+'-')).reduce((x,y)=>x+y.pax,0)},
  marge:{si:S=>S.hist.length>=6&&S.der?.rec>5e6,cree(S,rnd){const h=S.hist.slice(-6),v=100*h.reduce((x,y)=>x+y.net,0)/h.reduce((x,y)=>x+y.rec,1);return{q:Math.max(5,Math.min(40,Math.round(v+3+rnd()*4))),but:1,n:8,e:3}},nom:()=>TR(1276),txt:m=>TR(1277,m.q),direct:1,fait:(S,r,m)=>r.net/(r.rec+r.fret)*100>=m.q?1:0},
  ultra:{si:S=>rang(S)>=3,cree:()=>({but:4,n:10,e:3}),nom:()=>TR(1278),txt:m=>TR(1279,m.but),fait:(S,r,m)=>m.fait+(lignesOk(S,r).some(x=>x.d>12e3)?1:0)}
};
// Texte au singulier ou au pluriel dans la langue choisie
const nbF=x=>Math.round(x).toLocaleString(LOC), eurF=x=>x>=1e6?(x/1e6).toLocaleString(LOC,{maximumFractionDigits:2})+' M€':nbF(x/1e3)+' k€';
const maxMis=S=>tal(S,'bureau')?4:3;
function nouvelleMission(S,rnd){
  const x=ext(S),L=Object.keys(MISSIONS).filter(k=>MISSIONS[k].si(S)&&!x.mis.some(m=>m.t===k)&&x.der1!==k);
  while(L.length){const k=L.splice(Math.floor(rnd()*L.length),1)[0],m=MISSIONS[k].cree(S,rnd);
    if(m){x.der1=k;const v={p:'',q:0,fait:0,...m,t:k,m:Math.round(primeM(S)*m.e*(.8+rnd()*.5)/1e5)*1e5};x.mis.push(v);if(MISSIONS[k].direct&&S.der)try{v.fait=Math.min(v.but-1,Math.round(MISSIONS[k].fait(S,S.der,v)))}catch{}return v}}
  return null;
}
const remplirMissions=(S,rnd=Math.random)=>{if(S.hist.length<2)return;const x=ext(S);let g=9;while(x.mis.length<maxMis(S)&&g--)if(!nouvelleMission(S,rnd))break};

// ---------- album : lieux remarquables, calculés une fois pour toutes sur les vraies données des aéroports
const LISTE_LIEUX='DCYh4411 BPXh4334 DDRh4300 KGTh4280 NGQh4274 APJh4250 LYRn NAQn THUn YRBn DKSn WPUs USHs RGAs WPRs PUQs JUVp798 JEGp798 JHSp798 GZOp875 LKNp878 GUWb22 RZRb21 ASFb20 IPCi2599 CXIi1433 ASIi1301 HLEi1301 BDAi1098 CCKi985'.split(' ').map(l=>({c:l.slice(0,3),k:l[3],n:+l.slice(4)})).filter(x=>VILLES[x.c]);
for(const l of LISTE_LIEUX)Object.defineProperty(l,'t',{get(){const n=nbF(l.n);return({h:TR(307,n),n:TR(308),s:TR(309),p:TR(310,n),b:TR(311,n),i:TR(312,n)})[l.k]}});
const LIEUX=()=>LISTE_LIEUX;
const PALIERS={pays:[[5,1],[10,2],[20,3],[35,4],[50,5],[75,6],[100,8],[150,12]],mod:[[3,1],[6,2],[12,3],[25,5],[50,8],[100,12]]};

// ---------- crises mondiales : annoncées, puis plusieurs mois difficiles
const CRISES={
  petrole:{nom:TR(313),txt:TR(314),k:'fuel',ph:[1.35,1.6,1.7,1.6,1.5,1.35,1.2,1.1]},
  sante:{nom:TR(315),txt:TR(316),k:'tous',ph:[.65,.5,.5,.58,.66,.76,.86,.94]},
  finance:{nom:TR(317),txt:TR(318),k:'tous',ph:[.88,.8,.76,.76,.8,.82,.86,.9,.94]},
  volcan:{nom:TR(319),txt:TR(320),k:'rot',ph:[.45,.6,.85]},
  moteurs:{nom:TR(321),txt:TR(322),k:'rot',ph:[.82,.76,.78,.84,.9,.95]}
};
const REPONSES=[
  [TR(323),TR(324),0,1],
  [TR(325),TR(326),1,.67],
  [TR(327),TR(328),1.6,.85]
];
const doux=(m,q)=>1+(m-1)*q;
const garde=(S,k,q)=>q*(k==='fuel'&&fini(S,'solaire')?.67:1)*(tal(S,'sangfroid')?.67:1)*(1-.03*effR(S,'meteo'));
function creerCrise(S,rnd){const x=ext(S),id=alea(Object.keys(CRISES).filter(k=>k!==x.dc1),rnd);x.dc1=id;x.dc=S.mois;S.choix={id:'crise',c:id,m:Math.round(Math.max(1e6,(S.der?.rec||0)*.3)/1e5)*1e5}}

// ---------- objectif de l'année
function creerAnnee(S){
  const pax=S.hist.slice(-12).reduce((x,h)=>x+h.pax,0);
  S.choix={id:'annee',m:0,b:[1.12,1.35,1.7].map(q=>Math.ceil(pax*q/1e4)*1e4)};
}
const ETAN=[[TR(329),2,.02],[TR(330),4,.05],[TR(331),8,.1]];

// ---------- défis : un départ imposé, un but, des médailles
const HEL=t=>'hHmn'.includes(AVIONS[t].k);
const DEFIS={
  iles:{nom:TR(332),hub:'PPT',caisse:18e6,txt:TR(333),val:S=>new Set(actives(S).map(paysDe)).size,but:6,ds:[18,30,48]},
  dette:{nom:TR(334),hub:'MRS',caisse:9e6,dette:25e6,txt:TR(335),val:S=>Math.max(0,25-Math.ceil(S.dette/1e6)),but:25,ds:[8,14,24],flotte:[['Boeing 737-300',4],['ATR 72-500',2]]},
  helices:{nom:TR(336),hub:'LYS',caisse:5e6,txt:TR(337),ok:HEL,val:S=>paxDer(S),but:6e4,ds:[9,15,26]},
  retro:{nom:TR(338),hub:'CDG',caisse:9e6,txt:TR(339),eur:1,ok:t=>AVIONS[t].y<1980,val:S=>S.hist.at(-1)?.net||0,but:3e6,ds:[9,16,28]},
  monde:{nom:TR(340),hub:'DXB',caisse:15e6,txt:TR(341),val:S=>new Set(actives(S).map(paysDe)).size,but:40,ds:[28,40,64]},
  sommet:{nom:TR(342),hub:'LPB',caisse:12e6,txt:TR(343),val:S=>paxDer(S),but:6e4,ds:[9,16,28]},
  nord:{nom:TR(344),hub:'TOS',caisse:14e6,txt:TR(345),val:S=>actives(S).filter(l=>VILLES[l.c][3]<1).length,but:5,ds:[14,24,40]},
  petites:{nom:TR(1280),hub:'CPH',caisse:7e6,txt:TR(1281),ok:t=>AVIONS[t].s<=80,val:S=>paxDer(S),but:13e4,ds:[14,24,40]},
  geants:{nom:TR(1282),hub:'SIN',caisse:4e7,txt:TR(1283),eur:1,ok:t=>AVIONS[t].s>=250,val:S=>S.hist.at(-1)?.net||0,but:2e7,ds:[14,24,40]},
  sud:{nom:TR(1284),hub:'USH',caisse:18e6,txt:TR(1285),val:S=>{const n=new Set(actives(S).map(paysDe)).size;return S.hist.at(-1)?.net>0?n:Math.min(n,5)},but:6,ds:[14,24,40]},
  million:{nom:TR(1286),hub:'ATL',caisse:15e6,txt:TR(1287),val:S=>parAn(S),but:3e6,ds:[18,26,40]},
  prestige:{nom:TR(346),hub:'GVA',caisse:8e6,txt:TR(347),val:S=>actives(S).length>=15?S.rep:Math.min(S.rep,91),but:92,ds:[18,28,44]}
};
// Défi du jour : même départ pour tout le monde, calculé à partir de la date, donc sans serveur ni connexion
const jourJ=(d=new Date())=>d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();
const hasardFixe=g=>()=>{g=g+0x6D2B79F5|0;let t=Math.imul(g^g>>>15,1|g);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let hubsJ=null;
const hubJour=j=>{hubsJ??=Object.keys(VILLES).filter(c=>VILLES[c][3]>=5&&VILLES[c][7].piste>=2400).sort();return hubsJ[Math.floor(hasardFixe(j*7)()*hubsJ.length)]};
const DUREEJ=12,CAISSEJ=25e6;
DEFIS.jour={nom:TR(348),hub:'LYS',caisse:CAISSEJ,txt:TR(349),val:()=>0,but:1,ds:[]};
function partieJour(j,o){const S=nouvellePartie({...o,hub:hubJour(j),mode:'normal'});S.caisse=CAISSEJ;S.x.defi={id:'jour',m:-1,f:0,j,s:0};return S}
const tirage=S=>S.x?.defi?.id==='jour'&&!S.x.defi.f?hasardFixe(S.x.defi.j*13+S.mois*977):Math.random;
const MEDAILLES=[TR(350),TR(351),TR(352)];
function partieDefi(id,o){
  const d=DEFIS[id],S=nouvellePartie({...o,hub:d.hub,mode:'normal'});S.caisse=d.caisse;S.dette=d.dette||0;ext(S).defi={id,m:-1,f:0};
  for(const[n,q]of d.flotte||[])for(let i=0;i<q;i++){const t=Object.keys(AVIONS).find(k=>AVIONS[k].nom===n),v=nouvelAvion(S,t,'loc');v.age=180;v.u=12;v.neuf=false;v.achat=true;v.paye=0;S.avions.push(v)}
  return S;
}
const interdit=(S,t)=>{const d=S?.x?.defi;return!!d&&!d.f&&!!DEFIS[d.id]?.ok&&!DEFIS[d.id].ok(t)};

// ---------- chaque mois, après le calcul. r.msg reçoit [titre, texte, prime]
function suiteMois(S,r,rnd){
  const x=ext(S),don=(e,t,d,m=0)=>{x.et+=e;x.nm+=e;if(m)S.caisse+=m;r.msg.push([t,d+(e?` ${plur(e,TXT[353])}.`:''),m,t!==TR(354)?1:0])};
  // missions
  for(const m of [...x.mis]){const D=MISSIONS[m.t];if(!D){x.mis.splice(x.mis.indexOf(m),1);continue}
    m.fait=Math.round(D.fait(S,r,m));m.n--;
    if(m.fait>=m.but){x.mis.splice(x.mis.indexOf(m),1);x.ok=(x.ok||0)+1;don(m.e+(tal(S,'etoile')?1:0),TR(355),D.nom(m)+'.',m.m)}
    else if(m.n<1){x.mis.splice(x.mis.indexOf(m),1);r.msg.push([TR(356),D.nom(m)+'.',0])}}
  // album
  for(const y of lignesOk(S,r)){const l=ligne(S,y.k);for(const c of[l.c,l.o]){const p=VILLES[c][6];if(!x.pays.includes(p))x.pays.push(p)}
    const L=LIEUX().find(z=>z.c===l.c);if(L&&!x.lieux.includes(l.c)){x.lieux.push(l.c);don(1,TR(354),nomV(l.c)+'. '+L.t+'.')}}
  for(const a of S.avions)if(a.l&&!x.mod.includes(a.t))x.mod.push(a.t);
  for(const[k,n]of[['pays',TR(357)],['mod',TR(358)]])for(const[q,e]of PALIERS[k])if(x[k].length>=q&&!x.pal.includes(k+q)){x.pal.push(k+q);don(e,TR(354),q+' '+n+'.')}
  // filiales : leur santé évolue
  for(const k in x.fil){const f=x.fil[k],v=k==='jets'?.16:k==='hotel'?.12:.09;f.f=Math.round(Math.max(.35,Math.min(1.6,f.f+(1-f.f)*.06+(rnd()-.5)*2*v))*1e3)/1e3}
  for(const y of [...x.al])if(--y.n<1){x.al.splice(x.al.indexOf(y),1);r.msg.push([TR(359),TR(360,COMPAGNIES[y.c]?.[0]||TR(361)),0])}
  const ce=enCours(S);if(ce&&--x.ch2[ce]===0)don(CHANTIERS[ce].e,TR(362),CHANTIERS[ce].nom+'. '+CHANTIERS[ce].txt);
  // objectif de l'année
  if(x.an){x.an.fait+=r.pax;if(--x.an.n<1){const[n,e,q]=ETAN[x.an.i];if(x.an.fait>=x.an.but)don(e,TR(363),TR(364,nbF(x.an.fait)),Math.round(S.hist.slice(-12).reduce((a,h)=>a+h.rec,0)*q/12/1e5)*1e5);else{if(x.an.i)rep(S,-4*x.an.i);r.msg.push([TR(365),TR(366,nbF(x.an.fait),nbF(x.an.but),x.an.i?` ${TR(367,4*x.an.i)}`:''),0])}x.an=null}}
  carriereMois(S,r);
  // impôt sur les bénéfices, chaque mois de janvier
  x.ben+=r.net;
  if(S.mois%12===11){const t=Math.round(Math.max(0,x.ben)*tauxImpot(S)/1e4)*1e4;if(t){S.caisse-=t;r.msg.push([TR(368),TR(369,Math.round(tauxImpot(S)*100),eurF(t)),0])}x.ben=Math.min(0,x.ben)}
  // fin de crise
  if(x.cr){const C=CRISES[x.cr.id];if(++x.cr.i>=C.ph.length){if(x.cr.o===2)S.fx.push({k:'tous',m:1.25,n:9});don(4,TR(370),TR(371,C.nom));x.crok++;x.cr=null}}
  // défi
  const d=x.defi;if(d?.id==='jour'){if(!d.f&&S.mois+1>=DUREEJ){d.f=S.mois+1;d.s=Math.round(valeur(S));don(3,TR(372),TR(373,eurF(d.s)))}}
  else if(d&&!d.f){const D=DEFIS[d.id],v=D.val(S);if(v>=D.but){const j=S.mois+1,i=D.ds.findIndex(q=>j<=q);d.f=j;d.m=i;don([10,6,3][i]??1,TR(374),TR(375,D.nom,j,i>=0?TR(376,MEDAILLES[i]):'.'))}}
}
// Avant le mois suivant : nouvelles missions, crises, objectif annuel
function suiteTirage(S,rnd){
  const x=ext(S);remplirMissions(S,rnd);
  if(x.cr){const C=CRISES[x.cr.id];S.fx.push({k:C.k,m:doux(C.ph[x.cr.i],garde(S,C.k,x.cr.q)),n:1});S.info={t:C.nom,d:TR(377,x.cr.i+1,C.ph.length,({fuel:TR(378),tous:TR(379),rot:TR(380)})[C.k],C.k==='fuel'?'+':'−',Math.abs(Math.round((S.fx.at(-1).m-1)*100))),bon:0}}
  if(S.mois%12===0&&S.mois>=12&&!x.an){S.choix=null;creerAnnee(S)}
  else if(!x.cr&&!S.choix&&S.mois>=(S.mode==='extreme'?10:20)&&S.mois-x.dc>({extreme:12,expert:17,detente:24}[S.mode]||20)&&rnd()<.08)creerCrise(S,rnd);
}
function choisirSuite(S,i){
  const x=ext(S),c=S.choix;
  if(c.id==='annee'){x.an={i,but:c.b[i],fait:0,n:12};return TR(381,nbF(c.b[i]))}
  const R=REPONSES[i],C=CRISES[c.c];S.caisse-=Math.round(c.m*R[2]);x.cr={id:c.c,i:0,o:i,q:R[3]};x.dc=S.mois;
  S.fx.push({k:C.k,m:doux(C.ph[0],garde(S,C.k,R[3])),n:1});return R[1];
}

// ================= pourquoi on perd de l'argent : chaque cause est chiffrée en rejouant le mois sans elle
const mtP=x=>{const a=Math.abs(x);return(DROITE?'\u2066':'')+(x<0?'−':'')+(a>=999500?TR(435,(a/1e6).toLocaleString(LOC,{maximumFractionDigits:1})):TR(436,Math.round(a/1e3).toLocaleString(LOC)))+(DROITE?'\u2069':'')};
function reglage(S,l){ // meilleur couple prix et nombre de vols, avec les avions en place
  const ref=prixRef(dist(l.o,l.c)),x={...l},b={net:calculLigne(S,x).net,prix:l.prix,f:l.f},Q=Object.create(S),part=80/Math.max(1,actives(S).length); // un prix plus haut use la réputation
  for(let f=.2;f<1.01;f+=.1)for(let r=.6;r<=1.9;r+=.05){x.f=Math.round(f*20)/20;x.prix=Math.round(ref*r);Q.rep=Math.max(8,Math.min(97,S.rep-part*Math.max(0,x.prix-l.prix)/ref));const n=calculLigne(Q,x).net;if(n>b.net){b.net=n;b.prix=x.prix;b.f=x.f}}
  return b;
}
function mieux(l,b,ref,rot){const C=[],cinq=x=>Math.round(x/5)*5;
  if(b.prix<l.prix*.95)C.push(TR(972,l.prix,ref,cinq(b.prix)));
  else if(b.prix>l.prix*1.05)C.push(TR(973,l.prix,cinq(b.prix)));
  if(b.f<l.f-.08)C.push(TR(974,Math.max(1,Math.round(rot*b.f/l.f))));
  return C.join(' ');
}
function causeL(S,l){ // pourquoi cette ligne perd, et quoi faire
  const r=calculLigne(S,l),mur={...l,age:Math.max(3,l.age)},n3=calculLigne(S,mur).net;
  if(l.age<2&&n3>=0)return TR(971);
  const b=reglage(S,mur),ref=prixRef(r.d),T=Object.create(S);T.avions=S.avions.filter(x=>x.l!==l.k);
  const m=meilleurs(T,mur,1)[0],autre=m&&m.net>Math.max(0,b.net*1.5)&&!avionsDe(S,l.k).every(x=>x.t===m.t);
  if(b.net>0&&!(autre&&b.f<.45)){const t=mieux(l,b,ref,r.rot);if(t)return t}
  if(autre)return TR(975,AVIONS[m.t].nom,mtP(m.net));
  if(S.fx.length&&reglage(Object.assign(Object.create(S),{fx:[]}),mur).net>0)return TR(1011);
  return TR(976);
}
function diagnostic(S,p=calculMois(S)){
  const C=[],petits=[],seuil=Math.max(2e4,Math.abs(p.net)*.06),aj=(v,t,d,a,k,b)=>{if(v>0)(v>seuil?C:petits).push({v,t,d,a,k,b})},sans=o=>calculMois(Object.assign(Object.create(S),o)).net-p.net;
  if(!p.pax){C.push({v:-p.net,t:TR(977),d:TR(978),a:'onglet',k:'lignes',b:TR(979)});return C}
  p.lignes.filter(r=>r.places&&r.net<0&&ligne(S,r.k)).sort((x,y)=>x.net-y.net).slice(0,4).forEach(r=>{const l=ligne(S,r.k);aj(-r.net,TR(980,nomL(l),mtP(-r.net)),causeL(S,l),'ligne',r.k,TR(512))});
  p.lignes.filter(r=>r.places&&r.net>=0&&ligne(S,r.k)).sort((x,y)=>y.places-x.places).slice(0,8).forEach(r=>{const l=ligne(S,r.k),b=reglage(S,l),t=b.net-r.net>seuil?mieux(l,b,prixRef(r.d),r.rot):'';if(t)aj(b.net-r.net,TR(1012,nomL(l),mtP(b.net-r.net)),t,'ligne',r.k,TR(512))});
  const sol=S.avions.filter(x=>!x.l&&!x.vs&&!x.achat).reduce((x,y)=>x+AVIONS[y.t].l,0)*B.loyer(S);
  aj(sol,TR(981),TR(982,mtP(sol)),'onglet','flotte',TR(983));
  const fx=S.fx.length?sans({fx:[]}):0;
  if(S.x?.cr)aj(fx,CRISES[S.x.cr.id].nom,TR(984,mtP(fx)));
  else aj(fx,TR(985),TR(986,mtP(fx)));
  const ke=S.fuel>1.04?sans({fuel:1}):0;aj(ke,TR(987),TR(988,Math.round((S.fuel-1)*100),mtP(ke)));
  let an=0;for(let i=0;i<12;i++)an+=calculMois(Object.assign(Object.create(S),{fx:[],mois:S.mois+i})).net/12;
  aj(an-p.net-fx,TR(989),TR(990,mtP(an)));
  const li=p.lignes.reduce((x,r)=>x+r.net,0),fg=p.siege+p.adm+p.part+p.inter;
  if(li>0)aj(fg-li,TR(991),TR(992,mtP(li),mtP(fg)),'dest','',TR(517));
  aj(p.inter,TR(993),TR(994,mtP(p.inter)),'onglet','banque',TR(995));
  return(C.length?C:petits).sort((x,y)=>y.v-x.v).slice(0,C.length?4:1);
}

// ================= prévenir avant : ce qu'une ligne ou un avion changerait, en moyenne sur un an, une fois la ligne connue
const prudent=g=>g>0?g*.75:g; // concurrence, révisions et imprévus rognent environ un quart du bénéfice théorique (mesuré par simulation)
const mures=L=>L.map(l=>({...l,age:Math.max(3,l.age)}));
function moyenne(S,lignes,avions,n=12,deja,garde){let t=0;for(let i=0;i<12;i+=12/n){const r=calculMois(Object.assign(Object.create(S),{lignes,avions,fx:[],mois:S.mois+i}),undefined,deja?.[i]);if(garde)garde[i]=r.lignes;t+=r.net/n}return t}
function projet(S,o,c,rapide,M={}){ // meilleur avion pour une ligne pas encore ouverte
  const ref=prixRef(dist(o,c)),l={...nouvelleLigne(o,c),age:3},m0=M.m??=mures(S.lignes),L=[...m0,l],T=Object.assign(Object.create(S),{fx:[],lignes:L,caisse:S.caisse-REGLES.ouverture});
  const X=[...S.avions.filter(x=>!x.l&&!x.vs&&peut(x.t,o,c)).slice(0,3).map(x=>({x,t:x.t})),...meilleurs(T,l,rapide?2:4).map(m=>({t:m.t}))];if(!X.length)return null;
  // ouvrir une ligne ne change que les lignes du même hub : les autres comptes sont gardés
  if(!M.g){M.g={};M.b=moyenne(S,m0,S.avions,4,null,M.g)}const base=M.b,D={};for(const i in M.g)D[i]=M.g[i].map((r,k)=>m0[k].o===o?null:r);let b=null;
  for(const q of X){const av=q.x?S.avions.map(y=>y===q.x?{...y,l:l.k}:y):[...S.avions,{t:q.t,l:l.k,cab:'S',age:0,u:0}];
    for(const r of[1,1.1,1.2]){l.prix=Math.round(ref*r);const g=moyenne(S,L,av,4,D)-base;if(!b||g>b.net+Math.abs(b.net)*(r>1?.05:0))b={t:q.t,x:q.x,net:g,prix:l.prix}}}
  b.net=prudent(b.net);return b;
}
const memI={};
function idees(S,o){ // les trois lignes les plus rentables à ouvrir depuis un hub
  const cl=[S.pid,S.nom,o,S.mois,S.lignes.map(l=>l.k),S.avions.length,Math.round(S.caisse/2e5)].join();if(memI.cl===cl)return memI.v;
  const pr=new Set(S.lignes.map(l=>l.o+l.c)),pris=c=>pr.has(o+c)||pr.has(c+o),M={};
  const V=Object.keys(VILLES).filter(c=>c!==o&&!S.hubs.includes(c)&&!pris(c)).map(c=>[c,dist(o,c)]).filter(x=>x[1]>300&&x[1]<6500).map(([c,d])=>[c,potentiel(S,o,c)*Math.min(prixRef(d),260)]).sort((a,b)=>b[1]-a[1]).slice(0,10)
    .map(([c])=>[c,meilleurs(S,{...nouvelleLigne(o,c),age:3},1)[0]?.net||0]).sort((a,b)=>b[1]-a[1]).slice(0,5);
  memI.cl=cl;return memI.v=V.map(([c])=>({c,...projet(S,o,c,1,M)})).filter(x=>x.net>0).sort((a,b)=>b.net-a.net).slice(0,3);
}
function apports(S,x,L,M){ // idem pour plusieurs lignes : seuls la ligne, les ventes et le siège bougent
  const sans=Object.assign(Object.create(S),{fx:[],avions:S.avions.filter(y=>y!==x)}),G=L.map(()=>0);
  for(let i=0;i<12;i+=3){sans.mois=S.mois+i;const b=M&&!S.avions.includes(x)?M[i]??=calculMois(sans):calculMois(sans),e=b.rec+b.fret,adm=q=>q*.16*(1-Math.exp(-q/8.5e7));
    L.forEach((l0,k)=>{const l={...l0,age:Math.max(3,l0.age)},T=Object.create(sans);T.avions=[...sans.avions,{...x,l:l.k}];const u=calculLigne(sans,l),v=calculLigne(T,l);
      G[k]+=(v.net-u.net-(adm(e+v.rec+v.fret-u.rec-u.fret)-adm(e))-(siege(T)-siege(sans)))/4})}
  return G.map(prudent);
}
function faillite(S){ // mois où le découvert autorisé serait dépassé si rien ne change
  let c=S.caisse;for(let i=0;i<12;i++){c+=calculMois(Object.assign(Object.create(S),{mois:S.mois+i,fx:S.fx.filter(e=>e.n>i)})).net;if(c<REGLES.decouvert)return S.mois+i}return-1;
}
// La faillite tient au découvert : dès que la caisse repasse au-dessus de la limite (emprunt, avion vendu, prime), la partie reprend
const leverFin=S=>{if(S.fin&&S.caisse>=REGLES.decouvert){S.fin=false;remplirMissions(S)}};
// Après une faillite : la banque propose un plan de sauvetage, une seule fois par compagnie et jamais pendant un défi
const enDefi=S=>!!S.x?.defi&&!S.x.defi.f,peutSauver=S=>!!S.fin&&S.mode!=='extreme'&&!S.x?.sauv&&!enDefi(S);
function sauver(S){
  if(!peutSauver(S))return null;const x=ext(S),n0=S.lignes.length,a0=S.avions.length;
  x.sauv=S.mois||1;x.cr=null;S.choix=null;
  for(const l of S.lignes)l.prix=prixConseil(S,l);
  const perd=new Set(S.lignes.filter(l=>calculLigne(S,l).net<=0).map(l=>l.k));
  S.lignes=S.lignes.filter(l=>!perd.has(l.k));perd.forEach(k=>delete S.conc[k]);
  S.avions=S.avions.filter(y=>y.achat||y.vs||(y.l&&!perd.has(y.l)));S.avions.forEach(y=>{if(perd.has(y.l))y.l=null});
  S.dette=Math.round(S.dette/2);S.caisse=Math.max(5e6,S.caisse);S.rep=Math.max(5,S.rep-15);S.fin=false;
  if(x.dir?.length&&calculMois(S).net<0)x.dir=[];
  return{lignes:n0-S.lignes.length,avions:a0-S.avions.length};
}
// calculs longs : une seule lecture de la flotte pour tout le calcul
reglage=bloc(reglage);causeL=bloc(causeL);diagnostic=bloc(diagnostic);moyenne=bloc(moyenne);projet=bloc(projet);idees=bloc(idees);apports=bloc(apports);faillite=bloc(faillite);
