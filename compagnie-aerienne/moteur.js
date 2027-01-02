// Règles du jeu, sans lien avec la page. Pour rééquilibrer, modifier les tableaux.
const REGIONS={EU:TR(43),AF:TR(44),AS:TR(45),AM:TR(46),OC:TR(47)};
// Prévisions IATA de décembre 2026 pour 2027 : kérosène à 162 $ le baril (127 kg), soit environ 1,10 € le kg ;
// carburant 34 % des coûts ; avions remplis à 83,5 % ; aller-retour moyen 499 $ ; marge nette du secteur autour de 1 %.
const KEROSENE=1.1;
const MODES={
  detente:{nom:TR(48),caisse:10e6,dem:1.12,txt:TR(49)},
  normal:{nom:TR(50),caisse:5e6,dem:.9,txt:TR(51)},
  expert:{nom:TR(52),caisse:3.5e6,dem:.79,txt:TR(53)},
  extreme:{nom:TR(1230),caisse:3e6,dem:.72,txt:TR(1231)}
};
const CABINES={
  D:{nom:TR(54),s:1.14,rec:1,gene:.06,serv:0,txt:TR(55)},
  S:{nom:TR(56),s:1,rec:1,gene:0,serv:0,txt:TR(57)},
  A:{nom:TR(58),s:.78,rec:1.2,gene:-.03,serv:9,txt:TR(59)}
};
const SERVICES={
  eco:{nom:TR(60),cout:4,rep:-14,gene:.03,txt:TR(61)},
  std:{nom:TR(62),cout:9,rep:0,gene:0,txt:TR(63)},
  plus:{nom:TR(64),cout:20,rep:16,gene:-.05,txt:TR(65)}
};
const AMELIOS={
  tarif:{nom:TR(66),prix:2e6,txt:TR(67)},
  appli:{nom:TR(68),prix:4e6,txt:TR(69)},
  eco:{nom:TR(70),prix:5e6,txt:TR(71)},
  fidel:{nom:TR(72),prix:6e6,txt:TR(73)},
  couv:{nom:TR(74),prix:7e6,txt:TR(75)},
  salon:{nom:TR(76),prix:8e6,txt:TR(77)},
  sol:{nom:TR(78),prix:9e6,txt:TR(79)},
  ops:{nom:TR(80),prix:10e6,txt:TR(81)},
  fret:{nom:TR(82),prix:12e6,txt:TR(83)},
  ecole:{nom:TR(84),prix:14e6,txt:TR(85)},
  corr:{nom:TR(86),prix:16e6,txt:TR(87)},
  bio:{nom:TR(88),prix:20e6,txt:TR(89)}
};
const RANGS=[[TR(90),0],[TR(91),2e4],[TR(92),8e4],[TR(93),2e5],[TR(94),5e5],[TR(95),1e6],[TR(96),5e6]];
const REGLES={decouvert:-3e6,ouverture:150e3,occasion:85,neuf:130,revente:.75,depot:3,heures:390,revision:1.5,taux:.007,hub:12e6};
const MOIS=['janvier',TR(97),'mars','avril','mai','juin','juillet',TR(98),'septembre','octobre','novembre',TR(99)];
const SAISON={base:[.82,.84,.95,1,1.02,1.1,1.25,1.25,1.02,.98,.85,1.02],h:[1.25,1.2,1.1,1,.88,.82,.92,.92,.86,1,1.15,1.28]};

