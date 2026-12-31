// Les activités d'une grande compagnie : fret, vols spéciaux, influence mondiale, kérosène à prix bloqué, confort à bord, aéroports des autres hubs.
// Tout est rangé dans S.x (fr, vs, inf, ku, co, go, ah). Tant que le joueur n'y touche pas, rien ne change, sauf l'influence à partir du rang 3.
const borne=(v,a,b)=>Math.max(a,Math.min(b,v));

// ---------- fret : de vrais avions-cargos, huit marchés dont les prix bougent chaque mois
// charge maximale (t), rayon à pleine charge (km), loyer, carburant (kg/km). Charges et rayons typiques, coûts simplifiés
const CARGOS={ // h : équipage et entretien par heure ; e : heures au sol par aller-retour
  B73F:{nom:'Boeing 737-800BCF',t:23.9,r:3750,l:15e4,f:2.75,h:1500,e:3},
  B76F:{nom:'Boeing 767-300F',t:52.4,r:6025,l:42e4,f:5.1,h:2900,e:5},
  A33F:{nom:'Airbus A330-200F',t:65,r:7400,l:62e4,f:5.9,h:3500,e:6},
  B74F:{nom:'Boeing 747-8F',t:133,r:7630,l:24e5,f:11.4,h:7600,e:12},
  B77F:{nom:'Boeing 777F',t:102,r:9200,l:155e4,f:8.1,h:5400,e:9}
};
const MARCHES={
  colis:{nom:'Colis express',o:'LEJ',c:'MAD',ico:'📦'}, fleurs:{nom:'Fleurs coupées',o:'BOG',c:'MIA',ico:'🌹'},
  saumon:{nom:'Saumon frais',o:'OSL',c:'JFK',ico:'🐟'}, medic:{nom:'Médicaments',o:'FRA',c:'ORD',ico:'💊'},
  cerises:{nom:'Cerises et fruits',o:'SCL',c:'MIA',ico:'🍒'}, petrole:{nom:'Matériel pétrolier',o:'IAH',c:'ABZ',ico:'🛢️'},
  textile:{nom:'Vêtements',o:'DAC',c:'FRA',ico:'👕'}, puces:{nom:'Électronique',o:'HKG',c:'FRA',ico:'💻'}
};
const dM=m=>dist(MARCHES[m].o,MARCHES[m].c), peutM=(m,t)=>CARGOS[t].r>=dM(m);
const coutC=(m,t,S)=>{const d=dM(m),h=2*(d/830+.5),A=CARGOS[t],n=Math.floor(420/(h+A.e));return{n,tk:n*A.t*d*1.45,fix:A.l+n*h*A.h,carb:n*2*d*A.f*KEROSENE*(S?prixK(S):1)}};
const TARIF=(()=>{const T={};for(const m in MARCHES)T[m]=Math.min(...Object.keys(CARGOS).filter(t=>peutM(m,t)).map(t=>{const c=coutC(m,t);return(c.fix+c.carb)/c.tk}))*1.3;return T})();
const NIVFRET=2,capM=S=>520*(1+rang(S));
const tonnes=(S,m)=>Object.entries(S.x?.fr?.n[m]||{}).reduce((x,[t,n])=>x+n*CARGOS[t].t,0);
const fret0=()=>{const f={p:{},v:{},h:{},n:{},max:0};for(const m in MARCHES){f.p[m]=Math.round((.75+Math.random()*.6)*100)/100;f.v[m]=0;f.h[m]=[f.p[m]];f.n[m]={}}const F={x:{fr:f}};for(let i=0;i<13;i++)fretMois(F,{msg:[]},Math.random);f.max=0;return f};
function gainM(S,m,plus=0,t0=''){ // résultat du mois sur un marché ; plus d'avions = prix plus bas
  const f=S.x?.fr;if(!f)return 0;const N={...f.n[m]};if(plus)N[t0]=(N[t0]||0)+plus;
  const T=Object.entries(N).reduce((x,[t,n])=>x+n*CARGOS[t].t,0),px=TARIF[m]*f.p[m]/(1+T/capM(S));let g=0;
  for(const t in N){const c=coutC(m,t,S);g+=N[t]*(c.tk*px-c.fix-c.carb)}return Math.round(g);
}
const gainFr=S=>{if(!S.x?.fr)return 0;let g=0;for(const m in MARCHES)g+=gainM(S,m);return g};
const caution=(t,n)=>CARGOS[t].l*3*n;
function ajouterC(S,m,t,n){if(!S.x.fr||!CARGOS[t]||!peutM(m,t)||S.caisse<caution(t,n))return false;S.caisse-=caution(t,n);const N=S.x.fr.n[m];N[t]=(N[t]||0)+n;return true}
function retirerC(S,m,t,n){const N=S.x.fr?.n[m];if(!N?.[t])return false;n=Math.min(n,N[t]);N[t]-=n;if(!N[t])delete N[t];return n}
function fretMois(S,r,rnd){
  const f=S.x.fr;if(!f)return;if(S.hist)f.max=Math.max(f.max,gainFr(S));
  for(const m in MARCHES){
    f.v[m]=borne(f.v[m]*.72+(.98-f.p[m])*.1+(rnd()-.5)*.24,-.3,.3);if(rnd()<.025)f.v[m]+=(rnd()<.5?-1:1)*.28;
    f.p[m]=Math.round(borne(f.p[m]+f.v[m],.45,2.2)*100)/100;f.v[m]=Math.round(f.v[m]*1e3)/1e3;f.h[m].push(f.p[m]);if(f.h[m].length>14)f.h[m].shift();
    if(f.p[m]>=1.6&&f.h[m].at(-2)<1.6)r.msg.push(['Le fret s’envole',MARCHES[m].nom+' : prix à '+Math.round(f.p[m]*100)+' % de la normale.',0]);
  }
}

