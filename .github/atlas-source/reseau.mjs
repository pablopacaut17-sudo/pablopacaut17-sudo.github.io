// Ajoute la projection et écrit app/reseau.js
import {geoNaturalEarth1,geoPath} from 'd3-geo';import {feature} from 'topojson-client';import fs from 'fs';
const W=JSON.parse(fs.readFileSync('../lib/world-atlas-2.0.2/package/countries-50m.json'));const fc=feature(W,W.objects.countries);fc.features=fc.features.filter(f=>f.id!=='010');
const pr=geoNaturalEarth1().rotate([-11,0]).fitWidth(996,fc);pr.translate([pr.translate()[0]+2,pr.translate()[1]+2]);
const R=JSON.parse(fs.readFileSync('reseau.json'));R.k=pr.scale();R.t=pr.translate();R.c=pr([2.35,48.85]);
fs.writeFileSync('../app/reseau.js','window.RES='+JSON.stringify(R)+';\n');console.log(R.k,R.t,R.c);
