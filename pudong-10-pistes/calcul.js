// Dimensionnement de l'aéroport : tout part du nombre de passagers par an
const FLOTTE=[ // part des mouvements passagers, sièges : première, affaires, éco premium, éco ; occupation d'une porte (h, avec battement)
['A320',.20,0,8,0,157,1.5],['A321',.18,0,12,0,188,1.5],['C919',.10,0,8,0,152,1.5],['A330',.12,0,30,21,249,3],['B787',.14,0,30,21,239,3],['A350',.13,0,40,24,251,3.3],['B777',.09,8,42,24,316,3.3],['A380',.04,14,76,44,391,3.8]];
const REMPLI=[.60,.78,.84,.86],CLASSES=['Première','Affaires','Éco premium','Éco'];
const HYP={pax:500,corr:40,pointe:6,piste:45,remp:0};
function calcul(h){h={...HYP,...h};const r={},N=h.pax*1e6,f=REMPLI.map(q=>Math.min(.98,q+h.remp/100));
r.types=FLOTTE.map(a=>({t:a[0],part:a[1],s:a.slice(2,6),sieges:a[2]+a[3]+a[4]+a[5],pax:a[2]*f[0]+a[3]*f[1]+a[4]*f[2]+a[5]*f[3],occ:a[6]}));
r.sieges=r.types.reduce((s,a)=>s+a.part*a.sieges,0);r.moy=r.types.reduce((s,a)=>s+a.part*a.pax,0);r.remp=r.moy/r.sieges;
r.cl=[0,1,2,3].map(i=>N*r.types.reduce((s,a)=>s+a.part*a.s[i]*f[i],0)/r.moy);
r.mvPax=N/r.moy;r.mvFret=r.mvPax*.05;r.mv=r.mvPax+r.mvFret;r.mvJour=r.mv/365;r.mvJP=r.mvJour*1.1;r.mvH=r.mvJP*h.pointe/100;
r.pistesCalc=r.mvH/h.piste;r.pistesUtiles=2*Math.ceil(r.pistesCalc/2-1e-9);r.pistes=r.pistesUtiles+2;r.parPiste=r.mv/r.pistes;
r.paxJour=N/365;r.paxH=r.paxJour*1.1*h.pointe/100;
const arr=r.mvH/2*r.mvPax/r.mv*1.35;r.arrVague=arr;r.occ=r.types.reduce((s,a)=>s+a.part*a.occ,0);r.postes=arr*r.occ/.8;r.portes=r.postes*.95;r.large=r.postes*.05+r.mvFret/365*1.1/2*6/24/.7;
r.surf=r.paxH*65;
const od=1-h.corr/100;r.od=N*od;r.odJour=r.od/365;r.paxVoit=r.odJour/2*.12/1.6*3.5;r.emplois=h.pax*850;r.persVoit=r.emplois*.5*.2;r.places=(r.paxVoit+r.persVoit)/.9;r.surfPark=r.places*28;
const dep=r.paxH/2;r.surete=(dep*od*1+dep*(1-od)*.5)/200/.85;r.enreg=dep*od*.3*2.5/60/.85;r.bornes=dep*od*.7*1.5/60/.8;r.pass=r.paxH*.55*.35*.6/60/.85;r.bagH=r.paxH*.9;r.train=r.paxH*od/2*.55/1000;
r.fretT=r.mvFret*70+r.mvPax*.52*8;return r}
if(typeof module!=='undefined')module.exports=calcul;
