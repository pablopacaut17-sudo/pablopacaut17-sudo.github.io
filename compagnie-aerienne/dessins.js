// Avions et carte
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TEINTES=[['Vermillon','#cf3314'],['Pétrole','#0f6a75'],['Framboise','#b3265e'],['Bleu roi','#2350b8'],['Safran','#e39a12'],['Violet','#6a3d9a'],['Vert sapin','#1d6b45'],['Bleu nuit','#17233f'],['Turquoise','#19a5a0'],['Rose','#e87ba4'],['Gris acier','#75838a'],['Blanc','#f4f6f6']];
const MOTIFS=['Uni','Soleil','Bandes','Étoile','Vague','Montagne','Cœur','Damier'];
const motif=(i,c)=>['',`<circle r="8" fill="${c}"/>`,`<path d="M-13 8L9-14M-8 13L14-9" stroke="${c}" stroke-width="5"/>`,`<path d="M0-10L2.6-3.4 9.6-3 4.200 1.400 6 8.200 0 4.400-6 8.200-4.200 1.400-9.600-3-2.600-3.400Z" fill="${c}"/>`,
 `<path d="M-12-3q6-7 12 0t12 0M-12 6q6-7 12 0t12 0" stroke="${c}" stroke-width="3.500" fill="none"/>`,`<path d="M-13 9L-3-8 2 1 5-4 13 9Z" fill="${c}"/>`,`<path d="M0 9C-14-1-8-11 0-4 8-11 14-1 0 9Z" fill="${c}"/>`,`<path d="M-9-9h6v6h-6ZM3-9h6v6H3ZM-3-3h6v6h-6ZM-9 3h6v6h-6ZM3 3h6v6H3Z" fill="${c}"/>`][i]||'';
