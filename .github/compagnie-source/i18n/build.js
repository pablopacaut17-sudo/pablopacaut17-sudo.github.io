// node build.js [liste|build]  : textes français du jeu -> T(numéro). Source jeu3/, sortie dist/, traductions i18n/xx.txt
const {acorn,decoupe}=require('./lib.js'),fs=require('fs'),path=require('path');
const J='/home/claude/jeu3/',D='/home/claude/dist/',I=__dirname+'/',mode=process.argv[2]||'build';
const F=['avions.js','calendrier.js','moteur.js','suite.js','carriere.js','monde.js','empire.js','atelier.js','sons.js','pilote.js','vol.js','meteo.js','maquette.js','poste3d.js','cockpit.js','roulage.js','route.js','prepa.js','imprevus.js','tours.js','urgences.js','boutique.js','dessins.js','comptes.js','page.js'];
const SAUTE=new Set(['DEB','SUI','PRE','WIKI','MOTS_','CLE','ICO','LOC','marque']);
const cles=fs.existsSync(I+'fr.txt')?fs.readFileSync(I+'fr.txt','utf8').replace(/\n$/,'').split('\n'):[];const num=new Map(cles.map((k,i)=>[k,i]));
if(mode==='liste'){num.has=()=>true}
const vues=new Map(),manque=new Map();
const chaine=n=>n.type==='Literal'&&typeof n.value==='string'||n.type==='TemplateLiteral'||n.type==='BinaryExpression'&&n.operator==='+'&&(chaine(n.left)||chaine(n.right));
function parts(n){
  if(n.type==='Literal'&&typeof n.value==='string')return[{s:n.value,pos:0}];
  if(n.type==='TemplateLiteral'){const P=[];n.quasis.forEach((q,i)=>{if(q.value.cooked)P.push({s:q.value.cooked,pos:0});if(n.expressions[i])P.push({e:n.expressions[i]})});return P}
  if(n.type==='BinaryExpression'&&n.operator==='+'&&chaine(n)){if(chaine(n.left))return[...parts(n.left),...(chaine(n.right)?parts(n.right):[{e:n.right}])];return[{e:n.left},...parts(n.right)]}
  return[{e:n}];
}
const ech=s=>s.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
let src,fic;
function gen(n){ // source transformée du noeud
  const E=[];(function v(x,parent,cle){
    if(!x||typeof x.type!=='string')return;
    if(x.type==='VariableDeclarator'&&SAUTE.has(x.id.name))return;
    if(x.type==='CallExpression'&&['pl','plur'].includes(x.callee.name)&&x.arguments[1]?.type==='Literal'){const m=x.arguments[1].value,k=m+';'+m+'s';vues.set(k,fic);if(num.has(k))E.push([x.arguments[1].start,x.arguments[1].end,'TXT['+num.get(k)+']']);v(x.arguments[0]);return}
    if(x.type==='Property'){if(x.computed)v(x.key);v(x.value);return}
    if(x.type==='MemberExpression'&&!x.computed){v(x.object);return}
    if(chaine(x)){const r=genC(x);if(r!==null){E.push([x.start,x.end,r]);return}}
    for(const k in x){const y=x[k];if(k==='type'||k==='start'||k==='end')continue;if(Array.isArray(y))y.forEach(z=>v(z,x,k));else if(y&&typeof y.type==='string')v(y,x,k)}
  })(n);
  E.sort((a,b)=>a[0]-b[0]);let o='',p=n.start;for(const[a,b,r]of E){o+=src.slice(p,a)+(/[\w$]/.test(src[a-1])&&/^[\w$]/.test(r)?' ':'')+r;p=b}return o+src.slice(p,n.end);
}
function genC(x){
  const P=parts(x);// repérage par index de caractère global
  const segs=decoupe(P.map((p,i)=>p.e?p:{s:p.s,pos:i*1e6}));let touche=false;
  const S=[];for(const g of segs){vues.set(g.cle,fic);if(num.has(g.cle)){S.push(g);touche=true}else manque.set(g.cle,fic)}
  if(!touche)return null;
  const jeton=[];P.forEach((p,i)=>{if(p.e)jeton.push({e:p.e});else jeton.push({i,s:p.s})});
  const R=[];// pièces : texte brut ou code
  const dans=new Map();S.forEach(g=>{const f=g.I[0],l=g.I.at(-1);g.I.forEach((it,k)=>{if(it.e)dans.set(it.e,g)});g.done=false});
  const debutS=g=>{const f=g.I.find(it=>!it.e);return f};
  // on parcourt et on remplace
  for(const t of jeton){
    if(t.e){const g=dans.get(t.e);if(g){if(!g.done){g.done=true;R.push({g})}}else R.push({c:t.e});continue}
    let i=0;const s=t.s,B=[];
    for(const g of S)for(const it of g.I)if(!it.e&&Math.floor(it.pos/1e6)===t.i)B.push([it.pos-t.i*1e6,it.s.length,g]);
    B.sort((a,b)=>a[0]-b[0]);
    for(const[a,n,g]of B){if(a>i)R.push({s:s.slice(i,a)});if(!g.done){g.done=true;R.push({g})}i=a+n}
    if(i<s.length)R.push({s:s.slice(i)});
  }
  const code=g=>'TR('+[num.get(g.cle),...g.args.map(a=>{const c=gen(a);return a.type==='SequenceExpression'?'('+c+')':c})].join(',')+')';
  if(R.length===1&&R[0].g&&!R[0].g.pre&&!R[0].g.suf)return R[0].g.args.length?code(R[0].g):'TR('+num.get(R[0].g.cle)+')';
  return'`'+R.map(r=>r.s!==undefined?ech(r.s):r.g?ech(r.g.pre)+'${'+code(r.g)+'}'+ech(r.g.suf):'${'+gen(r.c)+'}').join('')+'`';
}
const sorties={};
for(const f of F){src=fs.readFileSync(J+f,'utf8');fic=f;const ast=acorn.parse(src,{ecmaVersion:'latest'});sorties[f]=src.slice(0,ast.start)+gen(ast)+src.slice(ast.end)}
// page d'accueil
let h=fs.readFileSync(J+'index.html','utf8');const a=h.indexOf('<main id="accueil"');fic='index.html';
{const P=h.slice(a),segs=[];const re=/>([^<>]*(?:<(?:b|u|i)>[^<>]*<\/(?:b|u|i)>[^<>]*|<br>[^<>]*)*)(?=<)/g;let m,o='',p=0,dansS=0;
 const Q=P.replace(/<(style|script|svg)\b[\s\S]*?<\/\1>/g,x=>'\0'.repeat(x.length));
 while(m=re.exec(Q)){const k=m[1].trim();if(!/\p{L}/u.test(k)||k.includes('\0'))continue;vues.set(k,fic);if(!num.has(k)){manque.set(k,fic);continue}const s=m.index+1+m[1].indexOf(k);o+=P.slice(p,s)+`<span data-t="${num.get(k)}">${k}</span>`;p=s+k.length}
 sorties['index.html']=h.slice(0,a)+o+P.slice(p)}
