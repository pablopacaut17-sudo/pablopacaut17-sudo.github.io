{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),mod=(a,b)=>((a%b)+b)%b,nf=n=>Math.round(n).toLocaleString('fr-FR');
const LV=[.375,.75,1.5,3],TS=2048,LIM=48;
let jour=false;try{jour=localStorage.getItem('pudong10-jour')==='1'}catch(e){}
const JZ=self.JOUR_ZMAX??3; // niveau de zoom le plus fin disponible de jour
let D,W=15020,H=6700,P=3600,F=[],ST=[],NAMED=[];
const cv=$('cv'),cx=cv.getContext('2d'),mini=$('mini').getContext('2d');
let vw=0,vh=0,dpr=1,V={x:5930,y:2300,s:.2},T=600,speed=5,sel=null,follow=null,fly=null,meas=null,tab='carte',tourI=-1,last=0;
let L={noms:true,trafic:true,postes:false,voies:false,routes:true};
try{Object.assign(L,JSON.parse(localStorage.getItem('pudong10-calques')||'{}'))}catch(e){}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;if(calm)speed=1;
const atlas=new Image();const planche=()=>atlas.src=jour?'avions-jour.webp':'avions.webp';planche();let ombre=null;
atlas.onload=()=>{ombre=document.createElement('canvas');ombre.width=258;ombre.height=2322;const c=ombre.getContext('2d');c.drawImage(atlas,0,0,258,2322,0,0,258,2322);c.globalCompositeOperation='source-in';c.fillStyle='#070b14';c.fillRect(0,0,258,2322);sheetPlane()};
/* ---------- tuiles ---------- */
const tiles=new Map();
const SKIP={}; // colonnes de pleine mer, laissées au niveau inférieur
function tile(z,i,j,want){if(i>=SKIP[z]||(jour&&z>JZ))return null;const k=z+'_'+i+'_'+j+(jour?'j':'');let t=tiles.get(k);if(!t){if(!want)return null;t={img:new Image(),ok:false,u:0};t.img.onload=()=>{t.ok=true;if(k.startsWith('0_0_0'))ready()};t.img.onerror=()=>{setTimeout(()=>tiles.delete(k),3000)};t.img.src=(jour?'j/':'t/')+z+'_'+i+'_'+j+'.webp';tiles.set(k,t)}t.u=performance.now();return t}
function purge(){if(tiles.size<=LIM)return;[...tiles].filter(([k])=>k[0]>'0'||k.endsWith('j')!==jour).sort((a,b)=>a[1].u-b[1].u).slice(0,tiles.size-LIM).forEach(([k,t])=>{t.img.src='';tiles.delete(k)})}
function drawTiles(c,v,w,h,d,max){
  const s=v.s*d;let z=LV.findIndex(k=>k>=s*.85);if(z<0)z=3;if(max!=null)z=Math.min(z,max);
  const x0=v.x-w/2/v.s,y0=v.y-h/2/v.s,x1=v.x+w/2/v.s,y1=v.y+h/2/v.s;
  for(let q=0;q<=z;q++){const m=TS/LV[q],full=q===z||q===0||(jour&&z>JZ&&q===JZ)||(z>1&&q>=z-2&&x1>SKIP[z]*TS/LV[z]);
    for(let j=Math.max(0,Math.floor(y0/m));j<=Math.min(Math.ceil(H/m)-1,Math.floor(y1/m));j++)for(let i=Math.max(0,Math.floor(x0/m));i<=Math.min(Math.ceil(W/m)-1,Math.floor(x1/m));i++){
      const t=full?tile(q,i,j,true):tiles.get(q+'_'+i+'_'+j+(jour?'j':''));if(!t||!t.ok)continue;
      const a=Math.round((i*m-x0)*s),b=Math.round((j*m-y0)*s),e=Math.round((Math.min(W,(i+1)*m)-x0)*s),f=Math.round((Math.min(H,(j+1)*m)-y0)*s);
      c.drawImage(t.img,a,b,e-a,f-b)}}
}
/* ---------- vols ---------- */
function prep(){
  D.flights.forEach((f,i)=>{const s=ST[f.s],r=rnd(f.s*7+3),ty=D.types[s.t],pool=VILLES.filter(v=>v[1]<AVIONS[ty].r&&(ty.length&&['A320','A321','C919'].includes(ty)?v[1]<4500:v[1]>1000));
    f.i=i;f.st=s;f.ty=ty;f.from=pool[Math.floor(r()*pool.length)];f.to=pool[Math.floor(r()*pool.length)];f.no=100+Math.floor(r()*880);
    f.da=f.arr[f.arr.length-1][2];f.dd=f.dep[f.dep.length-1][2];
    f.td=f.arr.find(p=>p[1]>=1475)[2];f.ex=f.arr.find(p=>p[1]>1475&&Math.abs(p[0]-f.arr[0][0])>8)[2];
    f.pb=60;for(let k=1;k<f.dep.length;k++)if(f.dep[k][2]-f.dep[k-1][2]>20&&Math.hypot(f.dep[k][0]-f.dep[k-1][0],f.dep[k][1]-f.dep[k-1][1])<12){f.pb=f.dep[k][2];break}
    const xd=f.dep[f.dep.length-1][0];f.ro=f.dep.find(p=>Math.abs(p[0]-xd)<1&&p[1]>1225)[2];f.af=(f.dep.find(p=>p[1]>2690)||[0,0,f.ro+40])[2];
    f.code=LIGNES[f.l][1]+' '+f.no;f.code2=LIGNES[f.l][1]+' '+(f.no+1);F.push(f)});
}
function rnd(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function lerp(tr,t){let a=0,b=tr.length-1;if(t<=0)return tr[0];if(t>=tr[b][2])return tr[b];while(b-a>1){const m=a+b>>1;tr[m][2]<=t?a=m:b=m}const p=tr[a],q=tr[b],u=(t-p[2])/Math.max(1e-6,q[2]-p[2]);return[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,t,p[3]+((mod(q[3]-p[3]+180,360))-180)*u]}
function where(f,t){
  const u=mod(t-f.t0,P),v=mod(t-f.t1,P);
  if(u<=f.da){const p=lerp(f.arr,u),alt=p[1]<1475?(1475-p[1])*.052:0;return{x:p[0],y:p[1],h:p[3],alt,ph:u<f.td?0:u<f.ex?1:2,u:u/f.da,mv:true,arr:true}}
  if(v<=f.dd){const p=lerp(f.dep,v),alt=v>f.af?Math.max(0,(p[1]-2690)*.12):0;return{x:p[0],y:p[1],h:p[3],alt,ph:v<f.pb?4:v<f.ro?5:v<f.af?6:7,u:v/f.dd,mv:true,arr:false}}
  if(mod(t-f.t0-f.da,P)<mod(f.t1-f.t0-f.da,P))return{x:f.st.x,y:f.st.y,h:f.st.h,alt:0,ph:3,mv:false,arr:false,u:0};
  return null}
const PH=['En approche','À l’atterrissage','Roule vers son poste','Au poste, en escale','Repoussage','Roule vers la piste','Au décollage','Envol'];
const hh=t=>(jour?'12:':'18:')+String(Math.floor(mod(t,P)/60)).padStart(2,'0');
function spd(f){const a=where(f,T),b=where(f,T+1);if(!a||!b||!a.mv||!b.mv)return 0;return Math.min(320,Math.hypot(a.x-b.x,a.y-b.y)*3.6)}
/* ---------- dessin ---------- */
const X=x=>(x-V.x)*V.s+vw/2,Y=y=>(y-V.y)*V.s+vh/2;
const inv=(a,b)=>[(a-vw/2)/V.s+V.x,(b-vh/2)/V.s+V.y];
const seen=(x,y,m=60)=>{const a=X(x),b=Y(y);return a>-m&&b>-m&&a<vw+m&&b<vh+m};
function glow(x,y,r,c){const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(.25,c+'99');g.addColorStop(1,c+'00');cx.fillStyle=g;cx.fillRect(x-r,y-r,2*r,2*r)}
let boxes=[];
function sign(t,x,y,o={}){const z=o.z||13;cx.font='800 '+z+'px Overpass,Arial';const s2=o.sub;let w=cx.measureText(t).width;if(s2){cx.font='600 13px Overpass,Arial';w=Math.max(w,cx.measureText(s2).width)}w+=14;const h=z*1.05+8+(s2?16:0),b=[x-w/2,y-h/2,w,h];
  if(!o.force&&boxes.some(q=>b[0]<q[0]+q[2]+3&&b[0]+w+3>q[0]&&b[1]<q[1]+q[3]+3&&b[1]+h+3>q[1]))return;boxes.push(b);
  cx.fillStyle=o.bg||'#ffd21f';cx.beginPath();cx.roundRect(b[0],b[1],w,h,4);cx.fill();if(o.bd){cx.strokeStyle=o.bd;cx.lineWidth=1.5;cx.stroke()}
  cx.fillStyle=o.fg||'#15171a';cx.textAlign='center';cx.textBaseline='middle';cx.font='800 '+z+'px Overpass,Arial';cx.fillText(t,x,b[1]+5+z*.58);if(s2){cx.font='600 13px Overpass,Arial';cx.fillText(s2,x,b[1]+h-11)}}
function poly(p,close){cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(X(q[0]),Y(q[1])):cx.moveTo(X(q[0]),Y(q[1])));if(close)cx.closePath()}
function plane(f,w){
  const s=V.s,x=X(w.x),y=Y(w.y),sp=AVIONS[f.ty],R=sp.L*s/2;
  if(s<.17){if(!w.mv||w.y<0||w.y>H)return;cx.fillStyle='#0b2b18';cx.beginPath();cx.arc(x,y,4.6,0,7);cx.fill();cx.fillStyle=sel&&sel.f===f?'#ffd21f':w.mv?'#4fe08a':'#d8dde2';cx.beginPath();cx.arc(x,y,3.2,0,7);cx.fill();return}
  const k=1+Math.min(.5,w.alt/500),c=86*s,r=D.types.indexOf(f.ty),h=w.h*Math.PI/180,o=(3.2+w.alt)*s;
  if(ombre){cx.save();cx.globalAlpha=w.alt>40?.3:.42;cx.translate(x+o*.75,y+o*.55);cx.rotate(h);cx.drawImage(ombre,0,r*258,258,258,-c/2,-c/2,c,c);cx.restore()}
  if(w.mv&&w.ph!==4&&!jour){cx.save();cx.globalCompositeOperation='lighter';const q=w.ph===5||w.ph===2?45:90;glow(x+Math.sin(h)*(R+q*s*.55),y-Math.cos(h)*(R+q*s*.55),q*s*.7,'#5a5648');cx.restore()}
  cx.save();cx.translate(x,y);cx.rotate(h);cx.drawImage(atlas,f.l*258,r*258,258,258,-c*k/2,-c*k/2,c*k,c*k);cx.restore();
  if(s>.35){const a=sp.E/2*s*k,b=(-sp.L*.05+sp.E*.31)*s*k,pt=(u,v)=>[x+Math.cos(h)*u-Math.sin(h)*v,y+Math.sin(h)*u+Math.cos(h)*v],m=Math.max(4,3*s);
    cx.save();cx.globalCompositeOperation='lighter';glow(...pt(-a,b),m,'#ff3020');glow(...pt(a,b),m,'#20ff60');if(w.mv&&Math.floor(performance.now()/500)%2)glow(x,y,m*1.8,'#ff3020');cx.restore()}
}
function frame(now){
  const dt=Math.min(.1,(now-last)/1000);last=now;requestAnimationFrame(frame);
  if(!D)return;T=mod(T+dt*speed,P*24);
  if(document.hidden)return;
  if(tab!=='carte'&&innerWidth<900)return;
  if(vel.on){V.x-=vel.x*dt/V.s;V.y-=vel.y*dt/V.s;const k=Math.exp(-dt*5);vel.x*=k;vel.y*=k;if(Math.hypot(vel.x,vel.y)<8)vel.on=false}
  if(fly){fly.t+=dt/fly.d;const u=Math.min(1,fly.t),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,a=fly.a,b=fly.b;const m=Math.sin(Math.PI*u)*fly.hop;V.s=Math.exp(Math.log(a.s)+(Math.log(b.s)-Math.log(a.s))*e-m);V.x=a.x+(b.x-a.x)*e;V.y=a.y+(b.y-a.y)*e;if(u>=1)fly=null}
  else if(follow){const w=where(follow,T);if(w){V.x+=(w.x-V.x)*Math.min(1,dt*6);V.y+=(w.y+off()/V.s-V.y)*Math.min(1,dt*6)}}
  clamp();draw();
}
const off=()=>innerWidth<900&&!$('card').hidden?$('card').offsetHeight/2:0;
function draw(){
  cx.setTransform(1,0,0,1,0,0);cx.fillStyle='#15171a';cx.fillRect(0,0,cv.width,cv.height);cx.imageSmoothingQuality='high';
  drawTiles(cx,V,vw,vh,dpr);purge();
  cx.setTransform(dpr,0,0,dpr,0,0);boxes=[];const s=V.s;
  if(L.voies){cx.lineJoin='round';cx.lineCap='round';for(const w of D.twy){const nm=w[0],c=nm==='Voie de tablier'?'#57c7ff':nm==='Sortie rapide'?'#ff9d5c':nm==='Bretelle'?'#c9a4ff':'#ffd21f';poly(w[1]);cx.strokeStyle=c+'aa';cx.lineWidth=Math.max(2,9*s);cx.stroke()}}
  if(L.postes)for(const q of ST){if(!seen(q.x,q.y,90*s+10))continue;const a=AVIONS[D.types[q.t]],c=['#ffd21f','#57c7ff','#ff9d5c','#c9a4ff'][q.k];cx.save();cx.translate(X(q.x),Y(q.y));cx.rotate(q.h*Math.PI/180);cx.fillStyle=c+(q.l>=0||q.f?'66':'18');cx.strokeStyle=c;cx.lineWidth=1;const w=(a.E+3)*s,h=(a.L+8)*s;cx.fillRect(-w/2,-h/2,w,h);if(s>.12)cx.strokeRect(-w/2,-h/2,w,h);cx.restore();if(s>.9){cx.font='800 14px Overpass,Arial';cx.textAlign='center';cx.textBaseline='middle';cx.fillStyle='#000c';cx.fillRect(X(q.x)-17,Y(q.y)-10,34,20);cx.fillStyle='#fff';cx.fillText(q.n,X(q.x),Y(q.y)+1)}}
  if(sel){cx.strokeStyle='#ffd21f';cx.lineWidth=3;
    if(sel.f&&L.routes){const w=where(sel.f,T),tr=w&&w.arr?sel.f.arr:sel.f.dep,u=w?(w.arr?mod(T-sel.f.t0,P):w.ph===3?0:mod(T-sel.f.t1,P)):0;poly(tr.filter(p=>p[2]>=u));cx.lineWidth=Math.max(3,3*s);cx.setLineDash([12,8]);cx.stroke();cx.setLineDash([])}
    else if(sel.s){const q=sel.s,a=AVIONS[D.types[q.t]];cx.save();cx.translate(X(q.x),Y(q.y));cx.rotate(q.h*Math.PI/180);cx.strokeRect(-(a.E/2+4)*s,-(a.L/2+6)*s,(a.E+8)*s,(a.L+12)*s);cx.restore()}
    else if(sel.term!=null){for(const p of D.tpoly[sel.term]){poly(p,1);cx.stroke()}}
    else if(sel.b){const b=sel.b;cx.strokeRect(X(b[2])-3,Y(b[3])-3,b[4]*s+6,b[5]*s+6)}
    else if(sel.r!=null){const r=D.rw[sel.r];cx.strokeRect(X(r[2]-32),Y(r[3]-60),64*s,(r[4]-r[3]+120)*s)}
    else if(sel.w){poly(sel.w[1]);cx.lineWidth=Math.max(4,20*s);cx.globalAlpha=.5;cx.stroke();cx.globalAlpha=1}
    else if(sel.v){cx.beginPath();cx.arc(X(sel.v[1]),Y(sel.v[2]),12*s+4,0,7);cx.stroke()}}
  if(L.trafic){let air=[];for(const f of F){const w=where(f,T);f.w=w;if(!w||!seen(w.x,w.y,120*s+20))continue;w.alt>10?air.push(f):plane(f,w)}air.forEach(f=>plane(f,f.w));if(sel&&sel.f&&sel.f.w){const w=sel.f.w;cx.strokeStyle='#ffd21f';cx.lineWidth=3;cx.beginPath();cx.arc(X(w.x),Y(w.y),Math.max(12,46*s),0,7);cx.stroke()}}
  if(L.noms){
    if(s<1.8)D.terms.forEach((n,i)=>{const c=TC[n];if(seen(c[0],c[1]))sign(n,X(c[0]),Y(c[1]),{z:s>.12?22:s<.05?11:14,sub:s>.12?TG[i]+' portes':null})});
    for(let i=0;i<D.rw.length;i++){const r=D.rw[i],x=X(r[2]);if(x<-20||x>vw+20)continue;const a=Math.max(Y(r[3]-150),topPad()),b=Math.min(Y(r[4]+150),vh-78);const z=s<.05?11:14,o2=s<.06&&i%2===0&&i?21:0;if(b-a>60){sign(r[0],x,a+o2,{z,bg:'#c4261c',fg:'#fff'});sign(r[1],x,b-o2,{z,bg:'#c4261c',fg:'#fff'})}else if(Y(r[4])>0&&Y(r[3])<vh)sign(r[0],x,(Y(r[3])+Y(r[4]))/2,{z,bg:'#c4261c',fg:'#fff'})}
    if(s>.13)for(const w of NAMED){const p=w[1];if(p[0][0]===p[1][0]){const x=X(p[0][0]);if(x<0||x>vw)continue;const y=Math.min(Math.max(vh*.42,Y(p[0][1])+20),Y(p[1][1])-20);if(y>0&&y<vh)sign(w[0],x,y,{bg:'#000',fg:'#ffd21f',bd:'#ffd21f'})}else{const y=Y(p[0][1]);if(y>0&&y<vh)sign(w[0],Math.min(Math.max(vw*.5,X(p[0][0])+20),X(p[1][0])-20),y,{bg:'#000',fg:'#ffd21f',bd:'#ffd21f'})}}
    if(s>.22)for(const b of D.bld){const t=b[0];if(['hotel','cuve','parking','bassin'].includes(t)&&s<.7)continue;if(t==='cuve'&&s<1.4)continue;const x=b[2]+b[4]/2,y=b[3]+b[5]/2;if(seen(x,y))sign(bn(b),X(x),Y(y),{bg:'#f4f4f1'})}
    if(L.trafic&&s>.45)for(const f of F)if(f.w&&f.w.mv&&seen(f.w.x,f.w.y,0))sign(f.w.arr?f.code:f.code2,X(f.w.x),Y(f.w.y)+AVIONS[f.ty].L*s*.62+12,{bg:'#4fe08a'})}
  if(meas&&meas.length){cx.strokeStyle='#ffd21f';cx.lineWidth=3;poly(meas);cx.stroke();for(const p of meas){cx.fillStyle='#ffd21f';cx.beginPath();cx.arc(X(p[0]),Y(p[1]),6,0,7);cx.fill()}if(meas.length>1){const[a,b]=meas,d=Math.hypot(a[0]-b[0],a[1]-b[1]);sign(d>=1000?(d/1000).toFixed(2).replace('.',',')+' km':nf(d)+' m',X((a[0]+b[0])/2),Y((a[1]+b[1])/2)-20,{z:17,force:1})}}
  drawMini();
}
const topPad=()=>innerWidth<900?100+stp:92+stp;let stp=0;
function drawMini(){const w=mini.canvas.width,h=mini.canvas.height,k=w/W;mini.setTransform(1,0,0,1,0,0);mini.fillStyle='#2c4232';mini.fillRect(0,0,w,h);drawTiles(mini,{x:W/2,y:H/2,s:k},w,h,1,0);for(const f of F)if(L.trafic&&f.w&&f.w.mv){mini.fillStyle='#4fe08a';mini.fillRect(f.w.x*k-1.5,f.w.y*k-1.5,3,3)}mini.strokeStyle='#ffd21f';mini.lineWidth=3;mini.strokeRect((V.x-vw/2/V.s)*k,(V.y-vh/2/V.s)*k,vw/V.s*k,vh/V.s*k)}
function clamp(){const mn=Math.min(vw/W,vh/H)*.92;V.s=Math.min(6,Math.max(mn,V.s));V.x=Math.min(W,Math.max(0,V.x));V.y=Math.min(H,Math.max(0,V.y));
  const m=V.s,o=[1,2,5,10,20,50,100,200,500,1000,2000,5000].find(q=>q*m>=46)||5000;$('scale').lastElementChild.style.width=o*m+'px';$('scale').firstElementChild.textContent=o>=1000?o/1000+' km':o+' m'}
