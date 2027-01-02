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
const prixB=(S,k)=>Math.round(BATS[k].base*2.2**nivB(S,k)*(tal(S,'archi')?.8:1)/1e6)*1e6,maxB=S=>Math.min(MAXB,1+rang(S));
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
  tal:['Talents acquis : {0}',S=>S.x.tal.length],
  rech:['Niveaux de recherche : {0}',S=>totR(S)],
  tro:['Trophées gagnés : {0}',S=>totT(S)],
  ren:['Renommée : {0}',S=>S.x.ren],
  mod:['Modèles d’avions exploités : {0}',S=>S.x.mod.length],
  lieux:['Aéroports uniques visités : {0}',S=>S.x.lieux.length],
  caisse:['Argent en caisse : {0}',S=>Math.max(0,S.caisse),1],
  vsp:['Vols spéciaux réussis : {0}',S=>S.x.vs?.ok||0],
  fre:['Bénéfice du fret en un mois : {0}',S=>S.x.fr?.max||0,1],
  inf:['Régions dominées : {0}',S=>domines(S)],
  ahb:['Niveaux construits dans tes autres hubs : {0}',S=>totH(S)],
  ere:['Ères gagnées : {0}',S=>S.x.er?.n||0],
  cou:['Couronnes gagnées : {0}',S=>S.x.cot||0],
  inc:['Incidents réglés : {0}',S=>S.x.ct?.ok||0],
  sdf:['Mois sans aucun incident perdu : {0}',S=>S.x.ct?.p||0],
  gct:['Grands contrats réussis : {0}',S=>S.x.gc?.ok||0],
  leg:['Routes de légende réussies : {0}',S=>Object.keys(S.x.lg||{}).length],
  tit:['Titres mondiaux gagnés : {0}',S=>S.x.rv?.ti||0],
  ecl:['Médailles aux défis éclair : {0}',S=>S.x.ec?.md||0],
  mai:['Niveaux de maîtrise sur tes lignes : {0}',S=>totMx(S)],
  sau:['Lignes sauvées : {0}',S=>S.x.sv?.ok||0],
  lic:['Licences de pilote obtenues : {0}',S=>S.x.pi?.n||0],
  atp:['Atterrissages parfaits : {0}',S=>S.x.pi?.or||0],
  cel:['Aéroports célèbres réussis : {0}',S=>medC(S)],
  por:['Arrivées à la porte en roulant : {0}',S=>S.x.pi?.pg||0],
  ser:['Atterrissages du jour réussis à la suite : {0}',S=>S.x.pi?.jm||0],
  apt:['Aéroports dans ton carnet de pilote : {0}',S=>S.x.pi?.ap?.length||0],
  avp:['Avions différents pilotés : {0}',S=>S.x.pi?.av?.length||0]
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
  ['Au sommet',[['dep',55],['pays',60],['val',2e9]]],
  ['L’heure de la science',[['rech',8],['mod',15],['gain',7e7]]],
  ['L’appel du lointain',[['lieux',6],['pays',75],['mis',50]]],
  ['Collectionneur d’avions',[['mod',30],['avions',150],['tro',35]]],
  ['Plus fort que les crises',[['crise',4],['rech',16],['al',4]]],
  ['Toutes les routes du monde',[['hubs',6],['lignes',70],['regions',5]]],
  ['La compagnie préférée',[['rep',88],['tal',8],['ren',3]]],
  ['Dix milliards',[['val',1e10],['gain',15e7],['fil',6]]],
  ['Jusqu’au bout de la carte',[['loin',13000],['lieux',12],['pays',100]]],
  ['Maître bâtisseur',[['aer',30],['chant',5],['rech',28]]],
  ['Le ciel est à toi',[['pax',2e6],['avions',250],['dep',75]]],
  ['Gardien de l’histoire',[['mod',70],['tro',55],['mis',100]]],
  ['Rien ne t’arrête',[['crise',6],['ren',8],['caisse',5e9]]],
  ['Le tour des nations',[['pays',130],['lignes',120],['lieux',18]]],
  ['Le laboratoire du ciel',[['rech',45],['val',3e10],['gain',3e8]]],
  ['Un nom que tout le monde connaît',[['tro',70],['mis',150],['crise',8]]],
  ['Parmi les plus grands',[['dep',85],['pax',3e6],['avions',400]]],
  ['Avoir tout vu',[['lieux',25],['mod',120],['pays',160]]],
  ['La plus grande aventure du ciel',[['dep',95],['rech',64],['val',1e11]]],
  ['Le roi du fret',[['fre',3e7],['vsp',30],['ahb',15]]],
  ['Trois continents',[['inf',3],['vsp',50],['rech',80]]],
  ['L’avion qu’il faut, là où il faut',[['vsp',80],['mod',150],['ahb',35]]],
  ['Maître des marchés',[['fre',9e7],['inf',4],['rech',100]]],
  ['Un réseau d’aéroports',[['ahb',60],['vsp',120],['ren',40]]],
  ['La Terre entière',[['inf',5],['rech',130],['tro',110]]],
  ['Une nouvelle ère',[['ere',1],['inc',40],['gct',3]]],
  ['La salle de contrôle',[['inc',120],['sdf',5],['cou',6]]],
  ['Sur les traces des pionniers',[['leg',5],['vsp',150],['ere',2]]],
  ['Championne du monde',[['tit',1],['gct',8],['tal',14]]],
  ['La couronne et la tempête',[['ere',4],['crise',10],['cou',15]]],
  ['Les routes de légende',[['leg',14],['inc',300],['mis',250]]],
  ['Parole tenue',[['gct',18],['sdf',20],['ren',50]]],
  ['La dynastie',[['tit',4],['ere',7],['chant',7]]],
  ['Le grand maître',[['cou',45],['leg',22],['inc',600]]],
  ['En avance sur son temps',[['rech',160],['tro',140],['gct',30]]],
  ['L’empire du ciel',[['ere',12],['tit',8],['chant',9]]],
  ['La plus grande de tous les temps',[['ere',20],['cou',120],['tro',155]]],
  ['L’art de la rentabilité',[['mai',60],['ecl',10],['sau',3]]],
  ['La collectionneuse de médailles',[['ecl',25],['leg',26],['mai',150]]],
  ['Celle qui sauve les lignes',[['sau',10],['gct',45],['ere',24]]],
  ['Mille incidents, zéro panique',[['inc',1000],['sdf',45],['cou',180]]],
  ['La compagnie parfaite',[['mai',400],['ecl',60],['tit',15]]],
  ['Au-delà des légendes',[['ere',35],['sau',25],['tro',170]]],
  ['Les mains sur les commandes',[['lic',5],['atp',3],['cel',2]]],
  ['L’œil sur la piste',[['lic',12],['atp',15],['cel',6]]],
  ['Là où les autres font demi-tour',[['cel',11],['lic',20],['leg',28]]],
  ['La légende du cockpit',[['cel',15],['lic',30],['atp',60]]],
  ['Le tour du monde aux commandes',[['apt',25],['avp',20],['atp',80]]],
  ['Il sait tout piloter',[['apt',120],['avp',100],['atp',150]]]
];
function chapitre(S){ // le chapitre en cours, ou un niveau Légende calculé sur tes propres records
  const x=ext(S),i=x.car;if(i<CHAPITRES.length)return{i,nom:CHAPITRES[i][0],B:CHAPITRES[i][1]};
  if(!x.leg||x.leg.i!==i){const a=(v,p)=>Math.ceil(v/p)*p;x.leg={i,p:a(BUTS.pax[1](S)*1.12,1e4),v:a(Math.max(1e9,valeur(S))*1.3,1e8),m:(x.ok||0)+8}}
  return{i,leg:i-CHAPITRES.length+1,nom:'Légende, niveau '+(i-CHAPITRES.length+1),B:[['pax',x.leg.p],['val',x.leg.v],['mis',x.leg.m]]};
}
const etoilesC=i=>i<36?Math.min(12,3+i):Math.min(30,i-21),primeC=(S,i)=>Math.round(Math.max(1e6*(1+i),(S.der?.rec||0)*.08)/1e5)*1e5;
function butsC(S){const x=ext(S),C=chapitre(S);return C.B.map(([k,n],j)=>{const v=BUTS[k][1](S);if(v>=n&&!(x.cg>>j&1))x.cg|=1<<j;return{k,n,v,ok:!!(x.cg>>j&1)}})}
const chapFini=S=>!(S.x?.defi?.id==='jour'&&!S.x.defi.f)&&butsC(S).every(b=>b.ok);
function reclamer(S){if(!chapFini(S))return null;const x=ext(S),C=chapitre(S),e=etoilesC(C.i),m=primeC(S,C.i);x.car++;x.cg=0;x.et+=e;x.nm+=e;S.caisse+=m;noter(S,'Chapitre terminé : '+C.nom+'.');return{nom:C.nom,e,m,suite:chapitre(S)}}