const nomV=c=>LANGUE==='fr'?VILLES[c][0]:VILLES_EN[c]||VILLES[c][0], nomL=l=>nomV(l.o)+' – '+nomV(l.c), cle=(o,c)=>o+'-'+c;
const nomMois=(m,an)=>LANGUE==='fr'?MOIS[m%12]+(an?' '+(2027+Math.floor(m/12)):''):new Date(2027+Math.floor(m/12),m%12,1).toLocaleDateString(LOC,an?{month:'long',year:'numeric'}:{month:'long'});
const memD=new Map(),memAt=new Map();
function dist(a,b){const k=a+b;let d=memD.get(k);if(d===undefined){d=dist0(a,b);if(memD.size>6e4)memD.clear();memD.set(k,d)}return d}
function dist0(a,b){
  const R=Math.PI/180,[,la,lo]=VILLES[a],[,lb,lp]=VILLES[b];
  return Math.round(12742*Math.asin(Math.sqrt(Math.sin((lb-la)*R/2)**2+Math.cos(la*R)*Math.cos(lb*R)*Math.sin((lp-lo)*R/2)**2)));
}
const hubInfo=c=>{const t=VILLES[c][3];return{dem:t<1?1.6+3.3*t:4.4+.5*t,taxe:.72+.055*t,siege:.55+.07*t}};
// Piste nécessaire : elle s'allonge avec l'altitude. Les réacteurs demandent une piste revêtue.
const besoinPiste=(t,c)=>Math.round(AVIONS[t].p*(1+VILLES[c][7].alt*.00012)/10)*10;
const posable=(t,c)=>{const i=VILLES[c][7],l=i.piste||1200;return besoinPiste(t,c)*.93<=l&&(i.rev||!i.piste||'hHmn'.includes(AVIONS[t].k))};
const peut=(t,o,c)=>AVIONS[t].r>=dist(o,c)&&posable(t,o)&&posable(t,c);
const prixRef=d=>Math.round(48+.062*Math.min(d,3000)+.055*Math.max(0,d-3000));
const duree=(d,t)=>d/AVIONS[t].v+.5;
const a=(S,k)=>!!S&&S.amel.includes(k);
const rotations=(d,t,S)=>Math.min(260,Math.floor(REGLES.heures/(2*duree(d,t)+2*AVIONS[t].e*(a(S,'sol')?.75:1))));
// Pendant un calcul (bloc), rien ne change dans la compagnie : les avions sont rangés par ligne une seule fois. Hors d'un calcul, on relit tout.
let profC=0,rangC=null;const RIEN=[],memK=new WeakMap();
const bloc=f=>function(...A){if(!profC)rangC=new WeakMap();profC++;try{return f(...A)}finally{if(!--profC)rangC=null}};
const parLigne=T=>{let m=rangC.get(T);if(!m){m=new Map();for(const x of T)if(x.l){const q=m.get(x.l);q?q.push(x):m.set(x.l,[x])}rangC.set(T,m)}return m};
const avionsDe=(S,k)=>rangC?parLigne(S.avions).get(k)||RIEN:S.avions.filter(x=>x.l===k), parK=(L,k)=>{let m=memK.get(L);if(!m||m.n!==L.length){m={n:L.length,K:new Map()};for(let i=L.length-1;i>=0;i--)m.K.set(L[i].k,i);memK.set(L,m)}const x=L[m.K.get(k)];return x&&x.k===k?x:L.find(l=>l.k===k)}, ligne=(S,k)=>parK(S.lignes,k);
const saison=(c,m)=>{const t=VILLES[c][4];return t==='h'?SAISON.h[m%12]:1+(SAISON.base[m%12]-1)*(t==='s'?1.6:.6)};
const effet=(S,k,c)=>S.fx.reduce((x,e)=>e.k===k&&(!e.c||e.c===c)?x*e.m:x,1);
const fiab=x=>1-Math.min(.25,Math.max(0,x.u-24)*.006);
const sieges=x=>Math.round(AVIONS[x.t].s*CABINES[x.cab].s);
const rang=S=>{const p=Math.max(0,...S.hist.map(h=>h.pax));let r=0;RANGS.forEach((x,i)=>{if(p>=x[1])r=i});return r};
const nbLignes=(S,o)=>{if(!rangC)return S.lignes.filter(l=>l.o===o&&avionsDe(S,l.k).length).length;const m=parLigne(S.avions);let c=m.act;if(c?.L!==S.lignes){c=m.act={L:S.lignes,n:{}};for(const l of S.lignes)if(m.has(l.k))c.n[l.o]=(c.n[l.o]||0)+1}return c.n[o]||0};
const reseau=(S,o)=>Math.min(.3,Math.max(0,nbLignes(S,o)-1)*.015)*(a(S,'corr')?2:1);
// Marché réel : une ligne que des compagnies exploitent vraiment attire plus de monde qu'une ligne que personne n'ouvre
const attrait=(o,c)=>{const k=o+c;let v=memAt.get(k);if(v===undefined){v=desservie(o,c)?1+.07*Math.min(5,presentes(o,c).length):.85;memAt.set(k,v)}return v};
function potentiel(S,o,c){               // clients intéressés au prix du marché ce mois-ci
  const d=dist(o,c), f=d<350?.5:d<2500?1:Math.max(.3,1-(d-2500)/10000);
  return 310*attrait(o,c)*MODES[S.mode].dem*hubInfo(o).dem*VILLES[c][3]*f*saison(c,S.mois)*effet(S,'dem',c)*(evenements(S.mois)[c]?.x||1)*effet(S,'reg',VILLES[c][5])*effet(S,'tous')
    *(1+reseau(S,o))*(a(S,'appli')?1.04:1)*(a(S,'fidel')?1.06:1)*(a(S,'bio')?1.03:1);
}
const appetit=r=>2/(1+Math.exp(2.3*(r-1)));
// Part de marché laissée par les vraies compagnies de la ligne, puis par celle qui renforce ses vols
// Une ligne dont on ne parle plus attire moins de monde après deux ans : la publicité la relance
const usure=l=>1-Math.min(.2,Math.max(0,l.age-24)*.007);
const partConc=(S,l,r)=>{const c=S.conc[l.k],n=Math.min(4,presentes(l.o,l.c).filter(x=>!estAl(S,x)).length);return(1-n*.075/(1+Math.exp(6*(1-r)))*1.6)*(c?1-.4/(1+Math.exp(6*(c.p-r))):1)};
function calculLigne(S,l,alea=1,pot){ // pot : clients déjà comptés, quand seul le prix change
  const d=dist(l.o,l.c),av=avionsDe(S,l.k),H=hubInfo(l.o),sv=SERVICES[S.service],cf=confort(S,d);
  let places=0,carb=0,vol=0,aero=0,loyer=0,rot=0,gene=0,qual=0,sup=0,fret=0;
  let ann=effet(S,'rot'); if(ann<1&&a(S,'ops')) ann=1-(1-ann)/2; if(ann<1) ann=1-(1-ann)*(1-.1*nivB(S,'tour'));
  let ef=effet(S,'fuel'); if(ef>1&&a(S,'couv')) ef=1+(ef-1)/2;
  for(const x of av){
    const t=AVIONS[x.t],cb=CABINES[x.cab],n=Math.floor(rotations(d,x.t,S)*ann*fiab(x)*l.f*B.rot(S)),p=n*2*sieges(x);
    rot+=n;places+=p;carb+=n*2*d*t.f*KEROSENE*prixK(S)*ef*(a(S,'eco')?.93:1)*B.fuel(S)*EE.carb(S,x.t);
    vol+=n*2*duree(d,x.t)*t.h*(1+x.age/500)*(a(S,'ecole')?.92:1)*B.vol(S);
    aero+=n*2*t.s*6*H.taxe*effet(S,'taxe')*EE.taxe(S)*(fini(S,'terminal')?.8:1)*(1-.04*nivH(S,l.o,'term'))*(1-.02*effR(S,'bruit')); if(!x.achat)loyer+=t.l*B.loyer(S);
    gene+=p*cb.gene;qual+=p*(t.rec*cb.rec+(x.cab==='A'?(VILLES[l.c][4]==='a'?.1:0)+(d>3000?.08:0):0));sup+=p*cb.serv;
    if(a(S,'fret')&&d>1500)fret+=n*2*t.s*d*.0035*(1+.05*effR(S,'soute'));
  }
  const r=l.prix/prixRef(d),perc=r+(places?gene/places:0)+sv.gene+EE.gene(S)-cf.v/prixRef(d);
  const dem=(pot??potentiel(S,l.o,l.c))*([.7,.85][l.age]??1)*(.75+S.rep/200)*appetit(perc)*partConc(S,l,r)*(l.pub>0?1.22:1)*usure(l)*B.dem(S,l,d)*alea;
  const pax=Math.round(Math.min(dem,places*.97)),rec=places?pax*l.prix*qual/places:0,serv=places?pax*(sv.cout+cf.c+sup/places):0;
  return {k:l.k,d,places,pax,rot,dem,taux:places?pax/places:0,rec,fret,carb,vol,aero,serv,loyer,net:rec+fret-carb-vol-aero-serv-loyer};
}
function prixConseil(S,l){
  const ref=prixRef(dist(l.o,l.c)),v=l.prix,pot=potentiel(S,l.o,l.c);let b=v,m=-1e12;
  for(let r=.5;r<=2;r+=.02){l.prix=Math.round(ref*r);const n=calculLigne(S,l,1,pot).net;if(n>m){m=n;b=l.prix}}
  l.prix=v;return b;
}
const siege=S=>{const n=S.avions.length;return Math.round((150e3+60e3*n+11e3*n*Math.min(n,34))*hubInfo(S.hub).siege+(S.hubs.length-1)*300e3)+salaires(S)};
const LIGNES_COUTS=['carb','vol','aero','serv','loyer'];
function calculMois(S,alea=()=>1,deja){ // deja : lignes dont le compte est déjà connu et ne change pas
  const L=S.lignes.map((l,i)=>deja?.[i]||calculLigne(S,l,alea())),som=k=>L.reduce((x,l)=>x+l[k],0);
  const r={m:S.mois,lignes:L};for(const k of ['pax','places','rec','fret',...LIGNES_COUTS])r[k]=som(k);
  r.loyer+=S.avions.filter(x=>!x.l&&!x.achat).reduce((x,y)=>x+AVIONS[y.t].l,0)*B.loyer(S);
  r.adm=Math.round((r.rec+r.fret)*(.16*(1-Math.exp(-(r.rec+r.fret)/8.5e7))));
  r.fil=aide(S)+gainB(S)+gainH(S)+gainFr(S);r.part0=coutI(S,r.rec);if(S.x)for(const k in S.x.fil)r.fil+=gainF(S,k);r.part=partAl(S,r)+r.part0;delete r.part0;
  r.siege=siege(S);r.inter=S.dette*REGLES.taux;
  r.revis=S.revauto?S.avions.filter(x=>x.u>=30).reduce((x,y)=>x+AVIONS[y.t].l*REGLES.revision,0):0;
  r.net=Math.round(r.rec+r.fret+r.fil-r.part-r.adm-r.carb-r.vol-r.aero-r.serv-r.loyer-r.siege-r.inter-r.revis);return r;
}
const cote=x=>AVIONS[x.t].l*REGLES.neuf*.9*(1-Math.min(.85,x.age/300));
const valeur=S=>S.caisse-S.dette+S.avions.filter(x=>x.achat).reduce((s,x)=>s+cote(x),0)+Object.keys(S.x?.fil||{}).reduce((s,k)=>s+venteF(S,k),0);
const plafond=S=>{const h=S.hist.slice(-3);return Math.round(((S.x?.cr?Math.max(5e6,(S.der?.rec||0)*1.2):0)+5e6+Math.max(0,h.reduce((x,y)=>x+y.net,0)/Math.max(1,h.length))*10)/1e6)*1e6};
function nouvellePartie(o){
  return {v:2,nom:o.nom,hub:o.hub,hubs:[o.hub],teinte:o.teinte|0,teinte2:o.teinte2|0,motif:o.motif|0,liv:o.liv|0,mode:o.mode||'normal',mois:0,caisse:MODES[o.mode||'normal'].caisse,dette:0,rep:50,fuel:1,
    fx:[],conc:{},info:null,choix:null,contrat:null,lignes:[],avions:[],hist:[],der:null,obj:[],amel:[],service:'std',revauto:true,journal:[],n:1,fin:false,x:X0()};
}
const nouvelAvion=(S,t,mode)=>({id:S.n++,t,l:null,cab:'S',age:mode==='occ'?96:0,u:0,achat:mode!=='loc',neuf:true,paye:AVIONS[t].l*({loc:B.depot(S),occ:REGLES.occasion,neuf:REGLES.neuf})[mode]});
const nouvelleLigne=(o,c)=>({k:cle(o,c),o,c,prix:prixRef(dist(o,c)),age:0,f:1,pub:0,tot:0});

