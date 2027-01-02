// Avions (dessinés à l'échelle à partir de leurs vraies dimensions) et carte satellite
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const TEINTES=[['Vermillon','#cf3314'],['Pétrole','#0f6a75'],['Framboise','#b3265e'],['Bleu roi','#2350b8'],['Safran','#e39a12'],['Violet','#6a3d9a'],['Vert sapin','#1d6b45'],['Bleu nuit','#17233f'],['Turquoise','#19a5a0'],['Rose','#e87ba4'],['Gris acier','#75838a'],['Blanc','#f4f6f6'],['Or','#c9a227'],['Bordeaux','#6d1026'],['Menthe','#7fd1ae'],['Lavande','#a99be0'],['Cuivre','#b56a3a'],['Noir','#14161a']];
const MOTIFS=['Uni','Soleil','Bandes','Étoile','Vague','Montagne','Cœur','Damier','Plume','Couronne','Flamme','Oiseau','Globe','Diamant'];
// Livrées du fuselage. Les 8 premiers dessins de queue et la livrée classique sont pour tout le monde, le reste est dans le pack Directeur.
const MOTIFS_LIBRES=8,LIVREES=['Classique','Ligne de vitesse','Ventre coloré','Vagues','Dégradé','Rétro','Nuit étoilée'];
const motif=(i,c)=>['',`<circle r="8" fill="${c}"/>`,`<path d="M-13 8L9-14M-8 13L14-9" stroke="${c}" stroke-width="5"/>`,`<path d="M0-10L2.6-3.4 9.6-3 4.200 1.400 6 8.200 0 4.400-6 8.200-4.200 1.400-9.600-3-2.600-3.400Z" fill="${c}"/>`,
 `<path d="M-12-3q6-7 12 0t12 0M-12 6q6-7 12 0t12 0" stroke="${c}" stroke-width="3.500" fill="none"/>`,`<path d="M-13 9L-3-8 2 1 5-4 13 9Z" fill="${c}"/>`,`<path d="M0 9C-14-1-8-11 0-4 8-11 14-1 0 9Z" fill="${c}"/>`,`<path d="M-9-9h6v6h-6ZM3-9h6v6H3ZM-3-3h6v6h-6ZM-9 3h6v6h-6ZM3 3h6v6H3Z" fill="${c}"/>`,
 `<path d="M9-11C-3-9-10-1-9 9L-11 12M-9 9C2 9 10 0 9-11M-9 9L4-5" stroke="${c}" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,`<path d="M-11 7L-12-6-5 0 0-10 5 0 12-6 11 7Z" fill="${c}"/>`,`<path d="M0-12C2-6 9-3 8 4 7 9 4 11 0 11-5 11-8 8-8 3-8 0-6-3-4-4-4-1-3 1-1 1 1-3-2-7 0-12Z" fill="${c}"/>`,
 `<path d="M-13-4C-7-9-2-6 0 0 2-6 7-9 13-4 8-5 4-1 0 7-4-1-8-5-13-4Z" fill="${c}"/>`,`<circle r="9" fill="none" stroke="${c}" stroke-width="2.200"/><path d="M-9 0H9M0-9C-6-4-6 4 0 9M0-9C6-4 6 4 0 9" stroke="${c}" stroke-width="1.800" fill="none"/>`,`<path d="M-7-8H7L12-2 0 11-12-2ZM-12-2H12M-4-2L0 11 4-2 0-8Z" fill="none" stroke="${c}" stroke-width="2.200" stroke-linejoin="round"/>`][i]||'';
// ---------- Avion vu de profil, en mètres : nez à gauche, y vers le haut, axe du fuselage à 0
const HAUTE=/ATR|Dash|DHC|Twin Otter|146|Avro|An-(1[048]|2[4-8]|38|140|148|158)|F27|F-27|FH-227|Fokker 50|Dornier|Islander|Trislander|C-212|CN-235|L-410|Skyvan|Short 3|Arava|Caravan|SkyCourier|Tecnam|Porter|Otter|Beaver|Kodiak|Airvan|Skytruck|Herald|Ambassador|Y-7|Y-12|MA60|MA600|Nord 262|N 262/,
 ENT=/ATR|Dash|146|Avro|Q400|CRJ|ERJ|BAe|King Air|1900|DC-9|MD-8|MD-9|717|727|One-Eleven|Trident|Tu-1[35]4|Il-62|VC10|F28|Fokker (70|100)|Yak-42|C909|Dornier 328|EMB 120|An-148|An-158|Jetstream 41|Heron/,
 FIXE=/Caravan|SkyCourier|PC-6|Otter|Beaver|Islander|Trislander|Ju 52|Kodiak|Airvan|An-2$|An-28|Skytruck|An-38|Dragon|Skyvan|Short 330|Arava|Tecnam|Y-12/,RACINE=/Comet|Tu-104|Tu-124/;
let numDessin=0;
function avionSVG(t,v,nom,titre=1){
  const A=AVIONS[t],{L,E,H,D}=A,K=A.k,he='hHmn'.includes(K),k=300/L,id='av'+(++numDessin),c=TEINTES[v.teinte]?.[1]||'#cf3314',c2=TEINTES[v.teinte2]?.[1]||c,lv=v.liv|0,nuit=lv===6;
  const X=x=>(6+x*k).toFixed(1),poly=P=>'M'+P.map(p=>X(p[0])+' '+Y(p[1])).join('L')+'Z';
  const haute=HAUTE.test(A.nom),enT=ENT.test(A.nom),racine=RACINE.test(A.nom),bi=/An-2$|Dragon/.test(A.nom),dc10=/DC-10|MD-11/.test(A.nom),tri=dc10||/L-1011/.test(A.nom),bosse=/^Boeing 747/.test(A.nom);
  const hf=Math.max(H-D*(haute?1.12:1.42),D*.62)*(K==='c'?.72:1),de=K==='j'?D*(A.y<1980&&D<4.5?.4:.6):K==='q'||K==='p'?D*.42:tri?D*.5:D*.46,rp=he?Math.min(D*.78,2.15):0;
  const haut=D*.47+hf+(enT?.5:.3)+(bosse?0:0),bas=Math.max(D*.5+(FIXE.test(A.nom)?D*.75:0),he?rp+(haute?0:D*.35):D*.38+(K==='r'||K==='Q'||K==='c'?D*.3:de*1.15))+.4;
  const Y=y=>(4+(haut-y)*k).toFixed(1),W=312,HT=Math.round((haut+bas)*k+8),R=(x,y,w,h,r,f,p='')=>`<rect x="${X(x)}" y="${Y(y)}" width="${(w*k).toFixed(1)}" height="${(h*k).toFixed(1)}" rx="${(r*k).toFixed(1)}" fill="${f}" ${p}/>`;
  const svg=x=>`<svg class="avion" viewBox="0 0 ${W} ${HT}" ${titre?`role="img" aria-label="${A.nom}"`:'aria-hidden="true"'}>${x}</svg>`;
  const nomT=(x,y,h)=>nom?`<text x="${X(x)}" y="${Y(y)}" font-size="${Math.min(h*k,17).toFixed(1)}" font-weight="700" letter-spacing=".3" fill="${nuit&&K!=='c'?'#fff':c==='#f4f6f6'?'#17233f':c}" font-family="Josefin Sans,sans-serif">${esc(nom)}</text>`:'';
  if(K==='c'){
    const f=`M${X(0)} ${Y(-.3*D)}C${X(L*.1)} ${Y(.25*D)} ${X(L*.17)} ${Y(.5*D)} ${X(L*.26)} ${Y(.5*D)}H${X(L*.72)}C${X(L*.86)} ${Y(.45*D)} ${X(L*.95)} ${Y(.1*D)} ${X(L)} ${Y(-.05*D)}C${X(L*.93)} ${Y(-.4*D)} ${X(L*.85)} ${Y(-.5*D)} ${X(L*.75)} ${Y(-.5*D)}H${X(L*.2)}C${X(L*.1)} ${Y(-.5*D)} ${X(L*.04)} ${Y(-.42*D)} ${X(0)} ${Y(-.3*D)}Z`;
    return svg(`<clipPath id="${id}"><path d="${f}"/></clipPath><path d="${poly([[L*.68,.4*D],[L*.83,.4*D+hf],[L*.875,.4*D+hf],[L*.93,.1*D]])}" fill="${c}"/><path d="${f}" fill="#fbfcfd"/><g clip-path="url(#${id})"><path d="${poly([[L*.7,-.6*D],[L*.78,.6*D],[L,.6*D],[L,-.6*D]])}" fill="${c}"/><rect x="0" y="${Y(.5*D)}" width="312" height="${D*k}" fill="url(#omb)"/></g>
      ${Array.from({length:Math.floor(L*.42/.75)},(_,i)=>R(L*.24+i*.75,.18*D,.16,.2,.08,'#1c2b3a')).join('')}${R(L*.125,.2*D,L*.03,.32*D,.1,'#16222e')}${nomT(L*.25,.24*D,.8)}
      <path d="${poly([[L*.24,-.3*D],[L*.5,-.28*D],[L*.9,-.12*D],[L*.93,-.3*D],[L*.6,-.46*D],[L*.34,-.42*D]])}" fill="url(#aile)"/>${R(L*.62,-.42*D,L*.22,.42*D,.15,'#8d99a5')}${R(L*.62,-.42*D,L*.015,.42*D,.05,'#1b2530')}${R(L*.84,-.46*D,L*.03,.32*D,.05,'#4a5661')}`);
  }
  const Ln=D*(he?1.15:1.4),Lt=Math.min(L*.4,D*(he?2.7:3.05)),xb=A.nom.includes('SP')||/-(100|200)$/.test(A.nom)?.24:.34;
  const dos=bosse?`C${X(.15*D)} ${Y(.2*D)} ${X(.5*D)} ${Y(.72*D)} ${X(Ln)} ${Y(.72*D)}H${X(L*(xb-.05))}C${X(L*xb)} ${Y(.72*D)} ${X(L*xb+D*.3)} ${Y(.5*D)} ${X(L*xb+D)} ${Y(.5*D)}`:`C${X(.12*D)} ${Y(.2*D)} ${X(.55*D)} ${Y(.5*D)} ${X(Ln)} ${Y(.5*D)}`;
  const f=`M${X(0)} ${Y(-.12*D)}${dos}H${X(L-Lt*.6)}C${X(L-Lt*.25)} ${Y(.48*D)} ${X(L)} ${Y(.42*D)} ${X(L)} ${Y(.3*D)}C${X(L-Lt*.06)} ${Y(.16*D)} ${X(L-Lt*.45)} ${Y(-.42*D)} ${X(L-Lt)} ${Y(-.5*D)}H${X(Ln*.85)}C${X(.35*D)} ${Y(-.5*D)} ${X(0)} ${Y(-.36*D)} ${X(0)} ${Y(-.12*D)}Z`;
  // dérive et plan horizontal
  const cr=hf*(enT?1.15:1.02),bal=he?.42:.78,te=L-(enT?.02:.045)*L,ba=te-cr-(enT?hf*.1:0),tl=ba+hf*bal,ct=cr*(enT?.62:.4),yf=.44*D;
  const derive=`<path d="${poly([[ba-hf*(he?.35:.18),yf-.05*D],[ba+hf*.12,yf+hf*.14],[tl,yf+hf],[tl+ct,yf+hf],[te,yf-.06*D]])}" fill="${c}"/><path d="${poly([[tl+ct*.72,yf+hf*.97],[tl+ct,yf+hf*.97],[te,yf],[te-cr*.28,yf]])}" fill="#000" opacity=".13"/>`
    +(v.motif?`<g transform="translate(${X((ba+tl+tl+ct+te)/4)} ${Y(yf+hf*.5)}) scale(${(hf*k/44).toFixed(2)})">${motif(v.motif,c2===c?'#fff':c2)}</g>`:'');
  const sh=L*.085,plan=enT?`<path d="${poly([[tl-ct*.05,yf+hf+.12],[tl+ct*.5,yf+hf+.3],[tl+ct+sh*.35,yf+hf+.16],[tl+ct+sh*.35,yf+hf-.06],[tl,yf+hf-.1]])}" fill="#aeb9c4"/>`
    :`<path d="${poly([[L-Lt*.52,.24*D],[L-Lt*.52+sh*(he?.25:.7),.24*D+E*.03],[L-Lt*.52+sh*(he?.8:1.12),.24*D+E*.03],[L-Lt*.52+sh,.2*D]])}" fill="url(#aile)" stroke="#7f8d9a" stroke-width=".4"/>`;
  // aile
  const arr=K==='r'||K==='Q'||(K==='t'&&!tri),cw=L*(he?.115:arr?.15:.172),wx=L*(he?(haute?.37:.34):arr?.44:.35),b=E/2,tg=he?.05:D>4.8?.6:.47,ly=haute?.5*D:-.36*D,mt=haute?-b*(he?0:.05):b*.085;
  const lx=y=>wx+Math.max(0,y-D/2)*tg,wy=y=>ly+mt*(y/b),bt=lx(b),wl=!he&&A.y>=1995&&!arr&&!/A330-[23]00|777|A300|787|747/.test(A.nom),ep=Math.max(.28,cw*.09);
  const aile=he||haute?`<path d="${poly([[wx,wy(0)],[wx+cw*.1,wy(0)+ep*.7],[wx+cw*.45,wy(0)+ep*.75],[Math.max(wx+cw,bt+cw*.45),wy(b)],[bt+cw*.1,wy(b)-ep*.35],[wx+cw*.15,wy(0)-ep*.4]])}" fill="url(#aile)" stroke="#7f8d9a" stroke-width=".4"/>`
    :`<path d="${poly([[wx-cw*.12,ly-.03*D],[bt,wy(b)],[bt+cw*.27,wy(b)],[wx+cw,ly-.07*D],[wx+cw*.6,ly-.13*D]])}" fill="url(#aile)" stroke="#7f8d9a" stroke-width=".4"/><path d="${poly([[bt+cw*.17,wy(b)-.01*D],[bt+cw*.27,wy(b)],[wx+cw,ly-.07*D],[wx+cw*.8,ly-.08*D]])}" fill="#000" opacity=".12"/>${[.25,.45].map(q=>R(lx(b*q)+cw*(.8-q*.7),wy(b*q)-.02*D,cw*.3,.12*D,.06*D,'#a3afba')).join('')}`
    +(wl?`<path d="${poly([[bt+cw*.05,wy(b)],[bt+cw*.27,wy(b)+E*.062],[bt+cw*.4,wy(b)+E*.062],[bt+cw*.27,wy(b)]])}" fill="${c}"/>`:'');
  // moteurs
  const pod=(x,y,d,l,f=c)=>{const a=X(x),w=l*k,h=d*k,y0=+Y(y+d/2);return`<path d="M${a} ${y0+h*.06}q${w*.05} ${-h*.06} ${w*.2} ${-h*.06}h${w*.38}q${w*.24} ${h*.04} ${w*.32} ${h*.22}v${h*.52}q${-w*.1} ${h*.2} ${-w*.34} ${h*.26}h${-w*.36}q${-w*.16} 0 ${-w*.2} ${-h*.08}Z" fill="${f}"/><path d="M${a} ${y0+h*.06}q${-w*.05} ${h*.44} 0 ${h*.86}l${w*.07} ${h*.05}q${-w*.05} ${-h*.47} 0 ${-h*.95}Z" fill="#cfd7de"/><path d="M${+a+w*.9} ${y0+h*.27}l${w*.16} ${h*.14}v${h*.18}l${-w*.16} ${h*.13}Z" fill="#59646f"/><path d="M${a} ${y0+h*.06}q${w*.05} ${-h*.06} ${w*.2} ${-h*.06}h${w*.38}q${w*.24} ${h*.04} ${w*.32} ${h*.22}v${h*.52}q${-w*.1} ${h*.2} ${-w*.34} ${h*.26}h${-w*.36}q${-w*.16} 0 ${-w*.2} ${-h*.08}Z" fill="url(#omb)"/>`};
  const helice=(x,y)=>`<ellipse cx="${X(x)}" cy="${Y(y)}" rx="${(.16*k).toFixed(1)}" ry="${(rp*k).toFixed(1)}" fill="#33404c" opacity=".28"/><path d="M${X(x)} ${Y(y+rp)}L${+X(x)+.07*k} ${Y(y)}L${X(x)} ${Y(y-rp)}L${+X(x)-.07*k} ${Y(y)}Z" fill="#27323c"/><ellipse cx="${X(x)}" cy="${Y(y)}" rx="${(.36*k).toFixed(1)}" ry="${(.2*k).toFixed(1)}" fill="#8995a0"/>`;
  const nac=(q)=>{const d=D*.36,x=wx-cw*.75,y=wy(b*q)-(haute?d*.35:-d*.1),l=cw*1.9;return`<path d="${poly([[x,y+d*.22],[x+l*.14,y+d*.5],[x+l*.7,y+d*.46],[x+l,y+d*.05],[x+l*.75,y-d*.5],[x+l*.12,y-d*.45],[x,y-d*.2]])}" fill="${c}" stroke="#0002" stroke-width=".4"/>${helice(x-.25,y)}`};
  const lp=de*(A.y<1980&&D<4.5?2.7:1.75),sous=(q,d=de,l=lp)=>pod(lx(b*q)-l*.72,wy(b*q)-d*.66,d,l),dr=D*(/CRJ|ERJ/.test(A.nom)?.52:.42),lr=dr*(A.y<1990?3:2.5),xr=L-Lt*1.02-lr*.35;
  let av1='',mo='';
  if(K==='j')mo=haute?pod(lx(b*.3)-lp*.55,wy(b*.3)-de*.72,de,lp):sous(.33);
  if(K==='q'||K==='p')mo=racine?`${R(wx-cw*.02,ly+.02*D,cw*.12,.15*D,.05,'#16222e')}`:/146|Avro/.test(A.nom)?pod(lx(b*.3)-1.6,wy(b*.3)-de*.8,D*.36,2.6)+pod(lx(b*.52)-1.6,wy(b*.52)-de*.8,D*.36,2.6):sous(.36)+sous(.64);
  if(K==='r')mo=racine?R(wx-cw*.02,ly+.02*D,cw*.12,.16*D,.05,'#16222e'):pod(xr,.14*D,dr,lr);
  if(K==='Q')mo=pod(xr+lr*.16,.23*D,dr,lr)+pod(xr,.04*D,dr,lr);
  if(K==='t'){mo=tri?sous(.34,de,lp):pod(xr,.12*D,dr,lr);
    av1=dc10?pod(ba+hf*.02,yf+hf*.24,D*.46,cr*1.02):`<path d="${poly([[ba-hf*.55,.46*D],[ba-hf*.52,.46*D+D*.32],[ba+cr*.3,.46*D+D*.34],[te,.46*D]])}" fill="${c}"/>${R(ba-hf*.56,.46*D+D*.31,D*.07,D*.3,.03,'#16222e')}`}
  if(K==='h')mo=nac(.3);if(K==='H')mo=nac(.3)+nac(.55);
  if(K==='n')mo=nac(.3)+(/Trisl/.test(A.nom)?helice(ba-.2,yf+hf*.6):helice(-.1,-.1*D));if(K==='m')mo=helice(-.15,-.1*D);
  // hublots, portes, poste de pilotage
  const deb=Ln+D*.12+(L>25?1.4:.3),fin=arr&&!racine?xr-.4:L-Lt*.82,pas=L<16?.8:.53,hub=(y,x0,x1)=>{let s='';for(let x=x0;x<x1;x+=pas)s+=`M${X(x)} ${Y(y+.17)}h${(.23*k).toFixed(1)}v${(.33*k).toFixed(1)}h-${(.23*k).toFixed(1)}Z`;return`<path d="${s}" fill="${nuit?'#ffe9a8':'#1c2b3a'}"/>`};
  const porte=(x,y)=>L>14?`<rect x="${X(x)}" y="${Y(y+.95)}" width="${(.8*k).toFixed(1)}" height="${(1.8*k).toFixed(1)}" rx="${(.12*k).toFixed(1)}" fill="none" stroke="#7b8894" stroke-width=".6"/>`:'';
  const a380=/A380/.test(A.nom),yh=a380?-.02*D:.07*D,dp=/Deux-Ponts/.test(A.nom),cy=bosse?.36*D:a380?0:0;
  const train=FIXE.test(A.nom)?[Ln*.7,wx+cw*.6].map(x=>`<path d="M${X(x+.15)} ${Y(-.45*D)}L${X(x)} ${Y(-.98*D)}" stroke="#77838e" stroke-width="${(.14*k).toFixed(1)}"/><circle cx="${X(x)}" cy="${Y(-1.02*D)}" r="${(.2*D*k).toFixed(1)}" fill="#1b232b"/>`).join(''):'';
  // livrée du fuselage, sous la dérive colorée
  const bande=(y0,y1,q)=>`<rect x="0" y="${Y(y0*D)}" width="312" height="${((y0-y1)*D*k).toFixed(1)}" fill="${q}"/>`,vague=(y,q)=>{let s=`M0 ${Y(-.7*D)}V${Y(y*D)}`;for(let i=0;i<8;i++)s+=`q10 ${(-.13*D*k).toFixed(1)} 20 0t20 0`;return`<path d="${s}V${Y(-.7*D)}Z" fill="${q}"/>`};
  const livree=[()=>'',()=>bande(-.06,-.17,c)+bande(-.2,-.235,c2),()=>bande(-.13,-.7,c)+bande(-.1,-.14,c2),()=>vague(-.1,c2)+vague(-.2,c),
    ()=>`<linearGradient id="${id}d"><stop offset=".25" stop-color="${c}" stop-opacity="0"/><stop offset=".85" stop-color="${c}"/></linearGradient><rect x="0" y="0" width="312" height="${HT}" fill="url(#${id}d)"/>`,
    ()=>bande(.21,.17,c2)+bande(.15,-.04,c)+bande(-.06,-.1,c2),()=>`<rect x="0" y="0" width="312" height="${HT}" fill="#13203b"/>`+Array.from({length:46},(_,i)=>`<circle cx="${(i*67.3)%300+6}" cy="${(+Y(.5*D)+(i*41.7%100)/100*D*k).toFixed(1)}" r="${[.5,.8,1.1][i%3]}" fill="#fff" opacity="${[.6,.8,1][i%3]}"/>`).join('')+bande(-.3,-.34,c2)][lv]?.()||'';
  return svg(`<clipPath id="${id}"><path d="${f}"/></clipPath>${train}${enT?derive+plan:derive}${av1}<path d="${f}" fill="#fbfcfd"/><g clip-path="url(#${id})">${livree}
    <path d="${poly([[L-Lt*1.5,-.6*D],[L-Lt*.95,.6*D],[L-Lt*.8,.6*D],[L-Lt*1.32,-.6*D]])}" fill="${c2}"/><path d="${poly([[L-Lt*1.32,-.6*D],[L-Lt*.8,.6*D],[L+1,.6*D],[L+1,-.6*D]])}" fill="${c}"/><rect x="0" y="${Y((bosse?.72:.5)*D)}" width="312" height="${((bosse?1.22:1)*D*k).toFixed(1)}" fill="url(#omb)"/></g>
    ${hub(yh,deb,fin)}${a380?hub(.27*D,deb+1,L-Lt*.95):''}${dp?hub(.32*D,deb,fin):''}${bosse?hub(.46*D,Ln+1.2,L*(xb-.04)):''}
    ${porte(Ln+D*.1,yh)}${porte(fin+.35,yh)}${L>42?porte(L*.32,yh):''}
    <path d="${poly([[.4*D,cy+.12*D],[.56*D,cy+.29*D],[.86*D,cy+.33*D],[.88*D,cy+.15*D]])}" fill="#16222e"/><path d="${poly([[.63*D,cy+.125*D],[.66*D,cy+.31*D],[.69*D,cy+.315*D],[.665*D,cy+.13*D]])}" fill="#dfe5ea"/>
    ${nomT(deb+(L>25?.3:.1),haute?-.27*D:bosse?.22*D:yh+D*(a380?.42:.2),a380||bosse?1.15:D*.27)}${enT?'':plan}${bi?`<path d="${poly([[wx,.95*D],[wx+cw*.4,1.02*D],[wx+cw,.93*D],[wx+cw*.3,.9*D]])}" fill="#aeb9c4"/><path d="M${X(wx+cw*.3)} ${Y(.92*D)}V${Y(ly)}M${X(wx+cw*.75)} ${Y(.92*D)}V${Y(ly)}" stroke="#77838e"/>`:''}
    ${arr?mo+aile:he&&!haute?aile+mo:haute?mo+aile:aile+mo}`);
}

const xy=c=>[VILLES[c][2],-VILLES[c][1]*1.25];
function arc(a,b){
  const R=Math.PI/180,v=c=>{const f=VILLES[c][1]*R,l=VILLES[c][2]*R;return[Math.cos(f)*Math.cos(l),Math.cos(f)*Math.sin(l),Math.sin(f)]};
  const A=v(a),B=v(b),w=dist(a,b)/6371,P=[];let pre=null;
  for(let i=0;i<=40;i++){const t=i/40,s=Math.sin((1-t)*w)/Math.sin(w),u=Math.sin(t*w)/Math.sin(w),p=A.map((k,j)=>k*s+B[j]*u);
    const x=Math.atan2(p[1],p[0])/R,y=-Math.asin(p[2])/R*1.25;P.push((pre===null||Math.abs(x-pre)>180?'M':'L')+x.toFixed(2)+' '+y.toFixed(2));pre=x}
  return P.join('');
}
// Carte satellite que l'on déplace et zoome. donnees() -> {hubs, lignes:[{o,c,actif,k}], teinte}; toucher(code)
// Images : NASA Blue Marble. Une copie est embarquée ; le détail vient du service public GIBS de la NASA quand il y a du réseau.
const GLYPHE=new Path2D('M0-9C1-9 1.300-7 1.300-5V-2.200L9 2.600V4.400L1.300 2.200V6L3.600 7.800V9L0 8-3.600 9V7.800L-1.300 6V2.200L-9 4.400V2.600L-1.300-2.200V-5C-1.300-7-1-9 0-9Z');
function Carte(boite,donnees,toucher){
  boite.innerHTML=`<svg role="group" aria-label="Carte du monde"><image href="terre.jpg" x="-180" y="-112.5" width="360" height="225" preserveAspectRatio="none"/><g></g><path d="${FRONTIERES}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8" vector-effect="non-scaling-stroke"/><g></g></svg><canvas aria-hidden="true"></canvas><div class="zoom"><button type="button" data-z=".6" aria-label="Zoomer">+</button><button type="button" data-z="1.667" aria-label="Dézoomer">−</button></div>`;
  const el=boite.firstChild,tu=el.children[1],g=el.lastChild,cv=boite.querySelector('canvas'),ctx=cv.getContext('2d');let cx=8,cy=-55,w=40,att=0,mem={},vols=[],vit=1,mt=0,der0={teinte:0};
  const taille=()=>[el.clientWidth||360,el.clientHeight||300], ech=()=>w/taille()[0], seuil=()=>w>150?6:w>90?5:w>55?4:w>32?3:w>18?2:w>9?1:w>5?.5:0;
  const vis=(c,D)=>VILLES[c][3]>=seuil()||D.hubs.includes(c)||D.lignes.some(l=>l.c===c);
  function tuiles(){
    if(!navigator.onLine)return;const[W,H]=taille(),h=w*H/W,z=Math.max(0,Math.min(7,Math.ceil(Math.log2(.5625*Math.min(2,devicePixelRatio||1)/(w/W))-.3)));if(z<3){tu.innerHTML='';return}
    const p=288/2**z,N={},bx=cx-w/2,by=cy-h/2;
    for(let r=Math.max(0,Math.floor((90+by/1.25)/p));r<=Math.floor((90+(by+h)/1.25)/p)&&r*p<180;r++)for(let q=Math.max(0,Math.floor((bx+180)/p));q<=Math.floor((bx+w+180)/p)&&q*p<360;q++)N[z+'/'+r+'/'+q]=[q*p-180,(r*p-90)*1.25];
    const cles=Object.keys(N);if(cles.length>30)return;const reste=new Set(cles.filter(k=>![...tu.children].some(i=>i.dataset.k===k)));
    const net=()=>{for(const i of[...tu.children])if(!N[i.dataset.k])i.remove()};let n=reste.size;if(!n)return net();
    for(const k of reste){const i=document.createElementNS('http://www.w3.org/2000/svg','image');i.dataset.k=k;for(const[a,b]of[['x',N[k][0]],['y',N[k][1]],['width',p*1.002],['height',p*1.2525],['preserveAspectRatio','none']])i.setAttribute(a,b);
      const fini=ok=>{if(!ok)i.remove();if(!--n&&ok)net()};i.onload=()=>fini(1);i.onerror=()=>fini(0);
      i.setAttribute('href','https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/BlueMarble_ShadedRelief_Bathymetry/default/500m/'+k+'.jpeg');tu.append(i)}
  }
  function trace(){
    att=0;const [W,H]=taille();if(W>H)w=Math.min(w,360,225*W/H);const h=w*H/W,e=w/W;if(w<=360)cx=Math.max(-180+w/2,Math.min(180-w/2,cx));cy=h<=225?Math.max(-112.5+h/2,Math.min(112.5-h/2,cy)):Math.max(-100,Math.min(75,cy));
    const bx=cx-w/2,by=cy-h/2,D=der0=donnees(),pris=[],su=seuil();el.setAttribute('viewBox',`${bx} ${by} ${w} ${h}`);clearTimeout(mt);mt=setTimeout(tuiles,160);
    const vu=c=>{const[x,y]=xy(c);return x>bx-e*20&&x<bx+w+e*20&&y>by-e*20&&y<by+h+e*20};
    const etiq=(c,fort)=>{if(!vu(c))return'';const[x,y]=xy(c),t=nomV(c),f=fort?14.5:13,L=(t.length*f*.56+4)*e,ht=f*1.15*e;
      for(const[dx,dy]of[[9,4],[-9,4],[0,-11],[0,20]]){const X=x+dx*e-(dx<0?L:dx?0:L/2),Y=y+dy*e,r=[X,Y-ht*.8,X+L,Y+ht*.2];
        if(r[0]<bx||r[2]>bx+w||pris.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]))continue;pris.push(r);
        return`<text x="${X}" y="${Y}" font-size="${f*e}" stroke-width="${3*e}">${esc(t)}</text>`}return''};
    const dess=new Set(D.lignes.map(l=>l.c)),pt=(c,r,f,b,s)=>{const[x,y]=xy(c);return`<circle cx="${x}" cy="${y}" r="${r*e}" fill="${f}" stroke="${b}" stroke-width="${s*e}"/>`};
    const autres=Object.keys(VILLES).filter(c=>VILLES[c][3]>=su&&!dess.has(c)&&!D.hubs.includes(c)&&vu(c));
    const cles=[...D.hubs,...dess];cles.filter(vu).forEach(c=>{const[x,y]=xy(c);pris.push([x-6*e,y-6*e,x+6*e,y+6*e])});
    g.innerHTML=D.lignes.map(l=>`<path d="${mem[l.k]??=arc(l.o,l.c)}" fill="none" stroke="${l.perd?'#ff8f70':'#fff'}" stroke-opacity="${l.actif?.85:.6}" stroke-width="${(l.actif?1.8:1.3)*e}" ${l.actif?'':`stroke-dasharray="${4*e} ${4*e}"`}/>`).join('')
      +autres.map(c=>pt(c,VILLES[c][3]>7?3.8:2.8,'#ffd27a','#0b1622',1)).join('')+[...dess].filter(vu).map(c=>pt(c,4.8,'#fff','#0b1622',1.5)).join('')+D.hubs.map(c=>pt(c,7.5,'#cf3314','#fff',2.4)).join('')
      +cles.map((c,i)=>etiq(c,i<D.hubs.length)).join('')+(w<80?autres.sort((a,b)=>VILLES[b][3]-VILLES[a][3]).slice(0,60).map(c=>etiq(c)).join(''):'');
    // avions en vol
    const act=D.lignes.filter(l=>l.actif),anc=new Map(vols.map(v=>[v.q,v])),nv=[];
    for(let r=0;r<5&&nv.length<110;r++)act.forEach((l,i)=>{const n=l.vol||1;if(r>=n||nv.length>=110)return;const q=l.k+'#'+r+'/'+n,v=anc.get(q);nv.push({q,k:l.k,p:v?.p??((i*.37+r*2/n)%2),w:v?.w||0,g:l.gab||.95,e:l.esc||.9,d:dist(l.o,l.c),P:points(l.o,l.c)})});
    vols=nv;
    const dp=Math.min(2,devicePixelRatio||1);if(cv.width!==W*dp|0||cv.height!==H*dp|0){cv.width=W*dp;cv.height=H*dp}peindre(0);
  }
  const memP={},points=(a,b)=>memP[a+b]??=arc(a,b).match(/-?[\d.]+ -?[\d.]+/g).map(s=>s.split(' ').map(Number));
  function peindre(dt){
    const[W,H]=taille(),dp=cv.width/W,s=W/w,D=der0,ser=vols.length>60?.68:vols.length>25?.78:vols.length>12?.9:1;ctx.setTransform(dp,0,0,dp,0,0);ctx.clearRect(0,0,W,H);ctx.fillStyle=TEINTES[D.teinte||0][1];ctx.strokeStyle='#fff';ctx.lineWidth=1.6;
    for(const v of vols){if(v.w>0)v.w-=dt*vit;else{const a=v.p,b=a+dt*vit*60/Math.max(900,v.d);if(a<1&&b>=1||b>=2){v.w=v.e;v.p=b>=2?0:1}else v.p=b} // escale au bout de chaque vol
      const u=(v.p<1?v.p:2-v.p)*(v.P.length-1),i=Math.min(v.P.length-2,Math.floor(u)),a=v.P[i],b=v.P[i+1];if(Math.abs(a[0]-b[0])>180)continue;
      const x=(a[0]+(b[0]-a[0])*(u-i)-cx)*s+W/2,y=(a[1]+(b[1]-a[1])*(u-i)-cy)*s+H/2;if(x<-12||y<-12||x>W+12||y>H+12)continue;
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(b[1]-a[1],b[0]-a[0])+(v.p<1?Math.PI/2:-Math.PI/2));ctx.scale(v.g*ser,v.g*ser);v.x=x;v.y=y;ctx.stroke(GLYPHE);ctx.fill(GLYPHE);ctx.restore()}
  }
  let der=0;const calme=matchMedia('(prefers-reduced-motion:reduce)');
  const boucle=t=>{requestAnimationFrame(boucle);if(t-der<(vit>1?15:45)||!cv.offsetParent||calme.matches||!vols.length)return;const dt=Math.min(.1,(t-der)/1000);der=t;peindre(dt)};requestAnimationFrame(boucle);
  const plus=()=>{att||=requestAnimationFrame(trace)};
  function zoom(f,px,py){const[W,H]=taille(),e=ech(),X=cx+(px-W/2)*e,Y=cy+(py-H/2)*e,n=Math.max(1.5,Math.min(330,w*f)),k=n/w;cx=X+(cx-X)*k;cy=Y+(cy-Y)*k;w=n;plus()}
  const P=new Map();let bouge=0,ec=0;
  const lieu=e=>{const r=el.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  el.onpointerdown=e=>{try{el.setPointerCapture(e.pointerId)}catch{}if(!P.size)bouge=0;P.set(e.pointerId,lieu(e));ec=0};
  el.onpointermove=e=>{const a=P.get(e.pointerId);if(!a)return;const b=lieu(e);
    if(P.size===1){const dx=b[0]-a[0],dy=b[1]-a[1];bouge+=Math.abs(dx)+Math.abs(dy);if(bouge>7){cx-=dx*ech();cy-=dy*ech();plus()}P.set(e.pointerId,b)}
    else{bouge=99;P.set(e.pointerId,b);const[p,q]=[...P.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(ec)zoom(ec/d,(p[0]+q[0])/2,(p[1]+q[1])/2);ec=d}};
  el.onpointerup=e=>{const p=P.get(e.pointerId);P.delete(e.pointerId);ec=0;if(!p||bouge>7||P.size)return;
    const[W,H]=taille(),s=ech(),D=donnees();let m=24,c0=null;for(const v of vols){const d=Math.hypot((v.x??-99)-p[0],(v.y??-99)-p[1]);if(d<m&&d<17){m=d;c0='@'+v.k}}for(const c in VILLES){const[x,y]=xy(c),d=Math.hypot((x-cx)/s+W/2-p[0],(y-cy)/s+H/2-p[1]);if(d<m&&vis(c,D)){m=d;c0=c}}if(c0)toucher(c0)};
  el.onpointercancel=e=>{P.delete(e.pointerId);ec=0};
  el.addEventListener('wheel',e=>{e.preventDefault();const[x,y]=lieu(e);zoom(e.deltaY>0?1.18:.85,x,y)},{passive:false});
  boite.querySelector('.zoom').onclick=e=>{const b=e.target.closest('button');if(b){const[W,H]=taille();zoom(+b.dataset.z,W/2,H/2)}};
  const obs=new ResizeObserver(()=>{if(el.clientWidth)plus()});obs.observe(el);
  return{trace,el,ech,accelerer(ms,fini){if(!vols.length||calme.matches)return fini();vit=28;setTimeout(()=>{vit=1;fini()},ms)},
    cadrer(L){const[W,H]=taille(),X=L.map(c=>xy(c)[0]),Y=L.map(c=>xy(c)[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);cx=(a+b)/2;cy=(c+d)/2;w=Math.max(24,(b-a)*1.35,(d-c)*1.5*W/H);if(w*H/W>185){w=150*W/H;const h=xy(L[0]);cx=Math.max(-180+w/2,Math.min(180-w/2,h[0]));cy=Math.max(-37,Math.min(37,h[1]-8))}trace()}};
}