function size(){const r=$('map').getBoundingClientRect();vw=r.width;vh=r.height;dpr=Math.min(devicePixelRatio||1,2.5);cv.width=vw*dpr;cv.height=vh*dpr;stp=parseFloat(getComputedStyle($('top')).top)-10||0}
function go(x,y,s,d=1.4){follow=null;vel.on=false;s=Math.min(6,s);y+=off()/s;if(calm){V={x,y,s};return}const D2=Math.hypot(x-V.x,y-V.y)*Math.min(V.s,s);fly={a:{...V},b:{x,y,s},t:0,d,hop:Math.min(1.6,Math.max(0,Math.log(Math.max(1,D2/Math.max(300,vw)))))}}
const fit=(w,h)=>Math.min(vw/w,(vh-off()*2)/(h||w));
/* ---------- gestes ---------- */
const pts=new Map();let vel={x:0,y:0,on:false},mvd=0,pinch=null,lt=0,lp=[0,0],tapT;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.offsetX,e.offsetY]);vel={x:0,y:0,on:false};fly=null;if(pts.size===1)mvd=0;else{mvd=99;pinch=null}cv.focus({preventScroll:true});$('res').hidden=true;$('q').blur()});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const n=[e.offsetX,e.offsetY];
  if(pts.size===1){const a=n[0]-p[0],b=n[1]-p[1];mvd+=Math.hypot(a,b);if(mvd>7){if(follow){follow=null;btnFollow()}V.x-=a/V.s;V.y-=b/V.s;const t=performance.now(),d=Math.max(4,t-lt)/1000;lt=t;vel.x=vel.x*.6+a/d*.4;vel.y=vel.y*.6+b/d*.4}}
  pts.set(e.pointerId,n);
  if(pts.size===2){const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pinch){const w=inv(...pinch.m);V.s*=d/pinch.d;clamp();V.x=w[0]-(m[0]-vw/2)/V.s;V.y=w[1]-(m[1]-vh/2)/V.s}pinch={d,m}}});
