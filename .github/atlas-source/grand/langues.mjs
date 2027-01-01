// Langues par pays (Unicode CLDR 49) -> app/chiffres2/g-langues.dat
import fs from 'fs';import zlib from 'zlib';
const D='../../raw/ds/unicode-cldr/data/',csv=f=>{const [h,...r]=fs.readFileSync(f,'utf8').trim().split(/\r?\n/).map(l=>[...l.matchAll(/("([^"]|"")*"|[^,]*)(,|$)/g)].map(m=>m[1].replace(/^"|"$/g,'')));return r.map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]])))};
const C=new Set(Object.keys(JSON.parse(fs.readFileSync('../pays.json')).C)),i3={};for(const r of csv('../../raw/country-codes.csv'))i3[r['ISO3166-1-Alpha-2']]=r['ISO3166-1-Alpha-3'];i3.XK='XKX';
const N=new Intl.DisplayNames('fr',{type:'language'}),fix={zh:'Chinois (mandarin et écriture commune)',yue:'Cantonais',lah:'Lahnda (pendjabi occidental)',fil:'Filipino (tagalog)'},L={};let n=0;
// une variante d'écriture (pa-Arab) est une ligne à part dans CLDR : on l'additionne à sa langue
for(const r of csv(D+'territory-languages.csv')){const i=i3[r.territory_code];if(!i||!C.has(i))continue;const k=r.language.split('-')[0],v=Math.round(+r.speakers_estimate||0),p=+r.population_percent||0;if(['ia','tlh','vo','eo','la'].includes(k))continue;const o={official:2,de_facto_official:2,official_regional:1}[r.official_status]||0;L[k]??={};const q=L[k][i];if(!q)L[k][i]=[p,v,o];else L[k][i]=[Math.min(100,+(Math.max(q[0],p)).toPrecision(4)),Math.max(q[1],v),Math.max(q[2],o)];n++}
const O=Object.entries(L).map(([k,o])=>{let m=fix[k]||N.of(k);if(m===k)m=null;return[k,m&&m[0].toUpperCase()+m.slice(1),o]}).filter(a=>a[1]).sort((a,b)=>S(b[2])-S(a[2]));function S(o){return Object.values(o).reduce((a,b)=>a+b[1],0)}
const b=zlib.gzipSync(JSON.stringify(O),{level:9});fs.writeFileSync('../../app/chiffres2/g-langues.dat',b);console.log(O.length,n,b.length,O.slice(0,45).map(a=>a[1]+' '+(S(a[2])/1e6).toFixed(0)).join(' | '));
// grand.js
const g='../../app/grand.js',t=fs.readFileSync(g,'utf8'),G=JSON.parse(t.slice(t.indexOf('=')+1).trim().replace(/;$/,''));G.f=G.f.filter(f=>f[0]!=='g-langues.dat');G.f.push(['g-langues.dat',b.length]);if(!G.lg)G.n+=n*3;G.lg=O.filter(a=>S(a[2])>=5e5).map(a=>[a[0],a[1]]);fs.writeFileSync(g,'window.GD='+JSON.stringify(G)+';\n');console.log(G.n,G.lg.length)