// ---------- la prochaine vraie compagnie à dépasser
const rivale=S=>{const p=S.x?.dp?Math.min(S.x.dp,place(S)):place(S),c=CLASSEMENT[Math.min(CLASSEMENT.length,p-1)-1];return c&&{nom:c.nom,p:Math.min(CLASSEMENT.length,p-1),but:Math.round(mR(S,c,CLASSEMENT.indexOf(c))*1e6),fait:parAn(S)}};

// ---------- l'équipe de direction : elle règle la compagnie chaque mois, contre un salaire
const coutPub=(S,l)=>Math.round(Math.max(12e4,potentiel(S,l.o,l.c)*prixRef(dist(l.o,l.c))*.12)/1e4)*1e4;
const DIRS={
  tarif:{nom:'Directrice des tarifs',txt:'Ajuste chaque mois le prix de toutes tes lignes.'},
  vols:{nom:'Directeur des vols',txt:'Réduit les vols trop vides, et en remet quand les clients reviennent.'},
  pub:{nom:'Directrice de la publicité',txt:'Relance les lignes qui s’essoufflent, si la caisse le permet.'},
  flotte:{nom:'Directeur de la flotte',txt:'Place les avions au sol là où ils rapportent le plus.'}
};
const MINDIR=8,dirA=(S,k)=>!!S.x?.dir?.includes(k),salaire=S=>Math.max(8e4,Math.round((S.der?.rec||0)*.016/1e4)*1e4),salaires=S=>(S.x?.dir?.length||0)*salaire(S);
function direction(S){ // renvoie [prix ajustés, vols modifiés, lignes relancées, avions placés]
  const N=[0,0,0,0],L=bloc(actives)(S).filter(l=>!l.moi);
  if(dirA(S,'flotte'))for(const x of S.avions.filter(y=>!y.l&&!y.vs).slice(0,4)){const P=S.lignes.filter(l=>!l.moi&&peut(x.t,l.o,l.c));if(!P.length)continue;const G=apports(S,x,P),i=G.indexOf(Math.max(...G));if(G[i]>(x.achat?0:-AVIONS[x.t].l)){x.l=P[i].k;N[3]++}}
  // à partir d'ici, plus aucun avion ne change de ligne : la flotte n'est lue qu'une fois (bloc)
  bloc(()=>{
  if(dirA(S,'tarif')){const base=60+SERVICES[S.service].rep+B.rep(S)+(a(S,'salon')?8:0)+(a(S,'bio')?6:0),Q=Object.create(S);
    for(const l of L){const ref=prixRef(dist(l.o,l.c)),p0=l.prix,pot=potentiel(Q,l.o,l.c);let b=-1e15,p=p0;for(let r=.7;r<1.75;r+=.05){Q.rep=Math.max(8,Math.min(97,base-80*(r-1)));l.prix=Math.round(ref*r);const n=calculLigne(Q,l,1,pot).net;if(n>b){b=n;p=l.prix}}l.prix=p;if(Math.abs(p-p0)>p0*.02)N[0]++}}
  if(dirA(S,'vols'))for(const l of L){const f0=l.f;let b=calculLigne(S,l).net+Math.abs(calculLigne(S,l).net)*.01,f=f0;for(const q of[.3,.45,.6,.75,.9,1]){l.f=q;const n=calculLigne(S,l).net;if(n>b){b=n;f=q}}l.f=f;if(f!==f0)N[1]++}
  if(dirA(S,'pub')){const res=Math.max(2e6,(S.der?.rec||0)*.2);for(const l of [...L].sort((p,q)=>q.age-p.age)){const c=coutPub(S,l);if(l.age>30&&!l.pub&&S.caisse-c>res){S.caisse-=c;l.pub=3;l.age=6;N[2]++}}}
  })();
  return N;
}