// ---------- vols spéciaux : envoyer le bon avion au bon endroit
const VOLS={
  equipe:{nom:'Une équipe sportive en déplacement',ico:'🏆',s:[40,110],d:[400,4500],n:[1,2],q:1,e:2},
  vip:{nom:'Une délégation officielle',ico:'🤝',s:[20,90],d:[1200,9000],n:[1,2],q:1.6,e:3,cab:'A',c:'en cabine Affaires'},
  croisiere:{nom:'Un départ en croisière',ico:'🚢',s:[180,330],d:[1500,9000],n:[2,4],q:1.3,e:2},
  secours:{nom:'Des secours après une tempête',ico:'⛑️',s:[90,220],d:[800,8000],n:[1,3],q:.5,e:4,rep:5},
  film:{nom:'Le tournage d’un film d’époque',ico:'🎬',s:[15,60],d:[200,2200],n:[1,3],q:1.5,e:4,ok:x=>AVIONS[x.t].y<1980,c:'d’un modèle d’avant 1980'},
  science:{nom:'Une expédition scientifique',ico:'🔬',s:[15,50],d:[500,6000],n:[2,4],q:1.2,e:4,petit:1},
  congres:{nom:'Un congrès mondial',ico:'🎤',s:[220,380],d:[3000,11000],n:[1,2],q:1.8,e:3},
  concert:{nom:'La tournée mondiale d’un groupe',ico:'🎸',s:[100,240],d:[1000,9000],n:[4,6],q:1.4,e:4}
};
const maxVs=S=>3+rang(S),avVs=S=>S.avions.filter(x=>x.vs);
const okVs=(S,o,x)=>!x.neuf&&!x.vs&&AVIONS[x.t].s>=o.s&&peut(x.t,S.hub,o.c)&&(!VOLS[o.t].cab||x.cab===VOLS[o.t].cab)&&(!VOLS[o.t].ok||VOLS[o.t].ok(x));
const chance=(x,S)=>borne((S&&tal(S,'as')?.1:0)+.97-Math.max(0,x.u-10)*.015-Math.max(0,x.age-180)*.0008,.45,.97);
function offreVs(S,rnd){
  const t=alea(Object.keys(VOLS),rnd),V=VOLS[t],en=(a,b)=>a+rnd()*(b-a);
  const L=Object.keys(VILLES).filter(c=>{if(c===S.hub)return false;const n=VILLES[c][3];if(V.petit?n>=1:n<2)return false;const d=dist(S.hub,c);return d>=V.d[0]&&d<=V.d[1]});if(!L.length)return null;
  const c=alea(L,rnd),s=Math.round(en(...V.s)/5)*5,n=Math.round(en(...V.n)),b=Math.max(25e4,(S.der?.rec||0)*.009);
  if(!Object.keys(AVIONS).some(k=>AVIONS[k].s>=s&&peut(k,S.hub,c)&&(!V.ok||V.ok({t:k}))))return null;
  return{id:S.x.vs.n=(S.x.vs.n||0)+1,t,c,s,n,l:3,m:Math.round(b*V.q*n**.85*en(.8,1.35)*(1+.1*nivP(S,'primes'))/1e4)*1e4};
}
function remplirVs(S,rnd=Math.random){const v=S.x.vs;let g=12;while(v.o.length<4&&g--){const o=offreVs(S,rnd);if(o&&!v.o.some(y=>y.t===o.t))v.o.push(o)}}
function lancerVs(S,id,av){const v=S.x.vs,i=v.o.findIndex(o=>o.id===id),o=v.o[i],x=S.avions.find(y=>y.id===av);if(!o||!x||!okVs(S,o,x)||v.c.length>=maxVs(S))return false;
  v.o.splice(i,1);v.c.push({...o,av,p:Math.round(chance(x,S)*100)});x.vs=id;x.vl=x.l;x.l=null;return true}
