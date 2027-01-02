// Règles du jeu, sans lien avec la page. Pour rééquilibrer, modifier les tableaux.
const REGIONS={EU:'Europe',AF:'Afrique',AS:'Asie et Golfe',AM:'Amériques',OC:'Océanie'};
// Prévisions IATA de décembre 2026 pour 2027 : kérosène à 162 $ le baril (127 kg), soit environ 1,10 € le kg ;
// carburant 34 % des coûts ; avions remplis à 83,5 % ; aller-retour moyen 499 $ ; marge nette du secteur autour de 1 %.
const KEROSENE=1.1;
const MODES={
  detente:{nom:'Détente',caisse:10e6,dem:1.12,txt:'10 M€ au départ, clients nombreux.'},
  normal:{nom:'Normal',caisse:5e6,dem:.9,txt:'5 M€ au départ. L’équilibre.'},
  expert:{nom:'Expert',caisse:3.5e6,dem:.79,txt:'3,5 M€ au départ, marché difficile.'},
  extreme:{nom:'Extrême',caisse:3e6,dem:.72,txt:'3 M€ au départ, concurrence partout, impôts lourds et aucun plan de sauvetage.'}
};
const CABINES={
  D:{nom:'Dense',s:1.14,rec:1,gene:.06,serv:0,txt:'14 % de sièges en plus, mais les clients acceptent moins de payer.'},
  S:{nom:'Standard',s:1,rec:1,gene:0,serv:0,txt:'Le bon compromis.'},
  A:{nom:'Affaires',s:.78,rec:1.2,gene:-.03,serv:9,txt:'22 % de sièges en moins, billets plus rentables. Idéal vers les villes d’affaires et au long cours.'}
};
const SERVICES={
  eco:{nom:'Tout payant',cout:4,rep:-14,gene:.03,txt:'4 € par passager. Pas cher, mais mal noté.'},
  std:{nom:'Classique',cout:9,rep:0,gene:0,txt:'9 € par passager. Boisson et sourire.'},
  plus:{nom:'Aux petits soins',cout:20,rep:16,gene:-.05,txt:'20 € par passager. Meilleure réputation, billets plus chers acceptés.'}
};
const AMELIOS={
  tarif:{nom:'Équipe tarifs',prix:2e6,txt:'Un bouton trouve le meilleur prix de chaque ligne.'},
  appli:{nom:'Appli mobile',prix:4e6,txt:'4 % de clients en plus partout.'},
  eco:{nom:'Éco-pilotage',prix:5e6,txt:'7 % de carburant en moins.'},
  fidel:{nom:'Programme de fidélité',prix:6e6,txt:'6 % de clients en plus partout.'},
  couv:{nom:'Contrats carburant',prix:7e6,txt:'Les flambées du kérosène font deux fois moins mal.'},
  salon:{nom:'Salons en aéroport',prix:8e6,txt:'La réputation visée monte de 8 points.'},
  sol:{nom:'Équipes au sol',prix:9e6,txt:'Escales 25 % plus courtes, donc plus de vols.'},
  ops:{nom:'Centre d’opérations',prix:10e6,txt:'Grèves et météo annulent deux fois moins de vols.'},
  fret:{nom:'Fret en soute',prix:12e6,txt:'Recettes de fret sur les lignes de plus de 1 500 km.'},
  ecole:{nom:'École de pilotes',prix:14e6,txt:'Équipages et entretien 8 % moins chers.'},
  corr:{nom:'Billets en correspondance',prix:16e6,txt:'L’effet de réseau de tes hubs est doublé.'},
  bio:{nom:'Carburant durable',prix:20e6,txt:'La réputation visée monte de 6 points, 3 % de clients en plus.'}
};
const RANGS=[['Compagnie locale',0],['Compagnie régionale',2e4],['Compagnie nationale',8e4],['Compagnie internationale',2e5],['Compagnie continentale',5e5],['Compagnie mondiale',1e6],['Géant mondial',5e6]];
const REGLES={decouvert:-3e6,ouverture:150e3,occasion:85,neuf:130,revente:.75,depot:3,heures:390,revision:1.5,taux:.007,hub:12e6};
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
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
  ['gain','Finir un mois en bénéfice',S=>S.hist.some(h=>h.net>0),4e5],
  ['l3','Exploiter 3 lignes',S=>actives(S).length>=3,4e5],
  ['p50','50 000 passagers en un mois',S=>S.hist.some(h=>h.pax>=5e4),6e5],
  ['achat','Acheter un avion',S=>S.avions.some(x=>x.achat),6e5],
  ['long','Gagner de l’argent à plus de 5 000 km',S=>net(S).some(x=>x.net>0&&x.d>5000),6e5],
  ['serie','6 mois de suite en bénéfice',S=>S.hist.length>=6&&S.hist.slice(-6).every(h=>h.net>0),8e5],
  ['am1','Acheter une première amélioration',S=>S.amel.length>=1,5e5],
  ['rep75','Atteindre 75 de réputation',S=>S.rep>=75,1e6],
  ['c20','Avoir 30 M€ en caisse',S=>S.caisse>=30e6,1e6],
  ['a10','Réunir 10 avions',S=>S.avions.length>=10,1e6],
  ['reg3','Desservir 3 régions du monde',S=>new Set(actives(S).map(l=>VILLES[l.c][5])).size>=3,1e6],
  ['hub2','Ouvrir un deuxième hub',S=>S.hubs.length>=2,15e5],
  ['fam','Posséder ou louer 5 modèles différents',S=>new Set(S.avions.map(x=>x.t)).size>=5,1e6],
  ['contrat','Réussir un contrat',S=>!!S.ctok,1e6],
  ['m5','Gagner 5 M€ en un mois',S=>S.hist.some(h=>h.net>=5e6),2e6],
  ['l15','Exploiter 15 lignes',S=>actives(S).length>=15,2e6],
  ['p200','200 000 passagers en un mois',S=>S.hist.some(h=>h.pax>=2e5),2e6],
  ['c100','Avoir 100 M€ en caisse',S=>S.caisse>=100e6,3e6],
  ['cl100','Entrer dans les 100 premières compagnies du monde',S=>place(S)<=100,5e6],
  ['reg5','Desservir les 5 régions du monde',S=>new Set(actives(S).map(l=>VILLES[l.c][5])).size>=5,3e6],
  ['tour','Une ligne de plus de 12 000 km',S=>net(S).some(x=>x.places&&x.d>12000),2e6],
  ['am12','Acheter toutes les améliorations',S=>S.amel.length>=12,5e6],
  ['cl50','Entrer dans les 50 premières du monde',S=>place(S)<=50,20e6],
  ['cl10','Entrer dans les 10 premières du monde',S=>place(S)<=10,80e6],
  ['cl1','Devenir la première compagnie du monde',S=>place(S)===1,200e6],
  ['p1m','Un million de passagers en un mois',S=>S.hist.some(h=>h.pax>=1e6),15e6]
];
const paxDer=S=>S.hist.at(-1)?.pax||0, parAn=S=>S.hist.slice(-12).reduce((x,h)=>x+h.pax,0), place=S=>{const p=parAn(S);return CLASSEMENT.filter((c,i)=>mR(S,c,i)*1e6>=p).length+1};