// ---------- événements de saison, d'après la vraie date du téléphone
const EVENTS=[ // clé, nom, image, du, au (mois et jour), villes, année (vide : tous les ans)
  ['noel','Les vols de Noël','🎄',1210,103,'RVN KTT SXB NUE CGN VIE PRG JFK'],
  ['lune','Nouvel An lunaire','🏮',122,212,'PEK PVG CAN HKG SIN KUL TPE HAN'],
  ['carnaval','Les grands carnavals','🎭',213,307,'GIG VCE NCE MSY SSA CGN'],
  ['fleurs','Le printemps en fleurs','🌸',320,415,'HND KIX AMS SVQ LIS CMN'],
  ['iles','Les îles au soleil','🏝️',501,528,'HER PMI IBZ CTA MLA FNC TFS'],
  ['foot27','Été du football féminin au Brésil','⚽',620,725,'GRU GIG BSB CNF POA REC SSA FOR',2027],
  ['euro28','Été du football au Royaume-Uni et en Irlande','⚽',609,709,'LHR MAN BHX NCL GLA CWL DUB',2028],
  ['jo28','Été du sport à Los Angeles','🏅',710,730,'LAX SFO SAN LAS',2028],
  ['ete','Les grands départs','🧳',625,825,'PMI ATH HER IBZ NCE FAO AYT CUN'],
  ['afrique','Aventures en Afrique','🦁',905,928,'CPT NBO JNB ZNZ JRO WDH DKR RAK'],
  ['rugby27','Fête du rugby en Australie','🏉',1001,1113,'SYD MEL PER BNE ADL',2027],
  ['automne','Les couleurs d’automne','🍁',1010,1110,'YUL BOS KIX MUC EDI YYZ']
].map(([k,nom,ico,a,b,v,an])=>({k,nom,ico,a,b,an,v:v.split(' ').filter(c=>VILLES[c])}));
function chercheEv(d=new Date()){
  const j=(d.getMonth()+1)*100+d.getDate(),y=d.getFullYear();
  for(const e of EVENTS){const an=e.a>e.b&&j<=e.b?y-1:y;if((e.an&&e.an!==an)||!(e.a<=e.b?j>=e.a&&j<=e.b:j>=e.a||j<=e.b))continue;return{...e,id:e.k+(e.an?'':an),fin:new Date(an+(e.a>e.b?1:0),Math.floor(e.b/100)-1,e.b%100)}}
  return null;
}
let evJ=chercheEv(),evV=new Set(evJ?.v||[]);
const majEv=()=>{evJ=chercheEv();evV=new Set(evJ?.v||[])};
const evActif=S=>evJ&&!(S.x?.defi?.id==='jour'&&!S.x.defi.f);
const BUTSE=['Passagers vers les villes de l’événement : {0}','Villes de l’événement desservies en même temps : {0}','Mois terminés en bénéfice : {0}'];
function evenementS(S){ // l'état de l'événement pour cette compagnie, créé à la première visite
  if(!evActif(S))return null;const x=ext(S);
  if(x.ev?.id!==evJ.id)x.ev={id:evJ.id,b:[Math.max(3e3,Math.round(paxDer(S)*.3/1e3)*1e3),2,4],f:[0,0,0],r:0};
  return x.ev;
}

