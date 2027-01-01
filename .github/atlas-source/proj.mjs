import {geoNaturalEarth1} from 'd3-geo';import fs from 'fs';
const t=fs.readFileSync(new URL('../app/reseau.js',import.meta.url),'utf8'),R=JSON.parse(t.slice(t.indexOf('=')+1).trim().replace(/;$/,''));
const pr=geoNaturalEarth1().rotate([-11,0]).scale(R.k).translate(R.t);
console.log(JSON.stringify(JSON.parse(fs.readFileSync(process.argv[2])).map(p=>pr(p).map(v=>Math.round(v*10)/10))));
