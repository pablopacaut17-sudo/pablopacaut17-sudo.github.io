// Rouler au sol sur les vraies voies, de la piste à la porte et de la porte à la piste. Visiter un aéroport en 3D. Prendre une photo.
const LETT={A:'Alpha',B:'Bravo',C:'Charlie',D:'Delta',E:'Echo',F:'Foxtrot',G:'Golf',H:'Hotel',I:'India',J:'Juliett',K:'Kilo',L:'Lima',M:'Mike',N:'November',O:'Oscar',P:'Papa',Q:'Quebec',R:'Romeo',S:'Sierra',T:'Tango',U:'Uniform',V:'Victor',W:'Whiskey',X:'X-ray',Y:'Yankee',Z:'Zulu'};
const alpha=(r,ch)=>String(r).toUpperCase().split('').map(c=>LETT[c]||ch[c]||'').filter(Boolean).join(' ');
const Roulage={
  place(s,q){const l=s.F.A.L/2+7;return[q.X+q.nx*l,q.Y+q.ny*l]},
  libres(s){const D=s.decor,E=s.F.A.E,O=(D?.stands||[]).filter(q=>q.occ);return(D?.stands||[]).filter(q=>!q.occ&&O.every(o=>{const[x,y]=this.place(s,q);return Math.hypot(o.x-x,o.y-y)>E*.52+19}))},
  route(s,C,fin){const P=Decor.lisse(C.P);for(const p of fin)P.push(p);const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,L,i:0,tot:L.at(-1),refs:C.R,sd:0,sn:0,vit:0,t:0}},
  arrivee(s){ // de la piste à une vraie porte libre
    if(!s.decor)return null;const Q=this.libres(s).map(q=>({q,d:Math.hypot(q.x-s.x,q.y-s.y)})).filter(a=>a.d<5200).sort((a,b)=>a.d-b.d),L=s.F.A.L;
    for(const k of[Math.floor(Q.length*.3),0,1,2,3,5,8]){const q=Q[k]?.q;if(!q)continue;const e=[q.X+q.nx*(L*1.35+34),q.Y+q.ny*(L*1.35+34)],C=Decor.chemin(s.decor,s.ap,s.b,{x:s.x+s.b.s*35,y:s.y+s.b.c*35,k:1},{x:e[0],y:e[1],k:0});if(!C)continue;C.P.unshift([s.x,s.y],[s.x+s.b.s*18,s.y+s.b.c*18]);const b=this.place(s,q),T=this.route(s,C,[e,[q.X+q.nx*(L*.9+20),q.Y+q.ny*(L*.9+20)],b]);if(T.tot>9000)continue;return Object.assign(T,{sens:'arr',but:b,h:q.h,porte:q.ref})}return null},
  depart(s){ // d'une porte à l'entrée de la piste
    if(!s.decor)return null;const Q=this.libres(s).map(q=>({q,d:Math.hypot(q.x-s.x,q.y-s.y)})).filter(a=>a.d<5200).sort((a,b)=>a.d-b.d),L=s.F.A.L,b=s.b,pt=a=>[b.x+b.s*(a+b.d),b.y+b.c*(a+b.d)];
    for(const k of[Math.floor(Q.length*.25),0,1,2,4,7]){const q=Q[k]?.q;if(!q)continue;const e=[q.X+q.nx*(L*1.5+42),q.Y+q.ny*(L*1.5+42)],u=pt(20-b.d),C=Decor.chemin(s.decor,s.ap,b,{x:e[0],y:e[1],k:0},{x:u[0],y:u[1]},1);if(!C||C.P.length<4)continue;let n=C.P.findIndex(p=>{const dx=p[0]-b.x,dy=p[1]-b.y,a=dx*b.s+dy*b.c-b.d;return Math.abs(dx*b.c-dy*b.s)<7&&a<b.L*.45});if(n<3)continue;const p=C.P[n],a=Math.max(-b.d,(p[0]-b.x)*b.s+(p[1]-b.y)*b.c-b.d);if(b.L-a<s.F.A.p*.8&&a>300)continue;C.P.length=n;const T=this.route(s,C,[pt(a+12),pt(a+34),pt(a+70),pt(a+110)]);if(T.tot>9000||T.tot<150)continue;return Object.assign(T,{sens:'dep',but:pt(a+70),a:a+70,h:b.h,porte:q.ref})}return null},
  ou(T,d){const L=T.L;let i=T.i;while(i<L.length-2&&L[i+1]<d)i++;while(i>0&&L[i]>d)i--;const k=borne((d-L[i])/Math.max(.01,L[i+1]-L[i]),0,1),a=T.P[i],b=T.P[i+1];return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,Math.atan2(b[0]-a[0],b[1]-a[1])/RD]},
  pas(s,dt){ // un pas de roulage : manche ou palonnier pour tourner, gaz et freins pour la vitesse
    const T=s.taxi,as=s.V.as;T.t+=dt;s.t+=dt;let m=1e9,j=T.i,dd=T.L[T.i];for(let i=Math.max(0,T.i-3);i<Math.min(T.P.length-1,T.i+16);i++){const a=T.P[i],b=T.P[i+1],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1,k=borne(((s.x-a[0])*dx+(s.y-a[1])*dy)/l,0,1),d=Math.hypot(s.x-a[0]-dx*k,s.y-a[1]-dy*k);if(d<m-.01){m=d;j=i;dd=T.L[i]+Math.sqrt(l)*k}}
    T.i=j;T.d=dd;T.e=m;T.r=T.tot-dd;let v=s.gsol;const c0=this.ou(T,dd+2)[2],vi=this.ou(T,Math.min(T.tot,dd+10+v*2)),err=ang(Math.atan2(vi[0]-s.x,vi[1]-s.y)/RD-s.ps);T.err=err;
    // le prochain virage, et la vitesse conseillée
    T.vir=0;for(let q=14;q<Math.min(260,T.r);q+=14){const k=ang(this.ou(T,dd+q)[2]-c0);if(Math.abs(k)>28){T.vir=Math.sign(k);T.dv=q;break}}
    const proche=T.vir&&T.dv<22+v*3;T.vm=T.sens==='arr'&&T.r<26?1.3:T.r<80?3.2:proche||Math.abs(err)>14?4.4:10.5;
    const but=Math.hypot(T.but[0]-s.x,T.but[1]-s.y);T.but_=but;
    if(as===0&&!s.brk){const c=T.sens==='arr'&&T.r<1.2?0:T.vm*(s.lev<.02&&s.man?0:1);v+=borne(c-v,-2.2*dt,.75*dt)}else v+=((as?s.lev:0)*1.9+.10-.07-v*.008-s.brk*3-(s.rev?.5:0))*dt;v=borne(v,0,17);if(v<.06&&(s.brk||as===0&&T.r<1.2))v=0;
    const aid=as===0?borne(err/16,-1,1)*.85:as===1?borne(err/40,-.35,.35):0,man=Math.abs(s.sr)>Math.abs(s.pal)?s.sr:s.pal,st=borne(aid*(Math.abs(man)>.15?.3:1)+man,-1,1);T.st=(T.st||0)+(st-(T.st||0))*Math.min(1,dt*3.5);
    s.ps=(s.ps+T.st*Math.min(17,v/17/RD)*dt+360)%360;s.x+=Math.sin(s.ps*RD)*v*dt;s.y+=Math.cos(s.ps*RD)*v*dt;s.z=terrain(s.ap,s.x,s.y,s.b);s.gsol=s.ias=s.tas=v;s.vx=Math.sin(s.ps*RD)*v;s.vy=Math.cos(s.ps*RD)*v;s.vz=s.gam=s.h=s.ph=0;s.th+=(0-s.th)*Math.min(1,dt*2);s.sol=s.nez=1;s.n1+=(.2+.45*(as?s.lev:v<T.vm-1?.3:.05)-s.n1)*Math.min(1,dt*.8);
    s.volR+=borne(0-s.volR,-dt/5,dt/5);if(T.sens==='arr')s.vol=0;s.abR+=borne(0-s.abR,-dt,dt);const R=posPiste(s);s.a=R.a;s.tv=R.t;if(v>.5){T.sd+=Math.min(m,30)*dt;T.sn+=dt;if(v>T.vm+(as?5:9))T.vit+=dt}
    if(T.sens==='arr'){const L=this.P_(T,s);T.av=L[0];T.la=L[1];if(v<.25&&(but<15||T.r<4)&&T.t>4){T.fini=1;T.n=this.note(T)}}
    else if(but<30&&Math.abs(ang(s.ps-T.h))<22||T.r<3)T.fini=1;
  },
  P_(T,s){const h=T.h*RD,dx=s.x-T.but[0],dy=s.y-T.but[1];return[dx*Math.sin(h)+dy*Math.cos(h),dx*Math.cos(h)-dy*Math.sin(h)]},
  note(T){const e=T.sn?T.sd/T.sn:0,c=v=>borne(v,0,1);return Math.max(1,Math.round(40*c(1-(e-1.2)/9)+40*c(1-(Math.hypot(T.av||0,T.la||0)-1.6)/11)+20*c(1-T.vit/12)))},
  dire(T,s){const m=Math.round((T.r||0)/10)*10;
    if(T.e>14)return'Reviens sur la ligne verte.';if(T.sens==='arr'&&T.av>6)return'Trop loin : freine.';
    if(T.sens==='arr'&&T.r<45)return s.V.as?'Avance tout doucement, puis freine à la porte.':'Presque à la porte.';if(s.gsol>T.vm+4)return'Ralentis avant le virage.';
    if(T.vir&&T.dv<170)return T.vir>0?`À droite dans ${Math.max(10,Math.round(T.dv/10)*10)} m.`:`À gauche dans ${Math.max(10,Math.round(T.dv/10)*10)} m.`;
    if(T.t<7)return s.V.as?'Un peu de gaz, et suis la ligne verte.':'Suis la ligne verte avec le manche. Ton avion avance tout seul.';return T.sens==='arr'?`Suis la ligne verte : porte dans ${nbF(m)} m.`:`Suis la ligne verte : piste dans ${nbF(m)} m.`}
};
// ---------- une photo de ton avion, à partager
const photoOK=()=>location.hostname!=='appassets.androidplatform.net';
async function photo(cg,nom,lieu){
  const c=document.createElement('canvas'),W=cg.width,H=cg.height,k=Math.max(1,W/400);c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(cg,0,0);const d=g.createLinearGradient(0,H-90*k,0,H);d.addColorStop(0,'#0b162200');d.addColorStop(1,'#0b1622d0');g.fillStyle=d;g.fillRect(0,H-90*k,W,90*k);g.fillStyle='#fff';g.font=`700 ${21*k}px "Josefin Sans",sans-serif`;g.fillText(nom,12*k,H-31*k);g.font=`400 ${12.5*k}px Figtree,sans-serif`;g.fillText(lieu,12*k,H-13*k);g.textAlign='right';g.font=`400 ${8*k}px Figtree,sans-serif`;g.fillStyle='#ffffffb0';g.fillText('© OpenStreetMap',W-8*k,H-8*k);
  const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92)),f=new File([b],'mon-avion.jpg',{type:'image/jpeg'});try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mon-avion.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);
}
// le vrai décor, ou rien ; affiche l'avancement dans « e »
async function decorVol(c,te,e){
  if(!Decor.actif)return null;const ab=new AbortController(),t=setTimeout(()=>ab.abort(),navigator.onLine?25e3:4e3);e.innerHTML='Chargement du vrai décor… <b class="n"></b><br><button id="v3-pa">Partir sans attendre</button>';e.querySelector('button').onclick=()=>ab.abort();let D=null;
  try{D=await Promise.race([Decor.charger(c,aeroport(c),te,p=>{const b=e.querySelector('b');if(b)b.textContent=Math.round(p*100)+' %'},ab.signal),new Promise((_,n)=>ab.signal.addEventListener('abort',()=>n(0)))]);if(!D?.ok)D=null;Decor.caler(aeroport(c),D)}catch{D=null}clearTimeout(t);return D;
}
// ---------- visiter un aéroport, sans piloter
function visiter(c,S,t,fini){
  const el=document.createElement('div');let ciel='jour',sc=null,s=null,D=null,act=1,or=[.7,.42],d=900,ce=[0,0,0],t0=0,tt=0,cli=0,cg,amb=null,met=null;el.id='vol3';el.className='vis';el.innerHTML='<p class="v3-att">Préparation de la visite…</p>';document.body.append(el);const kd=e=>{if(e.key==='Escape')fin()};addEventListener('keydown',kd);
  const q=x=>el.querySelector(x),ta=()=>{if(!cg)return;const k=Math.min(1.6,devicePixelRatio||1);cg.width=el.clientWidth*k;cg.height=el.clientHeight*k};function fin(){act=0;removeEventListener('resize',ta);removeEventListener('keydown',kd);sc?.fin();amb?.fin();el.remove();fini?.()}
  async function scene(){sc?.fin();cg?.remove();cg=document.createElement('canvas');cg.className='v3-gl';cg.style.height='100%';cg.style.touchAction='none';el.prepend(cg);const te=await teinteSol(c),V=volLibre({t,c,r:null,e:0,ph:'fin',te:ciel,ve:'calme',as:0,pn:0,g:5,mt:met});amb?.fin();amb=sonAero(V.ciel==='nuit');try{s=departC(V);s.decor=D;sc=scene3D(cg,s,te,S)}catch(e){console.warn(e);sc=null}if(!sc)return fin();ta();gestes()}
  function gestes(){const P=new Map();let ec=0;cg.onpointerdown=e=>{try{cg.setPointerCapture(e.pointerId)}catch{}P.set(e.pointerId,[e.clientX,e.clientY]);ec=0};cg.onpointerup=cg.onpointercancel=e=>{P.delete(e.pointerId);ec=0};
    cg.onpointermove=e=>{const a=P.get(e.pointerId);if(!a)return;const b=[e.clientX,e.clientY],dx=b[0]-a[0],dy=b[1]-a[1];P.set(e.pointerId,b);if(P.size===1){if(e.shiftKey)glisse(dx,dy);else{or[0]-=dx*.006;or[1]=borne(or[1]+dy*.005,.03,1.45)}}else{const[p,r]=[...P.values()],n=Math.hypot(p[0]-r[0],p[1]-r[1]);if(ec)d=borne(d*ec/n,70,6000);ec=n;glisse(dx/2,dy/2)}};
    cg.onwheel=e=>{e.preventDefault();d=borne(d*(e.deltaY>0?1.12:.89),70,6000)}}
  function glisse(dx,dy){const k=d/el.clientHeight*1.1,a=or[0],s_=Math.sin(a),c_=Math.cos(a);ce[0]+=(dx*c_+dy*s_*-1)*k*1;ce[1]+=(-dx*s_+dy*c_*-1)*k*1;ce[0]=borne(ce[0],-6e3,6e3);ce[1]=borne(ce[1],-6e3,6e3)}
  (async()=>{await chargerPistes();const te=await teinteSol(c);D=await decorVol(c,te,q('.v3-att'));if(!el.isConnected)return;q('.v3-att')?.remove();await scene();if(!act)return;
    const P=(D?.stands||[]).filter(x=>x.occ);if(P.length){ce=[P.reduce((a,p)=>a+p.x,0)/P.length,P.reduce((a,p)=>a+p.y,0)/P.length,0];const p=P.reduce((a,p)=>Math.hypot(p.x-ce[0],p.y-ce[1])<Math.hypot(a.x-ce[0],a.y-ce[1])?p:a);ce=[p.x,p.y,0];or[0]=(p.h+150)*RD;d=380}else{ce=[s.b.p.x,s.b.p.y,0];d=1500}
    el.insertAdjacentHTML('beforeend',`<p class="vis-t"><b>${nomV(c)}</b><br><span>Un doigt pour tourner, deux pour avancer et zoomer.</span></p>${D?'<small class="v3-osm">OpenFreeMap © OpenMapTiles · Data from OpenStreetMap</small>':''}<button id="v3-x" aria-label="Quitter">×</button>${photoOK()?'<button id="v3-v" aria-label="Prendre une photo">📷</button>':''}<div class="v3-cam">${[['jour','Jour'],['soir','Soir'],['nuit','Nuit'],['reel','En direct']].map(([k,n])=>`<button data-c="${k}" aria-pressed="${k===ciel}">${n}</button>`).join('')}</div>`);
    q('#v3-x').onclick=fin;if(q('#v3-v'))q('#v3-v').onclick=()=>{cli=1};for(const b of el.querySelectorAll('[data-c]'))b.onclick=async()=>{if(b.dataset.c==='reel'){const e=q('.vis-t span');e.textContent='Météo en cours de lecture…';try{const m=await Meteo.lire(c);met={[c]:m};e.textContent=txtMeteo(m)+' MET Norway.'}catch{e.textContent='Météo indisponible pour l’instant.';return}if(!act)return}ciel=b.dataset.c;el.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b));const o=sc;sc=null;o?.fin();await scene()};addEventListener('resize',ta);
    const im=n=>{if(!act)return;requestAnimationFrame(im);if(document.hidden||!sc)return;const dt=t0?Math.min(.06,(n-t0)/1e3):0;t0=n;tt+=dt;const z=terrain(s.ap,ce[0],ce[1],s.b),a=or[0],o=[ce[0]+Math.sin(a)*Math.cos(or[1])*d,ce[1]+Math.cos(a)*Math.cos(or[1])*d,z+4+Math.sin(or[1])*d],m=terrain(s.ap,o[0],o[1],s.b)+2;if(o[2]<m)o[2]=m;const v=vise(o,[ce[0],ce[1],z+4]);amb?.maj(tt,d);sc.rendu(v.o,v.f,v.r,v.u,cg.width,cg.height,tt,0,cg.width>cg.height?38:50);window.__vis={tt,d,ce,or};if(cli){cli=0;photo(cg,S?.nom||'',nomV(c))}};requestAnimationFrame(im);
  })();
}