// Actualités : [condition, effet qui renvoie [titre, texte, bonne nouvelle ?]]
const hiver=S=>[11,0,1].includes(S.mois%12), ete=S=>[5,6,7].includes(S.mois%12);
const ACTUS=[
  [()=>1,S=>{S.fx.push({k:'fuel',m:1.25,n:2});return['Le carburant flambe','+25 % sur le kérosène pendant 2 mois.',0]}],
  [()=>1,S=>{S.fx.push({k:'fuel',m:.82,n:2});return['Le carburant baisse','−18 % sur le kérosène pendant 2 mois.',1]}],
  [()=>1,S=>{S.fx.push({k:'rot',m:.85,n:1});return['Grève au contrôle aérien','15 % des vols sont annulés ce mois-ci.',0]}],
  [S=>hiver(S)&&VILLES[S.hub][1]>40,S=>{S.fx.push({k:'rot',m:.88,n:1});return['Tempêtes de neige','12 % des vols sont annulés ce mois-ci.',0]}],
  [()=>1,S=>{S.fx.push({k:'rot',m:.9,n:1});return['Brouillard tenace sur ton hub','10 % des vols sont annulés ce mois-ci.',0]}],
  [()=>1,S=>{S.rep=Math.min(100,S.rep+8);return['Beau reportage sur ta compagnie','Ta réputation gagne 8 points.',1]}],
  [()=>1,S=>{S.rep=Math.max(0,S.rep-6);return['Panne informatique','Des heures d’attente à l’enregistrement : 6 points de réputation en moins.',0]}],
  [()=>1,(S,t)=>{const r=t(Object.keys(REGIONS));S.fx.push({k:'reg',c:r,m:1.2,n:3});return['Envie d’ailleurs : '+REGIONS[r],'20 % de clients en plus vers cette région pendant 3 mois.',1]}],
  [()=>1,(S,t)=>{const r=t(Object.keys(REGIONS));S.fx.push({k:'reg',c:r,m:.82,n:2});return['Tourisme en baisse : '+REGIONS[r],'18 % de clients en moins vers cette région pendant 2 mois.',0]}],
  [()=>1,S=>{S.fx.push({k:'taxe',m:1.2,n:4});return['Les taxes d’aéroport augmentent','+20 % pendant 4 mois. Les lignes courtes souffrent le plus.',0]}],
  [()=>1,S=>{S.fx.push({k:'taxe',m:.85,n:4});return['Remise des aéroports','−15 % sur les taxes pendant 4 mois.',1]}],
  [ete,S=>{S.fx.push({k:'tous',m:1.12,n:2});return['Un été record','12 % de clients en plus partout pendant 2 mois.',1]}],
  [()=>1,S=>{S.fx.push({k:'tous',m:.9,n:2});return['Budget vacances en berne','10 % de clients en moins partout pendant 2 mois.',0]}],
  [()=>1,S=>{S.fx.push({k:'tous',m:1.1,n:1});return['Un mois plein de ponts','10 % de clients en plus partout ce mois-ci.',1]}]
];
// Décisions : titre, texte, options [bouton, conséquence affichée, effet]. m = montant proportionnel à la taille.
const rep=(S,n)=>S.rep=Math.max(0,Math.min(100,S.rep+n));
const DECISIONS={
  salaire:['Les équipages demandent une prime','L’été a été long, les équipages sont fatigués.',[['Accorder la prime','Ça coûte, mais l’ambiance est excellente.',(S,m)=>{S.caisse-=m;rep(S,5)}],['Refuser','10 % des vols annulés le mois suivant.',S=>{S.fx.push({k:'rot',m:.9,n:1});rep(S,-4)}]]],
  sport:['Un club de sport te propose son maillot','Ton nom devant des milliers de supporters.',[['Sponsoriser','6 % de clients en plus pendant 5 mois.',(S,m)=>{S.caisse-=m;S.fx.push({k:'tous',m:1.06,n:5})}],['Décliner','Le club comprend.',()=>{}]]],
  film:['Un tournage dans ton avion','Une équipe de cinéma veut louer un appareil quelques jours.',[['Accepter','Un beau chèque, 5 % de vols en moins ce mois-ci.',(S,m)=>{S.caisse+=m;S.fx.push({k:'rot',m:.95,n:1})}],['Refuser','Les horaires d’abord.',S=>rep(S,1)]]],
  bagage:['Des centaines de valises égarées','Un tapis roulant en panne et tout a mal tourné.',[['Indemniser tout le monde','Les clients saluent le geste.',(S,m)=>{S.caisse-=m;rep(S,4)}],['Faire le minimum','La colère monte en ligne.',S=>rep(S,-9)]]],
  petrole:['Un contrat de carburant','Un fournisseur propose 10 % de remise pendant 6 mois, payée d’avance.',[['Signer','−10 % sur le kérosène pendant 6 mois.',(S,m)=>{S.caisse-=m;S.fx.push({k:'fuel',m:.9,n:6})}],['Laisser passer','Tu restes au prix du marché.',()=>{}]]],
  chef:['Un chef étoilé pour tes plateaux','Il veut signer la carte à bord.',[['Le recruter','9 points de réputation en plus.',(S,m)=>{S.caisse-=m;rep(S,9)}],['Garder les plateaux actuels','Personne n’en parlera.',()=>{}]]],
  retard:['Un avion bloqué toute la nuit','200 passagers attendent dans le terminal.',[['Hôtel et repas pour tous','Une histoire qui finit bien.',(S,m)=>{S.caisse-=m*.6;rep(S,5)}],['Des couvertures et des excuses','Les photos font le tour du web.',S=>rep(S,-7)]]],
  livree:['Un avion décoré par des enfants','Une école propose de peindre un de tes avions.',[['Oui, avec plaisir','Tout le monde veut le voir.',(S,m)=>{S.caisse-=m*.5;rep(S,6)}],['Non merci','La flotte reste uniforme.',()=>{}]]],
  arbre:['Un programme pour le climat','Une association propose de financer des forêts à ton nom.',[['Participer','7 points de réputation en plus.',(S,m)=>{S.caisse-=m*.8;rep(S,7)}],['Pas cette année','L’association reviendra.',S=>rep(S,-1)]]],
  promo:['Grande braderie du web','Un site de voyages veut mettre tes vols en une.',[['Jouer le jeu','15 % de clients en plus pendant 2 mois.',(S,m)=>{S.caisse-=m*.7;S.fx.push({k:'tous',m:1.15,n:2})}],['Rester discret','Rien ne change.',()=>{}]]],
  star:['Une star veut voler avec toi','Elle en parlera à des millions de fans.',[['L’inviter','8 % de clients en plus pendant 3 mois.',(S,m)=>{S.caisse-=m*.8;S.fx.push({k:'tous',m:1.08,n:3})}],['Refuser poliment','Elle choisit une autre compagnie.',()=>{}]]],
  malade:['Un passager malade en plein vol','Le commandant peut se poser tout de suite.',[['Se poser','Il est sauvé, et tout le monde te remercie.',(S,m)=>{S.caisse-=m*.5;rep(S,7)}],['Continuer le vol','Il va mieux, mais la presse est sévère.',S=>rep(S,-9)]]],
  exploit:['Un vol record à tenter','Tes pilotes veulent battre un record de distance.',[['Tenter le coup','Une chance sur deux : 12 points de réputation gagnés, ou 5 perdus.',S=>rep(S,Math.random()<.5?12:-5)],['Rester prudent','Le record attendra.',()=>{}]]],
  tempete:['Une tempête approche de ton hub','La météo hésite encore.',[['Annuler des vols','12 % de vols en moins, mais personne n’est bloqué.',S=>{S.fx.push({k:'rot',m:.88,n:1});rep(S,3)}],['Parier sur le beau temps','Une chance sur deux : rien, ou 25 % des vols annulés.',S=>{if(Math.random()<.5){S.fx.push({k:'rot',m:.75,n:1});rep(S,-4)}}]]],
  debauche:['Une rivale débauche tes équipages','Elle leur promet de meilleurs salaires.',[['Augmenter les salaires','Tout le monde reste, et l’ambiance est bonne.',(S,m)=>{S.caisse-=m;rep(S,3)}],['Les laisser partir','6 % de vols en moins pendant 3 mois.',S=>S.fx.push({k:'rot',m:.94,n:3})]]],
  secours:['Des habitants bloqués par un cyclone','On te demande deux avions pour les ramener.',[['Envoyer les avions','6 % de vols en moins ce mois-ci, 10 points de réputation en plus.',S=>{S.fx.push({k:'rot',m:.94,n:1});rep(S,10)}],['Refuser','Une autre compagnie y va.',S=>rep(S,-3)]]],
  guerre:['Guerre des prix sur tes lignes','Plusieurs compagnies baissent leurs prix en même temps.',[['Riposter par la publicité','Ça coûte cher, mais tu gardes tes clients.',(S,m)=>{S.caisse-=m*2}],['Laisser passer l’orage','12 % de clients en moins pendant 4 mois.',S=>{S.fx.push({k:'tous',m:.88,n:4})}]]],
  pilotes:['Il manque des pilotes','Tout le secteur en cherche. Tes plannings ne tiennent plus.',[['Former de nouveaux pilotes','C’est cher, mais tous les vols sont assurés.',(S,m)=>{S.caisse-=m*1.8}],['Attendre','10 % de vols en moins pendant 4 mois.',S=>{S.fx.push({k:'rot',m:.9,n:4})}]]],
  pirate:['Attaque informatique','Tes réservations sont bloquées.',[['Payer des experts','Tout repart en une nuit.',(S,m)=>{S.caisse-=m*1.6}],['Réparer avec tes équipes','15 % de vols en moins pendant 2 mois et 5 points de réputation en moins.',S=>{S.fx.push({k:'rot',m:.85,n:2});rep(S,-5)}]]],
  norme:['Une nouvelle règle sur le bruit','Les riverains des aéroports ont été entendus.',[['Équiper tes avions','Cher une fois, puis tu es tranquille.',(S,m)=>{S.caisse-=m*2;rep(S,3)}],['Payer les amendes','Taxes d’aéroport 15 % plus chères pendant 8 mois.',S=>{S.fx.push({k:'taxe',m:1.15,n:8})}]]],
  forma:['Un congrès de mécaniciens','Tes équipes voudraient y aller.',[['Envoyer tout le monde','Tous les avions repartent comme révisés.',(S,m)=>{S.caisse-=m;S.avions.forEach(x=>x.u=Math.max(0,x.u-15))}],['Garder les équipes ici','Pas de changement.',()=>{}]]]
};
function choisir(S,i){
  const x=S.choix;S.choix=null;let mot;
  if(x.id==='contrat'){ if(i===0){S.contrat={c:x.c,but:x.but,fait:0,n:x.n,prime:x.m};mot='Contrat signé vers '+nomV(x.c)+'.'}else mot='Contrat refusé.' }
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
  if(fete&&(!S.info||S.lignes.some(l=>l.c===fete[0])&&rnd()<.6)){const [c,e]=fete;S.info={t:e.nom,d:Math.round((e.x-1)*100)+' % de clients en plus vers '+nomV(c)+' ce mois-ci.',bon:1}}
  // de vraies compagnies présentes sur la ligne, ou aux deux bouts, renforcent leurs vols
  for(const k in S.conc){const c=S.conc[k];if(--c.n<1||!ligne(S,k))delete S.conc[k]}
  for(let tour=0;tour<1+Math.floor(S.lignes.length/(S.mode==='extreme'?7:10));tour++)if(S.mois>4&&rnd()<.35+rang(S)*.06+(S.mode==='extreme'?.15:0)){
    const L=net(S).filter(x=>x.net>4e5&&!S.conc[x.k]&&ligne(S,x.k)?.age>3).map(x=>ligne(S,x.k)).filter(l=>presentes(l.o,l.c).length);
    if(L.length&&Object.keys(S.conc).length<S.lignes.length*(S.mode==='extreme'?.75:S.mode==='detente'?.45:.55)+1){const l=tir(L),P=presentes(l.o,l.c).filter(c=>!estAl(S,c));if(!P.length)continue;const r=tir(P);S.conc[l.k]={r,p:.85+rnd()*.3,n:6+Math.floor(rnd()*9)};
      const t=COMPAGNIES[r][0]+' renforce ses vols '+nomL(l);noter(S,t+'.');if(!S.info)S.info={t,d:'Un prix plus bas que le sien limite la casse.',bon:0}}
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
    if(c.fait>=c.but){S.caisse+=c.prime;S.ctok=true;r.msg.push(['Contrat réussi','Vers '+nomV(c.c)+'.',c.prime,1]);S.contrat=null}
    else if(c.n<1){rep(S,-6);r.msg.push(['Contrat manqué','6 points de réputation en moins.',0]);S.contrat=null}}
  for(const o of OBJECTIFS)if(!S.obj.includes(o[0])&&o[2](S)){S.obj.push(o[0]);S.caisse+=o[3];r.msg.push(['Objectif atteint',o[1]+'.',o[3],1])}
  suiteMois(S,r,rnd);
  const ap=rang(S);if(ap>avant){r.msg.push(['Promotion',RANGS[ap][0]+' ! Tu peux avoir '+(ap+1)+' hubs.',0,1])}
  r.msg.forEach(x=>noter(S,x[0]+' : '+x[1]));
  S.fx=S.fx.map(e=>({...e,n:e.n-1})).filter(e=>e.n>0);
  {const g=rang(S);S.fuel=Math.max(.8-.02*g,Math.min(1.3+.05*g,S.fuel+(rnd()-.5)*(.1+.015*g)+(1.02-S.fuel)*.04))} // plus la compagnie est grande, plus le prix compte
  S.mois++;S.fin=S.caisse<REGLES.decouvert;if(!S.fin){tirerMois(S,rnd);suiteTirage(S,rnd);if(S.x?.dir?.length){const n=direction(S),T=['Prix ajustés : ','Vols modifiés : ','Lignes relancées : ','Avions placés : '].map((t,i)=>n[i]?t+n[i]+'.':'').filter(Boolean);if(T.length)r.msg.push(['Ton équipe de direction',T.join(' '),0])}}
  return r;
}
function conseils(S){
  const C=[],sol=S.avions.filter(x=>!x.l&&!x.vs);let nb3=0;
  if(sol.length&&S.lignes.length)C.push([sol.length>1?sol.length+' avions dorment au sol. Affecte-les ou rends-les.':'Un avion dort au sol. Affecte-le ou rends-le.','flotte']);
  for(const l of actives(S)){const r=calculLigne(S,l),ref=prixRef(r.d);
    if(r.net<0&&l.age>1&&typeof causeL==='function'&&nb3++<3)C.push([nomL(l)+' : '+causeL(S,l),l.k]);
    else if(r.net<0&&l.age>1)C.push([nomL(l)+' perd de l’argent : essaie un avion plus petit, moins de vols ou un autre prix.',l.k]);
    else if(r.taux<.62)C.push([nomL(l)+' n’est remplie qu’à '+Math.round(r.taux*100)+' % : baisse le prix ou le nombre de vols.',l.k]);
    else if(l.age>32&&!l.pub)C.push([nomL(l)+' s’essouffle : une publicité la relancerait.',l.k]);
    else if(r.dem>r.places*1.3)C.push([nomL(l)+' refuse du monde : monte le prix ou ajoute un avion.',l.k])}
  if(!S.revauto&&S.avions.some(x=>x.u>36))C.push(['Des avions ont besoin d’une révision, ils annulent des vols.','flotte']);
  if(S.caisse>8e6&&S.amel.length<2)C.push(['Tu as de quoi acheter une amélioration.','dev']);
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
