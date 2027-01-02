// Piloter : un simulateur d'atterrissage vu de côté, avec les avions du jeu. Modèle de vol simplifié mais calculé : portance, traînée, poussée, vent, densité de l'air.
// Longueurs, pentes et altitudes de pistes réelles (OurAirports). Vitesses d'approche rangées selon les catégories officielles A à E, donc approchées.
// Rangé dans S.x.pi : xp, n (licences obtenues), ex (meilleurs scores aux aéroports célèbres), m (mois du dernier vol de ligne), or (atterrissages parfaits), t (atterrissages).
const PI0=()=>({xp:0,n:0,ex:{},m:-1,or:0,t:0,ap:[],av:[]}),GRADES=[[0,'Élève pilote'],[300,'Copilote'],[1200,'Commandant de bord'],[3500,'Instructeur'],[8000,'Pilote d’essai'],[16000,'As des as']];
const grade=x=>GRADES.filter(g=>x>=g[0]).length-1;
const vref=t=>{const A=AVIONS[t],he='hHmn'.includes(A.k);return A.k==='c'?83:A.s<25&&he?37:he?44+Math.min(14,A.s/6):A.s>480?71:60+Math.min(15,A.s/20)}; // m/s
const CIEL={jour:['#3f86c9','#bfe0f5'],soir:['#3b3f78','#f4a368'],nuit:['#050b1c','#1b2c50'],gris:['#7f8d99','#c9d1d7'],aube:['#5a6fae','#f8cfa4']};
// Aéroports célèbres : code, avion qui y va ou y est allé, pente d'approche (degrés), pente de piste (%), rafales, décor, ciel
const CELEBRES=[['SXM','Boeing 747-400',3,0,1.2,'mer','jour'],['GIB','Airbus A320',3,0,2.4,'mer','jour'],['LYR','Boeing 737-800',3,0,1.8,'monts','nuit'],['INN','Airbus A319',3.5,0,3,'monts','jour'],['ZQN','Airbus A320',3.2,0,2.4,'monts','aube'],
  ['FNC','Airbus A320',3,0,3.6,'mer','jour'],['LPB','Boeing 737-800',3,0,1.6,'monts','jour'],['PBH','Airbus A319',3.8,0,2.6,'monts','jour'],['TGU','Boeing 757-200',3.6,0,2,'ville','jour'],['JSI','Boeing 757-200',3,0,2.2,'mer','soir'],
  ['LCY','Embraer E190',5.5,0,2,'ville','gris'],['BRR','Twin Otter',3.5,0,2.6,'plage','gris'],['SBH','Twin Otter',4.5,-2,2.2,'mer','jour'],['LUA','Twin Otter',3.5,11.7,2.4,'monts','aube'],['SAB','Twin Otter',4,0,3,'mer','jour']];
const typeN=n=>Object.keys(AVIONS).find(t=>AVIONS[t].nom===n)||Object.keys(AVIONS).find(t=>AVIONS[t].nom.includes(n));
const celebres=()=>CELEBRES.filter(c=>VILLES[c[0]]&&typeN(c[1]));
const nomCel=c=>c==='SAB'?'Saba':nomV(c),piste=c=>{const v=VILLES[c]?.[7];return{l:v?.piste||2500,a:v?.alt||0}};
const MAXLIC=30;
function volLigne(S,rnd=Math.random){ // un de tes avions, sur une de tes lignes, vers une vraie piste
  const A=S.avions.filter(a=>a.l&&!a.neuf&&ligne(S,a.l)&&piste(ligne(S,a.l).c).l>1100);if(!A.length)return null;const a=alea(A,rnd),l=ligne(S,a.l),n=S.x.pi?.n||0;
  return{k:'ligne',c:l.c,t:a.t,gs:3,pp:0,raf:.3+Math.min(2,n*.12)+rnd()*.6,vent:rnd()*6,dec:VILLES[l.c][5]==='OC'?'mer':alea(['plaine','ville','monts','mer'],rnd),ciel:alea(['jour','jour','soir','nuit','gris','aube'],rnd),auto:n<4,aide:1};
}
function volLicence(S,n){ // trente examens de plus en plus durs, les mêmes pour tous
  const g=i=>{const x=Math.sin((n+1)*12.9898+i*78.233)*43758.5453;return x-Math.floor(x)},T=['Airbus A320','ATR 72-600','Boeing 737-800','Embraer E190','Airbus A330-300','Boeing 777-300ER','Airbus A380-800','Boeing 747-400'].map(typeN).filter(Boolean),V=['NCE','LYS','BGO','MLE','HKG','DCA','KTM','JFK','TIV','AGA'].filter(c=>VILLES[c]);
  const own=[...new Set(S.avions.filter(a=>!a.neuf).map(a=>a.t))];let t=n<2?T[0]:own.length&&g(1)<.5?own[Math.floor(g(2)*own.length)]:T[Math.floor(g(3)*Math.min(T.length,3+n/2))],c=V[Math.floor(g(4)*V.length)];
  if(piste(c).l<2400&&vref(t)>70)c='NCE';
  return{k:'lic',n,c,t,gs:3,pp:0,raf:Math.min(4,.2+n*.15),vent:n>2?g(5)*9:0,dec:['mer','plaine','monts','ville'][Math.floor(g(6)*4)],ciel:n<2?'jour':['jour','soir','nuit','gris','aube'][Math.floor(g(7)*5)],auto:n<4,aide:n<10,mouille:n>6&&g(8)<.5,brume:n>9&&g(9)<.45,panne:n>12&&g(10)<.4};
}
const volCelebre=i=>{const[c,a,gs,pp,raf,dec,ciel]=celebres()[i];return{k:'cel',c,t:typeN(a),gs,pp,raf,vent:2,dec,ciel,auto:false,aide:0}};