function vsMois(S,r,rnd){
  const v=S.x.vs;if(!v)return;
  v.o=v.o.filter(o=>--o.l>0);
  for(const c of[...v.c])if(--c.n<1){v.c.splice(v.c.indexOf(c),1);const V=VOLS[c.t],x=S.avions.find(y=>y.id===c.av);if(!x)continue;
    delete x.vs;if(x.vl&&ligne(S,x.vl))x.l=x.vl;delete x.vl;
    if(rnd()*100<c.p){v.ok++;S.caisse+=c.m;S.x.et+=V.e;S.x.nm+=V.e;if(V.rep)rep(S,V.rep);r.msg.push(['Vol spécial réussi',V.nom+', '+nomV(c.c)+'. '+plur(V.e,'étoile')+'.',c.m,1])}
    else{rep(S,-3);r.msg.push(['Vol spécial raté',V.nom+' : une panne au mauvais moment. 3 points de réputation en moins.',0])}}
}

// ---------- influence : cinq régions à conquérir et à défendre
const RANGINF=3,PRIXI=.006,infl=(S,g)=>S.x?.inf?.[g]?.v??50, effI=(S,g)=>S.x?.inf?.88+.0024*infl(S,g):1;
const PAYSR=(()=>{const T={};for(const c in VILLES)(T[VILLES[c][5]]??=new Set()).add(VILLES[c][6]);return T})();
const paysServis=(S,g)=>new Set(actives(S).filter(l=>VILLES[l.c][5]===g).map(paysDe)).size;
const cibleI=(S,g)=>borne(8+17*S.x.inf[g].b+38*Math.min(1,paysServis(S,g)/PAYSR[g].size*1.8)+Math.max(0,S.rep-50)*.4,0,100);
const budgetI=S=>S.x?.inf?Object.values(S.x.inf).reduce((x,y)=>x+y.b,0):0, coutI=(S,rec)=>Math.round(rec*PRIXI*budgetI(S));
const prixOff=S=>Math.max(5e6,Math.round((S.der?.rec||0)*.06/1e6)*1e6), domines=S=>S.x?.inf?Object.values(S.x.inf).filter(y=>y.v>=80).length:0;
function infMois(S,r,rnd){
  const x=S.x;if(!x.inf){if(rang(S)<RANGINF||enDefi(S))return;x.inf={};for(const g in REGIONS)x.inf[g]={v:50,b:0,o:0};r.msg.push(['L’influence mondiale est ouverte','Cinq régions à conquérir, dans l’onglet Siège, puis Monde.',0,1]);return}
  for(const g in x.inf){const i=x.inf[g];i.v=Math.round((i.v+(cibleI(S,g)-i.v)*.12)*10)/10;i.o=0}
  if(rnd()<({detente:.08,normal:.15,expert:.2,extreme:.26})[S.mode]){const L=Object.keys(x.inf).filter(g=>x.inf[g].v>35);if(L.length){const g=alea(L,rnd),p=Math.round(10+rnd()*14);x.inf[g].v=Math.max(0,Math.round((x.inf[g].v-p)*10)/10);r.msg.push(['Tes rivales attaquent',REGIONS[g]+' : '+p+' points d’influence en moins.',0])}}
}
function offensive(S,g){const i=S.x.inf?.[g],p=prixOff(S);if(!i||i.o||S.caisse<p)return false;S.caisse-=p;i.v=Math.min(100,Math.round((i.v+12)*10)/10);i.o=1;return true}