const up=e=>{if(!pts.delete(e.pointerId))return;pinch=null;if(pts.size)return;if(e.type==='pointercancel')return;
  if(mvd<=7){const n=performance.now(),q=[e.offsetX,e.offsetY];if(tapT&&Math.hypot(q[0]-lp[0],q[1]-lp[1])<30){clearTimeout(tapT);tapT=0;zoom(2.2,...q)}else{lp=q;tapT=setTimeout(()=>{tapT=0;tap(...q)},240)}}
  else if(performance.now()-lt<60&&mvd<90000&&!calm)vel.on=Math.hypot(vel.x,vel.y)>60&&mvd!==99};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();const w=inv(e.offsetX,e.offsetY);fly=null;V.s*=Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016));clamp();if(!follow){V.x=w[0]-(e.offsetX-vw/2)/V.s;V.y=w[1]-(e.offsetY-vh/2)/V.s}},{passive:false});
function zoom(k,a=vw/2,b=vh/2){const w=inv(a,b),s=Math.min(6,V.s*k);if(follow){V.s=s;return}const x=w[0]-(a-vw/2)/s,y=w[1]-(b-vh/2)/s;calm?V={x,y,s}:fly={a:{...V},b:{x,y,s},t:0,d:.3,hop:0}}
cv.addEventListener('keydown',e=>{const d=80/V.s,k=e.key;if(k==='ArrowLeft')V.x-=d;else if(k==='ArrowRight')V.x+=d;else if(k==='ArrowUp')V.y-=d;else if(k==='ArrowDown')V.y+=d;else if(k==='+'||k==='=')zoom(1.6);else if(k==='-')zoom(.62);else if(k==='Escape')close();else return;e.preventDefault()});
const mg=e=>{if(e.type==='pointermove'&&!e.buttons)return;const r=$('mini').getBoundingClientRect();follow=fly=null;btnFollow();V.x=(e.clientX-r.left)/r.width*W;V.y=(e.clientY-r.top)/r.height*H};$('mini').addEventListener('pointerdown',mg);$('mini').addEventListener('pointermove',mg);
/* ---------- choisir un objet ---------- */
function inP(p,x,y){let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])r=!r;return r}
function dl2(p,x,y){let m=1e9;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],l=(c-a)**2+(d-b)**2,t=l?Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/l)):0;m=Math.min(m,Math.hypot(a+t*(c-a)-x,b+t*(d-b)-y))}return m}
function tap(a,b){const[x,y]=inv(a,b),px=1/V.s;
  if(meas){if(meas.length>1)meas=[];meas.push([x,y]);return}
  if(L.trafic){let m=null,md=Math.max(38,20*px);for(const f of F){const w=where(f,T);if(!w)continue;const d=Math.hypot(w.x-x,w.y-y);if(d<md){md=d;m=f}}if(m){show({f:m});return}}
  if(V.s>1.1){let m=null,md=Math.max(5,9*px);for(const v of D.veh){const d=Math.hypot(v[1]-x,v[2]-y);if(d<md){md=d;m=v}}if(m){show({v:m});return}}
  if(V.s>.14)for(const q of ST){const A=AVIONS[D.types[q.t]],h=-q.h*Math.PI/180,u=(x-q.x)*Math.cos(h)-(y-q.y)*Math.sin(h),v=(x-q.x)*Math.sin(h)+(y-q.y)*Math.cos(h);if(Math.abs(u)<A.E/2+3&&Math.abs(v)<A.L/2+7){show({s:q});return}}
  for(let i=0;i<D.tpoly.length;i++)if(D.tpoly[i].some(p=>inP(p,x,y))){show({term:i});return}
  for(const k of D.bld)if(x>k[2]-4*px&&x<k[2]+k[4]+4*px&&y>k[3]-4*px&&y<k[3]+k[5]+4*px){show({b:k});return}
  for(let i=0;i<D.rw.length;i++){const r=D.rw[i];if(Math.abs(x-r[2])<Math.max(34,11*px)&&y>r[3]-150&&y<r[4]+150){show({r:i});return}}
  let m=null,md=Math.max(22,9*px);for(const w of D.twy){const d=dl2(w[1],x,y)+(w[0].length>2?4:0);if(d<md){md=d;m=w}}if(m){show({w:m});return}
  if(V.s<.14){let n=null,q=520;D.terms.forEach((t,i)=>{const d=Math.hypot(TC[t][0]-x,TC[t][1]-y);if(d<q){q=d;n=i}});if(n!=null){show({term:n});return}}
  close()}
