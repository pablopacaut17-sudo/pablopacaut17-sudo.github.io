const z=require('zlib'),fs=require('fs');const L=f=>JSON.parse(z.gunzipSync(fs.readFileSync('/home/claude/atlas/app/chiffres2/'+f)).toString().replace(/\[(?=,)/g,'[null').replace(/,(?=[,\]])/g,',null').replace(/([\[,])\./g,'$10.'));
const H=L('b-hs.dat'),P=L('b-prod.dat'),t=fs.readFileSync('/home/claude/atlas/app/app.js','utf8');const s=t.slice(t.indexOf('const CHN=`'),t.indexOf("`.split",t.indexOf('const CHN=`')));const K=[...new Set(s.match(/\b\d{4}(?=:)/g))];let bad=0;
const S={};for(const i in P){let q=0;const o=P[i];for(let a=0;a<o.length;a+=4){q+=o[a];(S[q]??=[]).push([i,o[a+1]||0])}}
for(const k of K){const a=Object.entries(H[k][1]).map(([i,s])=>[i,s[1+29-s[0]]||0]).sort((x,y)=>y[1]-x[1]),b=S[+k].sort((x,y)=>y[1]-x[1]),tot=b.reduce((x,y)=>x+y[1],0),W=H[k][0][1+29-H[k][0][0]];if(a[0][0]!==b[0][0]||a[1][0]!==b[1][0]||Math.abs(tot/W-1)>.02){bad++;console.log(k,a.slice(0,2),b.slice(0,2),tot,W)}}console.log('codes',K.length,'écarts',bad)
const ru=s=>{const r=[];for(let j=2;j<s.length;j++){const a=s[j-1],b=s[j];if(a>=100&&b!=null&&(b/a<.5||b/a>2))r.push([1995+s[0]+j-1,Math.round(a),Math.round(b)])}return r};
for(const k of K){const r=ru(H[k][0]);if(r.length)console.log(k,JSON.stringify(r))}
let n=0;for(const k in H)if(ru(H[k][0]).length)n++;console.log('total codes avec rupture',n,'sur',Object.keys(H).length)