// ---------- kérosène : bloquer le prix du moment
const prixK=S=>S.x?.ku?.n>0?S.x.ku.p:S.fuel, CONTRATSK={6:1.02,12:1.05,24:1.09};
function bloquer(S,n){if(!CONTRATSK[n]||S.x.ku?.n>0)return false;S.x.ku={p:Math.round(S.fuel*CONTRATSK[n]*1e3)/1e3,n};return true}

// ---------- confort à bord : ce que chaque attention coûte, et ce que les voyageurs en pensent selon la durée du vol
// c : coût par passager (négatif = recette), v : valeur ressentie en euros sur vol court, moyen, long
const CONFORT={
  encas:{nom:'Boisson et encas offerts',c:2,v:[2,3.5,3]}, repas:{nom:'Repas chaud',c:10,v:[2,10,24]}, wifi:{nom:'Wi-Fi gratuit',c:4,v:[2.5,6,11]},
  ecran:{nom:'Écran à chaque siège',c:5,v:[.5,5,15]}, bagage:{nom:'Bagage en soute offert',c:6,v:[3,8,13]}, kit:{nom:'Couverture et oreiller',c:3,v:[0,2,9]},
  siege:{nom:'Choix du siège payant',c:-4,v:[-2,-5,-7]}, vente:{nom:'Ventes à bord',c:-3,v:[-1.5,-2.5,-2]}, pub:{nom:'Publicités à bord',c:-2,v:[-1,-3,-5]}
};
const DUREES=['Moins de 1 500 km','De 1 500 à 4 500 km','Plus de 4 500 km'],tranche=d=>d<1500?0:d<4500?1:2;
const valC=(S,k,h)=>CONFORT[k].v[h]*(S.x.go?.[k]??1);
const confort=(S,d)=>{const L=S.x?.co?.[tranche(d)];if(!L?.length)return RIENC;const h=tranche(d);let c=0,v=0;for(const k of L){c+=CONFORT[k].c;v+=valC(S,k,h)}return{c,v:v>0?v*(1-Math.min(.25,Math.max(0,L.length-4)*.06)):v}},RIENC={c:0,v:0};
const nouvGouts=(S,rnd=Math.random)=>{S.x.go={};for(const k in CONFORT)S.x.go[k]=Math.round((.45+rnd()*1.15)*100)/100};
const avisC=(S,k,h)=>{const q=valC(S,k,h)-CONFORT[k].c;return q>3?3:q>.3?2:q>-1.5?1:0},AVIS=['À éviter','Peu utile','Apprécié','Très apprécié'];

