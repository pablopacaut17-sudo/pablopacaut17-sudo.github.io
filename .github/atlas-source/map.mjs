import {geoNaturalEarth1,geoPath,geoCentroid,geoArea} from 'd3-geo';import {feature} from 'topojson-client';import fs from 'fs';import obj from './obj.mjs';import * as X from './extra.mjs';
const W=JSON.parse(fs.readFileSync('../lib/world-atlas-2.0.2/package/countries-50m.json'));
const {C,NUM,NAME}=JSON.parse(fs.readFileSync('pays.json'));const cur=JSON.parse(fs.readFileSync('cur.json'));
const fc=feature(W,W.objects.countries);fc.features=fc.features.filter(f=>f.id!=='010');
const pr=geoNaturalEarth1().rotate([-11,0]).fitWidth(996,fc);
pr.translate([pr.translate()[0]+2,pr.translate()[1]+2]);const P=geoPath(pr).digits(1);const H=Math.ceil(P.bounds(fc)[1][1]+2);
const r=x=>Math.round(x*10)/10;const pt=ll=>pr(ll).map(r);
// relief léger : supprime les points redondants
function slim(d){return d.split(/(?=M)/).map(s=>{const z=s.endsWith('Z');const q=s.replace(/[MZ]/g,'').split('L').map(a=>a.split(',').map(Number));const o=[q[0]];for(const p of q.slice(1)){const l=o[o.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>=.55)o.push(p)}if(z&&o.length<3){if(q.length<3)return'';return'M'+q.map(a=>a.join()).join('L')+'Z'}return'M'+o.map(a=>a.join()).join('L')+(z?'Z':'')}).join('')}
const land=[],cen={};
for(const f of fc.features){let i=NUM[f.id]||(f.properties.name==='Kosovo'?'XKX':'');const d=slim(P(f)||'');if(d)land.push([i,d]);
 if(i){let g=f.geometry;if(g.type==='MultiPolygon'){let m=g.coordinates.map(c=>({type:'Polygon',coordinates:c})).sort((a,b)=>geoArea(b)-geoArea(a))[0];g=m}cen[i]=pt(geoCentroid(g))}}
cen.USA=pt([-98,39]);cen.CAN=pt([-105,56]);
const miss=Object.keys(C).filter(i=>!cen[i]);console.log('sans position',miss,miss.map(i=>NAME[i]));
const line=l=>P({type:'LineString',coordinates:l});
for(const p of cur.ports){p.xy=pt(p.ll);delete p.ll}for(const a of Object.values(cur.air)){a.xy=pt(a.ll);delete a.ll}
for(const s of [...cur.st,...cur.can]){s.xy=pt(s.ll);delete s.ll}for(const s of cur.sea){s.d=line(s.l);delete s.l}
cur.rail.d=line(cur.rail.l);delete cur.rail.l;
for(const i in C)C[i].xy=cen[i];
cur.cab=X.cables.map(([id,n,km,st,t,l])=>({id,n,km,st,t,d:line(l),xy:pt(l[Math.floor(l.length/2)])}));cur.soie=X.soie.map(line);cur.col=line(X.colomb);cur.W=JSON.parse(fs.readFileSync('monde.json'));
const nb=v=>typeof v==='string'?v.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u202f').replace(/(\d) (?=(%|kg|L|€|\$|Mt)(?![a-zà-ÿ]))/g,'$1\u00a0'):Array.isArray(v)?v.map(nb):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,nb(x)])):v;
cur.obj=nb(obj).map(o=>({...o,cx:pt(o.cx),et:o.et.map(e=>{const[t,l,c,ll,x]=e;return{t,l,c,xy:pt(ll),x}})}));
fs.writeFileSync('../app/donnees.js','window.D='+JSON.stringify({...cur,C,NAME:Object.fromEntries(Object.entries(NAME).filter(([k])=>C[k]))})+';\n');
fs.writeFileSync('../app/carte.js','window.CARTE='+JSON.stringify({h:H,land})+';\n');
console.log(H,land.length,fs.statSync('../app/donnees.js').size,fs.statSync('../app/carte.js').size);
