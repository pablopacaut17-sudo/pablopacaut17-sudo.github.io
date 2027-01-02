// Le temps qu'il fait vraiment à l'aéroport, d'après l'institut météorologique norvégien (MET Norway, licence CC BY 4.0). Gardé jusqu'à l'heure d'expiration donnée par le service.
const Meteo=(()=>{
  const M=new Map();
  function soleil(la,lo,d=new Date()){ // hauteur du soleil, en degrés
    const j=d/864e5+2440587.5-2451545,g=(357.529+.98560028*j)*RD,q=280.459+.98564736*j,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*RD,e=23.439*RD,de=Math.asin(Math.sin(e)*Math.sin(L)),ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L))/RD,h=(280.46062+360.98564737*j+lo-ra)*RD;return Math.asin(Math.sin(la*RD)*Math.sin(de)+Math.cos(la*RD)*Math.cos(de)*Math.cos(h))/RD;
  }
  async function lire(c){
    const m=M.get(c);if(m&&m.fin>Date.now())return m;const v=VILLES[c],ab=new AbortController(),t=setTimeout(()=>ab.abort(),8e3);
    try{const r=await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${(+v[1]).toFixed(2)}&lon=${(+v[2]).toFixed(2)}&altitude=${Math.max(0,Math.round(v[7]?.alt||0))}`,{signal:ab.signal});if(!r.ok)throw Error('météo '+r.status);const j=await r.json(),S=j.properties.timeseries,n=Date.now();let k=S[0];for(const x of S)if(Date.parse(x.time)<=n+18e5)k=x;else break;
      const i=k.data.instant.details,p=k.data.next_1_hours||k.data.next_6_hours||{},e=Date.parse(r.headers.get('expires')||''),o={c,tp:+i.air_temperature,dir:Math.round(+i.wind_from_direction)||0,kt:Math.round(+i.wind_speed*1.94384),nu:+i.cloud_area_fraction||0,hu:+i.relative_humidity||0,pl:+(p.details?.precipitation_amount||0),sy:String(p.summary?.symbol_code||''),h:soleil(+v[1],+v[2]),fin:Math.max(n+6e5,Math.min(n+36e5,e||0))};M.set(c,o);return o}finally{clearTimeout(t)}
  }
  function vol(m){ // en conditions de vol : ciel, piste mouillée, visibilité, plafond, vent
    const nuit=m.h<-5,bas=m.h<7,hiver=m.tp<1.3,te=/thunder/.test(m.sy)?'orage':/fog/.test(m.sy)?'brouillard':m.pl>.05||/rain|sleet|snow/.test(m.sy)?(/snow/.test(m.sy)||hiver?'neige':'pluie'):m.nu>82?'gris':nuit?'nuit':bas?(new Date().getUTCHours()+VILLES[m.c][2]/15+24)%24<12?'aube':'soir':'jour',T={...(TEMPS[te]||{ciel:te})};
    if(nuit)T.ciel='nuit';if(te==='pluie'&&m.pl>2)T.vis=5e3;return{te,...T,vent:[m.dir,Math.min(45,m.kt)],raf:Math.min(3,Math.max(.1,(m.kt-4)/13)),tp:Math.round(m.tp)};
  }
  return{lire,vol,soleil};
})();