const bn=b=>({parking:b[1]||'Parking',hotel:'Hôtel',cuve:'Cuve',bassin:'Bassin',tour:NOMT[b[1]]||'Tour de contrôle',gare:'Gare Maglev',pompiers:'Pompiers',vor:'VOR',cargo:'Cargo '+b[1],hangar:'Hangar '+b[1],assemblage:'Assemblage '+b[1]})[b[0]];
const KN=['Poste au contact','Poste au large','Poste cargo','Poste de maintenance'];
const dl=o=>'<dl>'+o.filter(Boolean).map(([a,b,i])=>`<div><dt>${esc(a)}</dt><dd${i?` id="${i}"`:''}>${esc(b)}</dd></div>`).join('')+'</dl>';
const head=(tag,t,sub,c,cls='')=>`<div class="hd">${c?'<canvas id="cp" width="184" height="184"></canvas>':''}<div>${tag?`<span class="tag ${cls}">${esc(tag)}</span>`:''}<h2 style="margin-top:5px">${esc(t)}</h2><p class="m">${esc(sub)}</p></div><button class="x" id="cx" aria-label="Fermer">×</button></div>`;
let cp=null;function sheetPlane(){const c=$('cp');if(!c||!cp||!atlas.complete)return;const g=c.getContext('2d');g.clearRect(0,0,184,184);g.drawImage(atlas,cp[1]*258,cp[0]*258,258,258,4,4,176,176)}
function show(o,keep){endTour();sel=o;const c=$('card');let h='';cp=null;
  if(o.f){const f=o.f,a=AVIONS[f.ty];cp=[D.types.indexOf(f.ty),f.l];h=head('',LIGNES[f.l][0],a.n,1)+`<div class="bar"><i id="fb"></i></div><div class="steps"><span id="f1"></span><span id="f2"></span></div>`+dl([['Vol','', 'fv'],['Statut','','fs'],['Vitesse','','fk'],['Altitude','','fa'],['Piste','','fr'],[KN[f.st.k],f.st.n+(f.st.m>=0?' · '+D.terms[f.st.m]:'')],['Atterrissage',hh(f.t0+f.td)],['Décollage',hh(f.t1+f.ro)]])+`<p>${esc(a.u)}</p><div class="act"><button class="b y" id="bf"></button><button class="b" id="bz">Zoomer dessus</button></div>`}
  else if(o.s){const q=o.s,a=AVIONS[D.types[q.t]],r=rnd(q.n*13);cp=q.l>=0?[q.t,q.l]:null;const ty=D.types[q.t],nar=['A320','A321','C919'].includes(ty),pool=VILLES.filter(v=>v[1]<a.r&&(nar?v[1]<4500:v[1]>1000)),v=pool[Math.floor(r()*pool.length)];
    h=head('',(q.k===0?'Porte ':'Poste ')+q.n,KN[q.k]+(q.m>=0?' · terminal '+D.terms[q.m]:''),q.l>=0)+(q.l>=0?dl([['Avion',a.n],['Compagnie',LIGNES[q.l][0]],q.k<2?['Prochain vol',LIGNES[q.l][1]+' '+(100+Math.floor(r()*880))]:null,q.k<2?['Destination',v[0]]:null,q.k<2?['Distance','environ '+nf(v[1])+' km']:null,['Longueur',a.L.toFixed(1).replace('.',',')+' m'],['Envergure',a.E.toFixed(1).replace('.',',')+' m'],['Moteurs',a.m],['Capacité',q.k===2&&ty==='B777'?'version cargo':a.c]])+`<p>${esc(a.u)}</p>`:dl([['État',q.f?'Attribué au vol '+q.f.code:'Libre'],['Taille maximale',a.n],['Largeur',nf(a.E+4)+' m']]))+(q.k===0?`<p class="m" style="margin-top:10px">Passerelles : ${ty==='A380'?3:nar?1:2}. Le numéro jaune peint au sol est celui du poste.</p>`:'')+`<div class="act"><button class="b y" id="bz">Zoomer dessus</button>${q.f?'<button class="b" id="bv">Voir le vol</button>':''}</div>`}
  else if(o.term!=null){const n=D.terms[o.term],t=TERM[n],g=ST.filter(q=>q.m===o.term),oc=g.filter(q=>q.l>=0).length,big=g.filter(q=>q.t<6).length;h=head(n,t[0],n[0]==='T'?'Terminal':'Satellite')+dl([['Portes',g.length],['Avions garés',oc+g.filter(q=>q.f&&where(q.f,T)&&where(q.f,T).ph===3).length],['Portes gros-porteurs',big],['Portes monocouloirs',g.length-big],['Emprise au sol',nf(D.tarea[o.term]/1000)*1?nf(Math.round(D.tarea[o.term]/1000)*1000)+' m²':''],['Portes en A380',g.filter(q=>q.t===0).length],...DET.term(o.term)])+`<p>${esc(t[1])}</p><p class="m" style="margin-top:8px">${esc(t[2])}</p><div class="act"><button class="b y" id="bz">Zoomer dessus</button></div>`}
  else if(o.b){const b=o.b,t=BAT[b[0]];h=head('',bn(b),t[0])+dl([['Dimensions',nf(Math.max(b[4],b[5]))+' × '+nf(Math.min(b[4],b[5]))+' m'],['Surface',nf(b[4]*b[5]*(b[0]==='cuve'||b[0]==='bassin'||b[0]==='tour'||b[0]==='vor'?.785:1))+' m²'],...DET.bat(b)])+`<p>${esc(b[0]==='tour'?(b[1]==='centrale'?t[1]:'Elle surveille : '+TOURS[b[1]].s+'. Sa hauteur est calculée pour voir le bout des pistes sous un angle d’au moins 0,8 degré.'):t[1])}</p><div class="act"><button class="b y" id="bz">Zoomer dessus</button></div>`}
  else if(o.r!=null){const r=D.rw[o.r],ar=o.r%2===0;h=head(r[0]+' / '+r[1],'Piste '+r[0],ar?'Atterrissages':'Décollages',0,'r')+dl([['Longueur',nf(r[4]-r[3])+' m'],['Largeur','60 m'],['Orientation','environ 167° / 347°'],['Rampe d’approche','900 m'],['Capacité','45 mouvements par heure'],['Sorties rapides',D.twy.filter(w=>w[0]==='Sortie rapide'&&Math.abs(w[1][0][0]-r[2])<5).length],['Trafic affiché',F.filter(f=>(ar?f.ra:f.rd)===o.r).length+' vols par heure'],['Prochain','','rn']])+`<p>${ar?'Les avions arrivent par le nord, face au sud. Ils touchent le sol près des grandes bandes blanches, puis quittent la piste par une sortie rapide.':'Les avions s’alignent au nord et décollent vers le sud. Ils quittent le sol après environ 1,5 km : les 4,5 km laissent une grande marge, même par forte chaleur et à pleine charge.'} Chaque extrémité a un seuil vert, un PAPI à quatre feux et une antenne ILS orange pour guider les avions par mauvais temps.</p><div class="act"><button class="b y" id="bz">Voir le seuil nord</button><button class="b" id="bz2">Voir le seuil sud</button></div>`}
  else if(o.w){const w=o.w,nm=w[0],l=w[1].reduce((s,p,i)=>i?s+Math.hypot(p[0]-w[1][i-1][0],p[1]-w[1][i-1][1]):0,0),k=nm.length<3;h=head(k?nm:'',k?'Taxiway '+nm:nm,k?(nm[0]==='Z'?'Contournement des pistes':nm[0]==='M'?'Entre deux pistes':'Parallèle à la piste'):'Voie de circulation',0,'k')+dl([['Longueur',l>=1000?(l/1000).toFixed(1).replace('.',',')+' km':nf(l)+' m'],['Chaussée','24 m, plus les accotements'],['Vitesse des avions','environ 45 km/h']])+`<p>${nm==='Sortie rapide'?'Inclinée à environ 32°, elle permet de quitter la piste sans s’arrêter.':nm==='Voie de tablier'?'Elle contourne le terminal et dessert les postes.':nm==='Bretelle'?'Elle relie deux voies ou une voie et une piste.':nm[0]==='Z'?'Elle passe derrière les seuils et relie les cinq zones, sans traverser aucune piste. Elle franchit les autoroutes sur des ponts.':'Ligne jaune au centre avec feux verts, bords bleus.'}</p>`}
  else if(o.v){const k=D.vk[o.v[0]],v=VEH[k];h=head('',v[0],'Véhicule de piste')+`<p style="margin-top:12px">${esc(v[1])}</p>`+dl([['Dessinés sur le site',D.veh.filter(q=>q[0]===o.v[0]).length]])}
  c.innerHTML=h;c.hidden=false;c.scrollTop=0;sheetPlane();live();
  $('cx').onclick=close;if($('bz'))$('bz').onclick=()=>zoomTo(o);if($('bz2'))$('bz2').onclick=()=>{const r=D.rw[o.r];go(r[2],r[4]-60,fit(420))};
  if($('bf'))$('bf').onclick=()=>{follow=follow===o.f?null:o.f;if(follow&&V.s<.5){const w=where(o.f,T);if(w)go(w.x,w.y,.9);follow=o.f}btnFollow()};if($('bv'))$('bv').onclick=()=>{show({f:o.s.f});zoomTo({f:o.s.f})};btnFollow();
  if(!keep)follow=o.f&&follow===o.f?follow:null}
