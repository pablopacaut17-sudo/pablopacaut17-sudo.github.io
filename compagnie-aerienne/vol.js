// Cockpit : pilotage en vue intérieure, avec les 294 avions et tous les aéroports du jeu. Calcul du vol en trois dimensions : portance, traînée, poussée, masse, vent, volets, train, sol.
// PERF : vitesse d'approche en nœuds à la masse maximale d'atterrissage, puis masse maximale au décollage en tonnes si publiée. ~ = estimée d'après un avion voisin.
// Sources : Boeing (2016 et 2026), FAA AC 150/5300-13 annexe 13, Jenkinson « Civil Jet Aircraft Design ».
const PERF='104~,105~,133~,132~,141:82.4,136~,140~,140~,142~,153:254.7,140~,150:351.5,147~,138~,131~,132:150,135:165,136:170.5,135~,138:150,125~,131:64,131~,138:66,134:73.5,138~,138:89,140~,135:230,136:217,136~,134:257,136:271,139:365,144:365,126~,104~,104~,105~,105~,139:116.7,139:141.5,133:104,139:54.9,125:76.7,138:95,128:49.9,133:52.4,135:61.2,139:68,127:60.6,126:65.1,132:69.4,142:78.2,141:79,144:85.1,138:80.5,141~,145:88.5,147~,145:340.2,126:315.7,152:377.8,142:377.8,153:396.8,153:447.7,137:115.7,142:122.5,133:142.9,140:175.5,140:158.8,145:181.4,150:204.1,139:242.7,140:286.9,138:347.8,150:299.4,149~,145:228.4,153:261,92~,113~,130~,133~,135~,124~,124~,128~,132~,128~,140~,140~,135~,141~,143~,83~,92~,95~,100~,121~,75~,75~,74:11.9,94:33.1,108:48.5,110:64.9,137:147.4,144:147.4,143:161,132:41.1,133:49,131:51.7,135:54.4,138:200.9,149:267.6,149:251.7,152:273.3,131:63.5,132:67.8,137:72.6,131:63.5,132:67.8,138:70.8,138:195,140:211.4,144:225,93~,113:62.4,121~,104~,106~,107~,155:87.8,156:115.7,162:185.1,127~,127~,127:52,125~,96:10.7,95~,113:33.8,117:40,121:47.2,115~,119~,123~,110~,99:6.6,115~,100~,138~,142~,146:71.7,129:35.8,144:47.4,120~,112~,118~,119:66.5,128:141.5,138:152,117:83.9,96~,96~,103~,65~,65:4.5,102~,124~,121~,103~,119~,130~,104~,106~,110:23,90~,110~,118~,105~,81:7.7,98~,88~,120:7.5,113~,107:5.1,112~,115~,79~,95~,85~,119:21,112~,125~,128~,86~,103:61.1,152:165,152~,141:206,140~,146~,132:164,130~,144:47,145~,141~,135~,137~,102~,119~,135~,133~,129~,135~,110~,82~,100~,132~,146:272,105:66.1,85~,70~,70~,131:125.2,138:158.8,143~,126:44.5,138~,93:48.5,89:72.6,74~,140:211.4,105~,107~,100~,104~,85~,102~,105~,127~,96~,85~,60~,80~,90~,90~,95~,100~,78~,78~,60~,110~,140~,137:39.5,135:44.7,78~,97~,100~,102~,124~,90~,138~,135~,138~,103:5.7,87:4.2,95~,95:2.9,77~,80~,58~,62~,58~,74~,68~,75~,88~,113~,50~,126:55.1,88:5.6,80~,88~,121:24,85~,105~,144~,178:179.6,145:98,119~,110~,100~'.split(',');
const RD=Math.PI/180,KT=.51444,FT=.3048,ang=a=>((a%360)+540)%360-180;
const indAv=Object.fromEntries(Object.keys(AVIONS).map((t,i)=>[t,i]));
function ficheVol(t){ // tout ce que le calcul du vol doit savoir d'un avion
  const A=AVIONS[t],s=PERF[indAv[t]]||'130~',pub=!s.includes('~'),[a,mt]=s.replace('~','').split(':'),he='hHmn'.includes(A.k),n=A.nom,c=A.k==='c',petit=A.s<20&&he,vieux=A.y<1985;
  const airbus=/^Airbus/.test(n),fbw=airbus&&!/A300|A310/.test(n)||/777|787|E1[79]|A220|C919|MC-21|Superjet|Concorde|Tu-204|Tu-214|Il-96/.test(n);
  const V=c?['—']:airbus?['0','1','2','3','FULL']:/^Boeing 7/.test(n)?['UP','1','5','15','25','30']:/DC-9|MD-|717/.test(n)?['UP','11','28','40']:/^Embraer E1/.test(n)?['0','1','3','5','FULL']:/CRJ/.test(n)?['0','8','20','30','45']:/^ATR/.test(n)?['0','15','30']:petit?['0','20','40']:he?['0','15','35']:['0','15','25','40'];
  const nm='j'===A.k||'r'===A.k||'h'===A.k||'c'===A.k&&0?2:'tn'.includes(A.k)?3:'m'===A.k?1:4;
  return{t,A,nom:n,vref:+a,pub,mtow:mt?+mt:0,he,c,petit,vieux,fbw,airbus,V,nm,piston:he&&A.y<1958&&!/Viscount|Britannia/.test(n),
    clm:c?.95:petit?2.1:he?2.4:2.7,tw:c?.52:he?(A.y<1958?.3:.38):{2:.36,3:.3,4:.29}[nm],
    inv:!c&&(he?!petit||A.y>1965:!/146|Avro|F28|Comet|Caravelle III|Caravelle VI|Tu-104|Tu-124/.test(n)),sous:'jpq'.includes(A.k),
    queue:c?13:A.L>65?9.5:A.L>50?10.5:A.L>38?11:he?12.5:13.5,aile:/^Boeing 7[0347][07]|A340|A380|Il-86|DC-8/.test(n)?8:12,oeil:Math.max(1.9,Math.min(8.6,A.D*.8+(A.k==='p'?2.6:he?.4:1.2)))};
}
const cfg=(F,i)=>{const k=F.V.length<2?1:i/(F.V.length-1);return{k,clm:F.clm*(F.c?1:.53+.47*k**.72),cl0:F.c?-.05:.2+(F.petit?.75:1)*k**.8,cd:F.c?0:.065*k**1.5}};
const PENTE=F=>F.c?.052:.095;
const vsol=(F,m,i)=>F.vref*KT/(F.c?1.3:1.23)*Math.sqrt(m*F.clm/cfg(F,i).clm); // décrochage à 1 g, en vitesse indiquée
const vfe=(F,i)=>F.V.length<2?999:F.vref*KT*[9,1.7,1.5,1.4,1.33,1.27].slice(0,F.V.length)[i===F.V.length-1?F.V.length-1:i]; // limite volets sortis
const vtrain=F=>Math.min(F.vref*1.85,F.he?190:F.c?270:250)*KT;
function vCible(F,m,i,va){const n=F.V.length-1;return F.c?va:Math.max(va,[1.5,1.34,1.2,1.09,1.03,1][Math.min(5,Math.round(i/n*5))]*F.vref*KT*Math.sqrt(m))} // vitesse de manœuvre pour chaque cran de volets

