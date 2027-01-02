// Situations d'urgence : une panne à gérer, comme au simulateur des compagnies. Aucune ne copie un accident réel.
const URG=[
  {id:'plane',n:TR(2417),a:'Airbus A320neo',c:'MRS',te:'jour',ve:'calme',q:TR(2418),l:[TR(2419),TR(2420),TR(2421)]},
  {id:'train',n:TR(2422),a:'Boeing 737-800',c:'AMS',te:'gris',ve:'calme',q:TR(2423),l:[TR(2424),TR(2425),TR(2426)]},
  {id:'volets',n:TR(2427),a:'Airbus A321neo',c:'CDG',te:'jour',ve:'calme',q:TR(2428),l:[TR(2429),TR(2430),TR(2431)]},
  {id:'freins',n:TR(2432),a:'Boeing 777-300ER',c:'DXB',te:'jour',ve:'calme',q:TR(2433),l:[TR(2434),TR(2435),TR(2436)]},
  {id:'ecrans',n:TR(2437),a:'Airbus A220-300',c:'ZRH',te:'jour',ve:'calme',q:TR(2438),l:[TR(2439),TR(2440),TR(2441)]},
  {id:'tempete',n:TR(2442),a:'Boeing 787-9',c:'HKG',te:'orage',ve:'fort',panne:1,q:TR(2443),l:[TR(2444),TR(2445),TR(2446)]},
  {id:'pneu',n:TR(2481),a:'Boeing 767-300ER',c:'MAD',te:'jour',ve:'calme',q:TR(2482),l:[TR(2483),TR(2484),TR(2485)]},
  {id:'vitesse',n:TR(2486),a:'Airbus A330-900',c:'GIG',te:'gris',ve:'calme',q:TR(2487),l:[TR(2488),TR(2489),TR(2490)]},
  {id:'vitre',n:TR(2491),a:'Embraer E190-E2',c:'FRA',te:'soir',ve:'moyen',q:TR(2492),l:[TR(2493),TR(2494),TR(2495)]}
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