const net=S=>S.der?S.der.lignes:[], actives=S=>{const P=new Set(S.avions.map(x=>x.l));return S.lignes.filter(l=>P.has(l.k))};
const OBJECTIFS=[
  ['gain',TR(100),S=>S.hist.some(h=>h.net>0),4e5],
  ['l3',TR(101),S=>actives(S).length>=3,4e5],
  ['p50',TR(102),S=>S.hist.some(h=>h.pax>=5e4),6e5],
  ['achat',TR(103),S=>S.avions.some(x=>x.achat),6e5],
  ['long',TR(104),S=>net(S).some(x=>x.net>0&&x.d>5000),6e5],
  ['serie',TR(105),S=>S.hist.length>=6&&S.hist.slice(-6).every(h=>h.net>0),8e5],
  ['am1',TR(106),S=>S.amel.length>=1,5e5],
  ['rep75',TR(107),S=>S.rep>=75,1e6],
  ['c20',TR(108),S=>S.caisse>=30e6,1e6],
  ['a10',TR(109),S=>S.avions.length>=10,1e6],
  ['reg3',TR(110),S=>new Set(actives(S).map(l=>VILLES[l.c][5])).size>=3,1e6],
  ['hub2',TR(111),S=>S.hubs.length>=2,15e5],
  ['fam',TR(112),S=>new Set(S.avions.map(x=>x.t)).size>=5,1e6],
  ['contrat',TR(113),S=>!!S.ctok,1e6],
  ['m5',TR(114),S=>S.hist.some(h=>h.net>=5e6),2e6],
  ['l15',TR(115),S=>actives(S).length>=15,2e6],
  ['p200',TR(116),S=>S.hist.some(h=>h.pax>=2e5),2e6],
  ['c100',TR(117),S=>S.caisse>=100e6,3e6],
  ['cl100',TR(118),S=>place(S)<=100,5e6],
  ['reg5',TR(119),S=>new Set(actives(S).map(l=>VILLES[l.c][5])).size>=5,3e6],
  ['tour',TR(120),S=>net(S).some(x=>x.places&&x.d>12000),2e6],
  ['am12',TR(121),S=>S.amel.length>=12,5e6],
  ['cl50',TR(122),S=>place(S)<=50,20e6],
  ['cl10',TR(123),S=>place(S)<=10,80e6],
  ['cl1',TR(124),S=>place(S)===1,200e6],
  ['p1m',TR(125),S=>S.hist.some(h=>h.pax>=1e6),15e6]
];
const paxDer=S=>S.hist.at(-1)?.pax||0, parAn=S=>S.hist.slice(-12).reduce((x,h)=>x+h.pax,0), place=S=>{const p=parAn(S);return CLASSEMENT.filter((c,i)=>mR(S,c,i)*1e6>=p).length+1};

