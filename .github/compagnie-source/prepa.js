// À la porte : mettre l'avion en route comme un équipage, puis le repousser vers la voie de circulation.
const Prepa={
  etapes(F,nm){const E=[['Batteries',['ELEC:BAT 1','ELEC:BAT 2'],'Les écrans s’allument.']];if(!F.he&&F.A.y>=1964&&F.A.nom!=='Concorde')E.push(['Groupe auxiliaire',['APU:START'],'Il donne le courant et l’air pour démarrer.']);
    E.push(['Pompes à carburant',['FUEL:L TK 1','FUEL:R TK 1'],'Le carburant arrive aux moteurs.'],['Feu anticollision',['BEACON'],'Il prévient les gens au sol.'],['Démarrage des moteurs',Array.from({length:nm},(_,i)=>'ENGINES:START '+(i+1)),'Un par un : écoute le régime monter.']);return E},
  // trajectoire de repoussage : de la porte, queue la première, jusqu'au début du chemin vert
  creer(s,T){const q=T.gate,p0=Roulage.place(s,q),p1=T.P[0],h1=Roulage.ou(T,8)[2]*RD,D=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),k=Math.max(12,D*.55),n=40,Q=[],c1=[p0[0]+q.nx*k,p0[1]+q.ny*k],c2=[p1[0]+Math.sin(h1)*k,p1[1]+Math.cos(h1)*k];
    for(let i=0;i<=n;i++){const t=i/n,u=1-t;Q.push([0,1].map(j=>u*u*u*p0[j]+3*u*u*t*c1[j]+3*u*t*t*c2[j]+t*t*t*p1[j]))}const L=[0];for(let i=1;i<=n;i++)L.push(L[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));
    return{T,Q,L,tot:L[n],r:0,v:0,et:0,n1:0,apu:0,pousse:0,h0:(Math.atan2(-q.nx,-q.ny)/RD+360)%360,h1:(h1/RD+360)%360}},
  pas(s,dt){const P=s.prep;s.t+=dt;s.n1+=borne(P.n1-s.n1,-dt*.05,dt*.045);s.apuR=(s.apuR||0)+borne(P.apu-(s.apuR||0),-dt*.3,dt*.16);let v=0;
    if(P.pousse){P.v+=borne((P.tot-P.r<6?.6:4.2)-P.v,-dt*.7,dt*.55);P.r=Math.min(P.tot,P.r+P.v*dt);v=P.v;if(P.r>=P.tot-.05)P.fini=1}
    let i=0;while(i<P.L.length-2&&P.L[i+1]<P.r)i++;const a=P.Q[i],b=P.Q[i+1],k=(P.r-P.L[i])/Math.max(.01,P.L[i+1]-P.L[i]),h=j=>{const a=P.Q[j],b=P.Q[j+1];return Math.atan2(a[0]-b[0],a[1]-b[1])/RD},hm_=h(i),hn=h(Math.min(P.Q.length-2,i+1));
    s.x=a[0]+(b[0]-a[0])*k;s.y=a[1]+(b[1]-a[1])*k;s.ps=(hm_+ang(hn-hm_)*k+720)%360;s.z=terrain(s.ap,s.x,s.y,s.b);s.gsol=v;s.ias=s.tas=0;s.vx=s.vy=s.vz=s.gam=s.h=s.ph=0;s.th=0;s.sol=s.nez=1;const R=posPiste(s);s.a=R.a;s.tv=R.t}
};