// La silhouette se déduit du nombre de sièges et du type de moteurs (voir avions.js)
function dessin(t,v,nom){
  const A=AVIONS[t],k=A.k,he='hHm'.includes(k),pt=k==='p',n=pt?A.s/1.5:A.s;
  const L=Math.round(118+190*(1-Math.exp(-n/110))),h=Math.round(12+Math.min(10,n/32)+(pt?7:0)),c=TEINTES[v.teinte]?.[1]||'#cf3314',c2=TEINTES[v.teinte2]?.[1]||c,y=66,q=L-34,aile=L*.42;let hub='';
  const arr='rtQ'.includes(k),fin=L-(arr&&k!=='t'?88:64);
  const rang=(yy,d,f)=>{for(let x=d;x<f;x+=9)hub+=`<rect x="${x}" y="${yy}" width="4" height="5" rx="1.600"/>`};
  rang(y-4,42,fin);if(pt)rang(y-19,44,A.nom.includes('747')?L*.42:L-84);
  const mot=(x,yy,w=34)=>`<path d="M${x} ${yy}h${w}q6 7 0 14h-${w}q-7-7 0-14Z" fill="${c2}"/><path d="M${x} ${yy}q-7 7 0 14q6-7 0-14Z" fill="#0b3038"/>`;
  const hel=(x,yy)=>`<rect x="${x}" y="${yy}" width="36" height="10" rx="5" fill="${c2}"/><ellipse cx="${x-2}" cy="${yy+5}" rx="2.400" ry="17" fill="#0b3038" opacity=".55"/>`;
  const ailB=`<path d="M${aile} ${y+5}h${L*.17}l${L*.17} 28h-15Z" fill="#c3d2d4"/><path d="M${aile} ${y+5}h${L*.17}l10 6H${aile+10}Z" fill="#91a9ad"/>`;
  if(k==='c')return `<path d="M232 60L262 20h26L300 62Z" fill="${c}"/><g transform="translate(276 44) scale(.8)">${v.motif?motif(v.motif,c2===c?'#fff':c2):''}</g><path d="M2 74C40 64 70 56 120 55H250C285 55 304 60 308 64 290 72 250 76 200 76H60C30 76 10 76 2 74Z" fill="#fff"/><path d="M2 74C10 76 30 76 60 76H200C250 76 290 72 308 64 260 70 160 70 40 70Z" fill="${c}"/><path d="M118 70C170 72 200 84 262 88L286 72Z" fill="#c3d2d4"/><rect x="200" y="80" width="56" height="10" rx="3" fill="${c2}"/><path d="M52 62l10-4h9v5H50Z" fill="#0b3038"/><g fill="#2b5a64">${Array.from({length:17},(_,i)=>`<rect x="${88+i*8}" y="61" width="3" height="3.500" rx="1"/>`).join('')}</g>`;
  const haut=he&&A.y>1955&&k!=='m'||A.nom.includes('146')||A.nom.includes('Avro');
  return `<path d="M${q-22} ${y-h+4}L${q+4} ${y-h-(L<170?28:38)}h${L<170?19:24}l-8 ${h+36}Z" fill="${c}"/><g transform="translate(${q+(L<170?5:8)} ${y-h-(L<170?13:19)}) scale(${L<170?.7:1})">${v.motif?motif(v.motif,c2===c?'#fff':c2):''}</g>`
  +(k==='t'?mot(q-30,y-h-7,38):'')
  +`<path d="M6 ${y+3}C10 ${y-h*.5} 26 ${y-h} 48 ${y-h}H${q-8}C${q+10} ${y-h} ${L} ${y-h+3} ${L} ${y-h+6}C${L-6} ${y} ${q-20} ${y+h*.8} ${q-50} ${y+h*.8}H40C20 ${y+h*.8} 4 ${y+h*.6} 6 ${y+3}Z" fill="#fff"/>`
  +`<path d="M6 ${y+3}C4 ${y+h*.6} 20 ${y+h*.8} 40 ${y+h*.8}H${q-50}C${q-20} ${y+h*.8} ${L-10} ${y+2} ${L-3} ${y-h+9}C${L-50} ${y+4} ${q-50} ${y+5} 60 ${y+5}Z" fill="${c}"/><path d="M60 ${y+5}C${q-50} ${y+5} ${L-50} ${y+4} ${L-3} ${y-h+9}" stroke="${c2}" stroke-width="2.500" fill="none"/>`
  +`<path d="M18 ${y-5}l7-5h11v6H19Z" fill="#0b3038"/><g fill="#2b5a64">${hub}</g>`
  +(nom&&L>=175?`<text x="${haut?Math.round(L*.6):50}" y="${y-h+(pt?10:9)}" font-size="${h>18?9:8}" font-weight="700" fill="${c==='#f4f6f6'?'#0b3038':c}" font-family="Josefin Sans,sans-serif">${esc(nom)}</text>`:'')
  +(k==='m'?`<ellipse cx="5" cy="${y+3}" rx="2.400" ry="18" fill="#0b3038" opacity=".55"/>${ailB}`
   :he&&haut?`<path d="M${aile-34} ${y-h-3}h62l10 5H${aile-26}Z" fill="#b9c9cb"/>${k==='H'?hel(aile+4,y-h-1):''}${hel(aile-36,y-h-3)}`
   :he?ailB+(k==='H'?hel(aile+26,y+14):'')+hel(aile-16,y+5)
   :haut?`<path d="M${aile-34} ${y-h-3}h62l10 5H${aile-26}Z" fill="#b9c9cb"/>${mot(aile+8,y-h+1,20)}${mot(aile-28,y-h,20)}`
   :ailB+('qp'.includes(k)?mot(aile+L*.12,y+20,26):'')+('jqp'.includes(k)?mot(aile-12,y+12,L<220?24:32):'')+(k==='t'?mot(aile-8,y+12,28):'')+('rQ'.includes(k)?(k==='Q'?mot(q-34,y-h-1,32):'')+mot(q-46,y-h+5,34):''))
  +`<path d="M${q-14} ${y-h+9}h26l${L<170?12:20} ${L<170?6:9}h-14Z" fill="#c3d2d4"/>`;
}
const avionSVG=(t,v,nom)=>`<svg class="avion" viewBox="0 0 312 106" role="img" aria-label="${AVIONS[t].nom}">${dessin(t,v,nom)}</svg>`;