// ---------- aéroport : vraies pistes, relief, eau, villes
const PST={};
function aeroport(c){
  if(PST[c])return PST[c];const v=VILLES[c],L=(window.PISTES?.[c]||'||').split('|'),al=v[7]?.alt||0;
  let P=L[0]?L[0].split(';').map(x=>{const p=x.split(',');return{n:[p[0],p[1]],h:+p[2],l:+p[3],w:+p[4]||30,s:p[5],lum:+p[6],x:+p[7],y:+p[8],d:[+p[9],+p[10]],pp:+p[11]/10}}):[];
  if(P.length>1)P=P.filter(p=>!/H$/.test(p.n[0]));
  if(!P.length)P=[{n:['',''],h:90,l:v[7]?.piste||1500,w:30,s:'a',lum:0,x:0,y:0,d:[0,0],pp:0,inc:1}];
  const B='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',M=new Uint8Array(1600).fill(1);if(L[1]){let k=0;for(let i=0;i<L[1].length;i+=2){const n=B.indexOf(L[1][i+1]);M.fill(+L[1][i],k,k+=n)}}
  let R=null;if(L[2]){const[lo,hi,z]=L[2].split(',');R=new Float32Array(576);for(let i=0;i<576;i++)R[i]=+lo+B.indexOf(z[i])/63*(hi-lo)}
  const r={c,P,M,R,al,nom:nomV(c)};if(window.PISTES)PST[c]=r;return r;
}
function bout(ap,r,e){ // repère d'atterrissage : seuil, cap, pente
  const p=ap.P[r],h=(p.h+(e?180:0))%360,s=Math.sin(h*RD),c=Math.cos(h*RD),d=p.d[e];return{p,r,e,n:p.n[e],h,s,c,x:p.x-s*p.l/2,y:p.y-c*p.l/2,d,L:p.l-d,pp:(e?-1:1)*p.pp};
}
function faceVent(ap,dir,min=0){let b=null,m=-1e9;ap.P.forEach((p,r)=>{for(const e of[0,1]){const h=p.h+(e?180:0),q=Math.cos((h-dir)*RD)*6+Math.min(p.l,4200)/900+(p.l<min?-20:0);if(q>m){m=q;b=[r,e]}}});return b}