// ---------- aéroports des autres hubs
const BATSH=['term','bout','gare'],nivH=(S,h,k)=>h===S.hub?nivB(S,k):S.x?.ah?.[h]?.[k]||0,totH=S=>Object.values(S.x?.ah||{}).reduce((x,y)=>x+Object.values(y).reduce((p,q)=>p+q,0),0);
const prixH=(S,h,k)=>Math.round(BATS[k].base*2.2**nivH(S,h,k)*(tal(S,'archi')?.8:1)/1e6)*1e6;
const gainH=S=>{if(!S.x?.ah||!S.der)return 0;let g=0;for(const h in S.x.ah){const n=S.x.ah[h].bout||0;if(n)g+=2.2*n*S.der.lignes.reduce((x,r)=>x+(r.k.startsWith(h+'-')?r.pax:0),0)}return Math.round(g)};

function mondeMois(S,r,rnd){
  const x=S.x;fretMois(S,r,rnd);vsMois(S,r,rnd);if(x.vs)remplirVs(S,rnd);infMois(S,r,rnd);
  if(x.ku?.n>0&&--x.ku.n<1)r.msg.push(['Contrat de kérosène terminé','Tu paies de nouveau le prix du moment.',0]);
  (x.kh??=[]).push(Math.round(S.fuel*100));if(x.kh.length>14)x.kh.shift();
  empireMois(S,r,rnd);
  if(x.co&&S.mois%12===11){nouvGouts(S,rnd);r.msg.push(['Les goûts des voyageurs changent','Regarde ce qu’ils aiment cette année, dans Confort à bord.',0])}
}
function validerMonde(p){ // anciennes ou mauvaises données : on enlève la partie abîmée, jamais la compagnie
  const x=p.x,n=v=>typeof v==='number'&&isFinite(v),ent=v=>Number.isInteger(v)&&v>=0,o=v=>v&&typeof v==='object'&&!Array.isArray(v);
  if(x.fr&&!(o(x.fr)&&n(x.fr.max)&&Object.keys(MARCHES).every(m=>n(x.fr.p?.[m])&&n(x.fr.v?.[m])&&Array.isArray(x.fr.h?.[m])&&o(x.fr.n?.[m])&&Object.entries(x.fr.n[m]).every(([t,q])=>CARGOS[t]&&ent(q)))))x.fr=null;
  if(x.vs&&!(o(x.vs)&&Array.isArray(x.vs.o)&&Array.isArray(x.vs.c)&&ent(x.vs.ok)&&[...x.vs.o,...x.vs.c].every(y=>y&&VOLS[y.t]&&VILLES[y.c]&&n(y.n)&&n(y.m)&&n(y.id)&&n(y.s))))x.vs=null;
  for(const a of p.avions){if(a.vs&&!(typeof a.vs==='string'&&Array.isArray(x.lv)&&x.lv.some(c=>c&&c.av===a.id&&'L'+c.r===a.vs))&&!x.vs?.c.some(c=>c.id===a.vs&&c.av===a.id)){delete a.vs;delete a.vl}}
  if(x.vs)x.vs.c=x.vs.c.filter(c=>p.avions.some(a=>a.id===c.av&&a.vs===c.id));
  if(x.inf&&!(o(x.inf)&&Object.keys(REGIONS).every(g=>o(x.inf[g])&&n(x.inf[g].v)&&ent(x.inf[g].b)&&x.inf[g].b<4)))x.inf=null;
  if(x.ku&&!(n(x.ku.p)&&n(x.ku.n)))x.ku=null;
  if(x.co&&!(Array.isArray(x.co)&&x.co.length===3&&x.co.every(L=>Array.isArray(L)&&L.every(k=>CONFORT[k]))))x.co=null;
  if(x.go&&!(o(x.go)&&Object.values(x.go).every(n)))x.go=null;
  if(x.ah&&!(o(x.ah)&&Object.values(x.ah).every(y=>o(y)&&Object.entries(y).every(([k,v])=>BATSH.includes(k)&&ent(v)&&v<=MAXB))))x.ah=null;
  if(x.kh&&!(Array.isArray(x.kh)&&x.kh.every(n)))x.kh=null;
}