const xy=c=>[VILLES[c][2],-VILLES[c][1]*1.25];
function arc(a,b){
  const R=Math.PI/180,v=c=>{const f=VILLES[c][1]*R,l=VILLES[c][2]*R;return[Math.cos(f)*Math.cos(l),Math.cos(f)*Math.sin(l),Math.sin(f)]};
  const A=v(a),B=v(b),w=dist(a,b)/6371,P=[];let pre=null;
  for(let i=0;i<=40;i++){const t=i/40,s=Math.sin((1-t)*w)/Math.sin(w),u=Math.sin(t*w)/Math.sin(w),p=A.map((k,j)=>k*s+B[j]*u);
    const x=Math.atan2(p[1],p[0])/R,y=-Math.asin(p[2])/R*1.25;P.push((pre===null||Math.abs(x-pre)>180?'M':'L')+x.toFixed(2)+' '+y.toFixed(2));pre=x}
  return P.join('');
}
// Carte que l'on déplace et zoome. donnees() -> {hubs, lignes:[{o,c,actif,k}], choisi}; toucher(code)
function Carte(boite,donnees,toucher){
  boite.innerHTML=`<svg role="group" aria-label="Carte du monde"><path d="${TERRES}" style="fill:var(--terre)"/><g></g></svg><div class="zoom"><button type="button" data-z=".6" aria-label="Zoomer">+</button><button type="button" data-z="1.667" aria-label="Dézoomer">−</button></div>`;
  const el=boite.firstChild,g=el.lastChild;let cx=8,cy=-55,w=40,att=0,mem={};
  const taille=()=>[el.clientWidth||360,el.clientHeight||300], ech=()=>w/taille()[0];
  function trace(){
    att=0;const [W,H]=taille(),h=w*H/W,e=w/W;cx=Math.max(-175,Math.min(180,cx));cy=Math.max(-95,Math.min(62,cy));
    const bx=cx-w/2,by=cy-h/2,D=donnees(),pris=[];el.setAttribute('viewBox',`${bx} ${by} ${w} ${h}`);
    const seuil=w>150?6:w>90?5:w>55?4:w>32?3:w>18?2:1,vu=c=>{const[x,y]=xy(c);return x>bx-e*20&&x<bx+w+e*20&&y>by-e*20&&y<by+h+e*20};
    const etiq=(c,fort)=>{if(!vu(c))return'';const[x,y]=xy(c),t=nomV(c),f=fort?14.5:13,L=(t.length*f*.56+4)*e,ht=f*1.15*e;
      for(const[dx,dy]of[[9,4],[-9,4],[0,-11],[0,20]]){const X=x+dx*e-(dx<0?L:dx?0:L/2),Y=y+dy*e,r=[X,Y-ht*.8,X+L,Y+ht*.2];
        if(r[0]<bx||r[2]>bx+w||pris.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]))continue;pris.push(r);
        return`<text x="${X}" y="${Y}" font-size="${f*e}" stroke-width="${3.5*e}">${t}</text>`}return''};
    const dess=new Set(D.lignes.map(l=>l.c)),pt=(c,r,f,b,s)=>{const[x,y]=xy(c);return`<circle cx="${x}" cy="${y}" r="${r*e}" fill="${f}" stroke="${b}" stroke-width="${s*e}"/>`};
    const autres=Object.keys(VILLES).filter(c=>!dess.has(c)&&!D.hubs.includes(c)&&VILLES[c][3]>=seuil&&vu(c));
    const cles=[...D.hubs,...dess];cles.filter(vu).forEach(c=>{const[x,y]=xy(c);pris.push([x-6*e,y-6*e,x+6*e,y+6*e])});
    g.innerHTML=D.lignes.map(l=>`<path class="arc" data-k="${l.k}" d="${mem[l.k]??=arc(l.o,l.c)}" fill="none" stroke="${l.perd?'#ffb199':'#fff'}" stroke-width="${(l.actif?2.4:1.6)*e}" ${l.actif?'':`stroke-dasharray="${4*e} ${4*e}"`}/>`).join('')
      +autres.map(c=>pt(c,VILLES[c][3]>7?4.4:3.4,'#0b3c45','#fff',1.2)).join('')+[...dess].filter(vu).map(c=>pt(c,5.2,'#fff','#0b3c45',1.6)).join('')+D.hubs.map(c=>pt(c,8,'#cf3314','#fff',2.6)).join('')
      +cles.map((c,i)=>etiq(c,i<D.hubs.length)).join('')+(w<80?autres.sort((a,b)=>VILLES[b][3]-VILLES[a][3]).slice(0,70).map(c=>etiq(c)).join(''):'');
  }
  const vis=c=>{const D=donnees();return VILLES[c][3]>=(w>150?6:w>90?5:w>55?4:w>32?3:w>18?2:1)||D.hubs.includes(c)||D.lignes.some(l=>l.c===c)};
  const plus=()=>{att||=requestAnimationFrame(trace)};
  function zoom(f,px,py){const[W,H]=taille(),e=ech(),X=cx+(px-W/2)*e,Y=cy+(py-H/2)*e,n=Math.max(3,Math.min(330,w*f)),k=n/w;cx=X+(cx-X)*k;cy=Y+(cy-Y)*k;w=n;plus()}
  const P=new Map();let bouge=0,ec=0;
  const lieu=e=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  el.onpointerdown=e=>{try{el.setPointerCapture(e.pointerId)}catch{}if(!P.size)bouge=0;P.set(e.pointerId,lieu(e));ec=0};
  el.onpointermove=e=>{const a=P.get(e.pointerId);if(!a)return;const b=lieu(e);
    if(P.size===1){const dx=b[0]-a[0],dy=b[1]-a[1];bouge+=Math.abs(dx)+Math.abs(dy);if(bouge>7){cx-=dx*ech();cy-=dy*ech();plus()}P.set(e.pointerId,b)}
    else{bouge=99;P.set(e.pointerId,b);const[p,q]=[...P.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(ec)zoom(ec/d,(p[0]+q[0])/2,(p[1]+q[1])/2);ec=d}};
  el.onpointerup=e=>{const p=P.get(e.pointerId);P.delete(e.pointerId);ec=0;if(!p||bouge>7||P.size)return;
    const[W,H]=taille(),s=ech();let m=24,c0=null;for(const c in VILLES){if(!vis(c))continue;const[x,y]=xy(c),d=Math.hypot((x-cx)/s+W/2-p[0],(y-cy)/s+H/2-p[1]);if(d<m){m=d;c0=c}}if(c0)toucher(c0)};
  el.onpointercancel=e=>{P.delete(e.pointerId);ec=0};
  el.addEventListener('wheel',e=>{e.preventDefault();const[x,y]=lieu(e);zoom(e.deltaY>0?1.18:.85,x,y)},{passive:false});
  boite.querySelector('.zoom').onclick=e=>{const b=e.target.closest('button');if(b){const[W,H]=taille();zoom(+b.dataset.z,W/2,H/2)}};
  const obs=new ResizeObserver(()=>{if(el.clientWidth)plus()});obs.observe(el);
  return{trace,el,ech,
    cadrer(L){const[W,H]=taille(),X=L.map(c=>xy(c)[0]),Y=L.map(c=>xy(c)[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);cx=(a+b)/2;cy=(c+d)/2;w=Math.max(36,(b-a)*1.35,(d-c)*1.5*W/H);trace()}};
}