// ---------- départ du vol
function departC(V){
  const F=ficheVol(V.t),ap=aeroport(V.c),b=bout(ap,V.r,V.e);if(V.pp!=null)b.pp=V.pp;const gs=V.gs||3,m=V.m||.92,n=F.V.length-1,sig=(1-2.2558e-5*Math.min(4500,ap.al))**4.256;
  const vr=F.vref*KT*Math.sqrt(m),w=[V.vent[1]*KT,V.vent[0]],face=Math.cos((w[1]-b.h)*RD)*w[0],va=vr+borne(face/3,F.he?2:2.5,7.7);
  const but=b.L<1000?b.L*.16:b.L<1500?250:b.L<2400?300:400,s={V,F,ap,b,gs,m,n,sig,rs:Math.sqrt(sig),va,vr,but,w,t:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,th:0,ph:0,ps:b.h,q:0,p:0,n1:.2,lev:0,rev:0,vol:0,volR:0,tr:1,trR:1,ab:0,abR:0,arm:1,fa:2,brk:0,pal:0,sp:0,sr:0,ap_:0,at:0,loc:0,gsc:0,sol:0,nez:0,td:null,fin:null,tu:[0,0,0],tt:[0,0,0],gH:null,al:0,be:0,nz:1,st:null,bo:0,ev:[],pan:0,dec:0};
  const pose=(a,z,v)=>{const R=b;s.x=R.x+R.s*(a+R.d);s.y=R.y+R.c*(a+R.d);s.z=z;s.vt=v};
  if(V.ph==='dec'){const vs=vsol(F,m,iDec(F));s.v2=1.13*vs;s.vrot=s.v2-2*(F.he?1:2);s.v1=s.vrot-2.5;s.but=0;s.dec=1;pose(40-b.d,0,0);s.vol=s.volR=iDec(F);s.nez=s.sol=1;s.z=solZ(s,40-b.d);s.fa=0;s.arm=0;s.ias=s.tas=s.gsol=s.gam=s.h=s.am=s.tmx=0;return s}
  const loin=V.ph==='app',i=loin?Math.min(1,n):n,v=(loin?vCible(F,m,i,va):va)/s.rs,D=V.D||(loin?borne(v*205,7500,17500):borne(v*92,2600,6500));
  let z=(D+but)*Math.tan(gs*RD);if(loin)z=Math.min(z*.92,914);pose(-D,z,v);s.vol=s.volR=i;s.tr=s.trR=loin?0:1;
  if(loin){const d=(V.dev??700)*D/17500;s.x+=b.c*d;s.y-=b.s*d;s.ps=b.h-Math.sign(d)*12}
  const ga=loin?0:-gs,vw=ventH(s,z);s.vx=v*Math.sin(s.ps*RD)*Math.cos(ga*RD)+vw[0];s.vy=v*Math.cos(s.ps*RD)*Math.cos(ga*RD)+vw[1];
  if(!loin){ // déjà corrigé du vent de travers
    const tr=Math.sin((w[1]-b.h)*RD)*Math.hypot(...vw)/v;s.ps=b.h+Math.asin(borne(tr,-.5,.5))/RD;const g=v*Math.cos(Math.asin(borne(tr,-.5,.5)))-face*(Math.hypot(...vw)/Math.max(.1,w[0]));s.vx=b.s*g;s.vy=b.c*g;s.vz=-g*Math.tan(gs*RD);
  }else s.vz=0;
  const C=cfg(F,i),cl=F.clm*m*(F.vref*KT/(F.c?1.3:1.23)/(v*s.rs))**2;s.th=(cl-C.cl0)/PENTE(F)+ga;s.gH=ga;s.lev=loin?.3:.42;s.n1=.2+.8*s.lev;s.at=V.as<2?1:0;s.ap_=loin&&V.as<2?1:0;s.ias=v*s.rs;s.tas=v;s.gsol=Math.hypot(s.vx,s.vy);s.gam=ga;s.h=s.z;if(V.urg)Urg.depart(s);return s;
}
const iDec=F=>F.V.length<2?0:F.airbus?1:/^Boeing 7/.test(F.nom)?2:1;
function ventH(s,z){const k=s.w[0]*Math.min(1.7,(Math.max(3,z)/10)**.14);return[-Math.sin(s.w[1]*RD)*k,-Math.cos(s.w[1]*RD)*k]}
function posPiste(s){const b=s.b,dx=s.x-b.x,dy=s.y-b.y,a=dx*b.s+dy*b.c-b.d,t=dx*b.c-dy*b.s;return{a,t}} // a : le long de la piste depuis le seuil, t : écart à droite
const solZ=(s,a)=>a>-s.b.d-60?borne(a,-60,s.b.L+60)*s.b.pp/100:0;