function btnFollow(){const b=$('bf');if(b&&sel&&sel.f)b.textContent=follow===sel.f?'Arrêter le suivi':'Suivre cet avion'}
function close(){$('card').hidden=true;sel=null;follow=null}
function zoomTo(o){if(o.f){const w=where(o.f,T)||o.f.st;const f=o.f;go(w.x,w.y,Math.max(1.6,V.s));follow=f;btnFollow()}else if(o.s)go(o.s.x,o.s.y,fit(150));else if(o.term!=null){const p=D.tpoly[o.term].flat(),a=p.map(q=>q[0]),b=p.map(q=>q[1]),x0=Math.min(...a),x1=Math.max(...a),y0=Math.min(...b),y1=Math.max(...b);go((x0+x1)/2,(y0+y1)/2,fit((x1-x0)*1.25,(y1-y0)*1.15))}else if(o.b){const b=o.b;go(b[2]+b[4]/2,b[3]+b[5]/2,fit(b[4]*2+60,b[5]*1.5+60))}else if(o.r!=null)go(D.rw[o.r][2],D.rw[o.r][3]+80,fit(420));else if(o.w){const p=o.w[1],m=p[Math.floor(p.length/2)],q=p.length===2?[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]:m;go(q[0],q[1],fit(900))}}
function live(){$('hh').textContent=hh(T);
  if(sel&&sel.f&&$('fs')){const f=sel.f,w=where(f,T),dep=w&&!w.arr;$('fv').textContent=dep?f.code2:f.code;$('fs').textContent=w?PH[w.ph]:'Hors de la carte';$('fk').textContent=w&&w.mv?nf(spd(f))+' km/h':'0 km/h';$('fa').textContent=w&&w.alt>1?nf(w.alt)+' m':'au sol';$('fr').textContent=dep?D.rw[f.rd][0]:D.rw[f.ra][0];$('fb').style.width=(w?(w.ph===3?100:w.u*100):0)+'%';$('f1').textContent=dep?'Méga Aéroport':f.from[0];$('f2').textContent=dep?f.to[0]:'Méga Aéroport'}
  if(sel&&sel.r!=null&&$('rn')){const ar=sel.r%2===0;let b=1e9,m;for(const f of F)if((ar?f.ra:f.rd)===sel.r){const d=mod((ar?f.t0+f.td:f.t1+f.ro)-T,P);if(d<b){b=d;m=f}}$('rn').textContent=m?(ar?m.code:m.code2)+' à '+hh(T+b):'aucun'}
  if(tab==='vols')board()}
