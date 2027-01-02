// Les grands tours : de vrais aéroports à la suite, un avion qui peut faire chaque étape, et la progression gardée dans la partie.
const TOURS=[
  {id:'monde',n:TR(340),a:'Airbus A320neo',d:TR(2383),L:'CDG GVA INN FCO JTR IST DXB DEL KTM BKK SIN HKG HND ANC SFO MEX BOG MIA JFK KEF LHR CDG'},
  {id:'antilles',n:TR(2384),a:'De Havilland DHC-6 Twin Otter',d:TR(2385),L:'SJU STT EIS SXM SBH SAB SKB ANU PTP DOM FDF SLU SVD BGI GND'},
  {id:'andes',n:TR(2386),a:'Airbus A319',d:TR(2387),L:'BOG UIO LIM CUZ LPB AQP ARI CJC SCL MDZ BRC FTE USH'},
  {id:'nord',n:TR(2388),a:'De Havilland Dash 8-100',d:TR(2389),L:'TRF BGO FAE AES SVJ LKN TOS ALF LYR'},
  {id:'himalaya',n:TR(2390),a:'De Havilland DHC-6 Twin Otter',d:TR(2391),L:'PKR JMO KTM LUA BIR BDP PBH'},
  {id:'france',n:TR(2461),a:'ATR 72-600',d:TR(2462),L:'ORY LIL SXB LYS NCE BIA AJA MRS MPL TLS BIQ BOD NTE BES RNS ORY'},
  {id:'inde',n:TR(2463),a:'Airbus A320neo',d:TR(2464),L:'DEL JAI JDH UDR BOM GOI COK TRV MAA BLR HYD CCU VNS DEL'},
  {id:'afrique',n:TR(2465),a:'Boeing 737-800',d:TR(2466),L:'CAI LXR ASW KRT ADD NBO JRO ZNZ DAR LLW VFA JNB CPT'},
  {id:'pacifique',n:TR(2467),a:'ATR 42-600',d:TR(2468),L:'PPT MOZ HUH RFP BOB MAU RGI FAV XMH MKP PPT'}
].map(t=>({...t,L:t.L.split(' ')}));
const Tour={
  de:id=>TOURS.find(t=>t.id===id),av:t=>Object.keys(AVIONS).find(k=>AVIONS[k].nom===t.a),n:t=>t.L.length-1,
  km:t=>t.L.slice(1).reduce((a,c,i)=>a+dist(t.L[i],c),0),
  // le vol d'une étape : le temps change à chaque étape, mais reste le même si on recommence
  vol(S,t,i,ph,as){const h=k=>{const v=Math.sin((i+1)*12.9898+t.L.length*7.1+k*78.233)*43758.5453;return v-Math.floor(v)},froid=t.id==='nord',jour=t.id==='himalaya'||piste(t.L[i+1]).l<900,te=jour?['jour','jour','soir','gris'][Math.floor(h(1)*4)]:(froid?['jour','neige','gris','soir','nuit','jour','neige']:['jour','soir','jour','nuit','gris','pluie','jour','orage'])[Math.floor(h(1)*(froid?7:i<3?5:8))],ve=['calme','moyen','moyen','fort'][Math.floor(h(2)*(i<4?3:4))],o={t:this.av(t),c:t.L[i+1],o:t.L[i],r:null,e:0,te,ve,pn:0,as,g:1+Math.floor(h(3)*9e5),ph};
    let V;if(ph==='tout'){V=volLibre({...o,c:o.o});V.o={...o,o:V.c};V.mi=Route.mission(S,V);V.arr=volLibre({...V.o,ph:'app'});V.arr.tour={id:t.id,i}}else V=volLibre(o);V.tour={id:t.id,i};return V},
  gagner(S,V,n){const t=this.de(V.tour?.id),p=S.x.pi;if(!t||!p||n<50)return null;const T=p.tr??={},L=T[t.id]??=[],i=V.tour.i;if(i>L.length)return null;let e=0,fin=0;if(i===L.length){L.push(n);e=1;if(L.length===this.n(t)){fin=1;e+=15}}else if(n>L[i])L[i]=n;S.x.et+=e;S.x.nm+=e;return{t,i,e,fin}},
  // la carte : le fond est la vraie photo de la Terre, la route suit l'arc le plus court
  carte(t,k){const P=t.L.map(c=>[VILLES[c][2],VILLES[c][1]]),X=l=>(l+180)/360*4096,Y=l=>(90-l)/180*2048;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[o,a]of P){x0=Math.min(x0,X(o));x1=Math.max(x1,X(o));y0=Math.min(y0,Y(a));y1=Math.max(y1,Y(a))}
    let w=Math.max((x1-x0)*1.25,(y1-y0)*1.35*1.5,120),h=w/1.5;if(w>4096||t.id==='monde'){w=4096;h=1950}const cx=w===4096?2048:(x0+x1)/2,cy=w===4096?930:(y0+y1)/2,u=w/360,arc=(a,b)=>{const r=Math.PI/180,v=([o,l])=>[Math.cos(l*r)*Math.cos(o*r),Math.cos(l*r)*Math.sin(o*r),Math.sin(l*r)],p=v(a),q=v(b),d=Math.acos(Math.min(1,p[0]*q[0]+p[1]*q[1]+p[2]*q[2]))||1e-6;let s='',der=null;for(let i=0;i<=24;i++){const f=i/24,m=Math.sin((1-f)*d)/Math.sin(d),n=Math.sin(f*d)/Math.sin(d),z=[0,1,2].map(j=>p[j]*m+q[j]*n),o=Math.atan2(z[1],z[0])/r,l=Math.asin(Math.max(-1,Math.min(1,z[2])))/r;s+=(der==null||Math.abs(o-der)>180?'M':'L')+X(o).toFixed(1)+' '+Y(l).toFixed(1);der=o}return s};
    return`<svg viewBox="${cx-w/2} ${cy-h/2} ${w} ${h}" role="img" aria-label="${t.n}" style="display:block;width:100%;border-radius:12px;background:#0d2440"><image href="terre.jpg" width="4096" height="2048"/>${P.slice(1).map((p,i)=>`<path d="${arc(P[i],p)}" fill="none" stroke="${i<k?'#5dffa0':i===k?'#ffd21f':'#fff'}" stroke-opacity="${i<=k?1:.6}" stroke-width="${u*(i===k?3:2)}" ${i>k?`stroke-dasharray="${u*5} ${u*4}"`:''}/>`).join('')}${P.map((p,i)=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${u*(i===k+1?6:3.6)}" fill="${i<=k?'#5dffa0':i===k+1?'#ffd21f':'#fff'}" stroke="#0b1622" stroke-width="${u}"/>`).join('')}</svg>`}
};