// relief autour de l'aéroport, aplani près des pistes et sous l'axe d'approche
function socle(b,x,y){ // le sol suit la pente de la piste, puis redevient plat en s'éloignant
  if(!b||!b.pp)return 0;const dx=x-b.x,dy=y-b.y,a=dx*b.s+dy*b.c-b.d,t=Math.abs(dx*b.c-dy*b.s),c=borne(a,-60,b.L+60),d=Math.hypot(a-c,t),k=borne((d-300)/3200,0,1);return c*b.pp/100*(1-k*k*(3-2*k));
}
function terrain(ap,x,y,b){return relief0(ap,x,y)+socle(b,x,y)}
function relief0(ap,x,y){
  let z=0,d=1e9;for(const p of ap.P){const s=Math.sin(p.h*RD),c=Math.cos(p.h*RD),dx=x-p.x,dy=y-p.y;d=Math.min(d,Math.hypot(Math.max(0,Math.abs(dx*s+dy*c)-p.l/2),dx*c-dy*s))}
  if(ap.HR){const h=ap.HR(x,y);z=h-ap.al;if(h<=.4)return d<140?0:-Math.min(Math.max(1,ap.al),60)*Math.min(1,(d-140)/380)-(ap.al>60?ap.al-60:0)*borne((d-900)/5e3,0,1)-1;const pl=borne((d-260)/2300,0,1);z*=pl*pl*(3-2*pl);for(const p of ap.P){const s=Math.sin(p.h*RD),c=Math.cos(p.h*RD),dx=x-p.x,dy=y-p.y,a=Math.abs(dx*s+dy*c)-p.l/2,t=Math.abs(dx*c-dy*s);if(a>0){const lim=a*.03+Math.max(0,t-450-a*.05)*.8;if(z>lim)z=lim}}return z}
  if(!ap.R){const m=eauEn(ap,x,y);return m?-Math.min(ap.al,40)*Math.min(1,Math.max(0,d-150)/400)-1:0}
  const u=borne(x/2700+11.5,0,22.99),v=borne(y/2700+11.5,0,22.99),i=u|0,j=v|0,f=u-i,g=v-j,R=ap.R;z=(R[j*24+i]*(1-f)+R[j*24+i+1]*f)*(1-g)+(R[j*24+24+i]*(1-f)+R[j*24+25+i]*f)*g-ap.al;
  const pl=borne((d-900)/5200,0,1);z*=pl*pl*(3-2*pl);
  for(const p of ap.P){const s=Math.sin(p.h*RD),c=Math.cos(p.h*RD),dx=x-p.x,dy=y-p.y,a=Math.abs(dx*s+dy*c)-p.l/2,t=Math.abs(dx*c-dy*s);if(a>0){const lim=a*.022+Math.max(0,t-700-a*.06)*.55;if(z>lim)z=lim}}
  if(eauEn(ap,x,y)&&R[j*24+i]<25)z=-Math.min(ap.al,Math.max(1,ap.al)*Math.min(1,Math.max(0,d-150)/500))-1;
  return z;
}
function eauEn(ap,x,y){const i=Math.floor(x/1e3+20),j=Math.floor(y/1e3+20);return ap.M[borne(j,0,39)*40+borne(i,0,39)]===0}