setInterval(()=>D&&live(),500);
/* ---------- recherche ---------- */
let IDX=[];const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/’/g,"'");
function index(){D.terms.forEach((n,i)=>IDX.push([n,TERM[n][0],n+' terminal satellite '+TERM[n][0],{term:i}]));D.rw.forEach((r,i)=>IDX.push([r[0]+'/'+r[1],'Piste, '+nf(r[4]-r[3])+' m','piste '+r[0]+' '+r[1],{r:i}]));NAMED.forEach(w=>IDX.push([w[0],'Taxiway','taxiway '+w[0],{w}]));D.bld.forEach(b=>{if(b[0]!=='cuve'&&!(b[0]==='parking'&&!b[1]))IDX.push([bn(b),BAT[b[0]][0],bn(b)+' '+BAT[b[0]][0],{b}])});F.forEach(f=>{IDX.push([f.code,f.from[0]+' → Méga Aéroport',f.code+' '+f.code.replace(' ','')+' '+LIGNES[f.l][0]+' '+f.from[0]+' '+AVIONS[f.ty].n,{f}]);IDX.push([f.code2,'Méga Aéroport → '+f.to[0],f.code2+' '+f.code2.replace(' ','')+' '+LIGNES[f.l][0]+' '+f.to[0]+' '+AVIONS[f.ty].n,{f}])});ST.forEach(s=>IDX.push([String(s.n),KN[s.k]+(s.m>=0?' · '+D.terms[s.m]:''),'porte poste '+s.n+' '+(s.l>=0?AVIONS[D.types[s.t]].n:''),{s}]));IDX.forEach(q=>q[4]=norm(q[2]))}
$('q').addEventListener('input',()=>{const w=norm($('q').value).split(/\s+/).filter(Boolean),r=$('res');if(!w.length){r.hidden=true;return}const m=IDX.filter(q=>w.every(t=>q[4].includes(t))).sort((a,b)=>(norm(b[0])===w.join(' '))-(norm(a[0])===w.join(' '))).slice(0,14);r.innerHTML=m.length?m.map((q,i)=>`<button data-i="${i}"><span class="tag">${esc(q[0])}</span><span>${esc(q[1])}</span></button>`).join(''):'<p style="padding:14px">Rien trouvé. Essaie « T4 », « 245 », « 16R » ou « Paris ».</p>';r.hidden=false;r.querySelectorAll('button').forEach(b=>b.onclick=()=>{const o=m[b.dataset.i][3];r.hidden=true;$('q').blur();show(o);zoomTo(o)})});
/* ---------- commandes ---------- */
$('zi').onclick=()=>zoom(1.8);$('zo').onclick=()=>zoom(.55);$('zf').onclick=()=>{close();go(W/2,H/2,Math.min(vw/W,vh/H))};
$('bl').onclick=()=>{const o=$('lay').hidden;$('lay').hidden=!o;$('bl').setAttribute('aria-pressed',o)};
const bjour=()=>{$('bj').setAttribute('aria-pressed',jour);$('bj').setAttribute('aria-label',jour?'Passer au crépuscule':'Passer au jour');$('bj').innerHTML='<svg viewBox="0 0 24 24"><path d="'+(jour?'M20 14.5A8.500 8.500 0 119.500 4 7 7 0 0020 14.500z':'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600L19 19M5 19l1.400-1.400M17.600 6.400L19 5')+'"/></svg>'};
$('bj').onclick=()=>{jour=!jour;try{localStorage.setItem('pudong10-jour',jour?'1':'0')}catch(e){}planche();bjour();tile(0,0,0,true);if(sel)show(sel,true)};bjour();
$('bm').onclick=()=>{meas=meas?null:[];$('bm').setAttribute('aria-pressed',!!meas);if(meas){close();toast('Touche deux points pour mesurer la distance.')}};
$('lay').innerHTML=[['noms','Noms et panneaux'],['trafic','Avions en mouvement'],['routes','Trajet de l’avion choisi'],['postes','Postes par type'],['voies','Réseau des taxiways']].map(([k,t])=>`<label for="l-${k}">${t}<input type="checkbox" id="l-${k}" ${L[k]?'checked':''}></label>`).join('')+'<p class="m" style="padding:4px 0 8px;line-height:1.35">Postes : jaune au contact, bleu au large, orange fret, violet maintenance. Voies : jaune principales, orange sorties rapides, violet bretelles, bleu tabliers.</p>';
$('lay').addEventListener('change',e=>{L[e.target.id.slice(2)]=e.target.checked;try{localStorage.setItem('pudong10-calques',JSON.stringify(L))}catch(x){}});
const setS=v=>{speed=v;document.querySelectorAll('#clk button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===v))};document.querySelectorAll('#clk button').forEach(b=>b.onclick=()=>setS(+b.dataset.v));setS(speed);
let tt;function toast(t){const m=$('msg');m.textContent=t;m.hidden=false;clearTimeout(tt);tt=setTimeout(()=>m.hidden=true,2200)}
/* ---------- onglets ---------- */
const NAV=[['carte','Carte','M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15'],['vols','Vols','M12 2c1.4 0 2 1.4 2 3v4l8 5v2l-8-2.500v5l2.500 2V22L12 21l-4.500 1v-1.500l2.500-2v-5L2 16v-2l8-5V5c0-1.600.6-3 2-3z'],['explorer','Explorer','M12 2a10 10 0 100 20 10 10 0 000-20zM16 8l-2.500 5.500L8 16l2.500-5.500z'],['photos','Photos','M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 5M15.500 9.500h.01'],['calculs','Calculs','M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01'],['fiche','Chiffres','M5 20V10M12 20V4M19 20v-7']];
$('nav').innerHTML=NAV.map(n=>`<button id="n-${n[0]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${n[2]}"/></svg>${n[1]}</button>`).join('');
function open(t,h=true){tab=t;for(const n of NAV){const on=n[0]===t;$('n-'+n[0]).toggleAttribute('aria-current',on);if(on)$('n-'+n[0]).setAttribute('aria-current','page');if(n[0]!=='carte')$('p-'+n[0]).hidden=!on}document.body.classList.toggle('pn',t!=='carte');size();if(t==='vols')board(true);if(h)try{location.hash=t}catch(e){}}
NAV.forEach(n=>$('n-'+n[0]).onclick=()=>open(n[0]));
open('carte',false);
const fromHash=()=>{const h=location.hash.slice(1);if(NAV.some(n=>n[0]===h)&&h!==tab)open(h,false)};addEventListener('hashchange',fromHash);
const toMap=()=>{if(innerWidth<900)open('carte')};
/* ---------- tableau des vols ---------- */
let bm='A',bsig='';for(const k of 'ADM')$('t'+k).onclick=()=>{bm=k;for(const q of 'ADM')$('t'+q).setAttribute('aria-pressed',q===k);board(true)};$('fq').addEventListener('input',()=>board(true));
function board(force){if(!D)return;const q=norm($('fq').value),rows=[];
  for(const f of F){const w=where(f,T);
    const A={k:hh(f.t0+f.td),o:mod(f.t0+f.da-T,P),c:f.code,v:f.from[0],p:D.rw[f.ra][0],ph:w&&w.arr?PH[w.ph]:'Prévu'},B={k:hh(f.t1+f.ro),o:mod(f.t1+f.af-T,P),c:f.code2,v:f.to[0],p:D.rw[f.rd][0],ph:w&&!w.arr?(w.ph===7?'Parti':PH[w.ph]):'Prévu'};
    const z=bm==='A'?A:bm==='D'?B:w&&w.mv?{...(w.arr?A:B),sn:w.arr?'de ':'vers '}:null;if(!z)continue;z.f=f;if(q&&!norm(z.c+' '+z.v+' '+LIGNES[f.l][0]+' '+AVIONS[f.ty].n).includes(q))continue;rows.push(z)}
  rows.sort((a,b)=>a.o-b.o);const s=rows.map(r=>r.c+r.ph).join();if(!force&&s===bsig)return;bsig=s;
  $('bd').innerHTML=rows.slice(0,60).map(r=>`<button data-f="${r.f.i}"><span class="t">${r.k}</span><span class="d">${esc((r.sn||'')+r.v)}</span><span class="tag">${r.f.st.n}</span><span></span><span class="s"><span>${esc(r.c)} · ${esc(AVIONS[r.f.ty].n)} · piste ${r.p}</span><b>${esc(r.ph)}</b></span></button>`).join('')||'<p style="padding:18px">Aucun vol ne correspond.</p>'}
$('bd').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const f=F[b.dataset.f];toMap();show({f});zoomTo({f})});
/* ---------- explorer ---------- */
const XT=['Terminaux','Tours','Pistes','Avions','Véhicules','Lumières','Bâtiments'];let xi=0;
$('xt').innerHTML=XT.map((t,i)=>`<button class="b" id="x${i}">${t}</button>`).join('');
function xp(i){xi=i;XT.forEach((_,k)=>$('x'+k).setAttribute('aria-pressed',k===i));let h='';const row=(tag,t,p,go,cl='')=>`<button data-go='${go}'><span class="tag ${cl}">${esc(tag)}</span><span><h3>${esc(t)}</h3><p>${esc(p)}</p></span></button>`;
  if(i===0)h='<div class="li">'+D.terms.map((n,k)=>row(n,TERM[n][0]+', '+TG[k]+' portes',TERM[n][1],'{"term":'+k+'}')).join('')+'</div>';
  if(i===1){const m=140;h='<h2 style="margin-top:0">Les 6 tours à la même échelle</h2><div class="tw">'+D.bld.filter(b=>b[0]==='tour').map(b=>{const t=TOURS[b[1]];return `<button data-go='{"b":${D.bld.indexOf(b)}}'><b>${t.h} m</b><svg viewBox="0 0 40 150" aria-hidden="true"><path d="M15 150L17 ${166-t.h}h6L25 150zM11 ${152-t.h}h18l-4 14h-10zM18 ${150-t.h}h4v2h-4z" fill="#ffd21f"/><path d="M12.500 ${154-t.h}h15l-1 4h-13z" fill="#15171a"/></svg><span>${esc({centrale:'Centre',ouest:'Ouest',est:'Est',T6:'T6',fret:'Fret',maintenance:'Hangars'}[b[1]])}</span></button>`}).join('')+'</div><div class="li" style="margin-top:16px">'+D.bld.filter(b=>b[0]==='tour').map(b=>row(TOURS[b[1]].h+' m',NOMT[b[1]],TOURS[b[1]].s+'. '+TOURS[b[1]].c+' contrôleurs en pointe. Vue jusqu’à '+nf(TOURS[b[1]].d)+' m.','{"b":'+D.bld.indexOf(b)+'}')).join('')+'</div>'}
  if(i===2)h='<div class="li">'+D.rw.map((r,k)=>row(r[0],r[0]+' / '+r[1]+', '+nf(r[4]-r[3])+' m',k%2?'Décollages vers le sud.':'Atterrissages depuis le nord.','{"r":'+k+'}','r')).join('')+'</div><h2>Taxiways nommés</h2><div class="act">'+NAMED.map((w,k)=>`<button class="b" data-go='{"n":${k}}'>${w[0]}</button>`).join('')+'</div>';
  if(i===3)h='<p class="m" style="margin-bottom:12px">Tous les avions sont dessinés à la même échelle.</p><div class="gr">'+D.types.map((t,k)=>`<button class="ac" data-go='{"t":${k}}'><canvas width="258" height="258" data-a="${k}"></canvas><span><b>${esc(AVIONS[t].n)}</b><small>${AVIONS[t].L.toFixed(1).replace('.',',')} m de long<br>${esc(AVIONS[t].c)}<br>${ST.filter(s=>s.t===k&&(s.l>=0||s.f)).length} sur le site</small></span></button>`).join('')+'</div>';
  if(i===4)h='<div class="li">'+D.vk.map((k,n)=>`<button data-go='{"v":${n}}'><span class="vh" style="background-position:${n/(D.vk.length-1)*100}% 0"></span><span><h3>${esc(VEH[k][0])}</h3><p>${esc(VEH[k][1])} ${nf(D.veh.filter(v=>v[0]===n).length)} sur le site.</p></span></button>`).join('')+'</div>';
  if(i===5)h='<div class="li">'+FEUX.map(f=>`<div><span class="sq" style="background:${f[0]}"></span><span><h3>${f[1]}</h3><p>${f[2]}</p></span></div>`).join('')+'</div><h2>Les panneaux</h2><div class="li">'+PANN.map(p=>`<div><span class="tag ${p[0]}">${p[1]}</span><span><h3>${p[2]}</h3><p>${p[3]}</p></span></div>`).join('')+'</div><div class="act"><button class="b y" data-go=\'{"z":1}\'>Voir un point d’arrêt</button></div>';
  if(i===6){const seen={};h='<div class="li">'+D.bld.filter(b=>['cargo','hangar','assemblage','gare'].includes(b[0])||b[0]==='parking'&&b[1]||!seen[b[0]]&&(seen[b[0]]=1)&&b[0]!=='parking').filter(b=>!(b[0]==='parking'&&seen['p'+b[1]])||false).map(b=>row(({cargo:'Fret',hangar:'H'+b[1],assemblage:'A'+b[1],tour:'TWR',gare:'Train',parking:b[1],hotel:'Hôtel',cuve:'Fuel',bassin:'Eau',pompiers:'Feu',vor:'VOR'})[b[0]],bn(b)+(b[0]==='gare'?' de '+({W:'T4',C:'T1 et T2',C2:'T3',E:'T5',X:'T6'})[b[1]]:''),BAT[b[0]][1],'{"b":'+D.bld.indexOf(b)+'}')).join('')+'</div>'}
  $('xc').innerHTML='<div style="margin-top:16px">'+h+'</div>';const p=()=>$('xc').querySelectorAll('canvas').forEach(c=>c.getContext('2d').drawImage(atlas,(c.dataset.a*3%10)*258,c.dataset.a*258,258,258,0,0,258,258));atlas.complete?p():atlas.addEventListener('load',p,{once:true})}
