// Situations d'urgence : une panne à gérer, comme au simulateur des compagnies. Aucune ne copie un accident réel.
const URG=[
  {id:'plane',n:'Les deux moteurs coupés',a:'Airbus A320neo',c:'MRS',te:'jour',ve:'calme',q:'Plus aucune poussée : ton avion est un planeur. Une seule tentative.',l:['Garde la vitesse indiquée en violet : si tu ralentis trop, tu tombes.','Vise le début de la piste. Trop haut ? Sors le train, puis deux crans de volets, pas plus.','Trop bas ? Garde tout rentré le plus longtemps possible.']},
  {id:'train',n:'Le train ne sort pas',a:'Boeing 737-800',c:'AMS',te:'gris',ve:'calme',q:'Les roues restent bloquées : il faut se poser sur le ventre.',l:['Descends comme d’habitude, avec tous les volets.','Touche le plus doucement possible, bien au milieu de la piste.','Le ventre freine tout seul : garde l’avion droit.']},
  {id:'volets',n:'Les volets sont bloqués',a:'Airbus A321neo',c:'CDG',te:'jour',ve:'calme',q:'Sans volets, il faut arriver beaucoup plus vite que d’habitude.',l:['Ne ralentis pas : garde la vitesse indiquée en violet.','Pose-toi au début de la piste, sans attendre.','Inverse la poussée et freine dès que les roues touchent.']},
  {id:'freins',n:'Les freins ne marchent plus',a:'Boeing 777-300ER',c:'DXB',te:'jour',ve:'calme',q:'Il reste l’inversion de poussée et les aérofreins pour t’arrêter.',l:['Touche tôt et pas trop vite : chaque mètre compte.','Manette tout en bas pour inverser la poussée.','Garde-la en bas jusqu’à l’arrêt.']},
  {id:'ecrans',n:'Écrans noirs',a:'Airbus A220-300',c:'ZRH',te:'jour',ve:'calme',q:'Plus d’électricité : tous tes écrans sont éteints. Vole à l’œil.',l:['Regarde la piste : elle doit garder la même forme en grossissant.','Les quatre lumières : deux blanches, deux rouges.','Touche les gaz le moins possible.']},
  {id:'tempete',n:'Un moteur en moins dans l’orage',a:'Boeing 787-9',c:'HKG',te:'orage',ve:'fort',panne:1,q:'Un moteur va s’arrêter en pleine approche, avec pluie, éclairs et rafales.',l:['Quand le moteur s’arrête, l’avion tourne : corrige tout de suite.','Mets plus de gaz pour garder ta vitesse.','Si tout bouge trop, remets les gaz et recommence.']},
  {id:'pneu',n:'Un pneu a éclaté',a:'Boeing 767-300ER',c:'MAD',te:'jour',ve:'calme',q:'Un pneu a éclaté au décollage. Au sol, ton avion va partir sur le côté.',l:['Pose-toi en douceur, bien au milieu de la piste.','Dès que les roues touchent, l’avion tire à droite : pousse le manche à gauche.','Freine et garde l’axe jusqu’à l’arrêt complet.']},
  {id:'vitesse',n:'Plus de vitesse affichée',a:'Airbus A330-900',c:'GIG',te:'gris',ve:'calme',q:'Les sondes sont gelées : ta vitesse a disparu de l’écran.',l:['Regarde GS, ta vitesse au sol, en haut à droite : elle marche encore.','Garde-la entre 130 et 150, avec les gaz autour de la moitié.','Nez trop haut, tu ralentis. Nez trop bas, tu accélères. Petits gestes.']},
  {id:'vitre',n:'Pare-brise fissuré',a:'Embraer E190-E2',c:'FRA',te:'soir',ve:'moyen',q:'Un oiseau a fendu la vitre devant toi. Tu vois très mal la piste.',l:['Suis les barres vertes de ton écran jusqu’en bas.','Penche la tête : glisse le doigt pour regarder par le côté.','Annonces de hauteur : à 30, tire doucement.']}
];
const Urg={
  de:id=>URG.find(u=>u.id===id),
  vol(u,as){const t=Object.keys(AVIONS).find(k=>AVIONS[k].nom===u.a),V=volLibre({t,c:u.c,r:null,e:0,ph:'fin',te:u.te,ve:u.ve,as,pn:u.panne?1:0,g:7+URG.indexOf(u)*3});if(u.id==='plane')V.D=11500;return Object.assign(V,{urg:u.id})},
  // l'état de l'avion au départ
  depart(s){const V=s.V,F=s.F;
    if(V.urg==='plane'){const D=11500,v=vCible(F,s.m,0,s.va)/s.rs,z=(D+s.but)*Math.tan(5.1*RD),vx=s.b.s*v,vy=s.b.c*v;Object.assign(s,{z,h:z,vx,vy,vz:-v*Math.tan(3.3*RD),ias:v*s.rs,tas:v,gsol:v,vol:0,volR:0,tr:0,trR:0,n1:.05,lev:0,at:0,ap_:0,ps:s.b.h,gam:-3.3,gH:-3.3,arm:1});const C=cfg(F,0),cl=F.clm*s.m*(F.vref*KT/1.23/(v*s.rs))**2;s.th=(cl-C.cl0)/PENTE(F)-3.3}
    if(V.urg==='volets'){s.n=0;s.vol=s.volR=0;s.va=vCible(F,s.m,0,s.va);const v=s.va/s.rs,k=v/Math.max(1,Math.hypot(s.vx,s.vy,s.vz));s.vx*=k;s.vy*=k;s.vz*=k;s.ias=s.va;s.tas=v;s.gsol=Math.hypot(s.vx,s.vy);const C=cfg(F,0),cl=F.clm*s.m*(F.vref*KT/1.23/(v*s.rs))**2;s.th=(cl-C.cl0)/PENTE(F)-s.gs}
    if(V.urg==='train'){s.tr=s.trR=0}if(V.urg==='ecrans'){s.noir=1;s.at=0;s.ap_=0}if(V.urg==='vitesse'){s.at=0;s.ap_=0;s.lev=.45}},
  // à chaque pas : ce qui reste en panne
  pas(s){const u=s.V.urg;if(u==='plane'){s.lev=0;s.at=0;s.ap_=0}else if(u==='train')s.tr=0;else if(u==='volets')s.vol=0;else if(u==='ecrans'||u==='vitesse')s.ap_=s.at=0},
  // se poser entier suffit pour réussir ; la qualité du toucher fait le reste
  note(V,s,r){if(V.urg&&s.fin==='pose')r.n=Math.max(50,Math.round(50+r.n*.5));return r},
  gagner(S,V,n){const p=S.x.pi;if(!V.urg||!p||n<50)return 0;const U=p.ur??={},a=U[V.urg]||0,e=a?0:3;if(n>a)U[V.urg]=n;S.x.et+=e;S.x.nm+=e;return e}
};
