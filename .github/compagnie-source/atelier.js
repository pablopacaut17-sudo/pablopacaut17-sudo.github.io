// L'atelier : dire en une touche quoi changer sur chaque ligne. Puis la maîtrise des lignes, les défis éclair et les lignes à sauver.
// Rangé dans S.x : ec (défis éclair), sv (ligne à sauver) ; dans chaque ligne : mx (mois réussis).

// ---------- atelier : la meilleure action pour chaque ligne, chiffrée par mois
const noteL=r=>{const e=r.rec+r.fret,m=e?r.net/e:0;return r.net<0?3:m>=.3?0:m>=.12?1:2},NOTES=['Excellente','Bonne','Fragile','En perte'];
function planL(S,l,vite){
  const r=calculLigne(S,l);if(!r.places||l.age<2)return null;
  const b=reglage(S,l),g=b.net-r.net,seuil=Math.max(4e3,(r.rec+r.fret)*.012),P=[];
  if(g>seuil)P.push({t:'reg',g,prix:b.prix,f:b.f});
  const B={...l,prix:b.prix,f:b.f},av=avionsDe(S,l.k);
  if(!l.pub&&l.age>26){const c=coutPub(S,l),q=calculLigne(S,{...l,pub:3,age:6}).net-r.net-c/3;if(q>seuil)P.push({t:'pub',g:q,c})}
  if(!vite||b.net<0){
    const D=calculLigne(S,B);
    if(b.net>0&&D.dem>D.places*1.25&&b.f>.9){const t=av[0].t,T=Object.create(S);T.avions=[...S.avions,{t,l:l.k,cab:av[0].cab,age:0,u:0}];const q=reglage(T,l).net-r.net-(siege(T)-siege(S)),c=AVIONS[t].l*B_depot(S);if(q>seuil&&!interdit(S,t)&&S.caisse>=c)P.push({t:'plus',g:q,m:t,c,cab:av[0].cab})}
    if(b.net<0&&l.age>2){
      const T=Object.create(S);T.avions=S.avions.filter(x=>x.l!==l.k);const q=meilleurs(T,{...l,age:Math.max(3,l.age)},1)[0];
      if(q&&q.net>(siege(S)-siege(Object.assign(Object.create(S),{avions:S.avions.slice(1)})))*.6)P.push({t:'swap',g:q.net-r.net,m:q.t,c:AVIONS[q.t].l*B_depot(S)});else P.push({t:'stop',g:-r.net})}
  }
  for(const p of P)p.g*=.84; // part des ventes qui repart en frais généraux
  return P.length?{k:l.k,net:r.net,...P.sort((x,y)=>y.g-x.g)[0],reg:P.find(p=>p.t==='reg')}:null;
}
const B_depot=S=>B.depot(S);
function plansL(S){ // les grandes lignes d'abord pour les calculs d'avions, toutes pour les réglages
  const L=actives(S).filter(l=>!l.moi);return L.map(l=>planL(S,l,L.length>60)).filter(Boolean).sort((a,b)=>b.g-a.g);
}
function appliquerP(S,p){
  const l=ligne(S,p.k);if(!l)return false;
  const regle=()=>{const b=reglage(S,l);l.prix=b.prix;l.f=b.f};
  if(p.t==='reg'){l.prix=p.prix;l.f=p.f;return true}
  if(p.t==='pub'){const c=coutPub(S,l);if(l.pub||S.caisse<c)return false;S.caisse-=c;l.pub=3;l.age=Math.min(l.age,6);regle();return true}
  if(p.t==='plus'||p.t==='swap'){
    const x=nouvelAvion(S,p.m,'loc');if(S.caisse<x.paye||interdit(S,p.m))return false;
    if(p.t==='swap'){S.avions=S.avions.filter(y=>y.l!==l.k||y.achat);for(const y of S.avions)if(y.l===l.k)y.l=null}
    S.caisse-=x.paye;x.l=l.k;if(p.cab)x.cab=p.cab;S.avions.push(x);
    if(p.t==='swap'){l.prix=prixRef(dist(l.o,l.c));l.f=1}regle();return true}
  if(p.t==='stop'){S.avions=S.avions.filter(y=>y.l!==l.k||y.achat);for(const y of S.avions)if(y.l===l.k)y.l=null;S.lignes=S.lignes.filter(y=>y!==l);delete S.conc[l.k];return true}
  return false;
}
planL=bloc(planL);plansL=bloc(plansL);appliquerP=bloc(appliquerP);

// ---------- maîtrise : une ligne longtemps bénéficiaire et bien remplie fidélise ses clients
const PALM=[6,18,36,60,96],nivL=l=>{const m=l.mx||0;let n=0;while(n<5&&m>=PALM[n])n++;return n},bonusL=l=>l.mx>5?1+.015*nivL(l):1;
const totMx=S=>S.lignes.reduce((a,l)=>a+nivL(l),0);