// Actualités : [condition, effet qui renvoie [titre, texte, bonne nouvelle ?]]
const hiver=S=>[11,0,1].includes(S.mois%12), ete=S=>[5,6,7].includes(S.mois%12);
const ACTUS=[
  [()=>1,S=>{S.fx.push({k:'fuel',m:1.25,n:2});return[TR(126),TR(127),0]}],
  [()=>1,S=>{S.fx.push({k:'fuel',m:.82,n:2});return[TR(128),TR(129),1]}],
  [()=>1,S=>{S.fx.push({k:'rot',m:.85,n:1});return[TR(130),TR(131),0]}],
  [S=>hiver(S)&&VILLES[S.hub][1]>40,S=>{S.fx.push({k:'rot',m:.88,n:1});return[TR(132),TR(133),0]}],
  [()=>1,S=>{S.fx.push({k:'rot',m:.9,n:1});return[TR(134),TR(135),0]}],
  [()=>1,S=>{S.rep=Math.min(100,S.rep+8);return[TR(136),TR(137),1]}],
  [()=>1,S=>{S.rep=Math.max(0,S.rep-6);return[TR(138),TR(139),0]}],
  [()=>1,(S,t)=>{const r=t(Object.keys(REGIONS));S.fx.push({k:'reg',c:r,m:1.2,n:3});return[TR(140,REGIONS[r]),TR(141),1]}],
  [()=>1,(S,t)=>{const r=t(Object.keys(REGIONS));S.fx.push({k:'reg',c:r,m:.82,n:2});return[TR(142,REGIONS[r]),TR(143),0]}],
  [()=>1,S=>{S.fx.push({k:'taxe',m:1.2,n:4});return[TR(144),TR(145),0]}],
  [()=>1,S=>{S.fx.push({k:'taxe',m:.85,n:4});return[TR(146),TR(147),1]}],
  [ete,S=>{S.fx.push({k:'tous',m:1.12,n:2});return[TR(148),TR(149),1]}],
  [()=>1,S=>{S.fx.push({k:'tous',m:.9,n:2});return[TR(150),TR(151),0]}],
  [()=>1,S=>{S.fx.push({k:'tous',m:1.1,n:1});return[TR(152),TR(153),1]}]
];
// Décisions : titre, texte, options [bouton, conséquence affichée, effet]. m = montant proportionnel à la taille.
const rep=(S,n)=>S.rep=Math.max(0,Math.min(100,S.rep+n));
const DECISIONS={
  salaire:[TR(154),TR(155),[[TR(156),TR(157),(S,m)=>{S.caisse-=m;rep(S,5)}],[TR(158),TR(159),S=>{S.fx.push({k:'rot',m:.9,n:1});rep(S,-4)}]]],
  sport:[TR(160),TR(161),[[TR(162),TR(163),(S,m)=>{S.caisse-=m;S.fx.push({k:'tous',m:1.06,n:5})}],[TR(164),TR(165),()=>{}]]],
  film:[TR(166),TR(167),[[TR(168),TR(169),(S,m)=>{S.caisse+=m;S.fx.push({k:'rot',m:.95,n:1})}],[TR(158),TR(170),S=>rep(S,1)]]],
  bagage:[TR(171),TR(172),[[TR(173),TR(174),(S,m)=>{S.caisse-=m;rep(S,4)}],[TR(175),TR(176),S=>rep(S,-9)]]],
  petrole:[TR(177),TR(178),[[TR(179),TR(180),(S,m)=>{S.caisse-=m;S.fx.push({k:'fuel',m:.9,n:6})}],[TR(181),TR(182),()=>{}]]],
  chef:[TR(183),TR(184),[[TR(185),TR(186),(S,m)=>{S.caisse-=m;rep(S,9)}],[TR(187),TR(188),()=>{}]]],
  retard:[TR(189),TR(190),[[TR(191),TR(192),(S,m)=>{S.caisse-=m*.6;rep(S,5)}],[TR(193),TR(194),S=>rep(S,-7)]]],
  livree:[TR(195),TR(196),[[TR(197),TR(198),(S,m)=>{S.caisse-=m*.5;rep(S,6)}],[TR(199),TR(200),()=>{}]]],
  arbre:[TR(201),TR(202),[[TR(203),TR(204),(S,m)=>{S.caisse-=m*.8;rep(S,7)}],[TR(205),TR(206),S=>rep(S,-1)]]],
  promo:[TR(207),TR(208),[[TR(209),TR(210),(S,m)=>{S.caisse-=m*.7;S.fx.push({k:'tous',m:1.15,n:2})}],[TR(211),TR(212),()=>{}]]],
  star:[TR(1135),TR(1068),[[TR(1092),TR(1034),(S,m)=>{S.caisse-=m*.8;S.fx.push({k:'tous',m:1.08,n:3})}],[TR(1103),TR(1067),()=>{}]]],
  malade:[TR(1127),TR(1084),[[TR(1110),TR(1079),(S,m)=>{S.caisse-=m*.5;rep(S,7)}],[TR(1064),TR(1080),S=>rep(S,-9)]]],
  exploit:[TR(1129),TR(1115),[[TR(1114),TR(1131),S=>rep(S,Math.random()<.5?12:-5)],[TR(1104),TR(1088),()=>{}]]],
  tempete:[TR(1136),TR(1082),[[TR(1041),TR(1030),S=>{S.fx.push({k:'rot',m:.88,n:1});rep(S,3)}],[TR(1097),TR(1132),S=>{if(Math.random()<.5){S.fx.push({k:'rot',m:.75,n:1});rep(S,-4)}}]]],
  debauche:[TR(1134),TR(1069),[[TR(1044),TR(1119),(S,m)=>{S.caisse-=m;rep(S,3)}],[TR(1089),TR(1033),S=>S.fx.push({k:'rot',m:.94,n:3})]]],
  secours:[TR(1066),TR(1096),[[TR(1070),TR(1032),S=>{S.fx.push({k:'rot',m:.94,n:1});rep(S,10)}],[TR(158),TR(1130),S=>rep(S,-3)]]],
  guerre:[TR(1232),TR(1233),[[TR(1234),TR(1235),(S,m)=>{S.caisse-=m*2}],[TR(1236),TR(1237),S=>{S.fx.push({k:'tous',m:.88,n:4})}]]],
  pilotes:[TR(1238),TR(1239),[[TR(1240),TR(1241),(S,m)=>{S.caisse-=m*1.8}],[TR(1242),TR(1243),S=>{S.fx.push({k:'rot',m:.9,n:4})}]]],
  pirate:[TR(1244),TR(1245),[[TR(1246),TR(1247),(S,m)=>{S.caisse-=m*1.6}],[TR(1248),TR(1249),S=>{S.fx.push({k:'rot',m:.85,n:2});rep(S,-5)}]]],
  norme:[TR(1250),TR(1251),[[TR(1252),TR(1253),(S,m)=>{S.caisse-=m*2;rep(S,3)}],[TR(1254),TR(1255),S=>{S.fx.push({k:'taxe',m:1.15,n:8})}]]],
  forma:[TR(213),TR(214),[[TR(215),TR(216),(S,m)=>{S.caisse-=m;S.avions.forEach(x=>x.u=Math.max(0,x.u-15))}],[TR(217),TR(218),()=>{}]]]
};
function choisir(S,i){
  const x=S.choix;S.choix=null;let mot;
  if(x.id==='contrat'){ if(i===0){S.contrat={c:x.c,but:x.but,fait:0,n:x.n,prime:x.m};mot=TR(219,nomV(x.c))}else mot=TR(220) }
  else if(x.id==='annee'||x.id==='crise'){S.choix=x;mot=choisirSuite(S,i);S.choix=null}
  else{const o=DECISIONS[x.id][2][i];o[2](S,x.m);mot=o[1]}
  return mot;
}
const noter=(S,t)=>{S.journal.unshift({m:S.mois,t});S.journal.length=Math.min(S.journal.length,40)};
function tirerMois(S,rnd){
  const tir=L=>L[Math.floor(rnd()*L.length)];S.info=null;
  if(S.mois<2)return;
  if(rnd()<.5){const [t,d,bon]=tir(ACTUS.filter(x=>x[0](S)))[1](S,tir);S.info={t,d,bon};noter(S,t+'. '+d)}
  const fete=Object.entries(evenements(S.mois)).filter(([c])=>S.lignes.some(l=>l.c===c)||(!S.info&&dist(S.hub,c)<7000)).sort((x,y)=>S.lignes.some(l=>l.c===y[0])-S.lignes.some(l=>l.c===x[0])||y[1].x-x[1].x)[0];
  if(fete&&(!S.info||S.lignes.some(l=>l.c===fete[0])&&rnd()<.6)){const [c,e]=fete;S.info={t:e.nom,d:TR(221,Math.round((e.x-1)*100),nomV(c)),bon:1}}
  // de vraies compagnies présentes sur la ligne, ou aux deux bouts, renforcent leurs vols
  for(const k in S.conc){const c=S.conc[k];if(--c.n<1||!ligne(S,k))delete S.conc[k]}
  for(let tour=0;tour<1+Math.floor(S.lignes.length/(S.mode==='extreme'?7:10));tour++)if(S.mois>4&&rnd()<.35+rang(S)*.06+(S.mode==='extreme'?.15:0)){
    const L=net(S).filter(x=>x.net>4e5&&!S.conc[x.k]&&ligne(S,x.k)?.age>3).map(x=>ligne(S,x.k)).filter(l=>presentes(l.o,l.c).length);
    if(L.length&&Object.keys(S.conc).length<S.lignes.length*(S.mode==='extreme'?.75:S.mode==='detente'?.45:.55)+1){const l=tir(L),P=presentes(l.o,l.c).filter(c=>!estAl(S,c));if(!P.length)continue;const r=tir(P);S.conc[l.k]={r,p:.85+rnd()*.3,n:6+Math.floor(rnd()*9)};
      const t=TR(222,COMPAGNIES[r][0],nomL(l));noter(S,t+'.');if(!S.info)S.info={t,d:TR(223),bon:0}}
  }
  // décision ou contrat
  if(rnd()<.32){
    const m=Math.round(Math.max(2e5,(S.der?.rec||0)*.05)/1e4)*1e4;
    if(!S.contrat&&rnd()<.4){const L=Object.keys(VILLES).filter(c=>!S.hubs.includes(c)&&dist(S.hub,c)<5500&&VILLES[c][3]>4);const c=tir(L),but=Math.round(potentiel(S,S.hub,c)*1.6/1e3)*1e3;S.choix={id:'contrat',c,but,n:4,m:Math.round(but*45/1e5)*1e5}}
    else S.choix={id:tir(Object.keys(DECISIONS)),m};
  }
}
function jouerMois(S,rnd=Math.random){
  const avant=rang(S),r=calculMois(S,()=>.94+rnd()*.12);
  S.caisse+=r.net;S.der=r;S.hist.push({m:S.mois,net:r.net,rec:Math.round(r.rec+r.fret),pax:r.pax,caisse:Math.round(S.caisse)});if(S.hist.length>240)S.hist.shift();
  if(r.pax){
    const cher=S.lignes.reduce((x,l,i)=>x+l.prix/prixRef(r.lignes[i].d)*r.lignes[i].pax,0)/r.pax;
    const cible=Math.max(8,Math.min(97,60-80*(cher-1)-(r.pax/r.places>.95?5:0)+SERVICES[S.service].rep+B.rep(S)+(a(S,'salon')?8:0)+(a(S,'bio')?6:0)));
    S.rep=Math.round(S.rep+(cible-S.rep)*.25);
  }
  for(const l of S.lignes){const x=parK(r.lignes,l.k);if(x.places)l.age=Math.min(99,l.age+1);l.tot+=Math.round(x.net);if(l.pub>0)l.pub--}
  for(const x of S.avions){x.neuf=false;x.age++;if(S.revauto&&x.u>=30)x.u=0;else if(x.l)x.u++}
  r.msg=[];
  if(S.contrat){const c=S.contrat;c.fait+=S.lignes.reduce((x,l,i)=>x+(l.c===c.c?r.lignes[i].pax:0),0);c.n--;
    if(c.fait>=c.but){S.caisse+=c.prime;S.ctok=true;r.msg.push([TR(224),TR(225,nomV(c.c)),c.prime,1]);S.contrat=null}
    else if(c.n<1){rep(S,-6);r.msg.push([TR(226),TR(227),0]);S.contrat=null}}
  for(const o of OBJECTIFS)if(!S.obj.includes(o[0])&&o[2](S)){S.obj.push(o[0]);S.caisse+=o[3];r.msg.push([TR(228),o[1]+'.',o[3],1])}
  suiteMois(S,r,rnd);
  const ap=rang(S);if(ap>avant){r.msg.push([TR(229),TR(230,RANGS[ap][0],ap+1),0,1])}
  r.msg.forEach(x=>noter(S,x[0]+' : '+x[1]));
  S.fx=S.fx.map(e=>({...e,n:e.n-1})).filter(e=>e.n>0);
  {const g=rang(S);S.fuel=Math.max(.8-.02*g,Math.min(1.3+.05*g,S.fuel+(rnd()-.5)*(.1+.015*g)+(1.02-S.fuel)*.04))} // plus la compagnie est grande, plus le prix compte
  S.mois++;S.fin=S.caisse<REGLES.decouvert;if(!S.fin){tirerMois(S,rnd);suiteTirage(S,rnd);if(S.x?.dir?.length){const n=direction(S),T=[`${TR(1170)} `,`${TR(1180)} `,`${TR(1166)} `,`${TR(1148)} `].map((t,i)=>n[i]?t+n[i]+'.':'').filter(Boolean);if(T.length)r.msg.push([TR(1176),T.join(' '),0])}}
  return r;
}
function conseils(S){
  const C=[],sol=S.avions.filter(x=>!x.l&&!x.vs);let nb3=0;
  if(sol.length&&S.lignes.length)C.push([sol.length>1?TR(231,sol.length):TR(232),'flotte']);
  for(const l of actives(S)){const r=calculLigne(S,l),ref=prixRef(r.d);
    if(r.net<0&&l.age>1&&typeof causeL==='function'&&nb3++<3)C.push([nomL(l)+' : '+causeL(S,l),l.k]);
    else if(r.net<0&&l.age>1)C.push([TR(233,nomL(l)),l.k]);
    else if(r.taux<.62)C.push([TR(234,nomL(l),Math.round(r.taux*100)),l.k]);
    else if(l.age>32&&!l.pub)C.push([TR(235,nomL(l)),l.k]);
    else if(r.dem>r.places*1.3)C.push([TR(236,nomL(l)),l.k])}
  if(!S.revauto&&S.avions.some(x=>x.u>36))C.push([TR(237),'flotte']);
  if(S.caisse>8e6&&S.amel.length<2)C.push([TR(238),'dev']);
  return C;
}
const memA={},aisance=o=>memA[o]??=hubInfo(o).dem*Object.keys(VILLES).reduce((x,c)=>{const d=dist(o,c);return x+(c!==o&&d<7000?VILLES[c][3]*(d<350?.4:d<4500?1:.6):0)},0)/hubInfo(o).taxe;
// Les avions (hors modèles historiques) qui rapporteraient le plus sur une ligne, parmi ceux que la caisse permet de louer
function meilleurs(S,l,n=5,f){
  const d=dist(l.o,l.c),ref=prixRef(d),T=Object.create(S),L=[],deja=avionsDe(S,l.k).length?calculLigne(S,l).net:0;
  for(const t in AVIONS){const A=AVIONS[t];if(f&&!f(A)||interdit(S,t)||(A.y<1980&&!S.x?.defi)||A.l*B.depot(S)>S.caisse||!peut(t,l.o,l.c))continue;
    T.avions=[...avionsDe(S,l.k),{t,l:l.k,cab:'S',age:0,u:0}];let b=-1e12,pr=l.prix;
    for(const r of deja?[l.prix/ref]:[.9,1.05,1.2,1.4,1.7]){const g=calculLigne(T,{...l,age:3,prix:Math.round(ref*r)}).net;if(g>b){b=g;pr=Math.round(ref*r)}}
    L.push({t,net:b-deja,prix:pr})}
  return L.sort((a,b)=>b.net-a.net).slice(0,n);
}
conseils=bloc(conseils);calculMois=bloc(calculMois);meilleurs=bloc(meilleurs);prixConseil=bloc(prixConseil);
if(typeof module!=='undefined')module.exports={CABINES,AMELIOS,MODES,REGLES,OBJECTIFS,DECISIONS,ACTUS,dist,prixRef,rang,place,calculLigne,calculMois,nouvellePartie,nouvelAvion,nouvelleLigne,jouerMois,choisir,conseils,prixConseil,avionsDe,valeur,hubInfo,aisance,meilleurs};