// ---------- recherche : 8 domaines, 10 niveaux chacun, un vrai travail de longue haleine
const RECH={
  moteur:{nom:'Moteurs sobres',base:9e6,txt:'Kérosène 1,5 % moins cher par niveau.'},
  maint:{nom:'Entretien prévu à l’avance',base:8e6,txt:'Équipages et entretien 1,5 % moins chers par niveau.'},
  cabine:{nom:'Cabine du futur',base:10e6,txt:'1 % de clients en plus partout, par niveau.'},
  horaire:{nom:'Horaires intelligents',base:10e6,txt:'1 % de vols en plus avec les mêmes avions, par niveau.'},
  bruit:{nom:'Avions silencieux',base:7e6,txt:'Taxes d’aéroport 2 % moins chères par niveau.'},
  accueil:{nom:'Voyage sans attente',base:7e6,txt:'La réputation visée monte de 1 point par niveau.'},
  meteo:{nom:'Alerte avant les crises',base:8e6,txt:'Les crises mondiales font 3 % de dégâts en moins, par niveau.'},
  soute:{nom:'Soutes automatiques',base:6e6,txt:'5 % de recettes de fret en plus par niveau, avec le fret en soute.'}
};
const MAXR=20,nivR=(S,k)=>S.x?.rech?.[k]||0,effR=(S,k)=>{const n=nivR(S,k);return n>10?10+(n-10)*.3:n}, // au-delà du niveau 10, l'effet est réduit
  totR=S=>Object.keys(RECH).reduce((x,k)=>x+nivR(S,k),0);