// ---------- défis éclair : trois mois pour viser bronze, argent ou or ; chaque or durcit la suite
const DUREEC=3,MEDE=[[2,.05],[5,.12],[9,.25]],ECLAIRS={ // u : % ou € ; bas : valeur à faire baisser
  marge:{nom:'Les comptes serrés',ico:'🧮',txt:'Garder en bénéfices, sur les 3 mois, cette part des ventes :',u:'%'},
  pax:{nom:'Le grand rush',ico:'🏃',txt:'Passagers à transporter en 3 mois :'},
  plein:{nom:'Plus une place libre',ico:'💺',txt:'Remplissage moyen sur les 3 mois :',u:'%'},
  ben:{nom:'Zéro ligne rouge',ico:'🟢',txt:'Part de lignes bénéficiaires au dernier mois :',u:'%'},
  star:{nom:'La ligne en or',ico:'⭐',txt:'Bénéfice d’une seule ligne en un mois :',u:'€'},
  reg:{nom:'Cap sur une région',ico:'🧭',txt:'Passagers vers cette région en 3 mois :'},
  ouv:{nom:'Les pionniers',ico:'🗺️',txt:'Nouvelles lignes à ouvrir en 3 mois :'},
  rep:{nom:'L’opération séduction',ico:'💛',txt:'Points de réputation à gagner :'},
  eco:{nom:'La chasse au gaspi',ico:'✂️',txt:'Baisse du coût par passager :',u:'%'}
};
const coutPax=r=>r.pax?(r.carb+r.vol+r.aero+r.serv+r.loyer)/r.pax:0,partB=(S,r)=>100*prof(S,r);
const paxReg=(S,r,g)=>lignesOk(S,r).reduce((a,y)=>a+(VILLES[ligne(S,y.k).c][5]===g?y.pax:0),0);
function offresC(S,rnd=Math.random){
  const x=S.x,E=x.ec??={n:0,o:[],c:null,md:0,or:0,j:-1},R=[0,1,2].map(i=>calculMois(Object.assign(Object.create(S),{fx:[],mois:S.mois+i}))),so=f=>R.reduce((a,r)=>a+f(r),0);
  const dur=1+.07*Math.min(12,E.n),g=alea(Object.keys(REGIONS),rnd),r0=R[0],O=[],K=Object.keys(ECLAIRS),un=v=>Math.round(v*10)/10,mil=v=>v>1e6?Math.round(v/1e4)*1e4:Math.ceil(v/100)*100;
  const V={marge(){const b=100*so(r=>r.net)/Math.max(1,so(r=>r.rec+r.fret)),q=Math.max(0,b-1);return[1.5,4,7].map(d=>un(q+d*dur))},
    pax(){const b=so(r=>r.pax)*.97;return b>500&&[.04,.1,.18].map(d=>mil(b*(1+d*dur)))},
    plein(){const b=100*so(r=>r.pax)/Math.max(1,so(r=>r.places)),h=96.4-b;return h>2.5&&[.25,.5,.75].map(d=>un(b+h*Math.min(.92,d*(1+.015*E.n))))},
    ben(){const b=partB(S,r0);return b<93&&[.35,.65,.95].map(d=>un(b+(100-b)*d))},
    star(){const b=Math.max(0,...lignesOk(S,r0).map(y=>y.net));return b>2e4&&[.12,.3,.55].map(d=>Math.ceil(b*(1+d*dur)/1e4)*1e4)},
    reg(){const b=so(r=>paxReg(S,r,g))*.94;return[.12,.3,.6].map((d,i)=>mil(b*(1+d*dur)+2e3*(i+1)))},
    ouv(){const q=1+rang(S)/2;return[2,4,7].map(d=>Math.round(d*q*dur))},
    rep(){return S.rep<80&&[3,7,12].map(d=>Math.round(d*(1+.02*E.n)))},
    eco(){return[2,5,9].map(d=>un(d*dur))}};
  while(O.length<3&&K.length){const t=K.splice(Math.floor(rnd()*K.length),1)[0],b=r0.pax&&V[t]();if(b&&b[0]<b[1]&&b[1]<b[2])O.push({t,b,p:t==='reg'?g:'',z:t==='rep'?S.rep:t==='eco'?so(r=>coutPax(r))/3:0})}
  E.o=O;
}
function lancerC(S,i){const E=S.x.ec,o=E?.o[i];if(!o||E.c)return false;E.c={...o,m:DUREEC,f:0,a:0,d:0};E.o=[];return true}
function eclairMois(S,r,rnd){
  const x=S.x,E=x.ec,c=E?.c;if(!c){if(!E&&S.hist.length>=4||E&&!E.o.length)offresC(S,rnd);return}
  const A={marge:[r.net,r.rec+r.fret],plein:[r.pax,r.places],eco:[r.pax?coutPax(r):c.z,1]}[c.t];
  if(A){c.a+=A[0];c.d+=A[1];c.f=c.t==='eco'?100*(1-c.a/c.d/Math.max(1,c.z)):c.d?100*c.a/c.d:0}
  else c.f=({pax:()=>c.f+r.pax,ben:()=>partB(S,r),star:()=>Math.max(c.f,0,...lignesOk(S,r).map(y=>y.net)),reg:()=>c.f+paxReg(S,r,c.p),ouv:()=>c.f+S.lignes.filter(l=>l.age===1).length,rep:()=>S.rep-c.z})[c.t]();
  if(--c.m>0)return;
  const n=c.b.filter(b=>c.f>=b-1e-6).length;E.c=null;
  if(n){const[e,q]=MEDE[n-1],m=Math.round(Math.max(2e5,(S.der?.rec||0)*q)/1e4)*1e4;E.md++;if(n===3){E.or++;E.n++}x.et+=e;x.nm+=e;S.caisse+=m;r.msg.push(['Défi éclair réussi',ECLAIRS[c.t].nom+'. '+MEDAILLES[3-n]+', '+plur(e,'étoile')+'.',m,1])}
  else r.msg.push(['Défi éclair manqué',ECLAIRS[c.t].nom+'. Tu ne perds rien. D’autres défis t’attendent.',0]);
  offresC(S,rnd);
}