// ---------- physique : un pas de temps. x mètres depuis le seuil, h hauteur au-dessus du seuil, v vitesse air, g pente de la trajectoire, p assiette (degrés)
function departP(V){
  const P=piste(V.c),L=V.pl||P.l,sig=(1-2.2558e-5*Math.min(4500,P.a))**4.256,vr=vref(V.t),court=L<1000,but=court?L*.14:Math.min(320,L*.14),d=court?1500:V.k==='lic'&&V.n<2?3000:3600,x=-d;
  return{V,L,but,vr,f:1/Math.sqrt(sig),x,h:(but-x)*Math.tan(V.gs*Math.PI/180),v:vr*1.03,g:-V.gs,p:5-V.gs,cg:-V.gs,th:.32,ct:.32,t:0,sol:0,w:0,u:0,wt:0,ut:0,frein:0,fin:null,vs:0,td:null,court};
}
function pasP(s,dt,c,rnd=Math.random){ // c : {h haut, b bas, plus, moins, frein}
  if(s.fin)return;const R=Math.PI/180,V=s.V,he='hHmn'.includes(AVIONS[V.t].k);s.t+=dt;
  if(Math.floor(s.t/1.3)!==Math.floor((s.t-dt)/1.3)){const q=V.raf*Math.min(1,(s.h+12)/60);s.wt=(rnd()-.5)*2*q;s.ut=(rnd()-.5)*3*q}
  s.w+=(s.wt-s.w)*dt*1.4;s.u+=(s.ut-s.u)*dt*1.1;
  const hp=s.x>0?s.x*V.pp/100:0,ha=s.h-hp;
  if(!s.sol){
    // commandes électriques, comme sur un Airbus : la touche règle la pente de descente, l'avion la garde tout seul
    if(c.h)s.cg+=2*dt;if(c.b)s.cg-=2*dt;s.cg=Math.max(-9,Math.min(8,s.cg));if(V.auto){ // premiers vols : l'ordinateur évite les grosses erreurs
      if(ha>15){if(!c.h&&!c.b)s.cg+=(-V.gs-s.cg)*dt*.5;s.cg=Math.max(-V.gs-2.2,Math.min(-V.gs+2.2,s.cg))}else s.cg=Math.max(-V.gs-.2,Math.min(-.35-ha*.13,s.cg))}
    {const q=Math.max(.45,(s.v/s.vr)**2),cp=Math.max(-8,Math.min(14,s.g+7/q-2+(s.cg-s.g)*.9));s.p+=Math.max(-6*dt,Math.min(6*dt,(cp-s.p)*Math.min(1,dt*3.5)))}
    if(V.auto){s.ct=Math.max(.04,Math.min(1,s.ct+((s.vr*1.03-s.v)*.05-(s.dv||0)*.12)*dt*3));if(ha<9)s.ct=Math.max(0,s.ct-dt*.5)}else{if(c.plus)s.ct=Math.min(1,s.ct+.45*dt);if(c.moins)s.ct=Math.max(0,s.ct-.45*dt)}
    const mx=V.panne&&s.t>9?.55:1;s.th+=(Math.min(mx,s.ct)-s.th)*Math.min(1,dt*(he?2.5:1.1));
    const va=Math.max(15,s.v+s.u),al=s.p-s.g+s.w/va/R,q=(va/s.vr)**2,env=AVIONS[V.t].E,sol=ha<env/2?1+.07*(1-ha/(env/2)):1;
    let cl=(al+2)/7*sol;s.dec=al>13;if(s.dec)cl*=Math.max(.45,1-(al-13)*.16);const tr=q*(.06+.06*cl*cl),po=s.th*.27;
    s.dv=9.81*(po-tr-Math.sin(s.g*R));s.v+=s.dv*dt;s.g+=9.81/Math.max(20,s.v)*(q*cl-Math.cos(s.g*R))*dt/R;s.g=Math.max(-25,Math.min(20,s.g));
    s.vs=s.v*s.f*Math.sin(s.g*R);s.gs=s.v*s.f*Math.cos(s.g*R)-V.vent;s.x+=s.gs*dt;s.h+=s.vs*dt;
    const h2=s.x>0?s.x*V.pp/100:0;
    if(s.h<=h2){const rel=s.vs-s.gs*(s.x>0?V.pp/100*.4:0);s.h=h2;
      if(s.x<0){s.fin='court';return}if(s.x>s.L){s.fin='long';return}
      s.td={x:s.x,fpm:Math.round(-rel*196.85),v:s.v,p:s.p};if(-rel>5.2){s.fin='dur';return}s.sol=1;s.ct=0}
    else if(s.x>s.L*.75||s.h>Math.max(420,(s.but+3600)*Math.tan(V.gs*R)*1.9))s.fin='remise';
  }else{
    s.p+=(-.5-s.p)*Math.min(1,dt*.9);s.th=Math.max(0,s.th-dt*.8);s.g=0;s.h=Math.max(0,s.x)*V.pp/100;s.vs=0;
    const fr=c.frein||c.b||V.auto?(V.mouille?2.1:3.3):0,inv=s.gs>18?1:0;s.frein=!!fr;s.gs-=(.35+inv*.7+fr+9.81*V.pp/100)*dt;s.v=s.gs/s.f;s.x+=Math.max(0,s.gs)*dt;
    if(s.x>s.L){s.fin=s.gs>6?'bout':'pose';s.xf=s.x}else if(s.gs<=3)s.fin='pose';
  }
}
function noteP(s){ // sur 100 : douceur 40, endroit 30, vitesse 15, distance restante 15
  const T=s.td,c=v=>Math.max(0,Math.min(1,v));if(s.fin!=='pose'||!T)return{n:0};
  const a=40*c(1-(T.fpm-170)/480),z=s.court?s.L*.05:80,b=30*c(1-(Math.abs(T.x-s.but-(s.court?0:60))-z)/(s.court?s.L*.16:380)),v=15*c(1-(Math.abs(T.v/s.vr-.98)-.05)/.15),r=15*c((1-s.x/s.L)/.12);
  const nez=T.p<.3?18:T.p>11.5?15:0;return{n:Math.max(1,Math.round(a+b+v+r-nez)),a:Math.round(a),b:Math.round(b),v:Math.round(v),r:Math.round(r),nez};
}
function gagnerP(S,V,n,s){ // ce que le vol rapporte ; rien n'est jamais perdu
  const x=S.x,p=x.pi??=PI0(),G=[];const et=e=>{if(e){x.et+=e;x.nm+=e;G.push(plur(e,'étoile'))}};const g0=grade(p.xp);
  p.ap??=[];p.av??=[];const dec=V.ph==='dec'||V.le<4;n>0&&!dec&&p.t++;p.xp+=Math.round(n*(V.as===2?1.6:V.as===1?1.25:1));if(n>=90&&!dec)p.or++;if(n>0&&!dec&&s?.td?.fpm){const f=Math.round(s.td.fpm);if(!p.dx||f<p.dx[0])p.dx=[f,V.c,V.t]}if(V.mi&&s?.complet)p.km=(p.km||0)+V.mi.km;if(n>=50&&!(V.le<4)){if(!p.av.includes(V.t)){p.av.push(V.t);G.push('Nouvel avion au carnet : '+AVIONS[V.t].nom);if(p.av.length%10===0)et(2)}if(!p.ap.includes(V.c)){p.ap.push(V.c);G.push('Nouvel aéroport au carnet : '+nomV(V.c));if(p.ap.length%10===0)et(2)}}
  if(V.k==='ligne'&&p.m!==S.mois&&n>=50){p.m=S.mois;et(n>=90?3:n>=70?2:1);if(n>=90)rep(S,1);const l=n>=70&&S.lignes.find(l=>l.c===V.c&&!l.pub&&S.avions.some(a=>a.l===l.k&&a.t===V.t));if(l){l.pub=3;G.push('Publicité offerte 3 mois vers '+nomV(l.c))}}
  if(V.k==='ecole'&&n>=50&&V.le===(p.ec|0)){p.ec=V.le+1;et(p.ec===6?4:1)}
  if(V.k==='jour'){const j=V.jd;if(p.jd!==j)p.jb=p.jq=0;if(n>=50&&p.jr!==j){p.js=p.jr===j-1?(p.js|0)+1:1;p.jr=j;p.jm=Math.max(p.jm|0,p.js);et(p.js%7===0?6:2)}if(n>=90&&(p.jb|0)<90)et(1);p.jb=Math.max(p.jb|0,n);if(n>0)p.jq=Math.max(p.jq|0,(n+10*(V.as|0))*1e3+Math.max(0,99-Math.round((s?.td?.fpm||990)/10))*10+(V.as|0));p.jd=j}
  if(V.k==='lic'&&n>=60&&V.n===p.n){p.n++;et(3+Math.floor(V.n/5))}
  if(V.k==='cel'){const a=p.ex[V.c]||0,q=v=>v>=90?3:v>=70?2:v>=50?1:0;if(n>a)p.ex[V.c]=n;et((q(n)-q(a))*2>0?(q(n)-q(a))*2:0)}
  if(grade(p.xp)>g0){et(5);G.push(GRADES[grade(p.xp)][1])}
  return G;
}
// l'atterrissage du jour : le même avion, la même piste et le même temps pour tout le monde
const jourN=(d=new Date())=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5),serie=p=>p?.jr>=jourN()-1?p.js|0:0;
function volJour(j=jourN()){
  const g=i=>{const x=Math.sin(j*12.9898+i*78.233)*43758.5453;return x-Math.floor(x)},T=Object.keys(AVIONS).filter(t=>AVIONS[t].s>=40&&AVIONS[t].y>=1958).sort(),t=T[Math.floor(g(1)*T.length)],C=Object.keys(VILLES).filter(c=>VILLES[c][3]>=5&&piste(c).l>=Math.max(1900,AVIONS[t].p*.9)).sort(),c=C[Math.floor(g(2)*C.length)]||'CDG';
  return{t,c,te:['jour','jour','soir','nuit','gris','pluie','jour','neige','brouillard'][Math.floor(g(3)*(Math.abs(VILLES[c][1])>40?9:6))],ve:['calme','moyen','moyen','fort'][Math.floor(g(4)*4)],jd:j};
}
function volEcole(i){const L=LECONS[i],o=volLibre({t:typeN('Airbus A320neo'),c:'NCE',r:0,e:0,ph:L.ph,te:'jour',ve:'calme',as:0,pn:0,g:3});return{...o,k:'ecole',le:i,D:L.D,o:null,vent:[o.vent[0],0],raf:0}}
// arriver à la porte : une étoile par nouvel aéroport, des points à chaque fois
function gagnerT(S,V,tx){const x=S.x,p=x.pi,G=[];if(!p||!tx)return G;p.pg=(p.pg|0)+1;p.xp+=Math.round(tx.n*.4);p.po??=[];if(tx.n>=50&&!p.po.includes(V.c)){p.po.push(V.c);x.et++;x.nm++;G.push('Première arrivée à la porte ici, '+plur(1,'étoile'))}return G}
const medC=S=>Object.values(S.x.pi?.ex||{}).filter(n=>n>=50).length;
function validerPilote(p){const q=p.x.pi,e=v=>Number.isInteger(v);if(!q)return;if(typeof q!=='object'||!['xp','n','m','or','t'].every(k=>e(q[k]))||!q.ex||typeof q.ex!=='object'||!Object.values(q.ex).every(e)||q.n>MAXLIC){p.x.pi=null;return}for(const k of['ec','jd','jr','js','jb','jm','jq'])if(k in q&&!(e(q[k])&&q[k]>=0&&q[k]<1e6))delete q[k];if(q.ec>6)q.ec=6;if('pg'in q&&!(e(q.pg)&&q.pg>=0))delete q.pg;for(const[k,D]of[['ap',VILLES],['po',VILLES],['av',AVIONS]])q[k]=Array.isArray(q[k])?[...new Set(q[k])].filter(c=>typeof c==='string'&&D[c]):[]}