const prixR=(S,k)=>Math.round(RECH[k].base*1.6**nivR(S,k)/1e6)*1e6,moisR=(S,k)=>Math.ceil((4+Math.floor(nivR(S,k)/2))*(tal(S,'savant')?.67:1)),maxLabo=S=>rang(S)<2?0:Math.min(3,rang(S)-1);
const cherche=(S,k)=>ext(S).labo.find(y=>y.k===k);
function lancerR(S,k){const p=prixR(S,k);if(S.caisse<p||nivR(S,k)>=MAXR||cherche(S,k)||S.x.labo.length>=maxLabo(S))return false;S.caisse-=p;S.x.labo.push({k,n:moisR(S,k)});return true}

// ---------- trophées : 20 familles, 5 rangs chacune
const TROPHEES={
  pax:[1e4,1e5,5e5,2e6,5e6],gain:[1e6,1e7,5e7,2e8,5e8],val:[5e7,5e8,5e9,2e10,1e11],lignes:[5,20,50,90,150],avions:[5,25,80,200,450],
  pays:[5,25,60,120,200],mod:[3,12,40,90,180],lieux:[1,5,12,20,30],mis:[5,25,75,150,300],rep:[60,72,82,90,96],
  dep:[5,25,50,75,95],aer:[3,10,18,25,30],rech:[2,12,30,55,80],crise:[1,3,6,10,15],ren:[1,3,8,15,30],
  hubs:[2,3,4,6,7],loin:[3000,6000,9000,12000,14500],gros:[180,300,400,460,520],caisse:[2e7,2e8,1e9,5e9,2e10],vsp:[1,10,40,100,250],fre:[5e5,5e6,25e6,6e7,12e7],inf:[1,2,3,4,5],ahb:[1,10,30,60,90],ere:[1,3,6,12,25],cou:[3,12,35,80,180],inc:[10,60,200,600,1500],sdf:[1,5,15,40,100],gct:[1,5,15,35,80],leg:[1,5,12,20,26],tit:[1,2,4,8,15],ecl:[1,5,15,40,100],mai:[3,20,80,250,700],sau:[1,3,8,20,50],apt:[3,15,50,200,1000],avp:[3,15,50,150,294],lic:[1,5,12,20,30],atp:[1,5,15,40,100],cel:[1,3,7,11,15],ser:[2,5,10,25,60],por:[1,10,30,75,150],car:[2,6,12,20,30]
};
const RANGST=['Bronze','Argent','Or','Platine','Diamant'],ETT=[1,2,3,5,8],nivT=(S,k)=>S.x?.tro?.[k]||0,totT=S=>Object.keys(TROPHEES).reduce((x,k)=>x+nivT(S,k),0);
const valT=(S,k)=>k==='car'?S.x.car:BUTS[k][1](S),nomT=(k,n)=>(k==='car'?'Chapitres terminés : {0}':BUTS[k][0]).replace('{0}',BUTS[k]?.[2]?eurF(n):nbF(n));

// ---------- les buts de la semaine, d'après la vraie date : les mêmes pour toutes tes compagnies
const lundi=(d=new Date())=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-(x.getDay()+6)%7);return x};
const SEM={mois:['Mois joués : {0}',()=>10],pax:['Passagers transportés : {0}',S=>Math.max(2e4,Math.round(paxDer(S)*7/1e4)*1e4)],ouv:['Nouvelles lignes ouvertes : {0}',S=>3+Math.min(3,rang(S))],mis:['Missions réussies : {0}',()=>4],et:['Étoiles gagnées : {0}',()=>15],ben:['Mois terminés en bénéfice : {0}',()=>8]};
function semaineS(S){
  if(S.x?.defi?.id==='jour'&&!S.x.defi.f)return null;const x=ext(S),j=jourJ(lundi());
  if(x.sem?.j!==j){const h=hasardFixe(j*11),L=Object.keys(SEM),K=[];while(K.length<3)K.push(L.splice(Math.floor(h()*L.length),1)[0]);x.sem={j,k:K,b:K.map(k=>SEM[k][1](S)),f:[0,0,0],r:0,et:x.nm,ok:x.ok||0}}
  return x.sem;
}