if(mode==='liste'){fs.writeFileSync(I+'brut2.txt',[...vues].map(([k,f])=>f+'\t'+k).join('\n'));console.log(vues.size);process.exit()}
const perdu=cles.filter(k=>!vues.has(k));if(perdu.length)console.log('plus utilisées',perdu.length,perdu.slice(0,10));
fs.writeFileSync('/tmp/manque.json',JSON.stringify([...manque]));const louche=[...manque].filter(([k])=>/[A-ZÀ-Þ].*[a-zé]{2}|[a-zé]{3,} [a-zé]{2,}|[éèàê’]/.test(k)&&!/^[A-Z][\w.-]* ?[\w-]*$|^http|^M\d/.test(k));console.log('non traduits ?',louche.length);fs.writeFileSync(I+'louche.txt',louche.map(x=>x[1]+'\t'+x[0]).join('\n'));
fs.rmSync(D,{recursive:true,force:true});fs.cpSync(J,D,{recursive:true});for(const f in sorties)fs.writeFileSync(D+f,sorties[f]);
{const v=/compagnie-v(\d+)/.exec(fs.readFileSync(J+'sw.js','utf8'))[1],q=fs.readFileSync(D+'page.js','utf8');if(q.split('VERSION=0').length!==2)throw Error('VERSION');fs.writeFileSync(D+'page.js',q.replace('VERSION=0','VERSION='+v))}
fs.mkdirSync(D+'langues');for(const l of['en','zh','hi','es','ar','fr','bn','pt','id','ur','ru','de','ja','mr','vi']){if(!fs.existsSync(I+l+'.txt')){console.log('pas de',l);continue}
 const L=fs.readFileSync(I+l+'.txt','utf8').replace(/\n$/,'').split('\n');if(L.length!==cles.length)console.log('!!',l,L.length,'au lieu de',cles.length);
 L.forEach((t,i)=>{const f=s=>(s.match(/\{\d\}/g)||[]).sort().join(),b=s=>(s.match(/<[^>]+>/g)||[]).sort().join();if(cles[i]!==undefined&&(f(t)!==f(cles[i])||b(t)!==b(cles[i])||!t.trim()))console.log('?',l,i,cles[i],'=>',t)});
 fs.writeFileSync(D+'langues/'+l+'.js','TXT='+JSON.stringify(L.map(t=>t.replace(/ (?=[€%:?!](?![\w]))/g,'\u00a0')))+';')}
