// Vrais décors : bâtiments, aérogares, parkings, voies de circulation, routes, bois, champs et rivages d'OpenStreetMap, servis par OpenFreeMap.
// Chargés à la demande, gardés sur l'appareil ensuite. Sans réseau ni copie, le jeu garde son décor habituel.
const Decor=(()=>{
  const ec=(...a)=>(earcut.default||earcut)(...a);
  const HOTE='https://tiles.openfreemap.org/',BOITE='decor-aero-1',RN=5e3,RF=2e4;let base=null,oct=0,seul=null;
  let actif=1;try{actif=+(localStorage.getItem('compagnie-decor')??1)}catch{}
  const gardes=()=>{try{return JSON.parse(localStorage.getItem('compagnie-decors'))||[]}catch{return[]}},garde=c=>{const L=gardes();if(!L.includes(c))try{localStorage.setItem('compagnie-decors',JSON.stringify([...L,c].slice(-4300)))}catch{}};
  const boite=async()=>{try{return await caches.open(BOITE)}catch{return null}};
  async function adresse(sig){if(base)return base;const r=await fetch(HOTE+'planet',{signal:sig});const u=(await r.json()).tiles[0];if(!/^https:\/\/tiles\.openfreemap\.org\//.test(u))throw Error('adresse');return base=u}
  async function tuile(z,x,y,sig){ // d'abord la copie gardée, puis le réseau
    const cle=location.origin+'/decor/'+z+'/'+x+'/'+y,b=await boite(),m=b&&await b.match(cle);if(m)return new Uint8Array(await m.arrayBuffer());
    const r=await fetch((await adresse(sig)).replace('{z}',z).replace('{x}',x).replace('{y}',y),{signal:sig});if(!r.ok&&r.status!==404)throw Error('tuile '+r.status);const d=r.ok?new Uint8Array(await r.arrayBuffer()):new Uint8Array(0);oct+=d.length;if(b)try{await b.put(cle,new Response(d))}catch{}return d;
  }
  // ---------- lecture d'une tuile vectorielle
  const U8=new TextDecoder();
  function lire(d,veut){
    let p=0;const vi=()=>{let r=0,s=1,c;do{c=d[p++];r+=(c&127)*s;s*=128}while(c>127);return r},saut=t=>{if(t===0)vi();else if(t===1)p+=8;else if(t===2){const n=vi();p+=n}else if(t===5)p+=4;else throw Error('tuile')},O={};
    while(p<d.length){const k=vi();if(k>>3!==3){saut(k&7);continue}const fin=vi()+p,C={K:[],V:[],F:[],e:4096};let n='';
      while(p<fin){const q=vi(),f=q>>3;if(f===1){const l=vi();n=U8.decode(d.subarray(p,p+=l));if(!veut[n]){p=fin;break}}else if(f===2){const l=vi();C.F.push([p,p+=l])}else if(f===3){const l=vi();C.K.push(U8.decode(d.subarray(p,p+=l)))}else if(f===4){const l=vi(),e=p+l;let v=null;while(p<e){const g=vi(),w=g>>3;if(w===1){const m=vi();v=U8.decode(d.subarray(p,p+=m))}else if(w===2){v=new DataView(d.buffer,d.byteOffset+p,4).getFloat32(0,true);p+=4}else if(w===3){v=new DataView(d.buffer,d.byteOffset+p,8).getFloat64(0,true);p+=8}else if(w===6){const m=vi();v=m%2?-(m+1)/2:m/2}else v=vi()}C.V.push(v)}else if(f===5)C.e=vi();else saut(q&7)}
      p=fin;if(!veut[n])continue;const L=O[n]=[];
      for(const[a,b]of C.F){p=a;let g=0,t=null,G=null;while(p<b){const q=vi(),f=q>>3;if(f===2){const e=vi()+p;t={};while(p<e){const i=vi();t[C.K[i]]=C.V[vi()]}}else if(f===3)g=vi();else if(f===4){const e=vi()+p;G=[];let x=0,y=0,c=null;while(p<e){const m=vi(),o=m&7,n=m>>3;if(o===7){continue}for(let i=0;i<n;i++){const u=vi(),w=vi();x+=u%2?-(u+1)/2:u/2;y+=w%2?-(w+1)/2:w/2;if(o===1)G.push(c=[]);c.push(x/C.e,y/C.e)}}}else saut(q&7)}if(G)L.push({g,t:t||{},G})}
      p=fin;
    }return O;
  }
  // ---------- une place dans le repère de l'aéroport (mètres, x à l'est, y au nord)
  const repere=c=>{const v=VILLES[c],la=v[1],lo=v[2],k=Math.cos(la*Math.PI/180);return{la,lo,x:l=>(l-lo)*k*111320,y:a=>(a-la)*110574,tx:(x,z)=>(lo+x/k/111320+180)/360*2**z,ty:(y,z)=>{const s=Math.sin((la+y/110574)*Math.PI/180);return(.5-Math.log((1+s)/(1-s))/4/Math.PI)*2**z},lon:(t,z)=>t/2**z*360-180,lat:(t,z)=>Math.atan(Math.sinh(Math.PI*(1-2*t/2**z)))/Math.PI*180,pas:z=>40075016*k/2**z}};
  function liste(c,ap){
    const R=repere(c),T=new Map(),aj=(z,x0,y0,x1,y1)=>{for(let i=Math.floor(R.tx(x0,z));i<=Math.floor(R.tx(x1,z));i++)for(let j=Math.floor(R.ty(y1,z));j<=Math.floor(R.ty(y0,z));j++)if(j>=0&&j<2**z)T.set(z+'/'+i+'/'+j,[z,(i+2**z)%2**z,j,i])};
    let zl=12;while(zl>6&&R.pas(zl)<11e3)zl--;let zm=13;while(R.pas(zm)<2250)zm--;
    aj(zl,-RF,-RF,RF,RF);aj(zm,-RN,-RN,RN,RN);
    if(R.pas(14)>600){const V=new Map();for(const p of ap.P){const s=Math.sin(p.h*Math.PI/180),k=Math.cos(p.h*Math.PI/180);for(let a=-p.l/2-300;a<=p.l/2+300;a+=500)for(const t of[-1100,-500,0,500,1100]){const x=p.x+s*a+k*t,y=p.y+k*a-s*t,i=Math.floor(R.tx(x,14)),j=Math.floor(R.ty(y,14)),q=i+'/'+j;if(Math.abs(x)<RN&&Math.abs(y)<RN)V.set(q,(V.get(q)||0)+(Math.abs(t)<600?3:1))}}
      for(const[q]of[...V].sort((a,b)=>b[1]-a[1]).slice(0,22)){const[i,j]=q.split('/').map(Number);T.set('14/'+q,[14,(i+16384)%16384,j,i])}}
    return{R,zl,zm,T:[...T.values()].sort((a,b)=>a[0]-b[0])};
  }
  async function tout(L,n,sig,pas){const Q=L.map((t,i)=>[t,i]),D=[];let f=0;await Promise.all(Array.from({length:n},async()=>{while(Q.length){const[t,i]=Q.shift();D[i]=await tuile(t[0],t[1],t[2],sig);pas?.(++f/L.length)}}));return D}
  const VEUT={aeroway:1,building:1,landcover:1,landuse:1,water:1,waterway:1,transportation:1};
  async function charger(c,ap,te,pas,sig){
    if(!actif)return null;if(seul?.c===c)return seul;const{R,zl,zm,T}=liste(c,ap),D=await tout(T,6,sig,pas),fond=(a,k=255)=>`rgb(${a.map(v=>Math.max(0,Math.min(255,Math.round(v*k)))).join()})`;
    const b0=[te.r,te.v,Math.min(te.b,te.r+.04)],mel=(a,b,k)=>a.map((v,i)=>v*(1-k)+b[i]*k),nei=te.neige,sec=te.sec,PAL={fond:b0,res:mel(b0,[.6,.57,.53],.62),ind:mel(b0,[.63,.62,.6],.75),bois:nei?[.52,.56,.55]:sec?[b0[0]*.62,b0[1]*.72,b0[2]*.6]:[b0[0]*.48,b0[1]*.62,b0[2]*.5],herbe:nei?[.88,.9,.92]:sec?b0:[b0[0]*.98,b0[1]*1.1,b0[2]*.9],champ:nei?[.9,.91,.93]:mel(b0,[.62,.58,.36],.3),sable:[.82,.75,.58],glace:[.93,.95,.97],roche:[.52,.5,.46],marais:[b0[0]*.7,b0[1]*.85,b0[2]*.78]};
    const N=Math.min(2048,(navigator.deviceMemory||4)<3?1024:2048),can=()=>{const e=document.createElement('canvas');e.width=e.height=N;const g=e.getContext('2d');g.fillStyle=fond(b0);g.fillRect(0,0,N,N);return[e,g]},[eN,gN]=can(),[eF,gF]=can();
    const O={c,zN:eN,zF:eF,bat:[],tab:[],voies:[],aero:[],portes:[],pistes:[],routes:[],N,RN,RF},z14=new Set(T.filter(t=>t[0]===14).map(t=>t[3]+'/'+t[2])),vus=new Set();
    const EAU='rgb(8,52,92)',LR={motorway:24,trunk:18,primary:13,secondary:10,tertiary:8,minor:6,service:4,track:3,rail:5};
    T.forEach(([z,,ty,tx],i)=>{
      const C=lire(D[i],VEUT),loin=z===zl&&z!==zm,g=loin?gF:gN,r=loin?RF:RN,e=N/2/r,x0=R.x(R.lon(tx,z)),x1=R.x(R.lon(tx+1,z)),Y=t=>R.y(R.lat(ty+t,z)),y0=Y(1),y1=Y(0),yh=Y(.5)-(y0+y1)/2,X=u=>x0+(x1-x0)*u,YY=v=>y1+(y0-y1)*v+yh*4*v*(1-v),px=u=>(X(u)+r)*e,py=v=>(YY(v)+r)*e;
      g.save();g.beginPath();g.rect(px(0)-.4,py(1)-.4,px(1)-px(0)+.8,py(0)-py(1)+.8);g.clip();g.fillStyle=fond(b0);g.fillRect(px(0)-1,py(1)-1,px(1)-px(0)+2,py(0)-py(1)+2);
      const tr=G=>{g.beginPath();for(const a of G){for(let k=0;k<a.length;k+=2)k?g.lineTo(px(a[k]),py(a[k+1])):g.moveTo(px(a[0]),py(a[1]))}},pol=(f,col)=>{tr(f.G);g.fillStyle=fond(col);g.fill('evenodd')};
      for(const f of C.landcover||[])if(f.g===3){const q=f.t.class,s=f.t.subclass;pol(f,q==='wood'?PAL.bois:q==='farmland'?(/vineyard|orchard/.test(s)?mel(PAL.champ,PAL.bois,.35):PAL.champ):q==='sand'?PAL.sable:q==='ice'?PAL.glace:q==='rock'?PAL.roche:q==='wetland'?PAL.marais:/golf|park|garden|recreation|village_green|grass$/.test(s)?PAL.herbe:/scrub|heath/.test(s)?mel(PAL.fond,PAL.bois,.4):PAL.herbe)}
      for(const f of C.landuse||[])if(f.g===3){const q=f.t.class;if(/residential|suburb|quarter|neighbourhood/.test(q))pol(f,PAL.res);else if(/industrial|commercial|retail|railway|garages|dam|quarry|bus_station/.test(q))pol(f,PAL.ind);else if(/cemetery|stadium|pitch|playground|zoo|theme_park/.test(q))pol(f,PAL.herbe)}
      const aer=(C.aeroway||[]);for(const f of aer)if(f.g===3&&f.t.class==='aerodrome'&&!sec&&!nei)pol(f,PAL.herbe);
      for(const f of C.water||[])if(f.g===3&&!(f.t.brunnel==='tunnel')){tr(f.G);g.fillStyle=EAU;g.fill('evenodd')}
      g.lineCap=g.lineJoin='round';for(const f of C.waterway||[])if(f.g===2&&f.t.brunnel!=='tunnel'){tr(f.G);g.strokeStyle=EAU;g.lineWidth=Math.max(loin?.6:.8,(f.t.class==='river'?26:f.t.class==='canal'?14:5)*e);g.globalAlpha=loin?.7:1;g.stroke();g.globalAlpha=1}
      const loc=a=>{const q=new Array(a.length);for(let k=0;k<a.length;k+=2){q[k]=X(a[k]);q[k+1]=YY(a[k+1])}return q},pro=!loin&&(z===14||!z14recouvre(z14,z,tx,ty));
      {const Q={};for(const f of C.transportation||[])if(f.g===2&&f.t.brunnel!=='tunnel'){const k=f.t.class.replace(/_construction/,''),q=LR[k];if(!q||loin&&q<10)continue;(Q[k]??=[]).push(f);if(pro&&q>=10&&q<30&&k!=='rail')for(const a of f.G)O.routes.push({a:loc(a),w:q})}
        for(const k of Object.keys(Q).sort((a,b)=>LR[a]-LR[b])){const q=LR[k],w=q*e;g.beginPath();for(const f of Q[k])for(const a of f.G)for(let i=0;i<a.length;i+=2)i?g.lineTo(px(a[i]),py(a[i+1])):g.moveTo(px(a[0]),py(a[1]));g.globalAlpha=loin?Math.min(.85,w*1.1+.1):Math.min(1,w*1.25);g.strokeStyle=k==='rail'?'#5b5147':k==='track'?'#a08f70':q>12?'#7d7d7e':'#85847f';g.lineWidth=Math.max(loin?.8:1,w);g.stroke();g.globalAlpha=1}}
      for(const f of aer){const q=f.t.class;if(f.g===3&&(q==='apron'||q==='taxiway'||q==='runway')){if(!loin)pol(f,q==='apron'?[.56,.56,.54]:[.38,.39,.4]);if(z===14&&q!=='runway')O.tab.push([q,groupe(f.G.map(loc))])}
        else if(f.g===2&&(q==='taxiway'||q==='runway')){if(!loin){tr(f.G);g.strokeStyle=q==='runway'?'#55575a':'#616365';g.lineWidth=(q==='runway'?40:20)*e;g.stroke()}if(z===14)for(const a of f.G){const v=loc(a);v.ref=f.t.ref||'';(q==='runway'?O.pistes:O.voies).push(v)}}
        else if(f.g===1&&q==='gate'&&z===14)for(const a of f.G){const[x,y]=loc(a),k=Math.round(x/4)+','+Math.round(y/4);if(!vus.has(k)){vus.add(k);O.portes.push([x,y,String(f.t.ref||'')])}}
        else if(f.g===3&&q==='aerodrome'&&z===14)O.aero.push(...groupe(f.G.map(loc)))}
      if(!loin&&(!pro||z===14)){g.beginPath();for(const f of C.building||[])if(f.g===3)for(const a of f.G)for(let i=0;i<a.length;i+=2)i?g.lineTo(px(a[i]),py(a[i+1])):g.moveTo(px(a[0]),py(a[1]));g.fillStyle='rgba(120,112,104,.55)';g.fill()}
      if(!loin)for(const f of C.building||[])if(f.g===3){if(!pro||f.t.hide_3d)continue;for(const P of groupe(f.G.map(loc))){const a=P[0];let sx=0,sy=0;for(let k=0;k<a.length;k+=2){sx+=a[k];sy+=a[k+1]}sx/=a.length/2;sy/=a.length/2;const k=Math.round(sx/2)+','+Math.round(sy/2);if(vus.has(k))continue;vus.add(k);const S=Math.abs(aire(a));if(S<(z===14?25:120))continue;let bord=0;for(let k=0;k<a.length;k+=2)if(a[k]<=x0||a[k]>=x1||a[k+1]<=y0||a[k+1]>=y1)bord=1;O.bat.push({P,x:sx,y:sy,S,h:+f.t.render_height||5,m:+f.t.render_min_height||0,co:teinteB(f.t.colour),bord,z})}}
      g.restore();
    });
    const im=gN.getImageData(0,0,N,N).data;O.cou=(x,y)=>{const i=Math.floor((x+RN)/2/RN*N),j=Math.floor((y+RN)/2/RN*N);if(i<0||j<0||i>=N||j>=N)return null;const k=(j*N+i)*4;return[im[k]/255,im[k+1]/255,im[k+2]/255]};O.bois=PAL.bois;
    O.ok=O.voies.length+O.tab.length+O.bat.length;garde(c);return seul=O;
  }
  function z14recouvre(S,z,x,y){const k=2**(14-z);for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(!S.has((x*k+i)+'/'+(y*k+j)))return false;return true}
  const aire=a=>{let s=0;for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)s+=a[j]*a[i+1]-a[i]*a[j+1];return s/2};
  function groupe(G){const O=[];let s0=0;for(const a of G){if(a.length<6)continue;const s=aire(a);if(!s)continue;if(!s0)s0=Math.sign(s);if(Math.sign(s)===s0)O.push([a]);else if(O.length)O[O.length-1].push(a)}return O}
  const dedans=(P,x,y)=>{let c=false;for(const a of P)for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)if((a[i+1]>y)!==(a[j+1]>y)&&x<(a[j]-a[i])*(y-a[i+1])/(a[j+1]-a[i+1])+a[i])c=!c;return c};
  // cale nos pistes (OurAirports) sur le tracé d'OpenStreetMap, pour que les voies s'y raccordent bien
  function caler(ap,D){
    if(ap.cale||!D)return;ap.cale=1;for(const p of ap.P){const s=Math.sin(p.h*Math.PI/180),c=Math.cos(p.h*Math.PI/180),Q=[];for(const a of D.pistes)for(let i=2;i<a.length;i+=2){const dx=a[i]-a[i-2],dy=a[i+1]-a[i-1],l=Math.hypot(dx,dy);if(l<40||Math.abs(dx*c-dy*s)/l>.06)continue;for(const k of[i-2,i]){const ex=a[k]-p.x,ey=a[k+1]-p.y,A=ex*s+ey*c,T=ex*c-ey*s;if(Math.abs(T)<130&&Math.abs(A)<p.l/2+500)Q.push([A,T,l])}}
      if(Q.length<2)continue;const a0=Math.min(...Q.map(q=>q[0])),a1=Math.max(...Q.map(q=>q[0]));if(a1-a0<p.l*.6)continue;let w=0,t=0,m=0;for(const q of Q){w+=q[2];t+=q[1]*q[2];m+=q[0]*q[2]}t/=w;m/=w;let n=0,d=0;for(const q of Q){n+=q[2]*(q[0]-m)*(q[1]-t);d+=q[2]*(q[0]-m)**2}const pe=d?n/d:0;if(Math.abs(pe)>.05)continue;
      const T0=t-pe*m,h=Math.atan(pe)*180/Math.PI,A0=Math.abs(a1-a0-p.l)<p.l*.12?(a0+a1)/2:0;p.x+=s*A0+c*(T0+pe*A0);p.y+=c*A0-s*(T0+pe*A0);p.h=(p.h+h+360)%360}
  }
  const presDe=(a,x,y,d)=>{for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){const dx=a[i]-a[j],dy=a[i+1]-a[j+1],l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-a[j])*dx+(y-a[j+1])*dy)/l));if(Math.hypot(x-a[j]-dx*t,y-a[j+1]-dy*t)<d)return true}return dedans([a],x,y)};
  // ---------- mise en volume : tout part dans les listes d'objets de la scène
  const teinteB=c=>{const m=/^#([0-9a-f]{6})$/i.exec(String(c||'').trim());if(!m)return null;const v=[0,2,4].map(i=>parseInt(m[1].slice(i,i+2),16)/255),g=(v[0]+v[1]+v[2])/3;return v.map(x=>Math.min(.93,Math.max(.12,g+(x-g)*.85)))}; // couleur relevée sur la vraie façade, quand la carte la connaît
  function volume(D,o){ // o : ap, b, O (sol), B (volumes), LU (lumières), ST (avions garés), sol(x,y), nuit, L (longueur d'un avion garé), teinte
    const{ap,b,O,B,LU,ST,sol,te}=o,asph=[.34,.35,.36,1],w0=b.p.l>1800?23:b.p.l>1100?15:10;
    const tri=(L,P,z,c,k,uv)=>{const v=[],H=[];for(const a of P){if(v.length)H.push(v.length/2);v.push(...a)}for(const i of ec(v,H)){const x=v[i*2],y=v[i*2+1];L.push(x,y,z===null?sol(x,y)+.02:z,...c,uv?(x+9e3)/uv:-9,uv?(y+9e3)/uv:0,k)}};
    const dedansA=(x,y)=>D.aero.some(P=>dedans(P,x,y)),dP=(x,y)=>{const dx=x-b.p.x,dy=y-b.p.y,s=Math.sin(b.p.h*RD),c=Math.cos(b.p.h*RD);return Math.hypot(Math.max(0,Math.abs(dx*s+dy*c)-b.p.l/2)*.6,dx*c-dy*s)},h1=(x,y)=>{const v=Math.sin(Math.round(x)*12.9898+Math.round(y)*78.233)*43758.5453;return v-Math.floor(v)};
    const cube=(P,z0,h,col)=>{const q=(a,c)=>{for(const m of[0,1,2,0,2,3])B.push(...a[m],...c,1,-9,0,0)};for(let i=0;i<4;i++){const a=P[i],c=P[(i+1)%4],om=.72+.28*Math.abs((c[0]-a[0])/(Math.hypot(c[0]-a[0],c[1]-a[1])||1));q([[a[0],a[1],a[2]+z0],[c[0],c[1],c[2]+z0],[c[0],c[1],c[2]+z0+h],[a[0],a[1],a[2]+z0+h]],col.map(v=>v*om))}q(P.map(a=>[a[0],a[1],a[2]+z0+h]),col)};
    const engin=(x,y,cap,L,l,H,col)=>{const s=Math.sin(cap*RD),c=Math.cos(cap*RD),z=sol(x,y)+.05,P=(u,v)=>[x+s*u+c*v,y+c*u-s*v,z];cube([P(-L/2,-l/2),P(L/2,-l/2),P(L/2,l/2),P(-L/2,l/2)],.25,L<6?H*.5:H-.25,col);if(L<6)cube([P(-L*.32,-l*.43),P(L*.2,-l*.43),P(L*.2,l*.43),P(-L*.32,l*.43)],H*.5+.25,H*.42,[.13,.16,.2])};
    const surPiste=(x,y,m=0)=>ap.P.some(p=>{const s=Math.sin(p.h*RD),c=Math.cos(p.h*RD),dx=x-p.x,dy=y-p.y;return Math.abs(dx*s+dy*c)<p.l/2+m&&Math.abs(dx*c-dy*s)<p.w/2+m});
    for(const[q,G]of D.tab)for(const P of G)tri(O,P,null,q==='apron'?[.5,.5,.49,1]:asph,1.5,30);
    const bande=(a,w,c,k,al=0)=>{for(let i=2;i<a.length;i+=2){let x0=a[i-2],y0=a[i-1],x1=a[i],y1=a[i+1],dx=x1-x0,dy=y1-y0;const l=Math.hypot(dx,dy);if(l<.5)continue;dx/=l;dy/=l;x0-=dx*al;y0-=dy*al;x1+=dx*al;y1+=dy*al;const n=Math.max(1,Math.ceil(l/150));for(let j=0;j<n;j++){const u=j/n,v=(j+1)/n,P=[[u,-1],[u,1],[v,1],[v,-1]].map(([t,s])=>{const x=x0+(x1-x0)*t+dy*s*w/2,y=y0+(y1-y0)*t-dx*s*w/2;return[x,y,sol(x,y)+.02]});for(const m of[0,1,2,0,2,3])O.push(...P[m],...c,P[m][0]/30,P[m][1]/30,k)}}};
    for(const a of D.voies)bande(a,w0,asph,1.6,w0*.28);for(const a of D.voies)bande(a,.45,[.86,.72,.16,1],1.8);
    {const pres=D.routes.filter(r=>r.w>=10&&r.w<30&&dP(r.a[0],r.a[1])<2600).sort((a,b)=>dP(a.a[0],a.a[1])-dP(b.a[0],b.a[1]));let n=0;for(const r of pres){if(n>1500)break;n+=r.a.length/2;bande(r.a,r.w,[.37,.37,.38,1],1.2,.6);if(r.w>12)bande(r.a,.35,[.9,.9,.88,1],1.3)}
      let v=0;const CV=[[.85,.86,.87],[.16,.17,.19],[.6,.62,.65],[.55,.13,.1],[.13,.25,.5],[.9,.9,.9],[.35,.37,.4]];for(const{a,w}of pres){for(let i=2;i<a.length&&v<420;i+=2){const dx=a[i]-a[i-2],dy=a[i+1]-a[i-1],l=Math.hypot(dx,dy);if(l<14)continue;for(let r=8;r<l&&v<420;r+=46){const k=h1(a[i]+r,a[i+1]);if(k<.45)continue;const c=k<.72?1:-1,x=a[i-2]+dx*r/l+dy/l*c*w*.24,y=a[i-1]+dy*r/l-dx/l*c*w*.24;engin(x,y,Math.atan2(dx,dy)/RD,k>.93?9:4.4,k>.93?2.4:1.8,k>.93?3.1:1.45,CV[Math.floor(k*97)%7]);v++}}}}
    // feux bleus des voies, et lampadaires des grandes routes
    if(o.nuit>.2){let n=0;for(const a of D.voies){let r=0;for(let i=2;i<a.length&&n<2600;i+=2){const dx=a[i]-a[i-2],dy=a[i+1]-a[i-1],l=Math.hypot(dx,dy);for(;r<l;r+=45)for(const s of[-1,1]){const x=a[i-2]+dx*r/l+dy/l*s*(w0/2+1.5),y=a[i-1]+dy*r/l-dx/l*s*(w0/2+1.5);if(!surPiste(x,y,4)){LU.push(x,y,sol(x,y)+.3,.25,.45,1,.5);n++}}r-=l}}
      n=0;for(const{a}of D.routes){let r=0;for(let i=2;i<a.length&&n<5200;i+=2){const dx=a[i]-a[i-2],dy=a[i+1]-a[i-1],l=Math.hypot(dx,dy);for(;r<l;r+=55){const x=a[i-2]+dx*r/l,y=a[i-1]+dy*r/l;LU.push(x,y,sol(x,y)+8,1,.74,.42,.8);n++}r-=l}}}
    // bâtiments : les plus proches de la piste et les plus grands d'abord
    const grand=[],om=o.om,SH=o.SH;
    for(const q of D.bat)q.q=dP(q.x,q.y)/(1+Math.sqrt(q.S)/60+q.h/25);const LI=D.bat.sort((a,b)=>a.q-b.q).slice(0,o.max||4200);
    // tour de contrôle : un fût, une vigie vitrée qui s'évase, un toit et son antenne, à l'emplacement et à la hauteur de la carte
    const tourC=(q,z,h,mu)=>{const a=q.P[0],R=Math.sqrt(q.S/Math.PI),fu=Math.min(.95,Math.max(3.2,R*.62)/R),ca=Math.min(1.25,Math.max(1,5.2/R)),N=a.length/2,pt=(i,k)=>[q.x+(a[i*2%a.length]-q.x)*k,q.y+(a[(i*2+1)%a.length]-q.y)*k],et=(k0,k1,z0,z1,c,st)=>{for(let i=0;i<N;i++){const p=pt(i,k0),n=pt(i+1,k0),P=pt(i,k1),M=pt(i+1,k1),d=Math.hypot(n[0]-p[0],n[1]-p[1]);if(d<.2)continue;const e=.66+.34*Math.abs((n[0]-p[0])/d),C=c.map(v=>v*e),Q=[[...p,z+z0,0,0],[...n,z+z0,d/1.6,0],[...M,z+z1,d/1.6,1],[...P,z+z1,0,1]];for(const m of[0,1,2,0,2,3])B.push(Q[m][0],Q[m][1],Q[m][2],...C,1,st?Q[m][3]:-9,Q[m][4],st||0)}},pl=(k,zz,c)=>tri(B,[Array.from({length:N},(_,i)=>pt(i,k)).flat()],z+zz,[...c,1],0,0),v=Math.min(4.2,h*.13),t=h-1.2;
      et(1,1,0,Math.min(5,h*.16),mu);pl(1,Math.min(5,h*.16),[.62,.63,.64]);et(fu,fu,0,t-v-2.6,mu);et(fu,ca*.95,t-v-2.6,t-v-.9,mu.map(x=>x*.9));et(ca*.95,ca*.95,t-v-.9,t-v,[.82,.84,.86]);pl(ca*.95,t-v,[.4,.41,.42]);et(ca*.84,ca*.98,t-v,t,[.2,.34,.42]);et(ca*1.04,ca*1.04,t,h,[.9,.91,.92]);pl(ca*1.04,h,[.74,.75,.76]);
      cube([[-.12,-.12],[.12,-.12],[.12,.12],[-.12,.12]].map(([u,w])=>[q.x+u,q.y+w,z]),h,5,[.85,.2,.15]);if(o.nuit>.2)LU.push(q.x,q.y,z+h+5.3,1,.15,.1,1.4);if(o.om&&o.SH.length<1.3e6){const ox=o.om[0]*h,oy=o.om[1]*h;for(let i=0;i<N;i++){const p=pt(i,fu),n=pt(i+1,fu),Q=[p,n,[n[0]+ox,n[1]+oy],[p[0]+ox,p[1]+oy]];for(const m of[0,1,2,0,2,3])o.SH.push(Q[m][0],Q[m][1],sol(Q[m][0],Q[m][1])+.05,0,0,.02,.36,-9,0,3.6)}tri(o.SH,[Array.from({length:N},(_,i)=>{const p=pt(i,ca);return[p[0]+ox,p[1]+oy]}).flat()],null,[0,0,.02,.36],3.6)}D.tours=(D.tours||0)+1};
    const fins=LI.filter(q=>!q.m&&q.h>=20&&q.S<400&&q.h>Math.sqrt(q.S)*2&&dP(q.x,q.y)<2600&&dedansA(q.x,q.y)).sort((a,b)=>b.h-a.h),TO=new Set(fins.filter(q=>q.h>=fins[0].h*.6).slice(0,3)); // les plus élancés de l'aéroport
    for(const q of LI){if(B.length>o.tri*30)break;if(surPiste(q.x,q.y,8))continue;const A=dP(q.x,q.y)<2600&&dedansA(q.x,q.y),S=q.S,inc=q.h<=5.01,h=inc?A?(S>6e3||q.bord&&S>1500?16:S>2500?13:S>700?9:5):S>1500?9:S>400?7:5.5:Math.min(q.h,400),r=h1(q.x,q.y),pet=S<420&&!A,z=Math.min(sol(q.x,q.y),sol(q.P[0][0],q.P[0][1]))-.3,mu=A?[.74,.77,.8]:h>40?[.6,.66,.72]:pet?[[.86,.82,.74],[.8,.74,.66],[.88,.87,.84],[.76,.7,.64]][r*4|0]:[[.78,.76,.72],[.7,.7,.69],[.82,.78,.7]][r*3|0],to=pet?(te.sec?[.72,.66,.58]:[[.62,.36,.26],[.5,.31,.25],[.42,.41,.42],[.66,.45,.33]][(r*7.3%1)*4|0]):A?[.82,.83,.84]:[[.6,.6,.6],[.5,.5,.51],[.68,.66,.63]][(r*5.7%1)*3|0],term=A&&S>600&&D.portes.some(p=>Math.abs(p[0]-q.x)<700&&Math.abs(p[1]-q.y)<700&&presDe(q.P[0],p[0],p[1],45)),nu=A&&!term&&S>700,vit=term?1:0,gx=term?5.5:4,gy=term?(h-q.m)/Math.max(1,Math.round((h-q.m)/5)):3.4;q.term=term;if(q.co)for(let m=0;m<3;m++)mu[m]=q.co[m];if(nu)for(let m=0;m<3;m++)mu[m]*=.9+.12*r;
      if(TO.has(q)){tourC(q,z,h,mu);continue}
      for(const a of q.P)for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){const d=Math.hypot(a[i]-a[j],a[i+1]-a[j+1]);if(d<.3)continue;const ec=.66+.34*Math.abs((a[i]-a[j])/d),c=mu.map(v=>v*ec),P=[[a[j],a[j+1],z+q.m,0,0],[a[i],a[i+1],z+q.m,d/gx,0],[a[i],a[i+1],z+h,d/gx,(h-q.m)/gy],[a[j],a[j+1],z+h,0,(h-q.m)/gy]];for(const m of[0,1,2,0,2,3]){const p=P[m];B.push(p[0],p[1],p[2],c[0],c[1],c[2],1,nu?p[3]*2:p[3],p[4],nu?3:vit)}
        if(om&&h-q.m>3&&!q.m&&SH.length<1.3e6&&q.q<900){const ox=om[0]*h,oy=om[1]*h,Q=[[a[j],a[j+1]],[a[i],a[i+1]],[a[i]+ox,a[i+1]+oy],[a[j]+ox,a[j+1]+oy]];for(const m of[0,1,2,0,2,3])SH.push(Q[m][0],Q[m][1],sol(Q[m][0],Q[m][1])+.05,0,0,.02,.36,-9,0,3.6)}}
      tri(B,q.P,z+h,[...to,1],S>300?2:0,S>300?7:0);if(om&&h-q.m>3&&!q.m&&SH.length<1.3e6&&q.q<900){const ox=om[0]*h,oy=om[1]*h;tri(SH,q.P.map(a=>a.map((v,i)=>v+(i%2?oy:ox))),null,[0,0,.02,.36],3.6)}if(A&&S>1500){grand.push(q);if(!nu){const X=q.P[0].filter((_,i)=>!(i%2)),Y=q.P[0].filter((_,i)=>i%2),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),N=Math.min(44,Math.ceil(S/520));for(let i=0,n=0;i<N*4&&n<N;i++){const x=x0+h1(q.x+i*3,7)*(x1-x0),y=y0+h1(q.y+i*5,13)*(y1-y0),l=2.4+h1(i,q.x)**2*7,w=1.6+h1(q.y,i)*2.4;if(![[-l,-w],[l,-w],[l,w],[-l,w],[0,0]].every(([u,v])=>dedans(q.P,x+u*1.3,y+v*1.3)))continue;n++;cube([[x-l,y-w,z],[x+l,y-w,z],[x+l,y+w,z],[x-l,y+w,z]],h,1.5+h1(x,y)*2,i%3?[.66,.68,.7]:[.5,.52,.54])}}}}
    // avions au contact, nez vers l'aérogare, avec leur passerelle
    const pris=[],bordP=(x,y)=>{let m=1e9,o=null;for(const q of grand){if(Math.abs(q.x-x)>1500||Math.abs(q.y-y)>1500)continue;for(const a of q.P)for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){const dx=a[i]-a[j],dy=a[i+1]-a[j+1],l2=dx*dx+dy*dy;if(l2<4)continue;const t=Math.max(0,Math.min(1,((x-a[j])*dx+(y-a[j+1])*dy)/l2)),X=a[j]+dx*t,Y=a[j+1]+dy*t,d=Math.hypot(x-X,y-Y);if(d<m){const l=Math.sqrt(l2);m=d;o=[X,Y,dy/l,-dx/l,q]}}}return m<70?o:null},tabl=(x,y)=>D.tab.some(([k,G])=>k==='apron'&&G.some(P=>dedans(P,x,y)));
    D.stands=[];let np=0;
    for(const[x,y,ref]of D.portes.sort((a,b)=>dP(a[0],a[1])-dP(b[0],b[1])).slice(0,140)){const e=bordP(x,y);if(!e)continue;let[X,Y,nx,ny,q]=e;const L=o.L;if(dedans(q.P,X+nx*3,Y+ny*3)){nx=-nx;ny=-ny}const cx=X+nx*(L/2+9),cy=Y+ny*(L/2+9);if(!tabl(cx,cy)||surPiste(cx,cy,60)||pris.some(p=>Math.hypot(p[0]-cx,p[1]-cy)<L*1.02+6))continue;
      const ca=(Math.atan2(-nx,-ny)/RD+360)%360,occ=pris.length%4>0&&np<20&&h1(x,y)>(D.portes.length<45?.2:.36);pris.push([cx,cy]);D.stands.push({X,Y,nx,ny,x:cx,y:cy,h:ca,ref,occ});
      bande([X+nx*4,Y+ny*4,X+nx*(L*1.5+30),Y+ny*(L*1.5+30)],.4,[.86,.72,.16,1],1.9);
      const tx=-ny,ty=nx,ax=X+tx*-9,ay=Y+ty*-9,rep=occ?1:0,bx=rep?cx-nx*L*.34+tx*-3.2:ax+nx*16,by=rep?cy-ny*L*.34+ty*-3.2:ay+ny*16,dx=bx-ax,dy=by-ay,l=Math.hypot(dx,dy)||1,ux=-dy/l*1.6,uy=dx/l*1.6,z=sol(X,Y);cube([[ax-ux,ay-uy],[bx-ux,by-uy],[bx+ux,by+uy],[ax+ux,ay+uy]].map(p=>[...p,z]),3.6,2.8,[.72,.74,.77]);engin(bx,by,ca,3,3,3.6,[.45,.47,.5]);
      if(!occ)continue;np++;ST.push({x:cx,y:cy,z:sol(cx,cy)+.05,h:ca,i:np,gate:1,L});
      const P=(u,v)=>[cx-nx*u+tx*v,cy-ny*u+ty*v],k=h1(y,x),JA=[.93,.74,.1],BL=[.9,.91,.92];engin(...P(L*.1,9),ca+90,8,2.5,3.3,k>.5?BL:[.16,.35,.62]);engin(...P(-L*.22,7.5),ca+8,5,1.9,1.6,JA);engin(...P(-L*.3,8.2),ca+20,3.4,1.6,1.1,[.5,.52,.55]);engin(...P(-L*.37,9.4),ca+30,3.4,1.6,1.1,[.5,.52,.55]);if(k>.4)engin(...P(L*.02,-13),ca,10,2.6,3.2,BL);if(k<.6)engin(...P(L*.5+5,0),ca,5.5,2.4,1.5,JA)}
    // arbres, seulement dans les vrais bois
    if(!te.neige){let n=0;const bo=D.bois,R=Math.min(D.RN,4600);for(let i=0;i<26000&&n<2600;i++){const r1=h1(i*1.7,31),r2=h1(i*2.3,77),x=b.x+(r1-.5)*2*R*.9,y=b.y+(r2-.5)*2*R*.9,c=D.cou(x,y);if(!c||Math.abs(c[0]-bo[0])+Math.abs(c[1]-bo[1])+Math.abs(c[2]-bo[2])>.05||surPiste(x,y,60))continue;n++;const h=8+h1(i,9)*9,l=h*.36,z=sol(x,y)-.4,k=[te.r*.4,te.v*.5,te.b*.36,1],k2=k.map((v,i)=>i<3?v*.7:1);for(const[dx,dy,kk]of[[l,0,k],[0,l,k2]])B.push(x-dx,y-dy,z+h*.12,...kk,-9,0,0,x+dx,y+dy,z+h*.12,...kk,-9,0,0,x,y,z+h,...k,-9,0,0)}}
    return{avions:pris.length,bat:LI.length};
  }
  // garder les décors pour le mode hors ligne : au plus 3 000 tuiles et 50 Mo par demande, 4 à la fois (règle d'OpenFreeMap)
  let enCours=null;
  async function garder_(L,pas){if(enCours)return;const A=enCours=new AbortController(),o0=oct;let n=0,tu=0;try{for(const c of L){if(A.signal.aborted||tu>2900||oct-o0>45e6)break;const{T}=liste(c,aeroport(c));await tout(T,4,A.signal,p=>pas?.(n,L.length,p));tu+=T.length;garde(c);n++;pas?.(n,L.length,0)}}finally{enCours=null}return n}
  // ---------- les voies de circulation, comme un réseau : trouver un chemin entre la piste et une porte
  function reseau(D,ap,b){
    if(D.G&&D.Gb===b.h)return D.G;const X=[],Y=[],F=[],K=[],A=[],L=[],aj=(a,ref,k,n)=>{let p=-1;for(let i=2;i<a.length;i+=2){const dx=a[i]-a[i-2],dy=a[i+1]-a[i-1],l=Math.hypot(dx,dy),m=Math.max(1,Math.ceil(l/15));for(let j=i===2?0:1;j<=m;j++){const q=X.length;X.push(a[i-2]+dx*j/m);Y.push(a[i-1]+dy*j/m);F.push(ref);K.push(k);L.push(n);A.push([]);if(p>=0){const d=Math.hypot(X[q]-X[p],Y[q]-Y[p]);A[p].push([q,d]);A[q].push([p,d])}p=q}}};
    let n=0;for(const v of D.voies)aj(v,v.ref,0,n++);for(const p of ap.P){const s=Math.sin(p.h*RD),c=Math.cos(p.h*RD),l=p.l/2-8;aj([p.x-s*l,p.y-c*l,p.x+s*l,p.y+c*l],'',p===b.p?1:2,n++)}
    const H=new Map(),ce=(x,y)=>Math.floor(x/13)+','+Math.floor(y/13);X.forEach((x,i)=>{const k=ce(x,Y[i]);(H.get(k)||H.set(k,[]).get(k)).push(i)});
    X.forEach((x,i)=>{const u=Math.floor(x/13),v=Math.floor(Y[i]/13);for(let a=-1;a<2;a++)for(let c=-1;c<2;c++)for(const j of H.get((u+a)+','+(v+c))||[])if(j>i&&L[j]!==L[i]){const d=Math.hypot(X[j]-x,Y[j]-Y[i]);if(d<12.5){A[i].push([j,d+1]);A[j].push([i,d+1])}}});
    D.Gb=b.h;return D.G={X,Y,F,K,A};
  }
  function chemin(D,ap,b,dep,arr,oubli){ // dep : x, y, cap ; arr : x, y. Renvoie les points et le nom des voies
    const G=reseau(D,ap,b),n=G.X.length,pr=(x,y,k)=>{let m=1e9,o=-1;for(let i=0;i<n;i++){if(k!=null&&G.K[i]!==k)continue;const d=Math.hypot(G.X[i]-x,G.Y[i]-y);if(d<m){m=d;o=i}}return[o,m]};
    const[i0,d0]=pr(dep.x,dep.y,dep.k),[i1,d1]=pr(arr.x,arr.y,arr.k);if(i0<0||i1<0||d0>160||d1>160)return null;const s=Math.sin(b.h*RD),c=Math.cos(b.h*RD),long=i=>(G.X[i]-dep.x)*s+(G.Y[i]-dep.y)*c,C=new Float64Array(n).fill(1e15),P=new Int32Array(n).fill(-1),T=[[0,i0]];C[i0]=0;
    const mont=v=>{let i=T.push(v)-1;while(i){const p=i-1>>1;if(T[p][0]<=v[0])break;T[i]=T[p];i=p}T[i]=v},ot=()=>{const r=T[0],v=T.pop();if(T.length){let i=0;for(;;){let j=i*2+1;if(j>=T.length)break;if(j+1<T.length&&T[j+1][0]<T[j][0])j++;if(T[j][0]>=v[0])break;T[i]=T[j];i=j}T[i]=v}return r};
    while(T.length){const[d,i]=ot();if(i===i1)break;if(d>C[i])continue;for(const[j,l]of G.A[i]){let q=l;if(G.K[j]===2)q*=4;else if(G.K[j]===1)q*=oubli?6:dep.k===1&&long(j)<-20?8:1.6;if(P[i]>=0){const ax=G.X[i]-G.X[P[i]],ay=G.Y[i]-G.Y[P[i]],bx=G.X[j]-G.X[i],by=G.Y[j]-G.Y[i],k=(ax*bx+ay*by)/((Math.hypot(ax,ay)*Math.hypot(bx,by))||1);if(k<.1)q+=k<-.5?900:60}const e=d+q;if(e<C[j]){C[j]=e;P[j]=i;mont([e,j])}}}
    if(C[i1]>1e14)return null;const I=[];for(let i=i1;i>=0;i=P[i])I.unshift(i);const R=[];let u='',lg=0;for(let k=1;k<I.length;k++){const f=G.F[I[k]],l=Math.hypot(G.X[I[k]]-G.X[I[k-1]],G.Y[I[k]]-G.Y[I[k-1]]);if(f!==u){u=f;lg=0}lg+=l;if(f&&f.length<4&&lg>70&&R.at(-1)!==f)R.push(f)}
    return{P:I.map(i=>[G.X[i],G.Y[i]]),R,l:C[i1]};
  }
  const lisse=P=>{let Q=P;for(let k=0;k<3;k++)Q=Q.map((p,i)=>i&&i<Q.length-1?[(Q[i-1][0]+2*p[0]+Q[i+1][0])/4,(Q[i-1][1]+2*p[1]+Q[i+1][1])/4]:p);return Q.filter((p,i)=>!i||i===Q.length-1||Math.hypot(p[0]-Q[i-1][0],p[1]-Q[i-1][1])>.5)};
  return{chemin,lisse,charger,caler,volume,lire,liste,gardes,telecharger:garder_,stop:()=>enCours?.abort(),occupe:()=>!!enCours,get octets(){return oct},get actif(){return actif},regler(v){actif=v;try{localStorage.setItem('compagnie-decor',v)}catch{}}};
})();
