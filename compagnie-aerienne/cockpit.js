// Vue du cockpit : image en 3D (WebGL, sans bibliothèque) et instruments de bord dessinés comme sur un avion de ligne.
// Pistes, caps, côtes, villes et grands reliefs : vrais. Bâtiments, voies de circulation, arbres et champs : décor plausible, pas le plan exact.
const MATS={lin(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o}};
const AMB={jour:{h:[.72,.84,.95],z:[.16,.38,.72],s:[1,.97,.9],a:1,n:0},aube:{h:[.97,.76,.58],z:[.28,.4,.68],s:[1,.78,.56],a:.78,n:.25},soir:{h:[.97,.6,.38],z:[.2,.2,.42],s:[1,.62,.38],a:.6,n:.5},nuit:{h:[.05,.07,.13],z:[.01,.015,.04],s:[.35,.42,.6],a:.16,n:1},gris:{h:[.7,.74,.78],z:[.52,.57,.63],s:[.85,.87,.9],a:.8,n:.1}};
function scene3D(cv,s,teinte){
  const gl=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
  const V=s.V,ap=s.ap,b=s.b,A=AMB[V.ciel]||AMB.jour,h1=i=>{const v=Math.sin(i*127.1+ap.c.charCodeAt(0)*3.7+ap.c.charCodeAt(1))*43758.5453;return v-Math.floor(v)};
  const pr=(v,f)=>{const p=gl.createProgram();for(const[t,c]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}const a={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_ATTRIBUTES);i++){const n=gl.getActiveAttrib(p,i).name;a[n]=gl.getAttribLocation(p,n)}return{p,u,a}};
  const FP='precision highp float;',BR='uniform vec3 fogC;uniform float fog;vec3 brume(vec3 c,float d){float f=1.-exp(-d*fog);return mix(c,fogC,clamp(f,0.,1.));}';
  const pCiel=pr('attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,1.,1.);}',FP+`varying vec2 v;uniform vec3 f,r,u,H,Z,sol;uniform vec2 k;uniform float n,voile;uniform vec3 S;
    float hz(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
    void main(){vec3 d=normalize(f+r*v.x*k.x+u*v.y*k.y);float e=max(d.z,0.);vec3 c=mix(H,Z,pow(e,.55));float q=max(dot(d,S),0.);c+=sol*(pow(q,900.)*1.4+pow(q,12.)*.22)*(1.-voile);if(n>.6&&d.z>0.){vec2 g=floor(vec2(atan(d.x,d.y)*150.,d.z*190.));float s=hz(g);c+=step(.9965,s)*(.3+.6*fract(s*991.))*(1.-voile);}gl_FragColor=vec4(mix(c,H,voile),1.);}`);
  const pSol=pr('attribute vec3 p;attribute vec3 nm;uniform mat4 M;uniform vec3 o;varying vec3 w,n;varying float d;void main(){w=p;n=nm;vec3 q=p-o;d=length(q);gl_Position=M*vec4(q,1.);}',FP+BR+`varying vec3 w,n;varying float d;uniform sampler2D mq,ch,br;uniform vec3 te,S,sol,o;uniform float am,nu,neige,t,plat;
    void main(){vec2 x=w.xy;float a=texture2D(br,x/900.).r,b=texture2D(br,x/5200.).g,c=texture2D(br,x/130.).b;vec2 uv=(x+vec2(a-.5,b-.5)*520.)/40000.+.5;vec4 m=texture2D(mq,uv);
      float ho=step(0.,uv.x)*step(uv.x,1.)*step(0.,uv.y)*step(uv.y,1.);float terre=smoothstep(.44,.56,m.r+(a-.5)*.12),ville=smoothstep(.35,.6,m.g+(b-.5)*.25)*ho;terre=max(terre,plat*0.);
      vec3 ca=texture2D(ch,x/2600.).rgb,cb=texture2D(ch,x.yx/7300.+.3).rgb;vec3 T=te*(.55+.55*mix(ca,cb,.35))*(.85+.3*b);float pe=1.-n.z;T=mix(T,vec3(.42,.39,.35)*(.7+.6*a),smoothstep(.06,.22,pe+(a-.5)*.05));
      T=mix(T,vec3(.93,.95,.98),smoothstep(neige-150.,neige+150.,w.z+(b-.5)*500.));
      vec2 ru=abs(fract(x/vec2(210.,160.))-.5);float route=smoothstep(.455,.475,max(ru.x,ru.y));vec3 U=mix(vec3(.5,.48,.46)*(.55+.8*c),vec3(.3,.31,.33),route*.42*smoothstep(7000.,1500.,d));U=mix(U,te*.85,smoothstep(.3,.62,b)*.75);
      T=mix(T,U,ville*.85*smoothstep(.2,.05,pe));
      float li=am*(.35+.75*max(dot(normalize(n),S),0.))+.02;vec3 C=T*li*mix(vec3(1.),sol,.5);
      if(nu>.3){vec2 g=floor(x/42.);float q=fract(sin(dot(g,vec2(12.9,78.2)))*43758.5);vec2 e=fract(x/42.)-.5;float pt=smoothstep(.16,.0,length(e));C+=vec3(1.,.78,.45)*pt*step(.52,q)*ville*nu*1.1*smoothstep(9000.,1500.,d);C+=vec3(1.,.72,.4)*ville*nu*.10*smoothstep(800.,5000.,d);}
      vec3 vu=normalize(w-o);float vg=texture2D(br,x/340.+t*.004).b*.6+texture2D(br,x/90.-t*.011).r*.4;vec3 W=mix(vec3(.03,.13,.2),fogC*.62,.18+.55*pow(1.-max(-vu.z,0.),5.))*(am*.85+.1)*(.82+.36*vg);vec3 rf=reflect(vu,normalize(vec3((vg-.5)*.22,(a-.5)*.12,1.)));W+=sol*pow(max(dot(rf,S),0.),60.)*.8*am;
      C=mix(W,C,terre);float pl=smoothstep(.44,.5,m.r+(a-.5)*.12)*(1.-smoothstep(.5,.57,m.r+(a-.5)*.12));C=mix(C,vec3(.78,.72,.56)*am,pl*.35);
      gl_FragColor=vec4(brume(C,d),1.);}`);
  const pObj=pr('attribute vec3 p;attribute vec4 c;attribute vec3 uv;uniform mat4 M;uniform vec3 o;varying vec4 k;varying vec3 q;varying float d;void main(){vec3 e=p-o;d=length(e);k=c;q=uv;gl_Position=M*vec4(e,1.);gl_Position.z-=uv.z*.000012*gl_Position.w*(1.+d*.002);}',FP+BR+`varying vec4 k;varying vec3 q;varying float d;uniform sampler2D tx;uniform float am,nu,mode;
    void main(){vec4 t=texture2D(tx,q.xy);vec3 C=k.rgb;float a=k.a;if(mode<.5)C*=.72+.5*t.b;else if(mode<1.5){if(t.a<.35)discard;}else{vec2 g=fract(q.xy);float f=step(.25,g.x)*step(g.x,.75)*step(.3,g.y)*step(g.y,.75);vec2 i=floor(q.xy);float r=fract(sin(dot(i,vec2(12.9,78.2))+k.r*9.)*43758.5);if(q.x>-.5){C=mix(C,C*.45,f*(1.-nu));C+=vec3(1.,.82,.5)*f*step(.55,r)*nu*.75/max(am,.2)*.25;}}
      gl_FragColor=vec4(brume(C*am+(mode<1.5?C*nu*(.16*smoothstep(1500.,0.,d)+.6*smoothstep(330.,15.,d)):vec3(0.)),d),a);}`);
  const pLum=pr('attribute vec3 p;attribute vec4 c;uniform mat4 M;uniform vec3 o;uniform float fog,ta,nu;varying vec4 k;void main(){vec3 e=p-o;float d=length(e);gl_Position=M*vec4(e,1.);gl_Position.z-=.0002*gl_Position.w;float v=exp(-d*fog*.55);k=vec4(c.rgb,v*mix(.35,1.,nu)*clamp(1900./d,.28,1.));gl_PointSize=max(1.6,clamp(ta*c.a*1.5/max(d,1.),ta*.0042*sqrt(c.a),ta*.03*c.a)*mix(.8,1.,nu));}',FP+'varying vec4 k;void main(){float r=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.15,r);gl_FragColor=vec4(mix(k.rgb,vec3(1.),smoothstep(.35,0.,r)*.7),a*k.a);}');
  const pNu=pr('attribute vec3 p;attribute vec3 uv;uniform mat4 M;uniform vec3 o;varying vec3 q;varying float d;void main(){vec3 e=p-o;d=length(e);q=uv;gl_Position=M*vec4(e,1.);}',FP+BR+'varying vec3 q;varying float d;uniform sampler2D br;uniform vec3 C;uniform float cou,t;void main(){float n=texture2D(br,q.xy+t*.0006).g*.62+texture2D(br,q.xy*3.7-t*.001).r*.38;float a=smoothstep(1.-cou,1.-cou+.28,n);gl_FragColor=vec4(brume(C*(.82+.25*n),d*.6),a*(1.-smoothstep(16000.,34000.,d)));}');
  const buf=(d,t=gl.ARRAY_BUFFER)=>{const q=gl.createBuffer();gl.bindBuffer(t,q);gl.bufferData(t,d,gl.STATIC_DRAW);return q};
  const tex=(src,o={})=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);if(src.data&&o.w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,o.w,o.w,0,gl.RGBA,gl.UNSIGNED_BYTE,src.data);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);if(o.net){for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v)}else{gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}return t};
  const can=n=>{const c=document.createElement('canvas');c.width=c.height=n;return[c,c.getContext('2d')]};
  // bruit répétable
  const N=256,br=new Uint8Array(N*N*4);{const oc=(f,se)=>{const g=new Float32Array(f*f);for(let i=0;i<f*f;i++)g[i]=h1(i*1.7+se);return(x,y)=>{x*=f/N;y*=f/N;const i=x|0,j=y|0,a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b),q=(p,r)=>g[(r%f)*f+p%f];return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v}};const o=[[8,1],[16,2],[32,3],[64,4],[128,5]].map(p=>oc(...p)),p=[[4,11],[8,12],[16,13],[32,14]].map(p=>oc(...p));for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=(y*N+x)*4;br[k]=255*(o[0](x,y)*.34+o[1](x,y)*.28+o[2](x,y)*.2+o[3](x,y)*.18);br[k+1]=255*borne((p[0](x,y)*.42+p[1](x,y)*.28+p[2](x,y)*.18+p[3](x,y)*.12-.2)*1.6,0,1);br[k+2]=255*(o[3](x,y)*.4+o[4](x,y)*.6);br[k+3]=255}}
  const tBr=tex({data:br},{w:N});
  // champs : mosaïque de parcelles
  const[cc,cg]=can(512);{cg.fillStyle='#999';cg.fillRect(0,0,512,512);const sec=teinte.sec;for(let i=0;i<260;i++){const x=h1(i+.3)*512,y=h1(i+50.7)*512,w=26+h1(i+9)*70,h=18+h1(i+19)*50,v=sec?150+h1(i+70)*36:118+h1(i+70)*110;cg.fillStyle=`rgb(${v*(sec?1:1+.14*(h1(i+4)-.4))|0},${v|0},${v*(sec?.98:.8+.3*h1(i+8))|0})`;for(const dx of[0,-512])for(const dy of[0,-512]){cg.save();cg.translate(x+dx,y+dy);cg.rotate((h1(Math.floor(i/40))-.5)*.5);cg.globalAlpha=sec?.3:.85;cg.fillRect(0,0,w,h);if(!sec){cg.strokeStyle='#4d5a4466';cg.strokeRect(0,0,w,h)}cg.restore()}}if(!sec)for(let i=0;i<46;i++){cg.fillStyle='#5f6e5c';cg.beginPath();cg.ellipse(h1(i+300)*480+16,h1(i+400)*480+16,6+h1(i)*15,5+h1(i+2)*11,h1(i)*3,0,7);cg.fill()}}
  const tCh=tex(cc);
  const mq=new Uint8Array(1600*4);for(let i=0;i<1600;i++){const m=ap.M[i];mq[i*4]=m?255:0;mq[i*4+1]=m===2?255:0;mq[i*4+3]=255}
  for(const p of ap.P)for(let a=-p.l/2-300;a<=p.l/2+300;a+=300)for(const t of[-380,0,380]){const s=Math.sin(p.h*RD),c=Math.cos(p.h*RD),x=p.x+s*a+c*t,y=p.y+c*a-s*t,i=Math.floor(x/1e3+20),j=Math.floor(y/1e3+20);if(i>=0&&j>=0&&i<40&&j<40&&!mq[(j*40+i)*4])mq[(j*40+i)*4]=Math.max(mq[(j*40+i)*4],t?150:215)}
  gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);const tMq=tex({data:mq},{w:40,net:1});
  // terrain
  const G=113,R=33e3,ve=new Float32Array(G*G*6),co=i=>{const q=i/(G-1)*2-1;return R*(.3*q+.7*q*q*q)},Zt=(x,y)=>terrain(ap,borne(x,-3e4,3e4),borne(y,-3e4,3e4),b)-.25;let hm=0;
  for(let j=0;j<G;j++)for(let i=0;i<G;i++){const k=(j*G+i)*6;let x=co(i),y=co(j);const z=Zt(x,y);if(i===0||i===G-1)x*=3.4;if(j===0||j===G-1)y*=3.4;ve[k]=x;ve[k+1]=y;ve[k+2]=z;hm=Math.max(hm,z)}
  if(ap.R)for(let j=1;j<G-1;j++)for(let i=1;i<G-1;i++){const k=(j*G+i)*6,z=ve[k+2];if(z>60)ve[k+2]+=(h1(i*7.3+j*131.7)-.45)*Math.min(260,z*.28)*Math.min(1,(z-60)/300)}
  for(let j=0;j<G;j++)for(let i=0;i<G;i++){const k=(j*G+i)*6,g=(a,b)=>(borne(b,0,G-1)*G+borne(a,0,G-1))*6,l=g(i-1,j),r=g(i+1,j),d=g(i,j-1),u=g(i,j+1),nx=-(ve[r+2]-ve[l+2])/(ve[r]-ve[l]),ny=-(ve[u+2]-ve[d+2])/(ve[u+1]-ve[d+1]),n=Math.hypot(nx,ny,1);ve[k+3]=nx/n;ve[k+4]=ny/n;ve[k+5]=1/n}
  const ix=new Uint16Array((G-1)*(G-1)*6);{let k=0;for(let j=0;j<G-1;j++)for(let i=0;i<G-1;i++){const a=j*G+i;ix.set([a,a+1,a+G,a+1,a+G+1,a+G],k);k+=6}}
  const bT=buf(ve),bI=buf(ix,gl.ELEMENT_ARRAY_BUFFER);
  // objets : x y z, r g b a, u v couche
  const O=[],D=[],B=[],LU=[],quad=(L,P,c,uv,co=0)=>{for(const i of[0,1,2,0,2,3])L.push(...P[i],...c,...uv[i],co)};
  const enr=(p)=>{const s=Math.sin(p.h*RD),c=Math.cos(p.h*RD);return(a,t,z=0)=>{const x=p.x+s*a+c*t,y=p.y+c*a-s*t,pro=p===b.p&&Math.abs(t)<p.w/2+62;return[x,y,z+(pro?0:socle(b,x,y))]}};
  const SURF={a:[.27,.28,.3],c:[.52,.52,.5],g:[.56,.5,.4],d:[.38,.5,.25],s:[.8,.73,.55],n:[.88,.91,.95]};
  const[dc,dg]=can(512);dg.clearRect(0,0,512,512);dg.fillStyle='#fff';dg.textAlign='center';dg.textBaseline='middle';const GL={};{let k=0;for(const t of'0123456789LRC'){const x=(k%4)*128+64,y=(k>>2)*128+64;dg.font='700 118px Figtree,Arial,sans-serif';dg.fillText(t,x,y+6,104);GL[t]=[(x-58)/512,(y-60)/512,116/512,120/512];k++}}const tD=tex(dc);
  const ppZ=p=>p===b.p?(a=>{const q=b.e?-a:a;return(q+p.l/2)*b.pp/100}):(()=>0);
  ap.P.forEach((p,ri)=>{
    const E=enr(p),z=ppZ(p),w=p.w/2,l=p.l/2,q=(L,a0,a1,t0,t1,c,k,uv)=>quad(L,[E(a0,t0,z(a0)),E(a0,t1,z(a0)),E(a1,t1,z(a1)),E(a1,t0,z(a1))],c,uv||[[t0/30,a0/30],[t1/30,a0/30],[t1/30,a1/30],[t0/30,a1/30]],k);
    const su=SURF[p.s]||SURF.a,dur=p.s==='a'||p.s==='c',hb=dur?[teinte.r*.95,teinte.v*1.02,teinte.b*.9,1]:[teinte.r,teinte.v,teinte.b,1];
    for(let a=-l-60;a<l+60;a+=250)q(O,a,Math.min(l+60,a+250),-w-60,w+60,hb,1+ri*.1);
    const m=V.mouille&&dur?.72:1;if(dur)for(let a=-l-50;a<l+50;a+=400)q(O,a,Math.min(l+50,a+400),-w-7,w+7,[.2*m,.21*m,.22*m,1],2+ri*.1);for(let a=-l;a<l;a+=200)q(O,a,Math.min(l,a+200),-w,w,[su[0]*m,su[1]*m,su[2]*m,1],3+ri*.1);
    if(dur){const bl=[.93,.93,.92,1],blanc=(a0,a1,t0,t1,c=bl)=>q(O,a0,a1,t0,t1,c,5,[[.5,.5],[.5,.5],[.5,.5],[.5,.5]]);
      for(const e of[0,1]){const sg=e?1:-1,de=p.d[e],S0=sg*(l-de),x=(a,b)=>e?[S0-b,S0-a]:[S0+a,S0+b],nb=w>27?8:w>20?6:w>13?4:3,lb=Math.min(30,p.l*.02+8);
        for(let i=0;i<nb;i++)for(const c of[-1,1]){const t=(1.9+i*(w-3)/nb)*c,g=(w-3)/nb*.52;blanc(...x(6,6+lb),Math.min(t,t+g*c),Math.max(t,t+g*c))}
        // traces de gomme
        for(const c of[-1,1])q(O,...x(p.l>1500?250:120,p.l>1500?820:330),c*w*.13-1.6,c*w*.13+1.6,[.1,.1,.11,.55],4);
        if(p.l>1100){const am=p.l<1500?250:p.l<2400?300:400,la=p.l>2400?50:38;for(const c of[-1,1]){const g=w*.4,f=Math.min(9,w*.26);blanc(...x(am,am+la),Math.min(c*g,c*(g+f)*1),Math.max(c*g,c*(g+f)));for(const[d,k]of[[150,3],[300,2],[450,2],[600,1],[750,1]])if(d<p.l/2-300&&Math.abs(d-am)>90)for(let i=0;i<k;i++)blanc(...x(d,d+22),c>0?g+i*3.2:-g-i*3.2-1.9,c>0?g+i*3.2+1.9:-g-i*3.2)}}
        if(de>20)for(let a=30;a<de-20;a+=60)blanc(...x(-a-22,-a),-.5,.5);
        const t=p.n[e].replace(/[^0-9LRC]/g,''),ch=[t.replace(/\D/g,'').padStart(2,'0').split(''),t.replace(/\d/g,'').split('')].filter(r=>r[0]);let y0=6+lb+10;if(p.n[e])for(const r of ch.reverse()){const hc=Math.min(16,w*.75),lc=hc*.5;r.forEach((g,i)=>{const G_=GL[g];if(!G_)return;const c0=(i-(r.length-1)/2)*(lc+1.2),[u,v,du,dv]=G_,[a0,a1]=x(y0,y0+hc),k=e?[[u+du,v],[u,v],[u,v+dv],[u+du,v+dv]]:[[u,v+dv],[u+du,v+dv],[u+du,v],[u,v]],ct=e?-c0:c0;quad(D,[E(a0,ct-lc/2,z(a0)),E(a0,ct+lc/2,z(a0)),E(a1,ct+lc/2,z(a1)),E(a1,ct-lc/2,z(a1))],bl,k,6)});y0+=hc+8}}
      for(let a=-l+95;a<l-95;a+=50)blanc(a,a+30,-.45,.45);if(w>13)for(const c of[-1,1])for(let a=-l;a<l;a+=300)blanc(a,Math.min(l,a+300),c*(w-1)-.45,c*(w-1)+.45)}
    // balisage
    const lu=(a,t,c,g=1,h=.4)=>LU.push(...E(a,t,z(borne(a,-l,l))+h),...c,g);
    if(p.lum||p===b.p&&(A.n>.4)){for(let a=-l;a<=l+1;a+=60)for(const c of[-1,1])lu(a,c*(w+2),a>l-600&&p.l>1800&&p===b.p&&!b.e||a<-l+600&&p.l>1800&&p===b.p&&b.e?[1,.75,.25]:[1,.95,.82]);for(let t=-w;t<=w;t+=3)for(const e of[0,1])if(p===b.p)lu(e?l:-l,t,(e^b.e)?[1,.15,.1]:[.2,1,.45],.9);if(p.l>2400&&p===b.p)for(let a=-l;a<=l;a+=30)lu(a,0,[1,.98,.92],.5)}
  });
  {const p=b.p,E=enr(p),sg=b.e?1:-1,S0=sg*(p.l/2-b.d),f=(a,t)=>{const q=E(S0+sg*a,t*-sg);q[2]=.5;return q};if(p.lum&&p.l>1500)for(let a=30;a<=(p.l>2200?900:420);a+=30){const la=a===300?15:a%150===0&&p.l>2200?7:2;for(let t=-la;t<=la;t+=la>2?3:2)LU.push(...f(a,t),...[1,.97,.9],1)}}
  const nFl=p0=>0;
  // aérogare, tour, hangars et voie de circulation, du côté du centre de l'aéroport
  {const p=ap.P[0],E=enr(p),s_=Math.sin(p.h*RD),c_=Math.cos(p.h*RD),tc=-p.x*c_+p.y*s_,autre=ap.P.slice(1).map(q=>({t:(q.x-p.x)*c_-(q.y-p.y)*s_,a:(q.x-p.x)*s_+(q.y-p.y)*c_,d:ang(q.h-p.h)}));let c=tc>=0?1:-1;const g=p.l>2600,dt=(g?175:p.l>1400?110:65)*c;
    const libre=(a,t)=>ap.P.every(q=>{const s=Math.sin(q.h*RD),c=Math.cos(q.h*RD),[x,y]=E(a,t),dx=x-q.x,dy=y-q.y;return Math.abs(dx*c-dy*s)>q.w/2+55||Math.abs(dx*s+dy*c)>q.l/2+250}),eau=(a,t)=>{const[x,y]=E(a,t),i=Math.floor(x/1e3+20),j=Math.floor(y/1e3+20);return mq[(borne(j,0,39)*40+borne(i,0,39))*4]<120};
    const ta=[.33,.34,.35,1],q=(a0,a1,t0,t1,col,k)=>quad(O,[E(a0,t0),E(a0,t1),E(a1,t1),E(a1,t0)],col,[[t0/30,a0/30],[t1/30,a0/30],[t1/30,a1/30],[t0/30,a1/30]],k);
    if(p.s==='a'||p.s==='c'){if(p.l>1400){for(let a=-p.l/2;a<p.l/2;a+=200)q(a,Math.min(p.l/2,a+200),Math.min(dt,dt+20*c),Math.max(dt,dt+20*c),ta,1.5);for(let i=0;i<=6;i++){const a=-p.l/2+12+i*(p.l-24)/6;q(a-11,a+11,Math.min(c*p.w/2,dt),Math.max(c*p.w/2,dt),ta,1.5)}for(let a=-p.l/2;a<p.l/2;a+=200)quad(O,[E(a,dt+10*c-.4),E(a,dt+10*c+.4),E(a+200,dt+10*c+.4),E(a+200,dt+10*c-.4)],[.85,.7,.15,1],[[.5,.5],[.5,.5],[.5,.5],[.5,.5]],2.5);if(A.n>.4)for(let a=-p.l/2;a<p.l/2;a+=50)for(const u of[-1,21])LU.push(...E(a,dt+u*c,.3),.25,.45,1,.55)}}
    const boite=(a,t,la,pr,h,col,et=3.5,w0=0)=>{const P=[[a-la/2,t-pr/2],[a+la/2,t-pr/2],[a+la/2,t+pr/2],[a-la/2,t+pr/2]].map(q=>E(...q));cube(P,0,h,col,et)};
    function cube(P,z0,h,col,et=3.5){for(let i=0;i<4;i++){const A_=P[i],B_=P[(i+1)%4],d=Math.hypot(B_[0]-A_[0],B_[1]-A_[1]),om=.72+.28*Math.abs((B_[0]-A_[0])/d),k=col.slice(0,3).map(v=>v*om);quad(B,[[A_[0],A_[1],A_[2]+z0],[B_[0],B_[1],B_[2]+z0],[B_[0],B_[1],B_[2]+z0+h],[A_[0],A_[1],A_[2]+z0+h]],[...k,1],[[0,0],[d/4,0],[d/4,h/et],[0,h/et]])}quad(B,P.map(q=>[q[0],q[1],q[2]+z0+h]),[col[0]*.82,col[1]*.82,col[2]*.82,1],[[-9,0],[-9,0],[-9,0],[-9,0]])}
    scene3D.cube=cube;
    const t0=dt+(g?210:p.l>1400?130:70)*c;if(p.l>700&&libre(0,t0)&&!eau(0,t0)){const la=g?Math.min(760,150+VILLES[ap.c][4]*65):p.l>1400?110:34;q(-la*.7,la*.7,Math.min(dt+20*c,t0-20*c),Math.max(dt+20*c,t0-20*c),[.47,.47,.46,1],1.4);boite(0,t0,la,g?42:18,g?17:7,[.78,.8,.82]);if(g)for(let i=-2;i<=2;i++)boite(i*la/5,t0-45*c,14,60,10,[.74,.76,.79]);boite(la*.5+60,t0+30*c,9,9,g?48:16,[.82,.82,.8],9);boite(la*.5+60,t0+30*c,15,15,.1,[.3,.35,.4]);if(g){cube([[-7.5,-7.5],[7.5,-7.5],[7.5,7.5],[-7.5,7.5]].map(d=>E(la*.5+60+d[0],t0+30*c+d[1])),48,7,[.2,.28,.34],3)}for(let i=0;i<(g?5:2);i++){const a=-la*.7-90-i*95;if(libre(a,t0)&&!eau(a,t0))boite(a,t0,78,62,g?21:10,[.68,.72,.76],30)}}
    // villes : immeubles là où il y a vraiment une zone urbaine
    let nb=0;const dens=VILLES[ap.c][4]/10;for(let i=0;i<5200&&nb<850;i++){const r=900+9500*h1(i+.11)**.8,an=h1(i+77.7)*6.283,x=Math.cos(an)*r,y=Math.sin(an)*r,ci=Math.floor(x/1e3+20),cj=Math.floor(y/1e3+20);if(ap.M[cj*40+ci]!==2)continue;let ok=1;for(const q of ap.P){const s=Math.sin(q.h*RD),c=Math.cos(q.h*RD),dx=x-q.x,dy=y-q.y,a=Math.abs(dx*s+dy*c)-q.l/2,t=Math.abs(dx*c-dy*s);if(t<330+Math.max(0,a)*.11&&a<5200){if(a<700||t<120)ok=0}}if(!ok)continue;const ht=(h1(i+5)<.86?6+h1(i+3)*14:18+h1(i+3)*70*dens),la=14+h1(i+8)*26,lb=12+h1(i+9)*20,z=terrain(ap,x,y,b)-.5,ro=Math.floor(h1(ci*40+cj)*4)*.4,cs=Math.cos(ro),sn=Math.sin(ro),g=.5+h1(i+14)*.38;cube([[-la/2,-lb/2],[la/2,-lb/2],[la/2,lb/2],[-la/2,lb/2]].map(d=>[x+d[0]*cs-d[1]*sn,y+d[0]*sn+d[1]*cs,z]),0,ht,[g*1.02,g*.98,g*.92]);nb++}
    // arbres
    if(!teinte.sec&&!teinte.neige)for(let i=0,n=0;i<4200&&n<1100;i++){const r=350+5200*h1(i+.77)**1.2,an=h1(i+177.7)*6.283,gr=Math.floor(i/6),x=b.x+Math.cos(h1(gr+.5)*6.28)*(400+5200*h1(gr+9.1))+(h1(i)-.5)*90,y=b.y+Math.sin(h1(gr+.5)*6.28)*(400+5200*h1(gr+9.1))+(h1(i+1)-.5)*90;const ci=Math.floor(x/1e3+20),cj=Math.floor(y/1e3+20);if(ap.M[borne(cj,0,39)*40+borne(ci,0,39)]!==1)continue;let ok=1;for(const q of ap.P){const s=Math.sin(q.h*RD),c=Math.cos(q.h*RD),dx=x-q.x,dy=y-q.y;if(Math.abs(dx*s+dy*c)<q.l/2+450&&Math.abs(dx*c-dy*s)<(p.l>1400?480:150))ok=0}if(!ok)continue;n++;const h=7+h1(i+4)*9,l=h*.34,z=terrain(ap,x,y,b)-.5,k=[teinte.r*.42,teinte.v*.52,teinte.b*.4,1],k2=k.map((v,i)=>i<3?v*.72:1);for(const[dx,dy,kk]of[[l,0,k],[0,l,k2]])for(const[zz,f]of[[0,1]]){B.push(x-dx,y-dy,z+h*.15,...kk,-9,0,0, x+dx,y+dy,z+h*.15,...kk,-9,0,0, x,y,z+h,...k,-9,0,0)}}
  }
  const PK=L=>({b:buf(new Float32Array(L)),n:L.length/10}),oO=PK(O),oD=PK(D),oB=PK(B),bL=buf(new Float32Array(LU)),nL=LU.length/7,bP=gl.createBuffer(),bC=buf(new Float32Array([-1,-1,3,-1,-1,3]));
  // indicateur de pente PAPI : quatre feux, blancs au-dessus de leur angle, rouges au-dessous
  const PA=[.5,.17,-.17,-.5].map((d,i)=>{const E=enr(b.p),sg=b.e?1:-1,a=sg*(b.p.l/2-b.d)-sg*s.but;return{p:E(a,-(-sg)*-1*(b.p.w/2+15+i*9)*1,Math.max(0,s.but*b.pp/100)+.6),a:s.gs+d}});
  const base=V.base||0,nuages=base>0?base:V.ciel==='gris'?900:0,cN=new Float32Array((()=>{const o=[],r=34e3;const z=(nuages||1700)+60;for(const[x,y]of[[-r,-r],[r,-r],[r,r],[-r,-r],[r,r],[-r,r]])o.push(x,y,z,x/9000,y/9000,0);return o})()),bN=buf(cN);
  const az=(V.ciel==='soir'?262:V.ciel==='aube'?95:170)*RD,el=(V.ciel==='soir'?5:V.ciel==='aube'?8:V.ciel==='nuit'?35:42)*RD,So=[Math.sin(az)*Math.cos(el),Math.cos(az)*Math.cos(el),Math.sin(el)];
  const vis=V.vis||(V.ciel==='gris'?16e3:42e3);
  const at=(p,n,k,sz,of,st)=>{const l=p.a[n];if(l>=0){gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,st,of)}};
  const des=p=>{for(const k in p.a)gl.disableVertexAttribArray(p.a[k])};
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(...A.h,1);
  return{gl,PA,hm,rendu(o,f,r,u,W,H,t,centre,fov){
    gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const ky=Math.tan(fov/2*RD),kx=ky*W/H,n=1.2,fa=12e4,P=new Float32Array([1/kx,0,0,0,0,1/ky,0,0,0,centre,-(fa+n)/(fa-n),-1,0,0,-2*fa*n/(fa-n),0]),Vw=new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,0,0,0,1]);P[9]=-centre;const M=MATS.lin(P,Vw);
    let fo=2.6/vis,vo=V.ciel==='gris'?.55:V.vis?1:0;if(nuages&&(V.base||V.ciel==='gris')){const d=o[2]-nuages;if(d>-45){fo=Math.max(fo,.05*borne((d+45)/50,0,1));vo=Math.max(vo,borne((d+45)/50,0,1))}}
    const H_=V.vis&&A.n<.5?[.74,.77,.8].map(v=>v*A.a):A.h;
    gl.disable(gl.DEPTH_TEST);gl.useProgram(pCiel.p);gl.bindBuffer(gl.ARRAY_BUFFER,bC);at(pCiel,'p',2,0,0,8);const U=pCiel.u;const ce=f.map((v,i)=>v+u[i]*centre*ky);gl.uniform3fv(U.f,ce);gl.uniform3fv(U.r,r);gl.uniform3fv(U.u,u);gl.uniform2f(U.k,kx,ky);gl.uniform3fv(U.H,H_);gl.uniform3fv(U.Z,A.z);gl.uniform3fv(U.sol,V.ciel==='gris'?[0,0,0]:A.s);gl.uniform3fv(U.S,So);gl.uniform1f(U.n,A.n);gl.uniform1f(U.voile,vo);gl.drawArrays(gl.TRIANGLES,0,3);des(pCiel);
    gl.enable(gl.DEPTH_TEST);const com=(p,x)=>{gl.useProgram(p.p);gl.uniformMatrix4fv(p.u.M,false,M);gl.uniform3fv(p.u.o,o);if(p.u.fogC)gl.uniform3fv(p.u.fogC,H_);if(p.u.fog)gl.uniform1f(p.u.fog,fo);if(p.u.am)gl.uniform1f(p.u.am,A.a);if(p.u.nu)gl.uniform1f(p.u.nu,A.n)},tx=(u,i,t)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u,i)};
    com(pSol);tx(pSol.u.mq,0,tMq);tx(pSol.u.ch,1,tCh);tx(pSol.u.br,2,tBr);gl.uniform3f(pSol.u.te,teinte.r,teinte.v,teinte.b);gl.uniform3fv(pSol.u.S,So);gl.uniform3fv(pSol.u.sol,A.s);gl.uniform1f(pSol.u.neige,teinte.ln);gl.uniform1f(pSol.u.t,t);gl.uniform1f(pSol.u.plat,1);gl.bindBuffer(gl.ARRAY_BUFFER,bT);at(pSol,'p',3,0,0,24);at(pSol,'nm',3,0,12,24);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bI);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0);des(pSol);
    com(pObj);const ob=(q,m,te)=>{if(!q.n)return;gl.uniform1f(pObj.u.mode,m);tx(pObj.u.tx,0,te);gl.bindBuffer(gl.ARRAY_BUFFER,q.b);at(pObj,'p',3,0,0,40);at(pObj,'c',4,0,12,40);at(pObj,'uv',3,0,28,40);gl.drawArrays(gl.TRIANGLES,0,q.n)};gl.depthMask(false);ob(oO,0,tBr);ob(oD,1,tD);gl.depthMask(true);ob(oB,2,tBr);des(pObj);
    if(nuages||V.ciel==='jour'||V.ciel==='soir'||V.ciel==='aube'){com(pNu);gl.depthMask(false);gl.uniform3fv(pNu.u.C,[1,1,1].map((v,i)=>v*(A.a*.75+.05)*(.6+.4*A.s[i])+H_[i]*.2));gl.uniform1f(pNu.u.cou,nuages?.95:.48);gl.uniform1f(pNu.u.t,t);tx(pNu.u.br,0,tBr);gl.bindBuffer(gl.ARRAY_BUFFER,bN);at(pNu,'p',3,0,0,24);at(pNu,'uv',3,0,12,24);gl.drawArrays(gl.TRIANGLES,0,6);des(pNu)}
    com(pLum);gl.depthMask(false);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.uniform1f(pLum.u.ta,H);gl.uniform1f(pLum.u.nu,Math.max(A.n,V.vis?.9:V.ciel==='gris'?.5:0));const lum=(bu,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,bu);at(pLum,'p',3,0,0,28);at(pLum,'c',4,0,12,28);gl.drawArrays(gl.POINTS,0,n)};if(A.n>.2||V.vis||V.ciel==='gris')lum(bL,nL);else lum(bL,nL);
    const d=[];for(const q of PA){const an=Math.atan2(o[2]-q.p[2],Math.hypot(o[0]-q.p[0],o[1]-q.p[1]))/RD,k=borne((an-q.a)/.05+.5,0,1);d.push(...q.p,1,.06+.92*k,.03+.9*k,2)}gl.uniform1f(pLum.u.nu,1);gl.bindBuffer(gl.ARRAY_BUFFER,bP);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.DYNAMIC_DRAW);lum(bP,4);des(pLum);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(true);
  },fin(){gl.getExtension('WEBGL_lose_context')?.loseContext()}};
}
// couleur du sol autour de l'aéroport, lue sur la vraie image satellite du jeu
let _tr=null;const imgTerre=()=>_tr??=new Promise(ok=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=1440;c.height=720;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0,1440,720);ok(g)};i.onerror=()=>ok(null);i.src='terre.jpg'});
async function teinteSol(c){const v=VILLES[c],g=await imgTerre(),la=v[1],lo=v[2];let r=92,V=112,b=64;const al=v[7]?.alt||0;if(g)try{const d=g.getImageData(borne(Math.floor((lo+180)*4)-1,0,1437),borne(Math.floor((90-la)*4)-1,0,717),3,3).data;let n=0,R=0,G=0,B=0;for(let i=0;i<36;i+=4)if(!(d[i+2]>d[i]*1.15&&d[i+2]>d[i+1]*1.02)&&d[i]+d[i+1]>24){R+=d[i];G+=d[i+1];B+=d[i+2];n++}if(n){r=R/n;V=G/n;b=B/n}}catch{}
  const lum=(r+V+b)/3,neige=lum>185&&Math.abs(la)>45,sec=!neige&&r>V*1.06&&lum>95,k=neige?235:sec?168:112,f=k/Math.max(30,lum),m=(x,y)=>borne(x*f*.72+y*.28,20,245)/255;
  return{r:m(r,sec?190:96),v:m(V,sec?160:116),b:m(b,sec?118:62),sec,neige,ln:neige?-500:Math.max(500,5200-Math.abs(la)*62-(la<0?0:0))-al}}
