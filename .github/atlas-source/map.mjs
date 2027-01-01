import {geoNaturalEarth1,geoPath,geoCentroid,geoArea} from 'd3-geo';import {feature} from 'topojson-client';import fs from 'fs';import obj from './obj.mjs';import * as X from './extra.mjs';import obj2 from './obj2.mjs';import obj3 from './obj3.mjs';import {villes} from './villes.mjs';import {tonnage} from './mer.mjs';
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
cur.obj=nb([...obj,...obj2,...obj3]).map(o=>({...o,cx:pt(o.cx),et:o.et.map(e=>{const[t,l,c,ll,x]=e;return{t,l,c,xy:pt(ll),x}})}));
{const rows=fs.readFileSync('../raw/country-codes.csv','utf8').split(/\r?\n/),sp=l=>{const o=[];let c='',q=0;for(const x of l){if(x==='"')q=!q;else if(x===','&&!q){o.push(c);c=''}else c+=x}o.push(c);return o},h=sp(rows[0]),ix=n=>h.indexOf(n),dl=new Intl.DisplayNames('fr',{type:'language'}),dc=new Intl.DisplayNames('fr',{type:'currency'});
const CF=`DZA Alger;AFG Kaboul;AUT Vienne;AZE Bakou;BRB Bridgetown;BEL Bruxelles;BOL Sucre (gouvernement à La Paz);BRA Brasilia;CMR Yaoundé;CHN Pékin;COL Bogota;CRI San José;CUB La Havane;CYP Nicosie;CZE Prague;DNK Copenhague;DOM Saint-Domingue;EGY Le Caire;ETH Addis-Abeba;FRO Tórshavn;GEO Tbilissi;GRC Athènes;GUM Hagåtña;GTM Guatemala;ISR Jérusalem (statut contesté);IRN Téhéran;IRQ Bagdad;ITA Rome;KAZ Astana;KWT Koweït;KGZ Bichkek;LBN Beyrouth;LUX Luxembourg;MDV Malé;MLT La Valette;MEX Mexico;MNG Oulan-Bator;NPL Katmandou;NCL Nouméa;OMN Mascate;PAN Panama;PRY Asuncion;PHL Manille;POL Varsovie;PRT Lisbonne;MDA Chisinau;ROU Bucarest;RUS Moscou;SMR Saint-Marin;STP São Tomé;SAU Riyad;SRB Belgrade;SGP Singapour;PSE Ramallah (gouvernement), Jérusalem-Est revendiquée;SDN Khartoum;CHE Berne;SYR Damas;TJK Douchanbé;TGO Lomé;ALB Tirana;TUN Tunis;TKM Achgabat;UKR Kiev;ARE Abou Dabi;GBR Londres;UZB Tachkent;VNM Hanoï;YEM Sanaa (gouvernement reconnu à Aden);SOM Mogadiscio;ESH Laâyoune;ARM Erevan;CPV Praia;AGO Luanda;LBY Tripoli;TLS Dili;HTI Port-au-Prince;ZAF Pretoria, Le Cap et Bloemfontein;NLD Amsterdam (gouvernement à La Haye);PLW Ngerulmud;LKA Sri Jayawardenepura Kotte (Colombo);BEN Porto-Novo (gouvernement à Cotonou);TZA Dodoma;MMR Naypyidaw`.split(';').reduce((o,x)=>(o[x.slice(0,3)]=x.slice(4),o),{});
for(const l of rows.slice(1)){const r=sp(l),i=r[ix('ISO3166-1-Alpha-3')],c=C[i];if(!c)continue;c.cap=CF[i]||r[ix('Capital')].trim();const lg=r[ix('Languages')].split(',').slice(0,3).map(x=>x.split('-')[0]).filter(x=>x.length>=2).map(x=>{try{return dl.of(x)}catch{return x}}).filter(x=>x.length>3);c.lg=[...new Set(lg)];c.dev=r[ix('ISO4217-currency_alphabetic_code')].split(',').filter(Boolean).slice(0,2).map(x=>dc.of(x));c.tel=r[ix('Dial')]}}
cur.vil=villes.map(([n,c,ll,...r])=>[n,c,pt(ll),...r]);cur.ton=tonnage.map(([n,c,ll,v,y])=>[n,c,pt(ll),v,y]);
const LI=JSON.parse(fs.readFileSync('lieux.json'));const PR=JSON.parse(fs.readFileSync('prod.json'));
const csv=fs.readFileSync('../raw/mc/owid-datasets/datasets/Trade – Giovanni and Tena-Junguito (2016)/Trade – Giovanni and Tena-Junguito (2016).csv','utf8').trim().split('\n').slice(1).map(l=>l.split(',')).map(a=>[+a[1],Math.round(a[2]*10)/10]);
fs.writeFileSync('../app/produits.js','window.PROD='+JSON.stringify(PR)+';window.T1800='+JSON.stringify(csv)+';\n');
fs.writeFileSync('../app/lieux.js','window.LIEUX='+JSON.stringify({W:LI.W.map(w=>[w[0],w[1]||'',pt(w[2]),w[3],w[4]]),A:LI.A.map(a=>[a[0],a[1],a[2],pt(a[3]),a[4],a[5]])})+';\n');
fs.writeFileSync('../app/donnees.js','window.D='+JSON.stringify({...cur,C,NAME:Object.fromEntries(Object.entries(NAME).filter(([k])=>C[k]))})+';\n');
fs.writeFileSync('../app/carte.js','window.CARTE='+JSON.stringify({h:H,land})+';\n');
console.log(H,land.length,fs.statSync('../app/donnees.js').size,fs.statSync('../app/carte.js').size);