// ---------- les mêmes vols, vus du cockpit
const NIVP=['Débutant','Pilote','Commandant'];let nvPi=0;try{nvPi=+(localStorage.getItem('compagnie-niveau')||0)%3||0}catch{}
const BOUTC={SXM:'10',GIB:'27',LYR:'28',INN:'26',ZQN:'23',FNC:'05',LPB:'10',PBH:'15',TGU:'02',JSI:'01',LCY:'27',BRR:'',SBH:'10',LUA:'06',SAB:'12'};
function en3D(V){ // les données des pistes doivent être chargées
  if(V.r!=null)return V;const W={...V},ap=aeroport(V.c),n=V.n||0,h=i=>{const v=Math.sin((n+1)*7.13+i*31.7+V.c.charCodeAt(1))*9871.3;return v-Math.floor(v)},kt=V.k==='lic'?Math.min(24,2+n*.8):V.k==='cel'?6+V.raf*3.2:3+V.raf*4;
  let d=Math.floor(h(1)*360),f=faceVent(ap,d,ficheVol(V.t).A.p*.6);const num=V.k==='cel'&&BOUTC[V.c];if(num)ap.P.forEach((q,r)=>q.n.forEach((x,e)=>{if(x.replace(/\D/g,'')===num)f=[r,e]}));
  const cap=ap.P[f[0]].h+(f[1]?180:0);d=(cap+(h(2)-.5)*(V.k==='lic'?20+n*4:90)+360)%360;
  Object.assign(W,{r:f[0],e:f[1],vent:[Math.round(d),Math.round(kt)],as:V.k==='lic'?(n<7?0:n<20?1:2):nvPi,ph:V.k==='lic'?(n>3&&n%5===4?'dec':n>5&&n%3===2?'app':'fin'):'fin',m:.9,raf:Math.min(3,V.raf*.62),pp:V.pp||null});if(V.brume){W.base=110;W.vis=2600}return W;
}
const TEMPS={reel:{ciel:'jour'},jour:{ciel:'jour'},soir:{ciel:'soir'},nuit:{ciel:'nuit'},gris:{ciel:'gris'},pluie:{ciel:'gris',mouille:1,vis:9e3,base:420},brouillard:{ciel:'gris',vis:1500,base:85},neige:{ciel:'gris',mouille:1,glace:1,vis:3200,base:260},orage:{ciel:'gris',mouille:1,vis:11e3,base:750,orage:1}},VENTS={calme:[3,.1],moyen:[12,.9],fort:[24,2],tempete:[36,3]};
const txtMeteo=m=>{const v=Meteo.vol(m),T={jour:'beau temps',soir:'au coucher du soleil',aube:'au lever du soleil',nuit:'de nuit',gris:'ciel couvert',pluie:'sous la pluie',neige:'sous la neige',brouillard:'dans le brouillard',orage:'sous l’orage'};return`En ce moment : ${T[v.te]}, ${v.tp} °C, vent du ${v.vent[0]}° à ${v.vent[1]} nœuds.`};
function volLibre(o){ // o : t, c, r, e, ph, te, ve, as, pn
  const pente=CELEBRES.find(c=>c[0]===o.c);
  const ap=aeroport(o.c),F=ficheVol(o.t),re=o.te==='reel'&&o.mt?.[o.c]?Meteo.vol(o.mt[o.c]):null,[kt,raf]=VENTS[o.ve],g=i=>{const v=Math.sin((o.g||1)*3.7+i*17.1)*9871.3;return v-Math.floor(v)};let r=o.r,e=o.e,d;if(re&&(r==null||!ap.P[r]))[r,e]=faceVent(ap,re.vent[0],F.A.p*.6);else if(r==null||!ap.P[r]){const p=ap.P.reduce((a,p,i)=>p.l>ap.P[a].l?i:a,0);r=p;const q=BOUTC[o.c],P=ap.P[p];e=q&&P.n[1].startsWith(q)?1:q&&P.n[0].startsWith(q)?0:g(1)<.5?0:1;if(q&&pente?.[3]&&/^(dec|tout|roul)$/.test(o.ph))e=1-e}
  d=(ap.P[r].h+(e?180:0)+(g(2)-.5)*(o.ve==='calme'?120:90)+360)%360;
  return{k:'libre',c:o.c,t:o.t,r,e,ph:o.ph==='tout'||o.ph==='roul'?'dec':o.ph,porte:o.ph==='tout'||o.ph==='roul'?1:0,as:o.as,vent:[Math.round(d),kt],raf,...TEMPS[o.te],...(re||{}),panne:o.pn,gs:pente?pente[2]:3,pp:pente&&pente[3]?(ap.P[r].n[e].startsWith(BOUTC[o.c])?1:-1)*pente[3]:null,m:o.ph==='dec'||o.ph==='roul'||o.ph==='tout'?1.08:.92,o};
}
const pisteCourte=(t,l,dec)=>l<AVIONS[t].p*(dec?.8:.62);