$('xt').addEventListener('click',e=>{const b=e.target.closest('button');if(b)xp(+b.id.slice(1))});
$('xc').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;const g=JSON.parse(b.dataset.go);toMap();let o;if(g.term!=null||g.r!=null)o=g;else if(g.n!=null)o={w:NAMED[g.n]};else if(g.b!=null)o={b:D.bld[g.b]};else if(g.t!=null){const a=ST.filter(s=>s.t===g.t&&s.l>=0);o={s:a[Math.floor(Math.random()*a.length)]}}else if(g.v!=null){const a=D.veh.filter(v=>v[0]===g.v),v=a[Math.floor(Math.random()*a.length)];show({v});go(v[1],v[2],fit(60));return}else{close();go(4358,1132,fit(190));return}show(o);zoomTo(o)});
$('spot').onclick=()=>{const m=F.filter(f=>{const w=where(f,T);return w&&w.mv&&w.y>200&&w.y<6300}),f=m[Math.floor(Math.random()*m.length)];if(!f)return;toMap();show({f});zoomTo({f})};
/* ---------- visite ---------- */
function endTour(){const t=$('tour');if(t)t.remove();tourI=-1}
function tour(i){endTour();close();tourI=i;const v=VISITE[i],d=document.createElement('section');d.id='tour';d.innerHTML=`<small>Étape ${i+1} sur ${VISITE.length}</small><h2>${esc(v[0])}</h2><p>${esc(v[4])}</p><div class="act"><button class="b" id="t-p" ${i?'':'disabled style="opacity:.4"'}>Retour</button><button class="b y" id="t-n">${i<VISITE.length-1?'Suivant':'Terminer'}</button><button class="b" id="t-x">Quitter</button></div>`;$('map').append(d);
  const o=innerWidth<900?d.offsetHeight/2:0,s=Math.min(vw/v[3],(vh-2*o)/(i?v[3]*.75:H));follow=null;go(v[1],v[2]+o/s,s,2.2);$('t-p').onclick=()=>i&&tour(i-1);$('t-n').onclick=()=>i<VISITE.length-1?tour(i+1):endTour();$('t-x').onclick=endTour}
$('vis').onclick=()=>{toMap();tour(0)};
/* ---------- photos ---------- */
$('ga').innerHTML=PHOTOS.map((p,i)=>`<button class="ph" data-i="${i}"><i style="background-position:${i%7/6*100}% ${Math.floor(i/7)/3*100}%"></i><span>${esc(p[1])}</span></button>`).join('');
let pi=0,back;function photo(i){pi=mod(i,PHOTOS.length);const p=PHOTOS[pi];$('lb').hidden=false;$('lb').classList.remove('big');$('lz').textContent='Agrandir';$('li').src='p/'+p[0]+'.webp';$('li').alt=p[1]+'. '+p[2];$('lt').textContent=p[1];$('ld').textContent=p[2]}
const shut=()=>{$('lb').hidden=true;if(back)back.focus()};
$('ga').addEventListener('click',e=>{const b=e.target.closest('button');if(b){back=b;photo(+b.dataset.i);$('lx').focus()}});$('lp').onclick=()=>photo(pi-1);$('ln').onclick=()=>photo(pi+1);$('lx').onclick=shut;
$('lz').onclick=$('li').onclick=()=>{const b=$('lb').classList.toggle('big');$('lz').textContent=b?'Réduire':'Agrandir';if(b){const v=$('li').parentNode;v.scrollTo((v.scrollWidth-v.clientWidth)/2,(v.scrollHeight-v.clientHeight)/2)}};
$('lm').onclick=()=>{const p=PHOTOS[pi];shut();toMap();close();go(p[3]+p[5]/2,p[4]+p[6]/2,Math.min(vw/p[5],vh/p[6])*1.3)};
addEventListener('keydown',e=>{if($('lb').hidden)return;if(e.key==='Escape')shut();if(e.key==='ArrowRight')photo(pi+1);if(e.key==='ArrowLeft')photo(pi-1)});
/* ---------- chiffres ---------- */
const NIV={P:4,G:4,S:1},surfP=()=>D.bld.filter(b=>b[0]==='parking').reduce((a,b)=>a+b[4]*b[5]*(b[1]?NIV[b[1][0]]:1),0);
let plan;function lePlan(){const a=D.tarea.reduce((x,y)=>x+y,0);plan={pistes:D.rw.length,portes:D.n.gates,large:D.n.rem+D.n.cargo,surf:a*2,places:surfP()/28}}
const hp={};const mm=(v,d=1)=>(v/1e6).toLocaleString('fr-FR',{maximumFractionDigits:d});
function calc(){const h={...HYP,...hp},c=calcul(h),z=$('k-out');
  for(const k of ['pax','corr','pointe','piste','remp'])$('kv-'+k).textContent=k==='pax'?nf(h.pax)+' millions':k==='corr'?h.corr+' %':k==='pointe'?h.pointe.toLocaleString('fr-FR')+' %':k==='piste'?h.piste+' par heure':(h.remp>0?'+':'')+h.remp+' points';
  const st=(t,v,f)=>`<li><h3>${t}</h3><b>${v}</b><p>${f}</p></li>`;
  const cp=(t,b,p,u='')=>{const m=Math.max(b,p)*1.25,ok=p>=b*.995;return `<div><h3>${t} <span class="tag ${ok?'g':'r'}">${ok?'suffit':'manque'}</span></h3><span><i class="o" style="width:${b/m*100}%"></i></span><span class="m">Il faut ${nf(b)}${u}</span><span><i style="width:${p/m*100}%"></i></span><span class="m">Le plan a ${nf(p)}${u}</span></div>`};
  z.innerHTML=`<h2>Le besoin et le plan</h2><div class="cmp">${cp('Pistes',c.pistes,plan.pistes)}${cp('Portes avec passerelle',c.portes,plan.portes)}${cp('Postes au large et fret',c.large,plan.large)}${cp('Surface des terminaux',c.surf,plan.surf,' m²')}${cp('Places de parking',c.places,plan.places)}</div>
  <h2>Le calcul, étape par étape</h2><ol class="st">
  ${st('Passagers par vol',nf(c.moy),'Un vol moyen compte '+nf(c.sieges)+' sièges, remplis à '+nf(c.remp*100)+' %.')}
  ${st('Vols par an',mm(c.mv,2)+' millions',nf(h.pax)+' millions de passagers ÷ '+nf(c.moy)+' par vol, plus 5 % de vols de fret.')}
  ${st('Vols par jour',nf(c.mvJour),'Et '+nf(c.mvJP)+' les jours chargés (+ 10 %).')}
  ${st('Vols à l’heure de pointe',nf(c.mvH),h.pointe.toLocaleString('fr-FR')+' % des vols d’un jour chargé. Soit un avion toutes les '+nf(3600/c.mvH)+' secondes.')}
  ${st('Pistes',c.pistes,nf(c.mvH)+' ÷ '+h.piste+' vols par heure et par piste = '+c.pistesCalc.toLocaleString('fr-FR',{maximumFractionDigits:1})+'. On arrondit à '+c.pistesUtiles+' pour garder des paires atterrissage et décollage, plus 1 paire de réserve pour les travaux.')}
  ${st('Portes avec passerelle',nf(c.portes),nf(c.arrVague)+' arrivées par heure dans les vagues de correspondances × '+c.occ.toFixed(1).replace('.',',')+' h d’occupation ÷ 80 % d’utilisation, avec 95 % des avions au contact.')}
  ${st('Passagers à l’heure de pointe',nf(c.paxH),nf(c.paxJour)+' passagers par jour en moyenne.')}
  ${st('Surface des terminaux',mm(c.surf)+' millions de m²','65 m² par passager de l’heure de pointe : halls, bagages, commerces, salons et locaux techniques. Le plan est compté sur 2 niveaux en moyenne.')}
  ${st('Places de parking',nf(c.places),nf(c.paxVoit)+' voitures de voyageurs (12 % viennent en voiture et la laissent 3,5 jours) et '+nf(c.persVoit)+' du personnel, plus 10 % de marge. Les parkings numérotés du plan ont 4 niveaux.')}</ol>
  <h2>Pour faire tourner l’aéroport</h2><dl>${[['Lignes de contrôle de sûreté',nf(c.surete)],['Comptoirs d’enregistrement',nf(c.enreg)],['Bornes et dépose-bagages',nf(c.bornes)],['Guichets et sas de passeport',nf(c.pass)],['Bagages à l’heure de pointe',nf(c.bagH)],['Trains par heure et par sens',nf(c.train)],['Emplois sur le site',nf(c.emplois)],['Passagers venus de la région',nf(c.od/1e6)+' millions par an'],['Vols par piste et par an',nf(c.parPiste)]].map(q=>`<div><dt>${q[0]}</dt><dd>${q[1]}</dd></div>`).join('')}</dl>
  <h2>Par type d’avion</h2><div class="cmp">${c.types.map(t=>`<div style="gap:2px"><h3>${esc(AVIONS[t.t].n)}</h3><span><i style="width:${t.part*300}%"></i>${nf(t.part*100)} % des vols</span><span class="m">${CLASSES.map((q,i)=>t.s[i]?t.s[i]+' '+q.toLowerCase():'').filter(Boolean).join(', ')}. ${t.sieges} sièges, ${nf(t.pax)} passagers.</span></div>`).join('')}</div>
  <h2>Par type de siège</h2><div class="cmp">${CLASSES.map((q,i)=>`<div style="gap:2px"><h3>${q}</h3><span><i style="width:${Math.max(.6,c.cl[i]/(h.pax*1e6)*80)}%"></i>${mm(c.cl[i])} M</span><span class="m">passagers par an, sièges remplis à ${nf(Math.min(98,REMPLI[i]*100+h.remp))} %</span></div>`).join('')}</div>`}