// ---------- un pas de temps
function pasC(s,dt,rnd=Math.random){
  if(s.fin)return;const F=s.F,V=s.V,b=s.b,g0=9.81;s.t+=dt;const R=posPiste(s),gz=solZ(s,R.a)-(V.urg==='train'?F.A.D*.38:0),h=s.z-gz;if(V.urg)Urg.pas(s);s.h=h;s.a=R.a;s.tv=R.t;
  // vent et turbulence
  if(Math.floor(s.t/.9)!==Math.floor((s.t-dt)/.9)){const q=(V.raf||0)*Math.min(1,(h+10)/60)*(s.sol?.35:1);s.tt=[(rnd()-.5)*2.6*q,(rnd()-.5)*2.6*q,(rnd()-.5)*2*q]}
  for(let i=0;i<3;i++)s.tu[i]+=(s.tt[i]-s.tu[i])*dt*1.3;
  const w=ventH(s,h),ax=s.vx-w[0]-s.tu[0],ay=s.vy-w[1]-s.tu[1],az=s.vz-s.tu[2],va=Math.max(.5,Math.hypot(ax,ay,az)),ias=va*s.rs;s.ias=ias;s.tas=va;s.gsol=Math.hypot(s.vx,s.vy);
  const cp=Math.cos(s.ps*RD),sp=Math.sin(s.ps*RD),ct=Math.cos(s.th*RD),st=Math.sin(s.th*RD),cf=Math.cos(s.ph*RD),sf=Math.sin(s.ph*RD);
  const f=[sp*ct,cp*ct,st],r0=[cp,-sp,0],u0=[-sp*st,-cp*st,ct],r=r0.map((v,i)=>v*cf-u0[i]*sf),u=u0.map((v,i)=>v*cf+r0[i]*sf),do3=a=>ax*a[0]+ay*a[1]+az*a[2];
  const vf=do3(f),al=va<8?s.th:Math.atan2(-do3(u),Math.max(.1,vf))/RD,be=va<8?0:Math.asin(borne(do3(r)/va,-.9,.9))/RD;s.al=al;s.be=be;const gam=Math.atan2(s.vz,Math.max(1,s.gsol))/RD;s.gam=gam;
  // volets, train, aérofreins : mouvements lents, comme en vrai
  s.volR+=borne(s.vol-s.volR,-dt/5,dt/5);s.trR+=borne(s.tr-s.trR,-dt/9,dt/9);const abc=s.sol&&s.arm&&s.lev<.08&&!s.dec?1.8:s.ab;s.abR+=borne(abc-s.abR,-dt*1.6,dt*1.6);
  const i0=Math.floor(s.volR),C0=cfg(F,i0),C1=cfg(F,Math.min(s.n,i0+1)),k=s.volR-i0,mx=(a,c)=>a*(1-k)+c*k,clm=mx(C0.clm,C1.clm),cl0=mx(C0.cl0,C1.cl0),cdv=mx(C0.cd,C1.cd),as=(clm-cl0)/PENTE(F);
  let cl=cl0+PENTE(F)*al;const env=h<F.A.E/2?1-h/(F.A.E/2):0;cl*=1+.06*env;s.dcr=al>as&&!s.sol&&va>20;if(al>as)cl=Math.max(.5,clm-(al-as)*.11);if(s.dcr)s.sd=(s.sd||0)+dt;else s.sd=0;
  cl*=1-.42*Math.min(1,s.abR)-(s.abR>1?.45:0);s.pv=as-al;
  const q=(ias/(F.vref*KT/(F.c?1.3:1.23)))**2/s.m/F.clm*g0,cd=(F.c?.018:.02)+cdv+.02*s.trR+.03*Math.min(1,s.abR)+(s.abR>1?.05:0)+(F.c?.14:.042)*cl*cl*(1-.35*env)+.0009*Math.abs(be);
  // moteurs
  if(V.panne&&!s.pan&&(s.dec?s.ias>s.v1+1:h<330&&h>60)){s.pan=1;s.ev.push('ENGINE FAILURE')}
  const nmin=s.rev&&s.sol?.2+.65*s.rev:.2+.8*s.lev;s.n1+=((V.urg==='plane'?.06:nmin)-s.n1)*Math.min(1,dt*(F.he?1.7:.28+1.25*s.n1**1.3));
  const sg=s.sig**.75,fr=Math.max(0,(s.n1-.2)/.8)**1.7,tm=F.tw*sg/s.m*(F.he?Math.min(1,46/Math.max(20,va))*1.12:1-.0016*va),pa=s.pan?(F.nm-1)/F.nm:1;
  const inv=s.rev>.02&&s.sol;let T=(inv?-.42*fr*(F.inv?1:0):.018*(F.he?-.2:1)+fr)*tm*g0*pa;if(V.urg==='plane')T=0;s.poussee=T/g0;
  // forces
  const L=q*cl,D=q*cd,vh=[ax/va,ay/va,az/va],uv=u[0]*vh[0]+u[1]*vh[1]+u[2]*vh[2],ld=u.map((v,i)=>v-uv*vh[i]),nl=Math.hypot(...ld)||1,Y=-q*.016*be;
  let A=[0,1,2].map(i=>ld[i]/nl*L-vh[i]*D+f[i]*T+r[i]*Y);A[2]-=g0;
  // sol
  const vn=s.vz-s.gsol*b.pp/100*(R.a>-60&&R.a<b.L?Math.cos(ang(s.ps-b.h)*RD):0),pen=gz-s.z;let N=0;
  if(pen>0){
    N=Math.max(0,70*pen-9*vn);if(!s.sol){s.sol=1;s.ta=s.t;if(!s.td||s.dec){const fpm=Math.round(-(b.pp>3?vn*.45+s.vz*.55:vn)*196.85);if(!s.dec||s.air)toucher(s,R,fpm,V,F)}else if(-vn>.9){s.bo++;s.td.fpm=Math.max(s.td.fpm,Math.round(-vn*196.85));if(-vn>5.2)s.fin='dur'}if(s.fin)return}
    A[2]+=N;const wr=Math.min(1.3,N/g0),gl=V.mouille?.55:V.glace?.3:1,sa=b.p.s==='a'||b.p.s==='c'?1:.62;
    const fx=[sp,cp],rx=[cp,-sp],vl=s.vx*fx[0]+s.vy*fx[1],vt=s.vx*rx[0]+s.vy*rx[1];
    let fb=0;const cib=[0,1.5,2.6,3.6][s.fa]||0;if(s.brk)fb=4.3;else if(cib&&!s.dec&&s.t-s.ta>1.2&&vl>2&&s.lev<.15)fb=Math.max(0,cib-Math.max(0,(D-T)));fb=Math.min(fb,4.6*gl*sa*wr);if(s.dec&&s.brk)fb=4*gl*wr;if(V.urg==='freins')fb=0;if(V.urg==='pneu')fb*=.75;if(V.urg==='train')fb=3.1*wr;
    const roule=(.13+(sa<1?.25:0))*wr+(Math.abs(R.t)>b.p.w/2?1.5:0),fl=(fb+roule)*Math.sign(vl)*Math.min(1,Math.abs(vl)),ft=borne(vt*4,-5.5*gl*wr,5.5*gl*wr);s.frR=fb;
    A[0]-=fx[0]*fl+rx[0]*ft;A[1]-=fx[1]*fl+rx[1]*ft;
  }else if(pen<-.25&&s.sol){s.sol=0;s.nez=0;if(s.dec&&!s.air){s.air=1;s.tl={a:R.a,v:s.ias}}}
  s.nz=(ld[2]/nl*L+N)/g0;
  s.vx+=A[0]*dt;s.vy+=A[1]*dt;s.vz+=A[2]*dt;if(s.sol&&s.gsol<.6&&T<.25){s.vx*=.9;s.vy*=.9}
  s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;
  // gouvernes
  const pilote=s.ap_&&!s.sol;let sP=s.sp,sR=s.sr,pal=s.pal;const ef=borne((ias/(s.dec?s.vrot:s.vr*.8))**2,0,1.15);
  if(pilote)[sP,sR]=automate(s,R,h,gam);
  let qc;
  if(s.sol){const lev=s.dec?borne((ias/s.vrot-.9)*9,0,1):1;qc=(sP>0?sP*3.6*lev:sP*2.5)*ef-(s.th>.05?(s.dec?.5+1.6*(1-lev):1.5-1.1*borne(sP,0,1)):0);if(s.th<=0&&qc<0){qc=0;s.th=0;if(!s.nez){s.nez=1;s.ev.push('#nez')}}else if(s.th>.3)s.nez=0}
  else if(F.fbw||pilote||V.as<2){ // commandes électriques : manche au neutre, l'avion garde sa trajectoire ; près du sol, il garde son assiette
    if(!pilote&&h<15.5&&!s.dec){qc=sP*3-.32;if(V.as<2){const vb=-(.75+.17*h)*(F.A.L>60?1.15:1)-(V.as?.9:1.1);if(s.vz<vb&&s.th<F.queue-3)qc+=borne((vb-s.vz)*(V.as?.6:1.1),0,V.as?.8:1.5);if(s.vz>-.5&&h>1.5&&sP>0)qc=Math.min(qc,-.2)}}
    else{if(Math.abs(sP)>.04||s.gH==null){qc=sP*3.1;s.gH=null;s.gn=s.t}else qc=0;if(Math.abs(sP)<=.04){if(s.gH==null&&s.t-(s.gn||0)>.3)s.gH=gam+borne((1-1/Math.max(.5,s.nz))*(al+cl0/PENTE(F)),-3,3);if(s.gH!=null)qc=borne((s.gH-gam)*1.1,-2.2,2.2)}}
    if(s.pv<2.2&&!s.dec)qc=Math.min(qc,(s.pv-2.2)*.9);
  }else{s.at_=s.at_??al;s.at_+=(al-s.at_)*Math.min(1,dt*(Math.abs(sP)>.05?1.2:.35));qc=sP*3.3*Math.min(1.1,ef)-.55*(al-s.at_)+(F.sous?1:-.3)*(nmin-s.n1)*1.6}
  if(s.dcr&&!F.fbw)qc-=1.5;
  s.q+=(qc-s.q)*Math.min(1,dt*(F.A.L>60?2.2:3));s.th=borne(s.th+s.q*dt,-25,30);if(s.sol&&s.th<0)s.th=0;
  let pc=sR*(F.petit?26:F.he?19:F.A.L>60?13:16)*Math.min(1,ef);if(!s.sol&&!pilote){if(Math.abs(sR)<.04){if(V.as===0)pc=borne(-s.ph*.7,-7,7);else if(F.fbw&&Math.abs(s.ph)>33)pc=-Math.sign(s.ph)*4;else if(!F.fbw)pc=-s.be*.25}if(F.fbw&&Math.abs(s.ph)>60&&pc*s.ph>0)pc=0}
  if(s.pan&&!s.sol)pc+=F.nm>1?1.3*s.n1*(F.fbw?.3:1):0;if(s.dcr)pc+=(rnd()-.5)*40;
  if(s.sol)pc=-s.ph*3;s.p+=(pc-s.p)*Math.min(1,dt*3.2);s.ph=borne(s.ph+s.p*dt,-75,75);
  if(V.as<2&&!s.sol&&!s.dec&&h<9&&R.a>-250)pal=borne(ang(b.h-s.ps)*.09,-1,1); // débutant et pilote : le palonnier remet l'avion dans l'axe
  let yc;if(s.sol){const di=Math.abs(sR)>Math.abs(pal)?sR:pal;yc=di*Math.min(9,40/(1+s.gsol*.16));if(s.pan)yc+=.5*s.n1;yc+=be*.02;if(V.urg==='pneu')yc+=1.5*Math.min(1,s.gsol/20);if(V.as===0&&s.gsol>12)yc+=borne(ang(b.h-borne(R.t*.25,-5,5)-s.ps)*.9,-3,3)*(Math.abs(di)<.1?1:.3);if(s.gsol<1)yc*=s.gsol}
  else yc=g0*Math.tan(borne(s.ph,-60,60)*RD)/va/RD*(Math.cos(s.th*RD))+(be+pal*13)*.8+(s.pan&&F.nm>1?(F.fbw?.15:.9)*s.n1:0);
  s.ps=(s.ps+yc*dt+360)%360;
  // automanette
  if(s.at&&!s.sol&&!s.dec){const c=vCible(F,s.m,s.vol,s.va);s.vc=c;const e=c-ias,acc=(ias-(s.ia_??ias))/dt;s.ia_=ias;s.af=(s.af||0)+(acc-(s.af||0))*Math.min(1,dt*1.2);s.lev=borne(s.lev+(e*.045-s.af*.16)*dt*(F.he?1.2:1),h<9?0:.02,.97);if(h<8)s.lev=Math.max(0,s.lev-dt*.6)}else s.ia_=ias;
  if(s.at&&s.sol&&!s.dec){s.at=0;s.lev=0}
  if(s.dec){if(s.sol&&R.a<b.L)s.am=Math.max(s.am,Math.abs(R.t));if(s.sol&&!s.rv&&sP>.15&&ias>s.vrot*.75)s.rv=ias;if(h<60)s.tmx=Math.max(s.tmx,s.th)}
  // limites et fin
  if(Math.abs(s.ph)>F.aile&&h<2.5&&!s.sol&&h>-.5&&s.t>1)s.fin='aile';if(s.sol&&Math.abs(s.ph)>F.aile)s.fin='aile';if(s.sol&&s.th>F.queue&&!s.qt){s.qt=1;s.ev.push('TAIL STRIKE')}
  const surP=R.a>-b.d&&R.a<b.L+5&&Math.abs(R.t)<b.p.w/2+1;
  if(s.sol&&!surP&&!s.fin){if(R.a>=b.L+5)s.fin=s.gsol>4?'bout':'pose';else if(s.gsol>4)s.fin=Math.abs(R.t)>=b.p.w/2?'sortie':'court'}
  if(!s.sol&&h<0&&!surP)s.fin='court';
  if(!s.fin&&!s.sol&&Math.floor(s.t*8)!==Math.floor((s.t-dt)*8)){const t=terrain(s.ap,s.x,s.y,s.b);s.ra=Math.min(h,s.z-t);if(s.ra<1.5&&!surP)s.fin=R.a>-900&&R.a<b.L+300&&Math.abs(R.t)<250?'court':'relief'}
  if(s.sol&&!s.dec&&s.td&&s.gsol<3)s.fin='pose';
  if(!s.dec&&!s.sol&&R.a>b.L+1500)s.fin='remise';if(s.dec&&s.air&&(h>457||R.a>b.L+9e3))s.fin=h>200?'envol':'bas';if(s.dec&&!s.air&&s.brk&&s.gsol<1&&s.t>4)s.fin='stop';
  if(Math.abs(R.t)>9e3||s.t>900)s.fin=s.fin||'perdu';
  if(!s.st&&!s.dec&&h<(V.ph==='app'?305:152)&&R.a<0){const d=ecarts(s);s.st={gs:Math.abs(d.g)<1,loc:Math.abs(d.l)<1,v:s.ias>s.va-2.6&&s.ias<s.va+6,tr:s.tr===1||V.urg==='train',vo:s.vol>=s.n-(s.n>2?1:0),vz:s.vz>-6.2};s.ok=Object.values(s.st).every(v=>v);s.ev.push(s.ok?'STABLE':'UNSTABLE')}
}
function toucher(s,R,fpm,V,F){
  if(s.dec&&s.air){s.fin='dur';return}
  s.td={x:R.a,t:R.t,fpm,v:s.ias,p:s.th,ph:s.ph,de:ang(s.ps-s.b.h),nz:0};
  if(s.trR<.95&&V.urg!=='train')s.fin='ventre';else if(R.a<-s.b.d)s.fin='court';else if(R.a>s.b.L)s.fin='long';else if(fpm>(s.b.pp>3?1400:1000))s.fin='dur';else if(Math.abs(R.t)>s.b.p.w/2)s.fin='sortie';else if(s.th<-.6)s.fin='nez';
}
function ecarts(s){const R=posPiste(s),d=s.but-R.a,da=s.b.L+300-R.a;return{g:(Math.atan2(s.z-0,Math.max(30,d))/RD-s.gs)/.35,l:Math.atan2(R.t,Math.max(300,da))/RD/(Math.min(3,Math.atan(107/Math.max(900,s.b.L+300))/RD)/2),d:(-R.a)/1852}} // en points : pente .35° par point, axe réglé à 107 m au seuil
function automate(s,R,h,gam){ // pilote automatique : maintien d'altitude, capture de l'axe et de la pente
  const E=ecarts(s),b=s.b;if(s.dec){const c=borne((s.ias-(s.v2+5))*.5+5,2,14);return[borne((c-gam)*.35,-1,1),borne((borne(ang(b.h-R.t*.02-s.ps)*1.2,-25,25)-s.ph)*.08,-1,1)]}
  if(!s.gsc&&E.g>-.12&&Math.abs(E.l)<1.6)s.gsc=1;if(Math.abs(E.l)<2.2)s.loc=1;
  const vt=s.vx*b.c-s.vy*b.s,vv=borne(-R.t*.045,-14,14),cap=borne((vv-vt)*1.9,-25,25),cz=s.gsc?-Math.tan(s.gs*RD)*(s.vx*b.s+s.vy*b.c)-borne(E.g*.35*RD*Math.max(200,s.but-R.a)*.12,-3.5,3.5):0,cg=Math.atan2(cz,Math.max(20,s.gsol))/RD;
  return[borne((cg-gam)*.45-s.q*.12,-.8,.8),borne((cap-s.ph)*.075-s.p*.03,-1,1)];
}
// ---------- note sur 100
function noteC(s){
  const c=v=>borne(v,0,1),L=[];let n=0;const aj=(k,x,m,v)=>{const q=Math.round(m*c(x));n+=q;L.push([k,v,q,m])};
  if(s.dec){if(s.fin!=='envol')return{n:0,l:L};aj('ax',1-(s.am-3)/12,25,Math.round(s.am));aj('ro',1-(Math.abs((s.rv||0)-s.vrot)/KT-4)/16,25,Math.round((s.rv||0)/KT));aj('as',1-(Math.abs(s.tmx-(s.F.c?20:s.F.he?9:14))-4)/9,20,Math.round(s.tmx));aj('tr',s.tr?0:1,15,'');aj('de',1-(Math.abs(s.tv)-60)/300,15,Math.round(Math.abs(s.tv)));if(s.qt)n-=25;return{n:Math.max(1,n),l:L,q:s.qt}}
  const T=s.td;if(s.fin!=='pose'||!T)return{n:0,l:L};const z=s.b.L<1000?s.b.L*.06:110;
  aj('do',1-(T.fpm-(s.b.L<1100?260:190))/480,30,T.fpm);aj('en',1-(Math.abs(T.x-s.but-(s.b.L<1000?10:70))-z)/(s.b.L<1000?s.b.L*.16:420),20,Math.round(T.x));aj('ce',1-(Math.abs(T.t)-1.5)/(s.b.p.w*.32),15,Math.round(Math.abs(T.t)));aj('vi',1-(Math.abs(T.v-s.va+2.5)-3)/10,10,Math.round(T.v/KT));aj('st',s.st?Object.values(s.st).filter(v=>v).length/6*1.6-.6:.5,15,'');aj('re',1-(s.a/s.b.L-.86)/.14,10,Math.round(s.b.L-s.a));
  let q='';if(s.bo){n-=Math.min(16,s.bo*8);q='bo'}if(s.qt){n-=25;q='qt'}if(Math.abs(T.de)>6){n-=8;q=q||'de'}return{n:Math.max(1,n),l:L,q};
}