// ---------- affichage de côté : secours pour les téléphones sans 3D
function piloter(V,S,fini){
  const s=departP(V),el=document.createElement('div'),A=AVIONS[V.t],C={},R=Math.PI/180,nuit=V.ciel==='nuit',kt=v=>Math.round(v*1.944);let raf=0,prec=0,pause=false,act=true,fume=[],dit='',ditT=0,z=1,res=null;
  el.id='vol';el.setAttribute('role','dialog');el.setAttribute('aria-label','Piloter');
  el.innerHTML=`<canvas></canvas><div class="v-haut"><div><b class="n" id="v-v"></b><span>vitesse, nœuds</span></div><div><b class="n" id="v-h"></b><span>hauteur, pieds</span></div><div><b class="n" id="v-s"></b><span>pieds par minute</span></div><button id="v-x" aria-label="Quitter">×</button></div><p id="v-aide" aria-live="polite"></p>
  <div class="v-bas"><div><button data-c="h" aria-label="Lever le nez">▲<span>Nez</span></button><button data-c="b" aria-label="Baisser le nez">▼<span>Nez</span></button></div><div class="v-gaz">${V.auto?'<p>Gaz automatiques</p>':'<button data-c="plus" aria-label="Plus de gaz">+<span>Gaz</span></button><button data-c="moins" aria-label="Moins de gaz">−<span>Gaz</span></button>'}</div><button data-c="frein" class="go" id="v-f" hidden>FREINER</button></div>`;
  document.body.append(el);const cv=el.querySelector('canvas'),g=cv.getContext('2d'),q=i=>el.querySelector('#'+i);let W,H,dp;
  const taille=()=>{dp=Math.min(2,devicePixelRatio||1);W=el.clientWidth;H=el.clientHeight;cv.width=W*dp;cv.height=H*dp};taille();
  const im=new Image();let imH=90;{const sv=avionSVG(V.t,S,S.nom,0),vb=/viewBox="0 0 312 (\d+)"/.exec(sv);imH=vb?+vb[1]:90;im.src='data:image/svg+xml,'+encodeURIComponent(sv.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="936" height="'+imH*3+'" '))}
  const fixe=FIXE.test(A.nom);
  for(const b of el.querySelectorAll('[data-c]')){const k=b.dataset.c,on=e=>{e.preventDefault();C[k]=1;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch{}},off=()=>{C[k]=0;b.classList.remove('on')};b.addEventListener('pointerdown',on);for(const e of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(e,off);b.addEventListener('contextmenu',e=>e.preventDefault())}
  const TC={ArrowUp:'h',ArrowDown:'b',ArrowRight:'plus',ArrowLeft:'moins',' ':'frein'},kd=e=>{if(e.key==='Escape')return quitter();const k=TC[e.key];if(k&&act){C[k]=e.type==='keydown'?1:0;e.preventDefault()}};addEventListener('keydown',kd);addEventListener('keyup',kd);addEventListener('resize',taille);
  const vis=()=>{prec=0;if(document.hidden)bruit(0)};document.addEventListener('visibilitychange',vis);
  // souffle des moteurs
  let sg=null,sf=null,ss=null;if(typeof sonsOn!=='undefined'&&sonsOn)try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();const n=ac.sampleRate*2|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;ss=ac.createBufferSource();ss.buffer=b;ss.loop=true;sf=ac.createBiquadFilter();sf.type='bandpass';sf.Q.value=.7;sg=ac.createGain();sg.gain.value=0;ss.connect(sf).connect(sg).connect(ac.destination);ss.start()}catch{}
  const bruit=(v,f)=>{try{if(sg){sg.gain.setTargetAtTime(v,ac.currentTime,.12);if(f)sf.frequency.setTargetAtTime(f,ac.currentTime,.12)}}catch{}};
  function fermer(){cancelAnimationFrame(raf);act=false;bruit(0);try{ss?.stop(ac.currentTime+.3)}catch{}removeEventListener('keydown',kd);removeEventListener('keyup',kd);removeEventListener('resize',taille);document.removeEventListener('visibilitychange',vis);el.remove()}
  function quitter(){fermer();fini(null)}q('v-x').onclick=quitter;
  const X=x=>W*.66+(s.x-x)*z,yS=()=>H*.7,Y=h=>yS()-h*z,alea1=i=>{const v=Math.sin(i*127.1)*43758.5;return v-Math.floor(v)};
  function decor(){
    const c=CIEL[V.ciel],gr=g.createLinearGradient(0,0,0,yS());gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
    if(nuit){g.fillStyle='#fff';for(let i=0;i<60;i++){g.globalAlpha=.3+.6*alea1(i);g.fillRect(alea1(i+99)*W,alea1(i+7)*yS()*.8,1.5,1.5)}g.globalAlpha=1}
    else if(V.ciel!=='gris'){const a=V.ciel==='jour'?.16:.5;g.fillStyle=V.ciel==='jour'?'#fff6cf':'#ffe1a8';g.beginPath();g.arc(W*.22,yS()*(.1+a),V.ciel==='jour'?18:26,0,7);g.fill()}
    const nu=(f,y,t,al)=>{g.fillStyle=nuit?'#31425f':'#fff';g.globalAlpha=al;for(let i=0;i<7;i++){const p=((i*W*.42+s.x*f+alea1(i)*120)%(W*2.9))-W*.5,yy=y+alea1(i+31)*50;g.beginPath();g.ellipse(p,yy,t*2.2,t*.55,0,0,7);g.ellipse(p-t*.7,yy-t*.3,t,t*.6,0,0,7);g.ellipse(p+t*.6,yy-t*.25,t*.9,t*.5,0,0,7);g.fill()}g.globalAlpha=1};
    nu(.05,yS()*.28,26,V.ciel==='gris'?.5:.55);nu(.09,yS()*.5,18,.4);
    const rel=(f,ht,col,pic)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,yS()+2);const o=s.x*f;for(let p=-20;p<=W+20;p+=pic?26:14){const i=Math.floor((p-o)/(pic?26:14)),yy=pic?ht*(.35+.65*alea1(i*3+(pic)))*(i%2?1:.55):ht*(.5+.5*Math.sin(i*.35)*Math.cos(i*.13));g.lineTo(i*(pic?26:14)+o,yS()-yy)}g.lineTo(W,yS()+2);g.fill()};
    if(V.dec==='monts'){rel(.03,yS()*.42,nuit?'#16233c':'#8ea4b8',1);rel(.06,yS()*.25,nuit?'#101a2e':'#5f7a80',2)}
    else if(V.dec==='ville'){rel(.03,46,nuit?'#131f36':'#93a6a8',0);for(let i=-2;i<46;i++){const o=s.x*.1,p=((i*24+o)%(46*24)+46*24)%(46*24)-40,h=18+alea1(i+5)*64;g.fillStyle=nuit?'#1a2640':'#7f8fa0';g.fillRect(p,yS()-h,19,h);if(nuit||V.ciel==='soir'){g.fillStyle='#ffd98a';for(let j=0;j<h/9-1;j++)if(alea1(i*9+j)>.45)g.fillRect(p+3+(j%3)*5,yS()-h+5+j*8,2.5,3)}}}
    else if(V.dec!=='mer')rel(.04,40,nuit?'#14223a':'#8fae9c',0);
    const eau=V.dec==='mer'||V.dec==='plage',sol=eau?(nuit?'#0c2038':'#2f7ea6'):nuit?'#15261f':V.dec==='monts'?'#6f8f63':'#7ba35f';g.fillStyle=sol;g.fillRect(0,yS(),W,H-yS());
    g.strokeStyle=eau?'#ffffff44':'#00000014';g.lineWidth=2;for(let i=0;i<26;i++){const d=24,o=Math.floor((s.x)/d)*d+(i-8)*d,p=X(o);g.beginPath();g.moveTo(p,yS()+20+(i*37%70));g.lineTo(p-16,yS()+20+(i*37%70));g.stroke()}
    // piste
    const a=X(-70),b=X(s.L+70),pp=V.pp/100,yb=Y(s.L*pp);g.fillStyle=V.dec==='plage'?'#d9c796':nuit?'#1d3327':eau?'#8b9a6c':'#8a9c66';g.beginPath();g.moveTo(a,yS());g.lineTo(X(0),yS());g.lineTo(X(s.L),yb);g.lineTo(b,yb);g.lineTo(b-30,H);g.lineTo(a+30,H);g.fill();
    const bande=(x0,x1,col,e0,e1)=>{g.fillStyle=col;g.beginPath();g.moveTo(X(x0),Y(x0*pp)+e0);g.lineTo(X(x1),Y(x1*pp)+e0);g.lineTo(X(x1),Y(x1*pp)+e1);g.lineTo(X(x0),Y(x0*pp)+e1);g.fill()};
    const ep=Math.max(9,Math.min(26,9*z));bande(0,s.L,V.dec==='plage'?'#cbb67f':nuit?'#2a313a':V.mouille?'#3a444f':'#4a525b',0,ep);
    if(V.dec!=='plage'){bande(2,26,'#fff',ep*.15,ep*.3);bande(2,26,'#fff',ep*.45,ep*.6);bande(2,26,'#fff',ep*.75,ep*.9);for(let x=70;x<s.L-40;x+=50)if(Math.abs(X(x)-W/2)<W)bande(x,x+28,'#ffffffb0',ep*.46,ep*.54)}
    const zt=s.court?s.L*.05:80,cz=s.but+(s.court?0:60);g.globalAlpha=.75;bande(cz-zt,cz+zt,'#31c48d',0,ep*.16);g.globalAlpha=1;
    if(nuit||V.ciel==='soir'||V.brume||V.ciel==='gris'){for(let x=0;x<=s.L;x+=60){const p=X(x);if(p>-9&&p<W+9){g.fillStyle=x>s.L-600&&x>s.L*.7?'#ffb648':'#fffbe0';g.beginPath();g.arc(p,Y(x*pp)-1,1.9,0,7);g.fill()}}g.fillStyle='#3ddc84';g.fillRect(X(0)-2,yS()-4,4,5);for(let i=1;i<11;i++){const p=X(-i*60);if(p<W+9){g.fillStyle='#fff';g.globalAlpha=(Math.floor(s.t*9)%11===11-i)?1:.45;g.beginPath();g.arc(p,yS()-2,2.2,0,7);g.fill()}}g.globalAlpha=1}
    // guide de descente
    if(V.aide&&!s.sol){g.strokeStyle='#31c48dcc';g.setLineDash([7,8]);g.lineWidth=2;g.beginPath();const T=Math.tan(V.gs*R);g.moveTo(X(s.but),Y(0));g.lineTo(X(-4200),Y((s.but+4200)*T));g.stroke();g.setLineDash([])}
  }
  function avion(){
    const px=Math.max(84,A.L*z),k=px/300,w=312*k,h=imH*k,tr=fixe?0:px*.045,bx=.56*w;g.save();g.translate(X(s.x),Y(s.h));g.rotate(s.p*R);g.translate(-bx,-(h+tr));
    if(!fixe){g.strokeStyle='#4b5560';g.lineWidth=Math.max(1.5,px*.012);g.fillStyle='#161c22';for(const q of[.13,.56]){g.beginPath();g.moveTo(w*q,h-px*.03);g.lineTo(w*q,h+tr*.5);g.stroke();g.beginPath();g.arc(w*q,h+tr*.55,px*.021,0,7);g.fill()}}
    if(im.complete&&im.naturalWidth)g.drawImage(im,0,0,w,h);if(nuit){g.fillStyle=Math.floor(s.t*1.4)%2?'#ff4a3a':'#ff4a3a33';g.beginPath();g.arc(w*.5,h*.97,2.4,0,7);g.fill();const f=g.createLinearGradient(w*.02,0,-150,0);f.addColorStop(0,'#fff8d855');f.addColorStop(1,'#fff8d800');g.fillStyle=f;g.beginPath();g.moveTo(w*.05,h*.7);g.lineTo(-150,h*.55);g.lineTo(-150,h*1.25);g.fill()}
    g.restore();fume=fume.filter(f=>(f.a-=.018)>0);for(const f of fume){g.fillStyle=`rgba(235,238,242,${f.a})`;g.beginPath();g.arc(X(f.x),Y(f.h)-4,(1-f.a)*26+4,0,7);g.fill()}
  }
  function instruments(){
    const ha=s.h-(s.x>0?s.x*V.pp/100:0),an=Math.atan2(s.h,Math.max(1,s.but-s.x))/R,D=an-V.gs,bl=D>.5?4:D>.17?3:D>-.17?2:D>-.5?1:0;
    if(!s.sol&&s.x<s.but-30){const y=H*.19;for(let i=0;i<4;i++){const r=i>=bl;g.fillStyle=r?'#ff3b30':'#fff';g.shadowColor=g.fillStyle;g.shadowBlur=10;g.beginPath();g.arc(20+i*19,y,6.5,0,7);g.fill()}g.shadowBlur=0}
    if(V.brume&&ha>45&&!s.sol){g.fillStyle=`rgba(190,200,208,${Math.min(.93,(ha-45)/40)})`;g.fillRect(0,yS()-Math.min(ha*z*.75,yS()*.6),W,H);}
    if(V.mouille){g.strokeStyle='#dfeaf355';g.lineWidth=1;for(let i=0;i<40;i++){const p=(alea1(i)*W+s.t*260)%W,yy=(alea1(i+50)*H+s.t*900)%H;g.beginPath();g.moveTo(p,yy);g.lineTo(p+5,yy+14);g.stroke()}}
    q('v-v').textContent=kt(s.v+(s.sol?0:s.u));q('v-v').className='n'+(s.sol?'':s.v<s.vr*.94?' ko':s.v>s.vr*1.12?' ja':' ok');q('v-h').textContent=Math.max(0,Math.round(ha*3.281/(ha>60?10:1))*(ha>60?10:1));q('v-s').textContent=Math.round(s.vs*196.85/10)*10;
    const pi=ha*3.281;if(!s.sol)for(const c of[100,50,40,30,20,10])if(pi<c&&(s.pp_??1e9)>=c){dit=c;ditT=.8}s.pp_=pi;
    if(ditT>0){g.globalAlpha=Math.min(1,ditT*2);g.fillStyle='#fff';g.font='700 54px "Josefin Sans",sans-serif';g.textAlign='center';g.shadowColor='#0008';g.shadowBlur=12;g.fillText(dit,W/2,H*.36);g.shadowBlur=0;g.globalAlpha=1}
    let m='';if(s.sol)m=V.auto?'Posé ! Freinage automatique.':s.gs>20?'Posé ! Freine.':'Ralentis encore.';else if(s.dec)m='Décrochage : baisse le nez !';else if(V.panne&&s.t>9&&s.t<14)m='Panne d’un moteur ! Mets plus de gaz.';else if(s.v<s.vr*.93)m=V.auto?'Trop lent : baisse un peu le nez.':'Trop lent : mets des gaz.';else if(pi<(s.court?24:34)&&s.x>-60)m=s.vs>-.75&&pi>4?'Laisse descendre doucement.':'Arrondis : lève doucement le nez.';else if(s.v>s.vr*1.14&&!V.auto)m='Trop vite : réduis les gaz.';else if(s.x<s.but-150)m=s.vs<-V.gs*.0175*s.vr*s.f*1.75?'Tu descends trop vite : lève le nez.':D>.5?s.cg<-V.gs-.9?'Trop haut, mais ça descend bien.':'Trop haut : baisse le nez.':D<-.45?s.cg>-V.gs+.9?'Trop bas, mais ça remonte bien.':'Trop bas : lève le nez.':s.cg<-V.gs-1?'Sur la bonne pente : relève un peu le nez.':s.cg>-V.gs+1?'Sur la bonne pente : rebaisse un peu le nez.':s.t<6?'Garde deux lumières blanches et deux rouges.':'Parfait, continue comme ça.';
    if(m!==s.msg&&s.t>(s.mt||0)){s.msg=m;s.mt=s.t+.7;q('v-aide').textContent=m}
    q('v-f').hidden=!s.sol||V.auto;for(const b of el.querySelectorAll('.v-bas>div'))b.style.visibility=s.sol?'hidden':'';
  }
  function image(t){
    if(!act)return;raf=requestAnimationFrame(image);if(document.hidden)return;const dt=prec?Math.min(.05,(t-prec)/1e3):0;prec=t;const av=s.sol;let r=dt;while(r>1e-5&&!s.fin){const p=Math.min(r,1/120);pasP(s,p,C);r-=p}ditT-=dt;
    if(!av&&s.sol){for(let i=0;i<9;i++)fume.push({x:s.x-i*2.5,h:s.h,a:.8-i*.05});navigator.vibrate?.(Math.min(90,s.td.fpm/6));try{if(typeof sonsOn!=='undefined'&&sonsOn)son('vol')}catch{}}
    const zc=Math.min(W<500?2.3:3.2,Math.max(.55,yS()*.62/(s.h+34)));z+=(zc-z)*Math.min(1,dt?dt*3:1);decor();avion();instruments();bruit(s.fin?0:s.sol&&s.gs>18?.12:.02+.1*s.th,180+900*s.th);
    if(s.fin&&!res){res=noteP(s);setTimeout(()=>{fermer();fini(s,res)},s.fin==='pose'?700:1100)}
  }
  z=Math.max(.55,yS()*.62/(s.h+34));raf=requestAnimationFrame(image);
}
