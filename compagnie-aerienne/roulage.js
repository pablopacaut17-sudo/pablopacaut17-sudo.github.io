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
    T.vir=0;for(let q=14;q<Math.min(460,T.r);q+=14){const k=ang(this.ou(T,dd+q)[2]-c0);if(Math.abs(k)>28){T.vir=Math.sign(k);T.dv=q;break}}
    const fr_=(d,f)=>Math.sqrt(f*f+2*2.4*Math.max(0,d));T.vm=Math.min(33,T.vir?fr_(T.dv-16,8.5):99,Math.abs(err)>14?8.5:99,T.sens==='arr'?fr_(T.r-9,1.5):fr_(T.r-15,9)); // ce que fait le pilote automatique ; à la main, aucune limite
    const but=Math.hypot(T.but[0]-s.x,T.but[1]-s.y);T.but_=but;
    if(as===0&&!s.brk){const c=T.sens==='arr'&&T.r<1.2?0:s.man?(s.lev<.02?0:Math.max(T.vm,s.lev*95)):T.vm;v+=borne(c-v,-3.4*dt,2.4*dt)}else v+=((as||s.man?s.lev:0)*4.6+.10-.07-v*.006-v*v*.00025-s.brk*4.2-(s.rev?1.6:0))*dt;v=Math.max(0,v);if(v<.06&&(s.brk||as===0&&T.r<1.2))v=0;
    const aid=as===0?borne(err/16,-1,1)*.85:as===1?borne(err/40,-.35,.35):0,man=Math.abs(s.sr)>Math.abs(s.pal)?s.sr:s.pal,st=borne(aid*(Math.abs(man)>.15?.3:1)+man,-1,1);T.st=(T.st||0)+(st-(T.st||0))*Math.min(1,dt*3.5);
    s.ps=(s.ps+T.st*Math.min(v>30?26:20,v/15/RD)*dt+360)%360;s.x+=Math.sin(s.ps*RD)*v*dt;s.y+=Math.cos(s.ps*RD)*v*dt;s.z=terrain(s.ap,s.x,s.y,s.b);s.gsol=s.ias=s.tas=v;s.vx=Math.sin(s.ps*RD)*v;s.vy=Math.cos(s.ps*RD)*v;s.vz=s.gam=s.h=s.ph=0;s.th+=(0-s.th)*Math.min(1,dt*2);s.sol=s.nez=1;s.n1+=(.2+.45*(as?s.lev:v<T.vm-1?.3:.05)-s.n1)*Math.min(1,dt*.8);
    s.volR+=borne(0-s.volR,-dt/5,dt/5);if(T.sens==='arr')s.vol=0;s.abR+=borne(0-s.abR,-dt,dt);const R=posPiste(s);s.a=R.a;s.tv=R.t;if(v>.5){T.sd+=Math.min(m,30)*dt;T.sn+=dt;}
    if(T.sens==='arr'){const L=this.P_(T,s);T.av=L[0];T.la=L[1];if(v<.25&&(but<15||T.r<4)&&T.t>4){T.fini=1;T.n=this.note(T)}}
    else if(but<30&&Math.abs(ang(s.ps-T.h))<22||T.r<3)T.fini=1;
  },
  P_(T,s){const h=T.h*RD,dx=s.x-T.but[0],dy=s.y-T.but[1];return[dx*Math.sin(h)+dy*Math.cos(h),dx*Math.cos(h)-dy*Math.sin(h)]},
  note(T){const e=T.sn?T.sd/T.sn:0,c=v=>borne(v,0,1);return Math.max(1,Math.round(40*c(1-(e-1.2)/9)+40*c(1-(Math.hypot(T.av||0,T.la||0)-1.6)/11)+20*c(1-(T.t/Math.max(30,T.tot/6)-1)/2)))},
  dire(T,s){const m=Math.round((T.r||0)/10)*10;
    if(T.e>14)return TR(2205);if(T.sens==='arr'&&T.av>6)return TR(2225);
    if(T.sens==='arr'&&T.r<45)return s.V.as?TR(2206):TR(2207);
    if(T.vir&&T.dv<170+s.gsol*3)return T.vir>0?TR(2227,Math.max(10,Math.round(T.dv/10)*10)):TR(2228,Math.max(10,Math.round(T.dv/10)*10));
    if(T.t<7)return s.V.as?TR(2208):TR(2209);return T.sens==='arr'?TR(2210,nbF(m)):TR(2211,nbF(m))}
};
// ---------- une photo de ton avion, à partager
const photoOK=()=>location.hostname!=='appassets.androidplatform.net';
async function photo(cg,nom,lieu){
  const c=document.createElement('canvas'),W=cg.width,H=cg.height,k=Math.max(1,W/400);c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(cg,0,0);const d=g.createLinearGradient(0,H-90*k,0,H);d.addColorStop(0,'#0b162200');d.addColorStop(1,'#0b1622d0');g.fillStyle=d;g.fillRect(0,H-90*k,W,90*k);g.fillStyle='#fff';g.font=`700 ${21*k}px "Josefin Sans",sans-serif`;g.fillText(nom,12*k,H-31*k);g.font=`400 ${12.5*k}px Figtree,sans-serif`;g.fillText(lieu,12*k,H-13*k);g.textAlign='right';g.font=`400 ${8*k}px Figtree,sans-serif`;g.fillStyle='#ffffffb0';g.fillText('© OpenStreetMap, EOX',W-8*k,H-8*k);
  const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92)),f=new File([b],'mon-avion.jpg',{type:'image/jpeg'});try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mon-avion.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);
}
// le vrai décor, ou rien ; affiche l'avancement dans « e »
async function decorVol(c,te,e){
  if(!Decor.actif)return null;const ab=new AbortController(),t=setTimeout(()=>ab.abort(),navigator.onLine?25e3:4e3);e.innerHTML=`${TR(2182)} <b class="n"></b><br><button id="v3-pa">${TR(2183)}</button>`;e.querySelector('button').onclick=()=>ab.abort();let D=null;
  try{D=await Promise.race([Decor.charger(c,aeroport(c),te,p=>{const b=e.querySelector('b');if(b)b.textContent=Math.round(p*100)+' %'},ab.signal),new Promise((_,n)=>ab.signal.addEventListener('abort',()=>n(0)))]);if(!D?.ok)D=null;Decor.caler(aeroport(c),D)}catch{D=null}clearTimeout(t);return D;
}
// ---------- visiter un aéroport, sans piloter
function visiter(c,S,t,fini){
  const el=document.createElement('div');let ciel='jour',sc=null,s=null,D=null,act=1,or=[.7,.42],d=900,ce=[0,0,0],t0=0,tt=0,cli=0,cg,amb=null,met=null;el.id='vol3';el.className='vis';el.innerHTML=`<p class="v3-att">${TR(2212)}</p>`;document.body.append(el);const kd=e=>{if(e.key==='Escape')fin()};addEventListener('keydown',kd);
  const q=x=>el.querySelector(x),ta=()=>{if(!cg)return;const k=Math.min(1.6,devicePixelRatio||1);cg.width=el.clientWidth*k;cg.height=el.clientHeight*k};function fin(){act=0;removeEventListener('resize',ta);removeEventListener('keydown',kd);sc?.fin();amb?.fin();el.remove();fini?.()}
  async function scene(){sc?.fin();cg?.remove();cg=document.createElement('canvas');cg.className='v3-gl';cg.style.height='100%';cg.style.touchAction='none';el.prepend(cg);const te=await teinteSol(c),V=volLibre({t,c,r:null,e:0,ph:'fin',te:ciel,ve:'calme',as:0,pn:0,g:5,mt:met});amb?.fin();amb=sonAero(V.ciel==='nuit');try{s=departC(V);s.decor=D;sc=scene3D(cg,s,te,S)}catch(e){console.warn(e);sc=null}if(!sc)return fin();ta();gestes()}
  function gestes(){const P=new Map();let ec=0;cg.onpointerdown=e=>{try{cg.setPointerCapture(e.pointerId)}catch{}P.set(e.pointerId,[e.clientX,e.clientY]);ec=0};cg.onpointerup=cg.onpointercancel=e=>{P.delete(e.pointerId);ec=0};
    cg.onpointermove=e=>{const a=P.get(e.pointerId);if(!a)return;const b=[e.clientX,e.clientY],dx=b[0]-a[0],dy=b[1]-a[1];P.set(e.pointerId,b);if(P.size===1){if(e.shiftKey)glisse(dx,dy);else{or[0]-=dx*.006;or[1]=borne(or[1]+dy*.005,.03,1.45)}}else{const[p,r]=[...P.values()],n=Math.hypot(p[0]-r[0],p[1]-r[1]);if(ec)d=borne(d*ec/n,70,6000);ec=n;glisse(dx/2,dy/2)}};
    cg.onwheel=e=>{e.preventDefault();d=borne(d*(e.deltaY>0?1.12:.89),70,6000)}}
  function glisse(dx,dy){const k=d/el.clientHeight*1.1,a=or[0],s_=Math.sin(a),c_=Math.cos(a);ce[0]+=(dx*c_+dy*s_*-1)*k*1;ce[1]+=(-dx*s_+dy*c_*-1)*k*1;ce[0]=borne(ce[0],-6e3,6e3);ce[1]=borne(ce[1],-6e3,6e3)}
  (async()=>{await chargerPistes();const te=await teinteSol(c);D=await decorVol(c,te,q('.v3-att'));if(!el.isConnected)return;q('.v3-att')?.remove();await scene();if(!act)return;
    const P=(D?.stands||[]).filter(x=>x.occ);if(P.length){ce=[P.reduce((a,p)=>a+p.x,0)/P.length,P.reduce((a,p)=>a+p.y,0)/P.length,0];const p=P.reduce((a,p)=>Math.hypot(p.x-ce[0],p.y-ce[1])<Math.hypot(a.x-ce[0],a.y-ce[1])?p:a);ce=[p.x,p.y,0];or[0]=(p.h+150)*RD;d=380}else{ce=[s.b.p.x,s.b.p.y,0];d=1500}
    el.insertAdjacentHTML('beforeend',`<p class="vis-t"><b>${nomV(c)}</b><br><span>${TR(2229)}</span></p>${D?'<small class="v3-osm">OpenFreeMap © OpenMapTiles · Data from OpenStreetMap · EOxCloudless, Copernicus Sentinel 2016-17</small>':''}<button id="v3-x" aria-label="${TR(1800)}">×</button>${photoOK()?`<button id="v3-v" aria-label="${TR(2223)}">📷</button>`:''}<div class="v3-cam">${[['jour',TR(2008)],['soir',TR(2009)],['nuit',TR(2010)],['reel',TR(2232)]].map(([k,n])=>`<button data-c="${k}" aria-pressed="${k===ciel}">${n}</button>`).join('')}</div>`);
    // étiquettes : ce qu'on regarde, avec les vrais noms
    const ET=[],ad=(x,y,h,t,p,max,c='')=>{const e=document.createElement('i');e.className='vis-e '+c;e.textContent=t;e.hidden=true;el.append(e);ET.push({x,y,z:terrain(s.ap,x,y,s.b)+h,p,max,e,w:0})};
    {const R_=D?.reperes,po=(D?.portes||[]).filter(p=>p[2]&&p[2].length<5);if(R_){const T=R_.repere.filter(q=>q.S>2500).sort((a,b)=>b.S-a.S).slice(0,7);for(const q of T){const L=po.filter(p=>Math.hypot(p[0]-q.x,p[1]-q.y)<420&&T.every(w=>w===q||Math.hypot(p[0]-w.x,p[1]-w.y)>=Math.hypot(p[0]-q.x,p[1]-q.y))).map(p=>p[2]).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));ad(q.x,q.y,q.h+9,L.length>1?TR(2262,L[0],L.at(-1)):TR(2263),3,3500)}for(const q of R_.tours)ad(q.x,q.y,q.h+9,TR(1118),4,3500)}
      for(const p of s.ap.P)for(const k of[-.5,.5]){const a=p.h*RD,l=(p.l-120)*k;ad(p.x+Math.sin(a)*l,p.y+Math.cos(a)*l,6,TR(2264,p.n.filter(Boolean).join('/'),nbF(Math.round(p.l))),2,7000,'r')}
      const vu={};for(const v of D?.voies||[])if(v.ref&&(vu[v.ref]=(vu[v.ref]||0)+1)<4&&v.length>5){const m=v.length>>2<<1;ad(v[m],v[m+1],4,v.ref,1,1100,'j')}for(const q of D?.stands||[])if(q.ref)ad(q.X+q.nx*4,q.Y+q.ny*4,11,q.ref,0,650,'n')}
    let nE=0;const etiq=(v,fov)=>{if(nE++%3)return;const W=el.clientWidth,H=el.clientHeight,k=H/2/Math.tan(fov/2*RD),L=[],pl=[[0,0,W,78],[0,H-92,W,H]];for(const e of ET){const a=[e.x-v.o[0],e.y-v.o[1],e.z-v.o[2]],z=a[0]*v.f[0]+a[1]*v.f[1]+a[2]*v.f[2];let ok=z>20&&z<e.max;if(ok){e.u=W/2+(a[0]*v.r[0]+a[1]*v.r[1]+a[2]*v.r[2])/z*k;e.t=H/2-(a[0]*v.u[0]+a[1]*v.u[1]+a[2]*v.u[2])/z*k;ok=e.u>20&&e.u<W-20&&e.t>80&&e.t<H-95}if(ok){e.d=z;L.push(e)}else e.e.hidden=true}
      L.sort((a,b)=>b.p-a.p||a.d-b.d);for(const e of L){const w=(e.w||=e.e.textContent.length*6.6+14)/2;if(w<W/2-6)e.u=borne(e.u,w+5,W-w-5);const B=[e.u-w,e.t-20,e.u+w,e.t+2],o=pl.some(p=>B[0]<p[2]&&B[2]>p[0]&&B[1]<p[3]&&B[3]>p[1]);e.e.hidden=o;if(!o){pl.push(B);e.e.style.transform=`translate(${e.u.toFixed(1)}px,${e.t.toFixed(1)}px) translate(-50%,-100%)`}}};
    {const v=VILLES[c][7]||{};q('.vis-t').insertAdjacentHTML('beforeend',`<br><span>${TR(2265,nbF(s.ap.P.length),nbF(new Set((D?.portes||[]).map(p=>p[2])).size),nbF(v.alt||0))}</span>`)}
    q('#v3-x').onclick=fin;if(q('#v3-v'))q('#v3-v').onclick=()=>{cli=1};for(const b of el.querySelectorAll('[data-c]'))b.onclick=async()=>{if(b.dataset.c==='reel'){const e=q('.vis-t span');e.textContent=TR(2233);try{const m=await Meteo.lire(c);met={[c]:m};e.textContent=txtMeteo(m)+' MET Norway.'}catch{e.textContent=TR(2234);return}if(!act)return}ciel=b.dataset.c;el.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b));const o=sc;sc=null;o?.fin();await scene()};addEventListener('resize',ta);
    const im=n=>{if(!act)return;requestAnimationFrame(im);if(document.hidden||!sc)return;const dt=t0?Math.min(.06,(n-t0)/1e3):0;t0=n;tt+=dt;const z=terrain(s.ap,ce[0],ce[1],s.b),a=or[0],o=[ce[0]+Math.sin(a)*Math.cos(or[1])*d,ce[1]+Math.cos(a)*Math.cos(or[1])*d,z+4+Math.sin(or[1])*d],m=terrain(s.ap,o[0],o[1],s.b)+2;if(o[2]<m)o[2]=m;const v=vise(o,[ce[0],ce[1],z+4]);amb?.maj(tt,d);sc.rendu(v.o,v.f,v.r,v.u,cg.width,cg.height,tt,0,cg.width>cg.height?38:50);etiq(v,cg.width>cg.height?38:50);window.__vis={tt,d,ce,or};if(cli){cli=0;photo(cg,S?.nom||'',nomV(c))}};requestAnimationFrame(im);
  })();
}
