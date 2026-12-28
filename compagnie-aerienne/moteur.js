// Règles du jeu, sans lien avec la page. Pour rééquilibrer, modifier les tableaux.
const REGIONS={EU:'Europe',AF:'Afrique',AS:'Asie et Golfe',AM:'Amériques',OC:'Océanie'};
const MODES={
  detente:{nom:'Détente',caisse:10e6,dem:1.15,txt:'10 M€ au départ, clients nombreux.'},
  normal:{nom:'Normal',caisse:5e6,dem:1,txt:'5 M€ au départ. L’équilibre.'},
  expert:{nom:'Expert',caisse:3.5e6,dem:.88,txt:'3,5 M€ au départ, marché difficile.'}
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
const RANGS=[['Compagnie locale',0],['Compagnie régionale',2e4],['Compagnie nationale',8e4],['Compagnie internationale',2e5],['Compagnie continentale',5e5],['Géant mondial',1e6]];
const RIVALES=[['Volmira',9e5],['Zéphalia',52e4],['Aéro Kestrane',28e4],['Orbelys',12e4],['Tramontel',4e4]]; // inventées
const REGLES={decouvert:-3e6,ouverture:150e3,occasion:36,neuf:60,revente:.75,depot:3,heures:390,revision:1.5,taux:.007,hub:12e6};
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const SAISON={base:[.82,.84,.95,1,1.02,1.1,1.25,1.25,1.02,.98,.85,1.02],h:[1.25,1.2,1.1,1,.88,.82,.92,.92,.86,1,1.15,1.28]};

const nomV=c=>VILLES[c][0], nomL=l=>nomV(l.o)+' – '+nomV(l.c), cle=(o,c)=>o+'-'+c;
const nomMois=(m,an)=>MOIS[m%12]+(an?' '+(2027+Math.floor(m/12)):'');
function dist(a,b){
  const R=Math.PI/180,[,la,lo]=VILLES[a],[,lb,lp]=VILLES[b];
  return Math.round(12742*Math.asin(Math.sqrt(Math.sin((lb-la)*R/2)**2+Math.cos(la*R)*Math.cos(lb*R)*Math.sin((lp-lo)*R/2)**2)));
}
const hubInfo=c=>{const t=VILLES[c][3];return{dem:t<1?1.6+3.3*t:4.4+.5*t,taxe:.72+.055*t,siege:.55+.07*t}};
// Piste nécessaire : elle s'allonge avec l'altitude. Les réacteurs demandent une piste revêtue.
const besoinPiste=(t,c)=>Math.round(AVIONS[t].p*(1+VILLES[c][7].alt*.00012)/10)*10;
const posable=(t,c)=>{const i=VILLES[c][7],l=i.piste||1200;return besoinPiste(t,c)*.93<=l&&(i.rev||!i.piste||'hHmn'.includes(AVIONS[t].k))};
const peut=(t,o,c)=>AVIONS[t].r>=dist(o,c)&&posable(t,o)&&posable(t,c);
const prixRef=d=>Math.round(44+.058*Math.min(d,3000)+.043*Math.max(0,d-3000));
const duree=(d,t)=>d/AVIONS[t].v+.5;
const a=(S,k)=>!!S&&S.amel.includes(k);
const rotations=(d,t,S)=>Math.min(260,Math.floor(REGLES.heures/(2*duree(d,t)+2*AVIONS[t].e*(a(S,'sol')?.75:1))));
const avionsDe=(S,k)=>S.avions.filter(x=>x.l===k), ligne=(S,k)=>S.lignes.find(l=>l.k===k);
const saison=(c,m)=>{const t=VILLES[c][4];return t==='h'?SAISON.h[m%12]:1+(SAISON.base[m%12]-1)*(t==='s'?1.6:.6)};
const effet=(S,k,c)=>S.fx.reduce((x,e)=>e.k===k&&(!e.c||e.c===c)?x*e.m:x,1);
const fiab=x=>1-Math.min(.25,Math.max(0,x.u-24)*.006);
const sieges=x=>Math.round(AVIONS[x.t].s*CABINES[x.cab].s);
const rang=S=>{const p=Math.max(0,...S.hist.map(h=>h.pax));let r=0;RANGS.forEach((x,i)=>{if(p>=x[1])r=i});return r};
const reseau=(S,o)=>Math.min(.3,Math.max(0,S.lignes.filter(l=>l.o===o&&avionsDe(S,l.k).length).length-1)*.015)*(a(S,'corr')?2:1);
function potentiel(S,o,c){               // clients intéressés au prix du marché ce mois-ci
  const d=dist(o,c), f=d<350?.5:d<2500?1:Math.max(.3,1-(d-2500)/10000);
  return 290*MODES[S.mode].dem*hubInfo(o).dem*VILLES[c][3]*f*saison(c,S.mois)*effet(S,'dem',c)*effet(S,'reg',VILLES[c][5])*effet(S,'tous')
    *(1+reseau(S,o))*(a(S,'appli')?1.04:1)*(a(S,'fidel')?1.06:1)*(a(S,'bio')?1.03:1);
}
const appetit=r=>2/(1+Math.exp(2.3*(r-1)));
const partConc=(S,l,r)=>{const c=S.conc[l.k];return c?1-.45/(1+Math.exp(6*(c.p-r))):1};
function calculLigne(S,l,alea=1){
  const d=dist(l.o,l.c),av=avionsDe(S,l.k),H=hubInfo(l.o),sv=SERVICES[S.service];
  let places=0,carb=0,vol=0,aero=0,loyer=0,rot=0,gene=0,qual=0,sup=0,fret=0;
  let ann=effet(S,'rot'); if(ann<1&&a(S,'ops')) ann=1-(1-ann)/2;
  let ef=effet(S,'fuel'); if(ef>1&&a(S,'couv')) ef=1+(ef-1)/2;
  for(const x of av){
    const t=AVIONS[x.t],cb=CABINES[x.cab],n=Math.floor(rotations(d,x.t,S)*ann*fiab(x)*l.f),p=n*2*sieges(x);
    rot+=n;places+=p;carb+=n*2*d*t.f*S.fuel*ef*(a(S,'eco')?.93:1);
    vol+=n*2*duree(d,x.t)*t.h*(1+x.age/500)*(a(S,'ecole')?.92:1);
    aero+=n*2*t.s*6*H.taxe*effet(S,'taxe'); if(!x.achat)loyer+=t.l;
    gene+=p*cb.gene;qual+=p*(t.rec*cb.rec+(x.cab==='A'?(VILLES[l.c][4]==='a'?.1:0)+(d>3000?.08:0):0));sup+=p*cb.serv;
    if(a(S,'fret')&&d>1500)fret+=n*2*t.s*d*.0035;
  }
  const r=l.prix/prixRef(d),perc=r+(places?gene/places:0)+sv.gene;
  const dem=potentiel(S,l.o,l.c)*([.7,.85][l.age]??1)*(.75+S.rep/200)*appetit(perc)*partConc(S,l,r)*(l.pub>0?1.22:1)*alea;
  const pax=Math.round(Math.min(dem,places*.97)),rec=places?pax*l.prix*qual/places:0,serv=places?pax*(sv.cout+sup/places):0;
  return {k:l.k,d,places,pax,rot,dem,taux:places?pax/places:0,rec,fret,carb,vol,aero,serv,loyer,net:rec+fret-carb-vol-aero-serv-loyer};
}
function prixConseil(S,l){
  const ref=prixRef(dist(l.o,l.c)),v=l.prix;let b=v,m=-1e12;
  for(let r=.5;r<=2;r+=.02){l.prix=Math.round(ref*r);const n=calculLigne(S,l).net;if(n>m){m=n;b=l.prix}}
  l.prix=v;return b;
}
const siege=S=>{const n=S.avions.length;return Math.round((150e3+60e3*n+11e3*n*n)*hubInfo(S.hub).siege+(S.hubs.length-1)*300e3)};
const LIGNES_COUTS=['carb','vol','aero','serv','loyer'];
function calculMois(S,alea=()=>1){
  const L=S.lignes.map(l=>calculLigne(S,l,alea())),som=k=>L.reduce((x,l)=>x+l[k],0);
  const r={m:S.mois,lignes:L};for(const k of ['pax','places','rec','fret',...LIGNES_COUTS])r[k]=som(k);
  r.loyer+=S.avions.filter(x=>!x.l&&!x.achat).reduce((x,y)=>x+AVIONS[y.t].l,0);
  r.siege=siege(S);r.inter=S.dette*REGLES.taux;
  r.revis=S.revauto?S.avions.filter(x=>x.u>=30).reduce((x,y)=>x+AVIONS[y.t].l*REGLES.revision,0):0;
  r.net=Math.round(r.rec+r.fret-r.carb-r.vol-r.aero-r.serv-r.loyer-r.siege-r.inter-r.revis);return r;
}
const cote=x=>AVIONS[x.t].l*REGLES.occasion*REGLES.revente*(1.35-Math.min(.85,x.age/280));
const valeur=S=>S.caisse-S.dette+S.avions.filter(x=>x.achat).reduce((s,x)=>s+cote(x),0);
const plafond=S=>{const h=S.hist.slice(-3);return Math.round((5e6+Math.max(0,h.reduce((x,y)=>x+y.net,0)/Math.max(1,h.length))*10)/1e6)*1e6};
function nouvellePartie(o){
  return {v:2,nom:o.nom,hub:o.hub,hubs:[o.hub],teinte:o.teinte|0,teinte2:o.teinte2|0,motif:o.motif|0,mode:o.mode||'normal',mois:0,caisse:MODES[o.mode||'normal'].caisse,dette:0,rep:50,fuel:1,
    fx:[],conc:{},info:null,choix:null,contrat:null,lignes:[],avions:[],hist:[],der:null,obj:[],amel:[],service:'std',revauto:true,riv:RIVALES.map(r=>r[1]),journal:[],n:1,fin:false};
}
const nouvelAvion=(S,t,mode)=>({id:S.n++,t,l:null,cab:'S',age:mode==='occ'?96:0,u:0,achat:mode!=='loc',neuf:true,paye:AVIONS[t].l*({loc:REGLES.depot,occ:REGLES.occasion,neuf:REGLES.neuf})[mode]});
const nouvelleLigne=(o,c)=>({k:cle(o,c),o,c,prix:prixRef(dist(o,c)),age:0,f:1,pub:0,tot:0});

const net=S=>S.der?S.der.lignes:[], actives=S=>S.lignes.filter(l=>avionsDe(S,l.k).length);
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
  ['top3','Entrer dans le top 3 des compagnies',S=>place(S)<=3,3e6],
  ['reg5','Desservir les 5 régions du monde',S=>new Set(actives(S).map(l=>VILLES[l.c][5])).size>=5,3e6],
  ['tour','Une ligne de plus de 12 000 km',S=>net(S).some(x=>x.places&&x.d>12000),2e6],
  ['am12','Acheter toutes les améliorations',S=>S.amel.length>=12,5e6],
  ['top1','Devenir la première compagnie',S=>place(S)===1,8e6],
  ['p1m','Un million de passagers en un mois',S=>S.hist.some(h=>h.pax>=1e6),15e6]
];
const paxDer=S=>S.hist.at(-1)?.pax||0, place=S=>S.riv.filter(p=>p>=paxDer(S)).length+1;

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
  [()=>1,(S,t)=>{const c=t(proches(S));S.fx.push({k:'dem',c,m:1.5,n:2});return['Grand festival : '+nomV(c),'50 % de clients en plus pendant 2 mois sur cette destination.',1]}],
  [()=>1,(S,t)=>{const c=t(proches(S));S.fx.push({k:'dem',c,m:1.6,n:1});return['Tournoi international : '+nomV(c),'60 % de clients en plus ce mois-ci sur cette destination.',1]}],
  [()=>1,(S,t)=>{const c=t(proches(S));S.fx.push({k:'dem',c,m:1.25,n:4});return[nomV(c)+' à la mode','Tout le monde veut y aller : 25 % de clients en plus pendant 4 mois.',1]}],
  [S=>actives(S).length>2,(S,t)=>{const c=t(actives(S)).c;S.fx.push({k:'dem',c,m:.7,n:2});return['Travaux de piste : '+nomV(c),'30 % de clients en moins pendant 2 mois.',0]}],
  [()=>1,(S,t)=>{const r=t(Object.keys(REGIONS));S.fx.push({k:'reg',c:r,m:1.2,n:3});return['Envie d’ailleurs : '+REGIONS[r],'20 % de clients en plus vers cette région pendant 3 mois.',1]}],
  [()=>1,(S,t)=>{const r=t(Object.keys(REGIONS));S.fx.push({k:'reg',c:r,m:.82,n:2});return['Tourisme en baisse : '+REGIONS[r],'18 % de clients en moins vers cette région pendant 2 mois.',0]}],
  [()=>1,S=>{S.fx.push({k:'taxe',m:1.2,n:4});return['Les taxes d’aéroport augmentent','+20 % pendant 4 mois. Les lignes courtes souffrent le plus.',0]}],
  [()=>1,S=>{S.fx.push({k:'taxe',m:.85,n:4});return['Remise des aéroports','−15 % sur les taxes pendant 4 mois.',1]}],
  [ete,S=>{S.fx.push({k:'tous',m:1.12,n:2});return['Un été record','12 % de clients en plus partout pendant 2 mois.',1]}],
  [()=>1,S=>{S.fx.push({k:'tous',m:.9,n:2});return['Budget vacances en berne','10 % de clients en moins partout pendant 2 mois.',0]}],
  [()=>1,S=>{S.fx.push({k:'tous',m:1.1,n:1});return['Un mois plein de ponts','10 % de clients en plus partout ce mois-ci.',1]}]
];
const proches=S=>{const L=Object.keys(VILLES).filter(c=>!S.hubs.includes(c)&&VILLES[c][3]>4&&dist(S.hub,c)<7000);const x=S.lignes.map(l=>l.c).filter(c=>L.includes(c));return x.length&&S.mois%2?x:L};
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
  forma:['Un congrès de mécaniciens','Tes équipes voudraient y aller.',[['Envoyer tout le monde','Tous les avions repartent comme révisés.',(S,m)=>{S.caisse-=m;S.avions.forEach(x=>x.u=Math.max(0,x.u-15))}],['Garder les équipes ici','Pas de changement.',()=>{}]]]
};
function choisir(S,i){
  const x=S.choix;S.choix=null;let mot;
  if(x.id==='contrat'){ if(i===0){S.contrat={c:x.c,but:x.but,fait:0,n:x.n,prime:x.m};mot='Contrat signé vers '+nomV(x.c)+'.'}else mot='Contrat refusé.' }
  else{const o=DECISIONS[x.id][2][i];o[2](S,x.m);mot=o[1]}
  return mot;
}
const noter=(S,t)=>{S.journal.unshift({m:S.mois,t});S.journal.length=Math.min(S.journal.length,40)};
function tirerMois(S,rnd){
  const tir=L=>L[Math.floor(rnd()*L.length)];S.info=null;
  if(S.mois<2)return;
  if(rnd()<.5){const [t,d,bon]=tir(ACTUS.filter(x=>x[0](S)))[1](S,tir);S.info={t,d,bon};noter(S,t+'. '+d)}
  // concurrents
  for(const k in S.conc){const c=S.conc[k];if(--c.n<1||!ligne(S,k)){if(ligne(S,k))noter(S,RIVALES[c.r][0]+' quitte '+nomL(ligne(S,k))+'.');delete S.conc[k]}}
  if(S.mois>4&&rnd()<.35){
    const L=net(S).filter(x=>x.net>4e5&&!S.conc[x.k]&&ligne(S,x.k)?.age>3);
    if(L.length&&Object.keys(S.conc).length<S.lignes.length/3+1){const x=tir(L),r=Math.floor(rnd()*5);S.conc[x.k]={r,p:.85+rnd()*.3,n:6+Math.floor(rnd()*9)};
      const t=RIVALES[r][0]+' attaque '+nomL(ligne(S,x.k));noter(S,t+'.');if(!S.info)S.info={t,d:'Un prix plus bas que le sien limite la casse.',bon:0}}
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
    const cible=Math.max(8,Math.min(97,60-80*(cher-1)-(r.pax/r.places>.95?5:0)+SERVICES[S.service].rep+(a(S,'salon')?8:0)+(a(S,'bio')?6:0)));
    S.rep=Math.round(S.rep+(cible-S.rep)*.25);
  }
  for(const l of S.lignes){const x=r.lignes.find(y=>y.k===l.k);if(x.places)l.age=Math.min(99,l.age+1);l.tot+=Math.round(x.net);if(l.pub>0)l.pub--}
  for(const x of S.avions){x.neuf=false;x.age++;if(S.revauto&&x.u>=30)x.u=0;else if(x.l)x.u++}
  r.msg=[];
  if(S.contrat){const c=S.contrat;c.fait+=S.lignes.reduce((x,l,i)=>x+(l.c===c.c?r.lignes[i].pax:0),0);c.n--;
    if(c.fait>=c.but){S.caisse+=c.prime;S.ctok=true;r.msg.push(['Contrat réussi','Vers '+nomV(c.c)+'.',c.prime]);S.contrat=null}
    else if(c.n<1){rep(S,-6);r.msg.push(['Contrat manqué','6 points de réputation en moins.',0]);S.contrat=null}}
  S.riv=S.riv.map(p=>Math.round(p*(.993+rnd()*.025)));
  for(const o of OBJECTIFS)if(!S.obj.includes(o[0])&&o[2](S)){S.obj.push(o[0]);S.caisse+=o[3];r.msg.push(['Objectif atteint',o[1]+'.',o[3]])}
  const ap=rang(S);if(ap>avant){r.msg.push(['Promotion',RANGS[ap][0]+' ! Tu peux avoir '+(ap+1)+' hubs.',0])}
  r.msg.forEach(x=>noter(S,x[0]+' : '+x[1]));
  S.fx=S.fx.map(e=>({...e,n:e.n-1})).filter(e=>e.n>0);
  S.fuel=Math.max(.8,Math.min(1.3,S.fuel+(rnd()-.5)*.1));
  S.mois++;S.fin=S.caisse<REGLES.decouvert;if(!S.fin)tirerMois(S,rnd);
  return r;
}
function conseils(S){
  const C=[],sol=S.avions.filter(x=>!x.l);
  if(sol.length&&S.lignes.length)C.push([sol.length>1?sol.length+' avions dorment au sol. Affecte-les ou rends-les.':'Un avion dort au sol. Affecte-le ou rends-le.','flotte']);
  for(const l of actives(S)){const r=calculLigne(S,l),ref=prixRef(r.d);
    if(r.net<0&&l.age>1)C.push([nomL(l)+' perd de l’argent : essaie un avion plus petit, moins de vols ou un autre prix.',l.k]);
    else if(r.taux<.62)C.push([nomL(l)+' n’est remplie qu’à '+Math.round(r.taux*100)+' % : baisse le prix ou le nombre de vols.',l.k]);
    else if(r.dem>r.places*1.3)C.push([nomL(l)+' refuse du monde : monte le prix ou ajoute un avion.',l.k])}
  if(!S.revauto&&S.avions.some(x=>x.u>36))C.push(['Des avions ont besoin d’une révision, ils annulent des vols.','flotte']);
  if(S.caisse>8e6&&S.amel.length<2)C.push(['Tu as de quoi acheter une amélioration.','compagnie']);
  return C;
}
const memA={},aisance=o=>memA[o]??=hubInfo(o).dem*Object.keys(VILLES).reduce((x,c)=>{const d=dist(o,c);return x+(c!==o&&d<7000?VILLES[c][3]*(d<350?.4:d<4500?1:.6):0)},0)/hubInfo(o).taxe;
// Les avions qui rapporteraient le plus sur une ligne, parmi ceux que la caisse permet de louer
function meilleurs(S,l,n=5){
  const d=dist(l.o,l.c),ref=prixRef(d),T=Object.create(S),L=[],deja=avionsDe(S,l.k).length?calculLigne(S,l).net:0;
  for(const t in AVIONS){const A=AVIONS[t];if(A.l*REGLES.depot>S.caisse||!peut(t,l.o,l.c))continue;
    T.avions=[...avionsDe(S,l.k),{t,l:l.k,cab:'S',age:0,u:0}];let b=-1e12;
    for(const r of deja?[l.prix/ref]:[.9,1.05,1.2,1.4,1.7])b=Math.max(b,calculLigne(T,{...l,age:3,prix:Math.round(ref*r)}).net);
    L.push({t,net:b-deja})}
  return L.sort((a,b)=>b.net-a.net).slice(0,n);
}
if(typeof module!=='undefined')module.exports={CABINES,AMELIOS,MODES,REGLES,OBJECTIFS,DECISIONS,ACTUS,dist,prixRef,rang,place,calculLigne,calculMois,nouvellePartie,nouvelAvion,nouvelleLigne,jouerMois,choisir,conseils,prixConseil,avionsDe,valeur,hubInfo,aisance,meilleurs};
