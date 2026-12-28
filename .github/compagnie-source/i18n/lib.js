// Extraction et transformation des textes français du jeu.
const acorn=require('acorn'),walk=require('acorn-walk');
const INL=/^<\/?(b|u|i)>$|^<br>$/;
// morceaux : [{t:texte}|{e:noeud}] ; renvoie des tronçons {a:début,b:fin,cle,args}
function decoupe(parts){ // parts : {s,pos} ou {e}
  const out=[];let tag=false,q=null,attr='',cur=null;
  const pousse=()=>{if(cur){finir(cur,out)}cur=null};
  for(const p of parts){
    if(p.e){if(tag){if(q&&av)av.items.push(p)}else{cur??={items:[]};cur.items.push(p)}continue}
    const s=p.s;let i=0;
    while(i<s.length){
      if(!tag){
        const j=s.indexOf('<',i),fin=j<0?s.length:j;
        if(fin>i){cur??={items:[]};cur.items.push({s:s.slice(i,fin),pos:p.pos+i})}
        if(j<0)break;
        const m=/^<[^>]*>/.exec(s.slice(j));
        if(m&&INL.test(m[0])){cur??={items:[]};cur.items.push({s:m[0],pos:p.pos+j,tag:1});i=j+m[0].length;continue}
        pousse();tag=true;q=null;i=j+1;attr='';
      }else if(q){const j=s.indexOf(q,i),fin=j<0?s.length:j;if(av&&fin>i)av.items.push({s:s.slice(i,fin),pos:p.pos+i});if(j<0)break;if(av){finir(av,out);av=null}q=null;i=j+1}
      else{const m=/["'>]/.exec(s.slice(i));if(!m){attr=s.slice(i);break}const j=i+m.index;attr=s.slice(i,j);
        if(m[0]==='>'){tag=false;i=j+1}else{q=m[0];av=/(aria-label|placeholder|title|alt)=$/.test(attr)?{items:[],attr:1}:null;i=j+1}}
    }
  }
  pousse();return out;
}
let av=null;
function finir(c,out){
  // retire balises et espaces aux bords
  let I=c.items;
  const vide=x=>!x.e&&(x.tag||/^\s*$/.test(x.s));
  // on garde les balises équilibrées : on ne retire que les bords si le reste reste équilibré
  while(I.length&&!I[0].e&&/^\s*$/.test(I[0].s)&&!I[0].tag)I=I.slice(1);
  while(I.length&&!I.at(-1).e&&/^\s*$/.test(I.at(-1).s)&&!I.at(-1).tag)I=I.slice(0,-1);
  if(!I.some(x=>!x.e&&!x.tag&&/\p{L}/u.test(x.s)))return;
  let cle='',args=[];for(const x of I){if(x.e){cle+='{'+args.length+'}';args.push(x.e)}else cle+=x.s}
  const pre=/^[\s]*/.exec(cle)[0],suf=/[\s]*$/.exec(cle)[0];
  out.push({I,cle:cle.trim(),args,pre,suf,attr:c.attr});
}
module.exports={acorn,walk,decoupe};