// ---------- chaque mois
function carriereMois(S,r){
  {const x=ext(S);for(const y of [...x.labo])if(--y.n<1){x.labo.splice(x.labo.indexOf(y),1);x.rech[y.k]=nivR(S,y.k)+1;x.et+=2;x.nm+=2;r.msg.push(['Recherche terminée',RECH[y.k].nom+', niveau '+x.rech[y.k]+'. '+plur(2,'étoile')+'.',0,1])}}
  {const e=evenementS(S);if(e&&e.r<7){
    const V=lignesOk(S,r).filter(y=>evV.has(ligne(S,y.k).c));e.f[0]+=V.reduce((q,y)=>q+y.pax,0);e.f[1]=Math.max(e.f[1],new Set(V.map(y=>ligne(S,y.k).c)).size);if(r.net>0)e.f[2]++;
    const m=Math.round(Math.max(5e5,r.rec*.03)/1e5)*1e5,g=(n,t,d,q)=>{S.x.et+=n;S.x.nm+=n;S.caisse+=q;r.msg.push([t,d+` ${plur(n,'étoile')}.`,q,1])};
    e.b.forEach((b,i)=>{if(e.f[i]>=b&&!(e.r>>i&1)){e.r|=1<<i;g(2,evJ.nom,'But atteint.',m)}});
    if(e.r===7){if(!S.x.sou.includes(e.id))S.x.sou.push(e.id);g(5,'Événement réussi',evJ.nom+' : un souvenir de plus dans ton album.',m*2)}}}
  const x=ext(S),don=(e,t,d,m=0)=>{x.et+=e;x.nm+=e;S.caisse+=m;r.msg.push([t,d+(e?` ${plur(e,'étoile')}.`:''),m,1])};
  const p=place(S);if(!x.dp)x.dp=Math.min(p,CLASSEMENT.length+1);
  else if(p<x.dp){const L=CLASSEMENT.slice(p-1,x.dp-1).map(c=>c.nom);x.dp=p;don(Math.min(3,L.length),'Classement mondial','Tu dépasses '+L.slice(0,3).join(', ')+(L.length>3?'…':'')+' : te voilà à la place '+p+'.')}
  if(S.mois%12===11&&S.hist.length>=24){
    const a=S.hist.slice(-12),b=S.hist.slice(-24,-12),so=(L,k)=>L.reduce((q,h)=>q+h[k],0),c=so(a,'pax')/Math.max(1,so(b,'pax'))-1,g=so(a,'net')>0,i=!g?-1:c>=.3?0:c>=.12?1:c>=.03?2:-1;
    if(i>=0)don(3-i,'Trophée de l’année',MEDAILLES[i]+'. '+Math.round(c*100)+' % de passagers en plus que l’an dernier.');
  }
  mondeMois(S,r,tirage(S));butsC(S);
  {const G=[];let e=0;for(const k in TROPHEES)while(nivT(S,k)<5&&valT(S,k)>=TROPHEES[k][nivT(S,k)]){const i=nivT(S,k);x.tro[k]=i+1;e+=ETT[i];G.push(RANGST[i]+' · '+nomT(k,TROPHEES[k][i]))}
  if(G.length)don(e,G.length>1?'Nouveaux trophées : '+G.length:'Nouveau trophée',G.slice(0,2).join('. ')+(G.length>2?'…':'.'))}
  const w=semaineS(S);if(w&&w.r<7){
    w.k.forEach((k,i)=>{w.f[i]=k==='et'?x.nm-w.et:k==='mis'?(x.ok||0)-w.ok:w.f[i]+({mois:1,pax:r.pax,ouv:S.lignes.filter(l=>l.age===1).length,ben:r.net>0?1:0})[k]});
    w.b.forEach((b,i)=>{if(w.f[i]>=b&&!(w.r>>i&1)){w.r|=1<<i;don(3,'But de la semaine atteint',SEM[w.k[i]][0].replace('{0}',nbF(b))+'.')}});
    if(w.r===7)don(8,'Semaine parfaite','Les trois buts sont atteints.',Math.round(Math.max(1e6,(S.der?.rec||0)*.06)/1e5)*1e5)}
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
