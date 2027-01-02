// Les imprévus du vol complet : une situation, deux réponses, et l'explication. Les bonnes réponses suivent les vraies règles.
const Imprevus=[
  {p:'cr',a:()=>1,q:TR(2343),o:TR(2344),n:TR(2345),r:TR(2346),s:1},
  {p:'cr de',a:F=>F.A.y>=1990&&!F.petit,q:TR(2347),o:TR(2348),n:TR(2349),r:TR(2350)},
  {p:'cr',a:(F,m)=>m.fl>=300,q:TR(2351),o:TR(2352),n:TR(2353),r:TR(2354)},
  {p:'mo de',a:()=>1,q:TR(2355),o:TR(2356),n:TR(2357),r:TR(2358)},
  {p:'cr mo',a:F=>F.nm>1,q:TR(2359),o:TR(2360),n:TR(2361),r:TR(2362)},
  {p:'cr',a:()=>1,q:TR(2363),o:TR(2364),n:TR(2365),r:TR(2366)},
  {p:'cr mo de',a:()=>1,q:TR(2367),o:TR(2368),n:TR(2369),r:TR(2370)},
  {p:'cr',a:F=>!F.piston,q:TR(2371),o:TR(2372),n:TR(2373),r:TR(2374)}
];
const Imprevu={
  // un imprévu en croisière à chaque vol, et parfois un autre en montée ou en descente
  pret(s){const T=s.rte,m=s.mi;if(!T||!m||T.att||T.fini)return null;if(T.iv==null){T.iv=T.sens==='cr'||Math.random()<.45?.25+Math.random()*.35:9}if(T.f<T.iv)return null;T.iv=9;m.iv??=[];const L=Imprevus.map((e,i)=>i).filter(i=>!m.iv.some(v=>v[0]===i)&&Imprevus[i].p.includes(T.sens)&&Imprevus[i].a(s.F,m));return L.length?L[Math.floor(Math.random()*L.length)]:null},
  // le confort : inclinaison, secousses, toucher
  confort(s,dt){const m=s.mi;if(!m||s.sol||s.rte||dt<=0){s.cvz=null;return}m.cf??=100;if(s.cvz==null){s.cvz=s.vz;s.caz=0;return}const a=(s.vz-s.cvz)/dt;s.cvz=s.vz;s.caz+=(borne(a,-15,15)-s.caz)*Math.min(1,dt*3);const p=Math.max(0,Math.abs(s.caz)-2.2)*2.2+Math.max(0,Math.abs(s.ph)-31)*.35;m.cf=Math.max(0,m.cf-p*dt)},
  perdre(s,n){if(s.mi)s.mi.cf=Math.max(0,(s.mi.cf??100)-n)}
};
