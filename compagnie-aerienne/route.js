// Le vol complet : montée, croisière et descente, conduites par le pilote automatique, avec le temps accéléré. Le décollage, l'approche et le roulage restent à toi.
const VCRO=(F,A)=>F.c?560:A.v/3.6; // vitesse de croisière, en m/s
const FLC=(F,km)=>Math.round(Math.min(F.c?560:F.piston?100:F.petit?120:F.he?230:370,Math.max(60,km*.55+40))/10)*10; // niveau de vol, selon la distance
const dureeC=(F,A,km)=>km*1e3/VCRO(F,A)/60+(F.he?16:24)+12; // minutes, de porte à porte
const hm=m=>{m=Math.max(0,Math.round(m));return m<60?nbF(m)+' min':Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')};
const capVers=(a,b)=>{const[,la,lo]=VILLES[a],[,lb,mo]=VILLES[b],d=(mo-lo)*RD,y=Math.sin(d)*Math.cos(lb*RD),x=Math.cos(la*RD)*Math.sin(lb*RD)-Math.sin(la*RD)*Math.cos(lb*RD)*Math.cos(d);return(Math.atan2(y,x)/RD+360)%360};
const Route={
  // la mission : tout ce qui est prévu avant de partir
  mission(S,V){const F=ficheVol(V.t),A=F.A,km=Math.round(dist(V.c,V.o.c)),g=V.o.g||1,h=i=>{const v=Math.sin(g*1.37+i*12.9)*43758.5;return v-Math.floor(v)},pax=Math.round(A.s*(.7+.28*h(1))),no=100+Math.floor(h(2)*880),du=dureeC(F,A,km);
    return{no,km,pax,fl:FLC(F,km),du,carb:Math.round((km*A.s*(F.he?.021:F.c?.14:.024)+A.s*8)/100)/10,t:0,ph:0,inc:0}},
  courbe(P,n=70){const Q=[],L=[0];for(let i=0;i<=n;i++){const t=i/n,u=1-t;Q.push([0,1].map(k=>u*u*u*P[0][k]+3*u*u*t*P[1][k]+3*u*t*t*P[2][k]+t*t*t*P[3][k]))}for(let i=1;i<Q.length;i++)L.push(L[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));return{Q,L,tot:L[n],i:0}},
  monter(s,cap){ // depuis la fin du décollage, vers la destination
    const d=(a,l)=>[Math.sin(a*RD)*l,Math.cos(a*RD)*l],[a,b]=d(s.ps,9e3),[c,e]=d(cap,9e3),p=[s.x,s.y],q=[p[0]+a,p[1]+b],f=[q[0]+c*1.6,q[1]+e*1.6],w=[q[0]+c*4.6,q[1]+e*4.6];return{sens:'mo',C:this.courbe([p,q,f,w]),r:0,z0:s.z,v0:s.tas,z1:Math.min(4600,s.mi.fl*30.48*.75),k:4,cap}},
  croiser(s,cap){const R=[Math.sin(cap*RD),Math.cos(cap*RD)];return{sens:'cr',R,x0:s.x,y0:s.y,r:0,f:0,k:4,cap,z:s.mi.fl*30.48,du:Math.min(70,32+s.mi.km/120)}},
  descendre(s,cap){ // jusqu'au début de l'approche, déjà réglée : position, cap et vitesse
    const h=s.ps*RD,S_=[Math.sin(h),Math.cos(h)],c=[Math.sin(cap*RD),Math.cos(cap*RD)],e=[s.x,s.y],l=s.F.petit?5e3:11e3,q=[e[0]-S_[0]*l,e[1]-S_[1]*l],p=[q[0]-c[0]*l*1.2,q[1]-c[1]*l*1.2],o=[p[0]-c[0]*l*1.5,p[1]-c[1]*l*1.5],C=this.courbe([o,p,q,e]),Z=[];
    for(let i=C.Q.length-1,z=s.z;i>=0;i--){const r=C.tot-C.L[i],t=terrain(s.ap,...C.Q[i],s.b);z=Math.max(s.z+r*Math.tan(2.6*RD),r>3500?t+520:0,i<C.Q.length-1?Z[i+1]:s.z);Z[i]=z}return{sens:'de',C,Z,r:0,v1:s.tas,v0:Math.min(VCRO(s.F,s.F.A)*.72,210),k:4,cap}},
  pas(s,dt){const T=s.rte,F=s.F;s.t+=dt;let x,y,z,h,v;const d=dt*T.k;s.mi.t+=dt;
    if(T.sens==='cr'){T.f=Math.min(1,T.f+d/4/T.du);v=VCRO(F,F.A);T.r+=v*dt;x=T.x0+T.R[0]*T.r;y=T.y0+T.R[1]*T.r;z=T.z+Math.sin(s.t*.21)*4;h=T.cap}
    else{const C=T.C,f=T.r/C.tot,mo=T.sens==='mo';v=mo?T.v0+(Math.min(VCRO(F,F.A)*.75,215)-T.v0)*Math.min(1,f*2.2):T.v1+(T.v0-T.v1)*Math.pow(Math.max(0,1-f),.8);T.r=Math.min(C.tot,T.r+v*d);while(C.i<C.Q.length-2&&C.L[C.i+1]<T.r)C.i++;const a=C.Q[C.i],b=C.Q[C.i+1],c=C.Q[Math.min(C.Q.length-1,C.i+2)],k=(T.r-C.L[C.i])/Math.max(1,C.L[C.i+1]-C.L[C.i]);x=a[0]+(b[0]-a[0])*k;y=a[1]+(b[1]-a[1])*k;const h0=Math.atan2(b[0]-a[0],b[1]-a[1])/RD,h1=Math.atan2(c[0]-b[0],c[1]-b[1])/RD;h=h0+ang(h1-h0)*k;
      if(mo){const q=T.r/C.tot;z=T.z0+(T.z1-T.z0)*(q*1.25-.25*q*q);z=Math.max(z,terrain(s.ap,x,y,s.b)+330)}else z=T.Z[C.i]+(T.Z[C.i+1]-T.Z[C.i])*k;if(T.r>=C.tot-1)T.fini=1;T.f=T.r/C.tot}
    if(T.sens==='cr'&&T.f>=1)T.fini=1;
    const vz=(z-s.z)/Math.max(1e-4,dt)/T.k,pv=ang(h-s.ps)/Math.max(1e-4,dt)/T.k,l=Math.min(1,dt*1.6);s.x=x;s.y=y;s.z=z;s.ps=(h+360)%360;s.vzR=(s.vzR??vz)+(vz-(s.vzR??vz))*l;s.ph+=(borne(Math.atan(v*pv*RD/9.81)/RD,-25,25)-s.ph)*l;const g=Math.atan2(s.vzR,v)/RD;s.gam=g;s.th+=((T.sens==='cr'?2.4:T.sens==='mo'?g+3.2:g+2.6)-s.th)*l;
    const sig=(1-2.2558e-5*Math.min(11e3,z+s.ap.al))**4.256;s.tas=v;s.ias=Math.min(v*Math.sqrt(sig),F.vref*KT*2.1);s.gsol=v;s.vx=Math.sin(h*RD)*v;s.vy=Math.cos(h*RD)*v;s.vz=s.vzR;s.h=z;s.ra=z-terrain(s.ap,x,y,s.b);s.sol=s.nez=0;const n=T.sens==='mo'?.86:T.sens==='cr'?.74:.34;s.n1+=(n-s.n1)*Math.min(1,dt*.5);s.lev=(s.n1-.2)/.8;
    if(T.sens!=='de'||T.f<.8)s.tr=0;s.trR+=borne(s.tr-s.trR,-dt/9,dt/9);if(T.sens!=='de')s.vol=0;s.volR+=borne(s.vol-s.volR,-dt/5,dt/5);s.abR+=borne(0-s.abR,-dt,dt);const R=posPiste(s);s.a=R.a;s.tv=R.t;s.al=s.be=0;s.sr=s.sp=0;
  },
  etat(s){ // ce qui s'affiche : étape, distance, temps
    const T=s.rte,m=s.mi,V=VCRO(s.F,s.F.A),mo=45,de=38;let fait;if(T.sens==='mo')fait=T.f*mo;else if(T.sens==='cr')fait=mo+T.f*Math.max(0,m.km-mo-de-16);else fait=Math.max(0,m.km-de-16)+T.f*de;const r=Math.max(0,m.km-fait);return{f:fait/m.km,r,t:r*1e3/V/60+(T.sens==='de'?r/14:8),fl:Math.round((s.z+s.ap.al)/30.48)}}
};