// ---------- ligne à sauver : une vraie liaison difficile, à rendre bénéficiaire
const DURSV=10,BUTS_S=3;
function offreS(S,rnd=Math.random){
  const x=S.x,o=alea(S.hubs,rnd),T=Object.create(S);T.fx=[];let b=null;
  const pris=new Set(S.lignes.map(l=>l.k)),C=Object.keys(VILLES).filter(c=>c!==o&&!S.hubs.includes(c)&&!pris.has(cle(o,c))&&!pris.has(cle(c,o))&&dist(o,c)>300&&dist(o,c)<3000+rang(S)*1800&&VILLES[c][3]>=1);
  for(let i=0;i<14&&C.length;i++){const c=C.splice(Math.floor(rnd()*C.length),1)[0],m=meilleurs(T,{...nouvelleLigne(o,c),age:3},1)[0];if(m&&m.net>15e3&&(!b||m.net<b.q))b={c,q:m.net}}
  x.sv=b?{...x.sv,o,c:b.c,n:DURSV,f:0,w:0}:{...x.sv,o:'',c:'',n:0,f:0,w:3};x.sv.ok??=0;
}
function sauverMois(S,r,rnd){
  const x=S.x;if(S.lignes.length<4)return;const v=x.sv;if(!v)return offreS(S,rnd);if(!v.c)return--v.w<1?offreS(S,rnd):0;
  const y=r.lignes.find(y=>y.k===cle(v.o,v.c));if(y?.places&&y.net>0)v.f++;
  if(v.f>=BUTS_S){const m=Math.round(Math.max(5e5,(S.der?.rec||0)*.1)/1e4)*1e4;v.ok++;S.caisse+=m;x.et+=5;x.nm+=5;rep(S,2);r.msg.push(['Ligne sauvée',nomV(v.o)+' – '+nomV(v.c)+'. '+plur(5,'étoile')+'.',m,1]);v.c='';v.w=1}
  else if(--v.n<1){r.msg.push(['Ligne non sauvée',nomV(v.o)+' – '+nomV(v.c)+'. Une autre arrive bientôt.',0]);v.c='';v.w=2}
}

function atelierMois(S,r,rnd){
  if(horsE(S))return;const M=new Map(r.lignes.map(y=>[y.k,y]));let n=0,e=0;
  for(const l of S.lignes){const y=M.get(l.k);if(y?.places&&y.net>0&&y.taux>=.8){const a=nivL(l);l.mx=(l.mx||0)+1;const b=nivL(l);if(b>a){n++;if(b===3)e++;if(b===5)e+=2}}}
  e=Math.min(e,10);if(n){S.x.et+=e;S.x.nm+=e;if(e)r.msg.push(['Maîtrise des lignes','Lignes montées de niveau : '+n+'. '+plur(e,'étoile')+'.',0])}
  eclairMois(S,r,rnd);sauverMois(S,r,rnd);
}
function validerAtelier(p){
  const x=p.x,n=v=>typeof v==='number'&&isFinite(v),ent=v=>Number.isInteger(v)&&v>=0,o=v=>v&&typeof v==='object'&&!Array.isArray(v);
  const ok=y=>o(y)&&ECLAIRS[y.t]&&Array.isArray(y.b)&&y.b.length===3&&y.b.every(n)&&n(y.z)&&(y.t!=='reg'||REGIONS[y.p]);
  for(const l of p.lignes)if(l.mx!==undefined&&!ent(l.mx))delete l.mx;
  if(x.ec){if(!(o(x.ec)&&['n','md','or'].every(k=>ent(x.ec[k]))&&Array.isArray(x.ec.o)&&x.ec.o.every(ok)))x.ec=null;else if(x.ec.c&&!(ok(x.ec.c)&&['m','f','a','d'].every(k=>n(x.ec.c[k]))))x.ec.c=null}
  if(x.sv&&!(o(x.sv)&&(!x.sv.c||VILLES[x.sv.c]&&VILLES[x.sv.o])&&['n','f','w','ok'].every(k=>n(x.sv[k]))))x.sv=null;
}