const chargerPistes=()=>window.PISTES?Promise.resolve():new Promise((ok,ko)=>{const e=document.createElement('script');e.src='pistes.js?v='+(typeof VERSION!=='undefined'?VERSION:0);e.onload=ok;e.onerror=()=>{window.PISTES={};ok()};document.head.append(e)});

// ---------- poste de pilotage
const MOTS={100:'one hundred',50:'fifty',40:'forty',30:'thirty',20:'twenty',10:'ten',500:'five hundred',1000:'one thousand','70':'seventy knots'};
function piloter3D(V,S,fini){
  const el=document.createElement('div'),T={fin:0};el.id='vol3';el.setAttribute('role','dialog');el.setAttribute('aria-label',TR(1796));el.innerHTML=`<p class="v3-att">${TR(1907)}</p>`;document.body.append(el);
  (async()=>{await chargerPistes();const te=await teinteSol(V.c);if(T.fin)return;
    let s,sc;const cg=document.createElement('canvas');try{s=departC(V);cg.className='v3-gl';el.append(cg);sc=scene3D(cg,s,te)}catch(e){console.warn(e);sc=null}
    if(!sc){el.remove();return fini(null,'3d')}poste(el,cg,s,sc,V,S,fini)})();
}
function poste(el,cg,s,sc,V,S,fini){
  const F=s.F,A=F.A;el.querySelector('.v3-att').remove();
  el.insertAdjacentHTML('beforeend',`<canvas class="v3-in" dir="ltr"></canvas><p id="v3-aide" aria-live="polite"></p><button id="v3-x" aria-label="${TR(1800)}">×</button>
  <div class="v3-bas"><div class="v3-gaz" role="slider" aria-label="${TR(1908)}"><i class="z"></i><b></b><span>TOGA</span><span>CLB</span><span>IDLE</span><span>REV</span></div>
  <div class="v3-t"><button data-b="vm">FLAPS −</button><button data-b="vp">FLAPS +</button><button data-b="tr">GEAR</button><button data-b="ab">SPLR</button><button data-b="ap">AP</button><button data-b="at">A/THR</button><button data-b="br">BRK</button><button data-b="to">TOGA</button></div>
  <div class="v3-m">${V.as===2?`<div class="v3-p"><button data-b="pg" aria-label="${TR(1910)}">◀</button><button data-b="pd" aria-label="${TR(1911)}">▶</button></div>`:''}<div class="v3-manche" role="application" aria-label="${TR(1909)}"><b></b></div></div></div>`);
  const cv=el.querySelector('.v3-in'),g=cv.getContext('2d'),q=x=>el.querySelector(x),bt=k=>q(`[data-b=${k}]`);let W,H,dp,Hv,pay,qual=1,raf=0,prec=0,act=1,aff={},ms=[],alrt='',alT=0,dit='',ditT=0,res=null,sec=0,tv=0;
  const taille=()=>{dp=Math.min(2,devicePixelRatio||1);W=el.clientWidth;H=el.clientHeight;pay=W>H;Hv=pay?H:Math.round(H*.47);cv.width=W*dp;cv.height=H*dp;const d=Math.min(dp,1.6)*qual;cg.style.height=Hv+'px';cg.width=Math.round(W*d);cg.height=Math.round(Hv*d);el.classList.toggle('pay',pay)};taille();addEventListener('resize',taille);
  // sons
  const so=()=>typeof sonsOn!=='undefined'&&sonsOn;let sg=null,sf=null,ss=null,og=null,os=null;if(so())try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();const n=ac.sampleRate*2|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;ss=ac.createBufferSource();ss.buffer=b;ss.loop=true;sf=ac.createBiquadFilter();sf.type='bandpass';sf.Q.value=.6;sg=ac.createGain();sg.gain.value=0;ss.connect(sf).connect(sg).connect(ac.destination);ss.start();os=ac.createOscillator();os.type=F.he?'sawtooth':'sine';og=ac.createGain();og.gain.value=0;os.connect(og).connect(ac.destination);os.start()}catch{}
  const bruit=()=>{try{if(sg){const t=ac.currentTime,m=act&&!s.fin?1:0;sg.gain.setTargetAtTime(m*(.025+.07*s.n1+.05*Math.min(1,s.ias/90)+(s.sol&&s.gsol>3?.05:0)+(s.rev&&s.sol?.08:0)),t,.12);sf.frequency.setTargetAtTime(220+700*s.n1,t,.15);og.gain.setTargetAtTime(m*(F.he?.018:.006)*s.n1,t,.1);os.frequency.setTargetAtTime(F.he?70+45*s.n1:300+1900*s.n1,t,.2)}}catch{}};
  const bip=(f,d=.18,n=1)=>{if(so())try{for(let i=0;i<n;i++){const o=ac.createOscillator(),k=ac.createGain(),t=ac.currentTime+i*d*1.25;o.frequency.value=f;o.type='square';k.gain.setValueAtTime(.035,t);k.gain.setTargetAtTime(0,t+d*.8,.02);o.connect(k).connect(ac.destination);o.start(t);o.stop(t+d*1.3)}}catch{}};
  const dire=x=>{if(so())try{const u=new SpeechSynthesisUtterance(String(x));u.lang='en-US';u.rate=1.15;u.volume=.9;speechSynthesis.speak(u)}catch{}},annonce=(x,d=1)=>{dit=x;ditT=d;dire(MOTS[x]||String(x).toLowerCase())},alerte=(x,d=1.6)=>{if(alrt===x&&alT>.2)return;alrt=x;alT=d;dire(x.toLowerCase())};
  // commandes
  const cl={},prise=(e,f,fin)=>{e.addEventListener('pointerdown',v=>{v.preventDefault();try{e.setPointerCapture(v.pointerId)}catch{}f(v,1)});e.addEventListener('pointermove',v=>{if(v.buttons||v.pressure>0)f(v,0)});for(const k of['pointerup','pointercancel','lostpointercapture'])e.addEventListener(k,()=>fin?.());e.addEventListener('contextmenu',v=>v.preventDefault())};
  const ma=q('.v3-manche'),mb=ma.querySelector('b'),expo=v=>Math.sign(v)*Math.abs(v)**1.45,poser=(x,y)=>{s.sr=expo(x);s.sp=expo(y);mb.style.transform=`translate(${x*36}px,${y*36}px)`;if((Math.abs(x)>.35||Math.abs(y)>.35)&&s.ap_){s.ap_=0;bip(520,.12,3)}};let tenu=0;
  prise(ma,v=>{const r=ma.getBoundingClientRect(),d=r.width*.42;tenu=1;poser(borne((v.clientX-r.left-r.width/2)/d,-1,1),borne((v.clientY-r.top-r.height/2)/d,-1,1))},()=>{tenu=0;poser(0,0)});
  const gz=q('.v3-gaz'),gb=gz.querySelector('b');prise(gz,v=>{const r=gz.getBoundingClientRect(),y=borne((v.clientY-r.top)/r.height,0,1);if(y<.8){s.rev=0;s.lev=borne((.74-y)/.68,0,1);if(s.lev>.05&&s.at&&!s.sol&&V.as>0)s.at=0;if(s.at)s.at=0}else if(s.sol&&!s.dec){s.lev=0;s.at=0;s.rev=borne((y-.8)/.14,0,1)}else{s.lev=0;s.at=0}});
  const AC={vm:()=>{s.vol=Math.max(0,Math.round(s.vol)-1);bip(300,.05)},vp:()=>{const n=Math.min(s.n,Math.round(s.vol)+1);if(s.ias>vfe(F,n)+2){alerte('OVERSPEED');aide(TR(1912),2.5);return}s.vol=n;bip(300,.05)},tr:()=>{if(s.sol)return;if(s.ias>vtrain(F)&&!s.tr){alerte('OVERSPEED');return}s.tr=s.tr?0:1;bip(200,.1)},
    ab:()=>{if(s.ab){s.ab=0;s.arm=1}else if(s.sol||s.h<12){s.arm=s.arm?0:1}else{s.ab=1}},ap:()=>{if(s.sol)return;if(!s.ap_&&s.h<61&&!s.dec)return alerte('AP OFF');s.ap_=s.ap_?0:1;if(!s.ap_)bip(520,.12,3);else if(Math.abs(ecarts(s).l)>6&&!s.dec)s.ap_=0},at:()=>{if(s.sol)return;s.at=s.at?0:1;bip(420,.08)},to:()=>{s.lev=1;s.at=0;s.rev=0;if(!s.sol){s.ap_=0;s.gH=null;aide(TR(1913),3)}}};
  for(const b of el.querySelectorAll('[data-b]')){const k=b.dataset.b;if(k==='br')prise(b,()=>{s.brk=1;b.classList.add('on')},()=>{s.brk=0;b.classList.remove('on')});else if(k==='pg'||k==='pd')prise(b,()=>{cl[k]=1;b.classList.add('on')},()=>{cl[k]=0;b.classList.remove('on')});else b.addEventListener('click',()=>{AC[k]();if(k==='ab'||k==='at')bip(360,.04)})}
  const TC={ArrowLeft:1,ArrowRight:1,ArrowUp:1,ArrowDown:1},kd=e=>{const d=e.type==='keydown';if(e.key==='Escape')return d&&quitter();if(TC[e.key]){cl[e.key]=d;if(!tenu)poser((cl.ArrowRight?1:0)-(cl.ArrowLeft?1:0),(cl.ArrowDown?.8:0)-(cl.ArrowUp?.8:0))}else if(e.key==='PageUp'&&d){s.at=0;s.rev=0;s.lev=Math.min(1,s.lev+.04)}else if(e.key==='PageDown'&&d){s.at=0;if(s.lev<=0&&s.sol)s.rev=1;s.lev=Math.max(0,s.lev-.04)}else if(e.key===' ')s.brk=d?1:0;else if(d&&!e.repeat){const k={g:'tr',f:'vp',d:'vm',a:'ap',t:'at',s:'ab',r:'to'}[e.key];if(k)AC[k]();else return}else return;e.preventDefault()};
  addEventListener('keydown',kd);addEventListener('keyup',kd);const vis=()=>{prec=0;if(document.hidden)try{sg?.gain.setTargetAtTime(0,ac.currentTime,.05);og?.gain.setTargetAtTime(0,ac.currentTime,.05);speechSynthesis.cancel()}catch{}};document.addEventListener('visibilitychange',vis);
  function fermer(){act=0;cancelAnimationFrame(raf);bruit();try{ss?.stop(ac.currentTime+.4);os?.stop(ac.currentTime+.4)}catch{}removeEventListener('keydown',kd);removeEventListener('keyup',kd);removeEventListener('resize',taille);document.removeEventListener('visibilitychange',vis);sc.fin();el.remove()}
  function quitter(){fermer();fini(null)}q('#v3-x').onclick=quitter;
  let aT=0,aM='';const aide=(m,d=1)=>{if(m!==aM){aM=m;q('#v3-aide').textContent=m}aT=d};
  const nt=(t,x,y,c='#fff',z=12,al='left',gr=600)=>{g.fillStyle=c;g.font=`${gr} ${z}px Figtree,Arial,sans-serif`;g.textAlign=al;g.fillText(t,x,y)};
  const CY='#4fd8ff',VE='#3ddc84',AM='#ffb648',MA='#ff7df0',RO='#ff5a48';
  function pfd(X,Y,w,h){ // écran de vol principal
    g.save();g.beginPath();g.rect(X,Y,w,h);g.clip();g.fillStyle='#05080c';g.fillRect(X,Y,w,h);const hb=Math.max(15,h*.08),hc=h-hb*2-12,aw=w*.56,ax=X+w*.2,ay=Y+hb,cx=ax+aw/2,cy=ay+hc/2,pd=hc/34;
    // horizon
    g.save();g.beginPath();if(g.roundRect)g.roundRect(ax,ay,aw,hc,Math.max(0,Math.min(14,aw*.1)));else g.rect(ax,ay,aw,hc);g.clip();g.translate(cx,cy);g.rotate(-s.ph*RD);const py=s.th*pd;g.fillStyle='#1f8fd6';g.fillRect(-w,-h*3+py,w*2,h*3);g.fillStyle='#7a4a1f';g.fillRect(-w,py,w*2,h*3);g.strokeStyle='#fff';g.lineWidth=1.4;g.beginPath();g.moveTo(-w,py);g.lineTo(w,py);for(let a=-30;a<=30;a+=2.5)if(a){const l=a%10===0?aw*.17:a%5===0?aw*.09:aw*.045,yy=py-a*pd;if(Math.abs(yy)<hc*.4){g.moveTo(-l,yy);g.lineTo(l,yy)}}g.stroke();for(let a=-20;a<=20;a+=10)if(a){const yy=py-a*pd;if(Math.abs(yy)<hc*.36){nt(Math.abs(a),-aw*.2,yy+4,'#fff',10,'right');nt(Math.abs(a),aw*.2,yy+4,'#fff',10)}}
    g.restore();
    // arc d'inclinaison
    g.save();g.translate(cx,cy);g.strokeStyle='#fff';g.lineWidth=1.3;const ra=hc*.43;g.beginPath();for(const a of[-45,-30,-20,-10,0,10,20,30,45]){const r=(a-90)*RD;g.moveTo(Math.cos(r)*ra,Math.sin(r)*ra);g.lineTo(Math.cos(r)*(ra+(a%30?4:8)),Math.sin(r)*(ra+(a%30?4:8)))}g.stroke();g.rotate(-s.ph*RD);g.fillStyle=Math.abs(s.ph)>32?AM:'#ffe14d';g.beginPath();g.moveTo(0,-ra+1);g.lineTo(-5,-ra+9);g.lineTo(5,-ra+9);g.fill();g.restore();
    // barres de tendance du directeur de vol
    if(!s.sol&&V.as<2||s.ap_){const[p_,r_]=s.fd||[0,0];g.strokeStyle=VE;g.lineWidth=2.4;const fx=cx+borne(r_,-1,1)*aw*.2,fy=cy-borne(p_,-1,1)*hc*.16;g.beginPath();g.moveTo(fx,cy-hc*.17);g.lineTo(fx,cy+hc*.17);g.moveTo(cx-aw*.24,fy);g.lineTo(cx+aw*.24,fy);g.stroke()}
    g.fillStyle='#000';g.strokeStyle='#ffe14d';g.lineWidth=1.6;for(const k of[-1,1]){g.beginPath();g.moveTo(cx+k*aw*.14,cy);g.lineTo(cx+k*aw*.34,cy);g.lineTo(cx+k*aw*.34,cy+4);g.lineTo(cx+k*aw*.18,cy+4);g.lineTo(cx+k*aw*.18,cy+10);g.lineTo(cx+k*aw*.14,cy+10);g.closePath();g.fill();g.stroke()}g.fillRect(cx-3,cy-3,6,6);g.strokeRect(cx-3,cy-3,6,6);
    if(s.h<762&&!s.sol)nt(Math.round(s.h/FT/(s.h>15?10:1))*(s.h>15?10:1),cx,ay+hc-7,s.h<61?AM:VE,Math.max(13,hc*.1),'center',700);
    // ruban de vitesse
    const k=s.ias/KT,vx=X+2,vw=w*.17,ec=hc/70;g.fillStyle='#39424d';g.fillRect(vx,ay,vw,hc);g.save();g.beginPath();g.rect(vx,ay,vw+12,hc);g.clip();g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();for(let v=Math.max(0,Math.ceil((k-38)/10)*10);v<k+38;v+=10){const y=cy-(v-k)*ec;g.moveTo(vx+vw-5,y);g.lineTo(vx+vw,y);if(v%20===0)nt(v,vx+vw-7,y+4,'#fff',Math.min(12,vw*.33),'right')}g.stroke();
    const vs=vsol(F,s.m,Math.round(s.volR))/KT,bar=(a,b,c)=>{g.fillStyle=c;g.fillRect(vx+vw,cy-(b-k)*ec,4,(b-a)*ec)};if(!s.sol||s.dec&&k>60){bar(0,vs,RO);bar(vs,vs*1.13,AM)}const vf=Math.min(vfe(F,Math.round(s.vol)),s.tr?vtrain(F)*1.1:999)/KT;if(vf<k+40)bar(vf,vf+80,RO);
    const rep_=(v,c,t)=>{const y=borne(cy-(v/KT-k)*ec,ay+5,ay+hc-5);g.fillStyle=c;g.beginPath();g.moveTo(vx+vw,y);g.lineTo(vx+vw+8,y-5);g.lineTo(vx+vw+8,y+5);g.fill();if(t)nt(t,vx+vw+10,y+4,c,10)};if(s.dec){rep_(s.v1,CY,'1');rep_(s.vrot,CY,'R');rep_(s.v2,MA,'2')}else if(!s.sol)rep_(vCible(F,s.m,Math.round(s.vol),s.va),MA);g.restore();
    g.fillStyle='#000';g.strokeStyle='#ffe14d';g.lineWidth=1.2;g.fillRect(vx,cy-9,vw,18);g.strokeRect(vx,cy-9,vw,18);nt(Math.round(k),vx+vw-4,cy+5,s.dcr||!s.sol&&k<vs*1.1?RO:'#fff',Math.min(15,vw*.4),'right',700);
    // ruban d'altitude
    const al=(s.z+s.ap.al)/FT,zx=ax+aw+w*.035,zw=w*.145,ez=hc/900;g.fillStyle='#39424d';g.fillRect(zx,ay,zw,hc);g.save();g.beginPath();g.rect(zx,ay,zw,hc);g.clip();g.strokeStyle='#fff';g.beginPath();for(let v=Math.ceil((al-470)/100)*100;v<al+470;v+=100){const y=cy-(v-al)*ez;g.moveTo(zx,y);g.lineTo(zx+4,y);if(v%200===0)nt(v,zx+zw-2,y+4,'#fff',Math.min(11,zw*.3),'right')}g.stroke();const ys=cy-(s.ap.al/FT-al)*ez;g.fillStyle='#7a4a1f';g.fillRect(zx,ys,zw,hc);g.restore();g.fillStyle='#000';g.fillRect(zx-2,cy-9,zw+4,18);g.strokeStyle='#ffe14d';g.strokeRect(zx-2,cy-9,zw+4,18);nt(Math.round(al/10)*10,zx+zw,cy+5,VE,Math.min(13,zw*.34),'right',700);
    // vitesse verticale
    const vz=s.vz/FT*60,wx=zx+zw+4,yv=cy-Math.sign(vz)*Math.min(1,Math.sqrt(Math.abs(vz)/2600))*hc*.44;g.strokeStyle=vz<-1200&&s.h<305?RO:VE;g.lineWidth=2;g.beginPath();g.moveTo(X+w-1,cy);g.lineTo(wx+2,yv);g.stroke();if(Math.abs(vz)>180&&!s.sol)nt(Math.round(Math.abs(vz)/100),wx+2,yv+(vz<0?11:-4),VE,10);
    // écarts d'axe et de pente (ILS)
    if(!s.dec){const E=s.E||{g:0,l:0},lo=(u,v,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(u,v-5);g.lineTo(u+5,v);g.lineTo(u,v+5);g.lineTo(u-5,v);g.fill()};g.strokeStyle='#fff';g.lineWidth=1;const gx=ax+aw+w*.016,ly=ay+hc+6;for(const i of[-2,-1,1,2]){g.beginPath();g.arc(gx,cy+i*hc*.15,2,0,7);g.stroke();g.beginPath();g.arc(cx+i*aw*.19,ly,2,0,7);g.stroke()}g.beginPath();g.moveTo(gx-5,cy);g.lineTo(gx+5,cy);g.moveTo(cx,ly-5);g.lineTo(cx,ly+5);g.strokeStyle='#ffe14d';g.stroke();if(!s.sol){lo(gx,cy+borne(E.g,-2.4,2.4)*hc*.15,MA);lo(cx-borne(E.l,-2.4,2.4)*aw*.19,ly,MA)}}
    // modes actifs
    const z=Math.min(11,hb*.72),y0=Y+hb*.72,md=s.ap_?(s.dec?'CLB':s.gsc?'G/S':'ALT'):'',ml=s.ap_||s.loc&&!s.sol?'LOC':'';nt(s.at?'SPEED':s.lev>.96?'TOGA':'MAN THR',X+4,y0,s.at?VE:'#fff',z);nt(md||(s.dec?'SRS':''),X+w*.4,y0,VE,z,'center');nt(ml,X+w*.56,y0,VE,z,'center');nt((s.ap_?'AP1 ':'')+(s.at?'A/THR':''),X+w-3,y0,'#fff',z,'right');
    // cap
    const yh=Y+h-hb*.15,ps=s.ps;g.save();g.beginPath();g.rect(X+w*.2,Y+h-hb,w*.56,hb);g.clip();for(let a=Math.ceil((ps-25)/5)*5;a<ps+25;a+=5){const u=cx+(a-ps)*aw/50,n=(a+360)%360;if(n%10===0)nt(String(n/10).padStart(2,'0'),u,yh,'#fff',10,'center')}g.fillStyle='#ffe14d';g.fillRect(cx-.8,Y+h-hb,1.6,5);const ub=cx+ang(s.b.h-ps)*aw/50;g.fillStyle=MA;g.fillRect(ub-1,Y+h-hb,2,hb);g.restore();
    g.restore();
  }
  function nd(X,Y,w,h){ // navigation, moteurs, volets et train
    g.save();g.beginPath();g.rect(X,Y,w,h);g.clip();g.fillStyle='#05080c';g.fillRect(X,Y,w,h);const hn=h*.5,cx=X+w/2,cy=Y+hn*.86,R=posPiste(s),D=Math.max(.8,Math.hypot(Math.min(0,R.a),R.t)/1852),pl=D<1.6?2:D<4?5:D<9?10:20,ec=hn*.72/(pl*1852);
    g.strokeStyle='#ffffff66';g.lineWidth=1;g.beginPath();g.arc(cx,cy,hn*.72,Math.PI*1.12,Math.PI*1.88);g.stroke();g.setLineDash([3,4]);g.beginPath();g.arc(cx,cy,hn*.36,Math.PI,Math.PI*2);g.stroke();g.setLineDash([]);
    g.save();g.beginPath();g.rect(X,Y,w,hn);g.clip();const pt=(a,t)=>{const x=s.b.x+s.b.s*(a+s.b.d)+s.b.c*t-s.x,y=s.b.y+s.b.c*(a+s.b.d)-s.b.s*t-s.y,c=Math.cos(s.ps*RD),n=Math.sin(s.ps*RD);return[cx+(x*c-y*n)*ec,cy-(x*n+y*c)*ec]};g.strokeStyle=VE;g.lineWidth=1.3;g.setLineDash([5,4]);g.beginPath();g.moveTo(...pt(-37e3,0));g.lineTo(...pt(0,0));g.stroke();g.setLineDash([]);g.strokeStyle='#fff';g.lineWidth=3.5;g.beginPath();g.moveTo(...pt(0,0));g.lineTo(...pt(s.b.L,0));g.stroke();g.restore();g.strokeStyle='#ffe14d';g.lineWidth=2;g.beginPath();g.moveTo(cx,cy-7);g.lineTo(cx,cy+6);g.moveTo(cx-7,cy);g.lineTo(cx+7,cy);g.stroke();
    const z=Math.max(10,Math.min(12,w*.085));nt(s.ap.c+' '+(s.b.n||''),X+4,Y+z+2,'#fff',z);nt((s.dec?0:Math.max(0,-R.a/1852)).toFixed(1)+' NM',X+w-4,Y+z+2,CY,z,'right');nt(Math.round(s.w[1])+'°/'+Math.round(s.w[0]/KT),X+4,Y+z*2+4,VE,z);nt('GS '+Math.round(s.gsol/KT),X+w-4,Y+z*2+4,'#fff',z,'right');
    // moteurs
    const y=Y+hn+4,he=h-hn-4,r=Math.min(w*.17,he*.24),nb=Math.min(4,F.nm),pas=w/(nb+.15);g.strokeStyle='#ffffff33';g.lineWidth=1;g.beginPath();g.moveTo(X,Y+hn);g.lineTo(X+w,Y+hn);g.stroke();for(let i=0;i<nb;i++){const u=X+pas*(i+.57),v=y+r+4,mort=s.pan&&i===nb-1,n=mort?.08:s.n1,rr=Math.min(r,pas*.42),an=a=>(Math.PI*.9+a*Math.PI*1.15);g.strokeStyle='#fff';g.lineWidth=1.2;g.beginPath();g.arc(u,v,rr,an(0),an(.92));g.stroke();g.strokeStyle=RO;g.lineWidth=2.5;g.beginPath();g.arc(u,v,rr,an(.95),an(1));g.stroke();g.strokeStyle=mort?AM:VE;g.lineWidth=2;g.beginPath();g.moveTo(u,v);g.lineTo(u+Math.cos(an(n))*rr,v+Math.sin(an(n))*rr);g.stroke();nt((n*100).toFixed(nb>2?0:1),u+rr*.95,v+rr*.55,mort?AM:VE,Math.min(12,rr*.62),'right');if(s.rev&&s.sol&&s.n1>.3&&F.inv)nt('REV',u,v-2,VE,9,'center')}
    nt(F.he?(F.piston?'PWR':'TRQ'):'N1',X+w-3,y+10,CY,9,'right');
    const yb=Y+h-5,yg=yb-z-6;nt('FLAPS',X+4,yg,'#fff',z-1);nt(F.V[Math.round(s.vol)],X+w*.54,yg,Math.abs(s.vol-s.volR)>.05?CY:VE,z+1,'center',700);for(let i=0;i<3;i++){const u=X+w*.74+i*w*.085,c=s.trR>.98?VE:s.trR<.02?'#ffffff44':RO;g.strokeStyle=c;g.lineWidth=1.8;g.beginPath();g.moveTo(u-4,yg-8);g.lineTo(u+4,yg-8);g.lineTo(u,yg);g.closePath();g.stroke()}
    nt(s.abR>.3?'SPLR OUT':s.arm?'SPLR ARM':'',X+4,yb,s.abR>.3?AM:CY,z-1);nt(['A/BRK OFF','A/BRK LO','A/BRK MED','A/BRK MAX'][s.fa],X+w-4,yb,s.sol&&s.frR>1?VE:CY,z-1,'right');g.restore();
  }
  function cadre(){ // montants du pare-brise, casquette, pluie, tête haute
    const y=Hv;if(V.mouille&&!V.glace||V.glace){g.strokeStyle=V.glace?'#ffffffaa':'#dfeaf350';g.lineWidth=V.glace?2:1;const v=Math.min(1,s.ias/60),cx=W/2,cy=y*.45;g.beginPath();for(let i=0;i<60;i++){const a=Math.sin(i*91.7)*43758.5,k=a-Math.floor(a),an=i*2.399,p=((k+s.t*(.9+v))%1)**2,r=p*W*.8,l=(6+p*36*v);g.moveTo(cx+Math.cos(an)*r,cy+Math.sin(an)*r);g.lineTo(cx+Math.cos(an)*(r+l),cy+Math.sin(an)*(r+l)+2)}g.stroke()}
    const n=V.ciel==='nuit',c1=n?'#0b0f14':'#23292f',c2=n?'#05070a':'#14181c',gr=g.createLinearGradient(0,y*.84,0,y);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;if(!pay){g.beginPath();g.moveTo(0,y*.9);g.quadraticCurveTo(W*.5,y*.845,W,y*.9);g.lineTo(W,y+1);g.lineTo(0,y+1);g.fill();g.beginPath();g.moveTo(0,0);g.lineTo(W*.045,0);g.lineTo(0,y*.55);g.fill();g.beginPath();g.moveTo(W,0);g.lineTo(W*.955,0);g.lineTo(W,y*.55);g.fill()}
    else{g.beginPath();g.moveTo(0,H*.74);g.quadraticCurveTo(W*.5,H*.6,W,H*.74);g.lineTo(W,H);g.lineTo(0,H);g.fill()}
  }
  function coach(){
    if(aT>0)return;const E=s.E,[p_,r_]=s.fd,ft=s.h/FT;let m='';const d=-s.a/1852*17500/Math.max(7500,Math.min(17500,s.tas*205));
    if(s.dec){if(s.sol)m=s.lev<.9?TR(1914):Math.abs(s.tv)>4?(s.tv>0?TR(1915):TR(1916)):s.ias<s.vrot-2?TR(1917):TR(1918);else m=s.tr&&s.h>12?TR(1919):s.th<(F.c?12:6)?TR(1920):s.th>(F.c?25:17)?TR(1921):TR(1922)}
    else if(s.sol)m=s.gsol<35?(s.brk||s.fa?TR(1923):TR(1924)):!s.rev&&F.inv?TR(1925):Math.abs(s.tv)>6?(s.tv>0?TR(1915):TR(1916)):TR(1917);
    else if(s.dcr||s.pv<1)m=TR(1926);
    else if(s.pan&&s.t-s.pT<5)m=TR(1927);
    else if(!s.ap_&&ft<s.fl){m=s.lev>.12&&!s.at?TR(1928):TR(1929)}
    else if(V.ph==='app'&&!s.tr&&d<6.8)m=TR(1930);
    else if(V.ph==='app'&&s.vol<(d<5.4?s.n:d<6.6?s.n-1:d<7.8?Math.min(2,s.n):1)&&s.ias<vfe(F,Math.round(s.vol)+1))m=TR(1931);
    else if(s.ap_)m=s.h<135?TR(1932):s.gsc?TR(1933):TR(1934);
    else if(!s.at&&s.ias<s.vc2-3.2)m=TR(1815);else if(!s.at&&s.ias>s.vc2+6)m=TR(1818);
    else m=r_>.3?TR(1935):r_<-.3?TR(1936):p_>.28?TR(1937):p_<-.28?TR(1938):TR(1827);
    if(m!==aM&&s.t>(s.mt||0)){s.mt=s.t+.9;aide(m,0)}
  }
  function surveiller(dt){ // annonces et alarmes, comme à bord
    const ft=s.h/FT,pf=s.pf??ft;for(const e of s.ev.splice(0)){if(e==='#nez')continue;if(e==='STABLE')annonce('STABLE',1.4);else{alerte(e,2.5);if(e==='ENGINE FAILURE'){s.pT=s.t;bip(800,.22,4)}}}
    if(!s.sol){if(!s.dec)for(const c of[1000,500,100,50,40,30,20,10])if(ft<c&&pf>=c)annonce(c,.8);if(s.ap_&&s.h<61&&!s.dec){s.ap_=0;s.gH=s.gam;bip(520,.12,3);annonce('MINIMUMS',1.2)}
      if(s.dcr){alerte('STALL');navigator.vibrate?.(40)}else if(!s.dec&&s.h<750&&-s.vz>Math.max(5.6,5+s.h*.017)*(F.c?1.3:1)){alerte(-s.vz>Math.max(8,7+s.h*.024)?'PULL UP':'SINK RATE')}else if(Math.abs(s.ph)>35)alerte('BANK ANGLE');else if(!s.dec&&s.h<152&&s.h>9&&s.trR<.9)alerte('TOO LOW GEAR');else if(!s.dec&&s.h<75&&s.h>9&&s.vol<s.n-1)alerte('TOO LOW FLAPS');else if(!s.dec&&s.h<300&&s.h>45&&s.E.g<-1.4)alerte('GLIDESLOPE');else if(s.ra!=null&&s.ra<s.h-60&&s.ra<110&&s.a<-4e3)alerte('TERRAIN');
      if(!s.dec&&ft<22&&s.lev>.15&&!s.at&&s.t>(s.rt||0)){s.rt=s.t+1.3;annonce('RETARD',.8)}
      if(s.dec&&!s.pc&&ft>20&&s.vz>1){s.pc=1;annonce('POSITIVE CLIMB',1.2)}}
    else if(s.dec){if(!s.a1&&s.ias>=s.v1){s.a1=1;annonce('V1',.8)}if(!s.a2&&s.ias>=s.vrot){s.a2=1;annonce('ROTATE',1)}if(!s.a0&&s.ias>=51.4&&s.vrot>58){s.a0=1;annonce('100 KNOTS',.9)}}
    else{if(!s.a3&&s.abR>.9){s.a3=1;annonce('SPOILERS',.8)}if(!s.a4&&s.rev&&F.inv&&s.n1>.35){s.a4=1;annonce('REVERSE GREEN',.9)}if(!s.a5&&s.gsol<36&&s.a3){s.a5=1;annonce('70',.9)}}
    s.pf=ft;
  }
  function dessin(){
    const k=dp;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);cadre();
    if(!pay){const y=Hv+2,h=Math.round(H*.245),w=Math.round(W*.64);g.fillStyle='#1a1f25';g.fillRect(0,Hv,W,H-Hv);pfd(3,y,w-5,h);nd(w+1,y,W-w-4,h)}else{const h=Math.min(H*.42,230),w=Math.min(W*.3,h*1.25),x=W/2-w*.82,y=H-h-4;pfd(x,y,w,h);nd(x+w+4,y,w*.62,h)}
    if(ditT>0){g.globalAlpha=Math.min(1,ditT*3);g.shadowColor='#000a';g.shadowBlur=10;nt(dit,W/2,Hv*.34,'#fff',String(dit).length>5?24:46,'center',700);g.shadowBlur=0;g.globalAlpha=1}
    if(alT>0&&Math.floor(alT*5)%2===0||alT>1.3){const r=/PULL|STALL|TERRAIN|FAILURE|GEAR/.test(alrt);g.font='700 19px Figtree,Arial,sans-serif';const w=g.measureText(alrt).width+22;g.fillStyle=r?'#c3261a':'#b87400';g.fillRect(W/2-w/2,Hv*.42,w,29);nt(alrt,W/2,Hv*.42+21,'#fff',19,'center',700)}
    const st=(b,c,t)=>{if(aff[b]!==c+t){aff[b]=c+t;const e=bt(b);e.className=c;if(t)e.textContent=t}};st('tr',s.trR>.02&&s.trR<.98?'am':s.tr?'ve':'','');st('ab',s.abR>.3?'am':s.arm?'ve':'','');st('ap',s.ap_?'ve':'','');st('at',s.at?'ve':'','');st('to',s.lev>.97?'ve':'','');
    gb.style.top=(s.rev?.8+.12*s.rev:.74-.68*s.lev)*100+'%';
  }
  function image(t){
    if(!act)return;raf=requestAnimationFrame(image);if(document.hidden||W<50)return;const dt=prec?Math.min(.06,(t-prec)/1e3):0;if(prec)ms.push(t-prec);prec=t;
    if(ms.length>45){ms.sort((a,b)=>a-b);const m=ms[22];ms=[];if(m>30&&qual>.45){qual*=.8;taille()}}
    if(V.as===2)s.pal+=borne((cl.pd?1:0)-(cl.pg?1:0)-s.pal,-dt*3,dt*3);if(V.as===0&&s.sol&&!s.dec&&s.td&&s.t-s.ta>1.5&&!s.rev&&F.inv&&s.gsol>35&&s.lev<.05)s.rev=.6;if(V.as===0&&s.rev&&s.gsol<31)s.rev=0;
    const av=s.sol;let r=s.fin?0:dt;while(r>1e-5&&!s.fin){const p=Math.min(r,1/120);pasC(s,p);r-=p}aT-=dt;ditT-=dt;alT-=dt;
    s.h??=s.z;s.a??=0;s.E=ecarts(s);s.fd=automate({...s},posPiste(s),s.h,s.gam||0);s.vc2=vCible(F,s.m,Math.round(s.vol),s.va);s.fl=Math.max(F.petit?16:24,-s.vz*(A.L>60?3.3:2.8)/FT);
    if(!av&&s.sol){navigator.vibrate?.(Math.min(110,(s.td?.fpm||120)/5));try{if(so())son('vol')}catch{}}
    surveiller(dt);coach();
    const ps=s.ps*RD,th=s.th*RD,f=[Math.sin(ps)*Math.cos(th),Math.cos(ps)*Math.cos(th),Math.sin(th)],cf=Math.cos(s.ph*RD),sf=Math.sin(s.ph*RD),r0=[Math.cos(ps),-Math.sin(ps),0],u0=[-Math.sin(ps)*Math.sin(th),-Math.cos(ps)*Math.sin(th),Math.cos(th)],ri=r0.map((v,i)=>v*cf-u0[i]*sf),up=u0.map((v,i)=>v*cf+r0[i]*sf);
    sec=s.sol&&s.gsol>2?Math.sin(s.t*37)*.012*Math.min(1,s.gsol/40)*(s.b.p.s==='a'||s.b.p.s==='c'?1:4):0;const av_=A.L*.4,o=[s.x+f[0]*av_+up[0]*F.oeil,s.y+f[1]*av_+up[1]*F.oeil,s.z+f[2]*av_+up[2]*F.oeil+sec];
    sc.rendu(o,f,ri,up,cg.width,cg.height,s.t,pay?.22:.1,pay?36:44);dessin();if((tv+=dt)>.1){tv=0;bruit()}
    if(s.fin&&!res){res=noteC(s);bruit();if(!['pose','envol','remise','stop'].includes(s.fin)){navigator.vibrate?.(250);bip(140,.4)}setTimeout(()=>{if(act){fermer();fini(s,res)}},s.fin==='pose'||s.fin==='envol'?900:1300)}
  }
  window.__vol=s;raf=requestAnimationFrame(image);
}