function calculs(){lePlan();const g=(k,t,a,b,p)=>`<label class="kl" for="k-${k}"><span>${t}</span><b id="kv-${k}"></b><input type="range" id="k-${k}" min="${a}" max="${b}" step="${p}" value="${HYP[k]}"></label>`;
  $('p-calculs').innerHTML=`<h1>Conçu pour 500 millions de passagers</h1><p>Change un curseur : tout se recalcule.</p><div class="kb">${g('pax','Passagers par an',50,1000,10)}<details><summary>Autres hypothèses</summary>${g('corr','En correspondance',0,80,5)}${g('pointe','Part de l’heure de pointe',4,10,.5)}${g('piste','Vols par piste',30,55,1)}${g('remp','Remplissage des avions',-20,10,1)}</details><button class="b" id="k-0">Revenir à 500 millions</button></div><div id="k-out"></div>
  <h2>D’où viennent ces chiffres</h2><p>La capacité de 45 vols par heure pour une piste réservée aux atterrissages ou aux décollages vient d’une étude britannique sur Heathrow (cabinet Jacobs). Le reste (répartition des avions, remplissage, durée aux portes, surfaces, voitures, personnel) repose sur mes ordres de grandeur. Un vrai projet demanderait des études bien plus poussées.</p><p style="margin-top:10px">Pour comparer, le futur aéroport Al Maktoum de Dubaï prévoit 260 millions de passagers avec 5 pistes et 400 portes.</p><p style="margin-top:10px">Le plus difficile ne serait pas au sol. Avec un avion toutes les 8 secondes, il faudrait réserver un très grand espace aérien rien que pour cet aéroport.</p>`;
  $('p-calculs').addEventListener('input',e=>{if(e.target.type==='range'){hp[e.target.id.slice(2)]=+e.target.value;calc()}});$('k-0').onclick=()=>{for(const k in HYP){delete hp[k];$('k-'+k).value=HYP[k]}calc()};calc()}
function fiche(){const n=D.n,tot=ST.length,cmp=(t,a,b)=>`<div><h3>${t}</h3><span><i style="width:${70}%"></i>${nf(a)}</span><span class="m"><i class="o" style="width:${Math.max(1,b/a*70)}%"></i>${nf(b)}</span></div>`;
  $('p-fiche').innerHTML=`<h1>Méga Aéroport Mondial en chiffres</h1><p>Tout est compté sur le plan lui-même.</p><div class="big">${[[nf(n.gates),'portes avec passerelle'],[nf(tot),'postes de stationnement'],[nf(n.static+F.length),'avions'],[nf(n.twykm)+' km','de taxiways'],[nf(n.veh),'véhicules de piste'],[nf(n.cars),'voitures sur les routes'],[nf(n.lamps),'feux et lampadaires'],[nf(W*H/1e6)+' km²','de terrain et de mer']].map(q=>`<div><b>${q[0]}</b>${q[1]}</div>`).join('')}</div>
  <h2>Fiche technique</h2><p class="m"><i class="o P"></i>mesuré sur le plan <i class="o C"></i>calculé pour 500 millions de passagers <i class="o X"></i>choisi pour le projet <i class="o R"></i>donnée réelle</p><input id="dq" type="search" autocomplete="off" placeholder="Chercher : tour, bagage, pompiers…" aria-label="Chercher dans la fiche technique"><div class="act"><button class="b" id="dt">Tout ouvrir</button></div><div id="dl"></div><h2>Par terminal</h2><div id="dp"></div>
  <h2>Comparé au vrai Pudong</h2><p class="m" style="margin-bottom:14px">En jaune, ce plan. En gris, Shanghai Pudong, d’après Wikipédia (chiffres d’après l’ouverture du satellite, en 2019).</p><div class="cmp">${cmp('Pistes',D.rw.length,5)}${cmp('Passerelles',n.gates,162)}${cmp('Postes au large, fret et maintenance',tot-n.gates,189)}</div>
  <h2>Portes par terminal</h2><div class="cmp">${D.terms.map((t,i)=>[t,TG[i]]).sort((a,b)=>b[1]-a[1]).map(q=>`<span><b style="width:30px">${q[0]}</b><i style="width:${q[1]/Math.max(...TG)*70}%"></i>${q[1]}</span>`).join('')}</div>
  <h2>Avions par modèle</h2><div class="cmp">${D.types.map((t,k)=>[AVIONS[t].n,ST.filter(s=>s.t===k&&(s.l>=0||s.f)).length]).sort((a,b)=>b[1]-a[1]).map((q,_,a)=>`<div style="gap:0"><span class="m" style="font-weight:600">${q[0]}</span><span><i style="width:${q[1]/a[0][1]*80}%"></i>${q[1]}</span></div>`).join('')}</div>
  <h2>À savoir</h2><p>Cet aéroport est imaginaire. Le cœur (T1, T2, S1, S2 et la gare Maglev) suit l’organisation de Shanghai Pudong, mais ce n’est pas un plan exact du vrai site. Les compagnies, les vols et les horaires sont inventés. Les dimensions des avions sont réelles ; leurs capacités et rayons d’action sont des ordres de grandeur. L’horloge tourne pendant une heure, puis recommence : 18 h au crépuscule, midi en mode jour.</p>`}
function technique(){let tout=false;
  const dess=()=>{const q=norm($('dq').value).trim();let n=0;$('dl').innerHTML=DET.S.map((s,i)=>{const l=s.l.filter(r=>!q||norm(s.t+' '+r[0]+' '+(r[3]||'')).includes(q));n+=l.length;return l.length?`<details class="dx" ${q||tout||i===0?'open':''}><summary>${esc(s.t)}<small>${l.length}</small></summary>${s.i&&!q?`<p>${esc(s.i)}</p>`:''}<ul>${l.map(r=>`<li><span><i class="o ${r[2]}"></i>${esc(r[0])}</span><b>${esc(r[1])}</b>${r[3]?`<p>${esc(r[3])}</p>`:''}</li>`).join('')}</ul></details>`:''}).join('')||'<p style="padding:14px 0">Rien trouvé. Essaie « hauteur », « comptoir » ou « eau ».</p>'};
  $('dq').addEventListener('input',dess);$('dt').onclick=()=>{tout=!tout;$('dt').textContent=tout?'Tout fermer':'Tout ouvrir';dess()};dess();
  const T=DET.T,L=[['Portes','portes'],['Passagers par an, en millions','pax'],['Comptoirs d’enregistrement','enreg'],['Bornes et dépose-bagages','bornes'],['Lignes de sûreté','surete'],['Guichets et sas de passeport','pass'],['Tapis à bagages','car']];
  $('dp').innerHTML='<p class="m">T1 comprend S1, T2 comprend S2 et T4 comprend S3 : les satellites n’ont pas d’enregistrement.</p>'+L.map(([t,k])=>{const m=Math.max(...T[k]);return `<h3 style="margin:18px 0 8px">${t} : ${nf(T[k].reduce((a,b)=>a+b,0))}</h3><div class="cmp" style="gap:6px">${DET.G.map((g,i)=>`<span><b style="width:30px">${g}</b><i style="width:${T[k][i]/m*65}%"></i>${nf(T[k][i])}</span>`).join('')}</div>`}).join('')}
/* ---------- démarrage ---------- */
const TC={T1:[5480,1910],T2:[6380,1910],T3:[5930,4940],T4:[3160,2250],T5:[8700,2700],S1:[5475,3385],S2:[6385,3385],S3:[3160,4330],T6:[11320,2900]};let DET,TG=[],okT=false,okD=false;
function ready(){okT=true;if(okD)$('msg').hidden=true}
addEventListener('resize',size);new ResizeObserver(size).observe($('map'));size();tile(0,0,0,true);tile(0,1,0,true);tile(0,2,0,true);
async function load(){const r=await fetch('data.json');if(!r.ok)throw 0;const rd=r.body.getReader(),ch=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);n+=value.length;$('pc').textContent=nf(n/1024)+' ko'}return JSON.parse(await new Blob(ch).text())}
load().then(d=>{W=d.W;H=d.H;P=d.P;ST=d.stands.map((q,i)=>({i,n:101+i,x:q[0],y:q[1],h:q[2],t:q[3],k:q[4],l:q[5],m:q[6]}));D=d;prep();F.forEach(f=>f.st.f=f);NAMED=d.twy.filter(w=>w[0].length<3);TG=d.terms.map((_,i)=>ST.filter(s=>s.m===i).length);DET=details(D);index();xp(0);fiche();technique();calculs();okD=true;if(okT)$('msg').hidden=true;
  const st=window.claude?.hot?.data;if(st&&st.V){V=st.V;T=st.T}else{V={x:W/2,y:H/2,s:Math.min(vw/W,vh/H)};go(5930,2450,Math.max(.17,Math.min(vw/1900,vh/2900)),2.4)}
  window.claude?.hot?.snapshot?.(()=>({V,T}));fromHash();requestAnimationFrame(frame)}).catch(()=>{$('msg').textContent='Les données n’ont pas pu être chargées. Vérifie la connexion, puis rouvre l’application.'});
window.__app={go:(...a)=>go(...a),V:()=>V,F,where,T:()=>T,show,set:t=>T=t};
}
