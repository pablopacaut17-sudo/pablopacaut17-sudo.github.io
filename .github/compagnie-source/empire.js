// Après la victoire : ères de plus en plus dures, centre de contrôle, grands contrats, routes de légende, titre mondial à défendre.
// Rangé dans S.x : er (ères), ct (centre de contrôle), gc (contrats), lg (routes de légende), rv (rivales), pv (pouvoirs), cou (couronnes à dépenser), cot (couronnes gagnées).
const horsE=S=>S.x?.defi?.id==='jour'&&!S.x.defi.f;

// ---------- ères : 18 mois sous des règles plus dures, choisies parmi trois. Gagner une ère ouvre la suivante, sans fin.
const RANGE=4,DUREEE=18;
const ERES={
  climat:{nom:'L’ère du climat',ico:'🌡️',txt:'Kérosène 25 % plus cher, et 60 % pour les modèles qui ne sont plus fabriqués.'},
  prix:{nom:'La guerre des prix',ico:'🏷️',txt:'Les voyageurs veulent payer 10 % de moins partout.'},
  pilotes:{nom:'La pénurie de pilotes',ico:'🧑‍✈️',txt:'15 % de vols en moins, équipages 20 % plus chers.'},
  taxes:{nom:'Le ciel taxé',ico:'🧾',txt:'Taxes d’aéroport 50 % plus chères.'},
  orages:{nom:'Le temps des tempêtes',ico:'⛈️',txt:'Presque un mois sur deux, 20 % des vols sont annulés.'},
  ferme:{nom:'Le monde se ferme',ico:'🚧',txt:'Une région perd 55 % de ses voyageurs. Elle change tous les 6 mois.'},
  exigence:{nom:'Des voyageurs exigeants',ico:'🧐',txt:'La réputation visée baisse de 15 points.'},
  loyers:{nom:'L’argent cher',ico:'💸',txt:'Loyers des avions 40 % plus chers.'}
};
const ere=S=>S.x?.er?.c||null,thE=(S,k)=>!!S.x?.er?.c?.L.includes(k),nivE=S=>(S.x?.er?.n||0)+1;
const REGK=Object.keys(REGIONS),regE=S=>{const c=ere(S);return REGK[(c.g+Math.floor((DUREEE-c.m)/6))%REGK.length]};
const EE={ // effets de l'ère et des pouvoirs sur les règles de base ; e(S) = niveau de l'ère en cours, 0 hors d'une ère
  n:S=>S.x?.er?.c?Math.min(25,S.x.er.c.n):0,
  dem:(S,l)=>bonusL(l)*(1+.02*nivP(S,'marque'))*(1-.012*EE.n(S))*(thE(S,'ferme')&&VILLES[l.c][5]===regE(S)?.45:1)*(fini(S,'ville')?1.08:1)*(fini(S,'train')&&l.o===S.hub?1.08:1),
  carb:(S,t)=>(1-.02*nivP(S,'kero'))*(fini(S,'hydro')?.92:1)*(thE(S,'climat')?AVIONS[t].neuf?1.25:1.6:1),
  vol:S=>(1-.02*nivP(S,'couts'))*(1+.01*EE.n(S))*(thE(S,'pilotes')?1.2:1)*(fini(S,'campus')?.92:1),
  rot:S=>(thE(S,'pilotes')?.85:1)*(thE(S,'orages')&&S.x.er.c.o?.8:1),
  taxe:S=>thE(S,'taxes')?1.5:1, loyer:S=>thE(S,'loyers')?1.4:1, gene:S=>thE(S,'prix')?.1:0,
  rep:S=>nivP(S,'eclat')-(thE(S,'exigence')?15:0)
};
// ce que l'ère demande
const BUTSX={
  pax:['Passagers transportés pendant l’ère : {0}'],gain:['Bénéfices pendant l’ère : {0}',1],rep:['Finir l’ère avec une réputation de {0}'],
  inc:['Incidents réglés : {0}'],gct:['Grands contrats réussis : {0}'],leg:['Routes de légende réussies : {0}'],
  vsp:['Vols spéciaux réussis : {0}'],ouv:['Nouvelles lignes ouvertes : {0}'],top:['Mois passés à la première place mondiale : {0}'],pro:['Mois avec au moins 85 % de lignes bénéficiaires : {0}']
};
const refE=S=>({leg:Object.keys(S.x.lg||{}).length,gct:S.x.gc?.ok||0,inc:S.x.ct?.ok||0,vsp:S.x.vs?.ok||0});
function offresE(S,rnd=Math.random){ // trois ères au choix, chiffrées sur la compagnie d'aujourd'hui
  const x=S.x,n=nivE(S),nb=n<4?1:n<9?2:3,K=Object.keys(ERES),O=[];x.er??={n:0,o:[],c:null,p:0};
  const D=[];while(D.length<3){const L=[...K],T=[];while(T.length<nb)T.push(L.splice(Math.floor(rnd()*L.length),1)[0]);T.sort();if(!D.includes(T.join()))D.push(T.join())}
  const h=S.hist.slice(-12),moy=k=>h.reduce((q,y)=>q+y[k],0)/Math.max(1,h.length),rec=Math.max(1e6,moy('rec'));
  for(const d of D){
    const L=d.split(','),c={L,m:DUREEE,n,g:Math.floor(rnd()*5),o:0},T=Object.assign(Object.create(S),{fx:[],x:{...x,cr:null,er:{...x.er,c}}}),A=Object.assign(Object.create(S),{fx:[],x:{...x,cr:null,er:{...x.er,c:null}}});
    const a=calculMois(A),b=calculMois(T),q=Math.min(1,b.pax/Math.max(1,a.pax)),dur=.9+Math.min(.45,.02*n);
    const B=[['pax',Math.max(1e4,Math.round(moy('pax')*DUREEE*(.35+.65*q)*dur/1e4)*1e4)],['gain',Math.max(5e6,Math.round(Math.max(rec*(.01+.001*Math.min(n,20)),Math.min(moy('net'),moy('net')+b.net-a.net)+rec*.025)*(.62+Math.min(.5,.03*n))*DUREEE/1e6)*1e6)]];
    const P=[['rep',Math.min(88,60+2*n)-(L.includes('exigence')?12:0)],['inc',36+Math.min(16,2*n)],['vsp',6+Math.min(10,n)],['ouv',6+Math.min(14,n)],['pro',10+Math.min(5,Math.floor(n/2))]];
    if(x.gc)P.push(['gct',2+Math.min(3,Math.floor(n/4))]);if(legL().length-Object.keys(x.lg||{}).length>4)P.push(['leg',2+(n>5)]);if(place(S)<=3)P.push(['top',10+Math.min(5,Math.floor(n/2))]);
    while(B.length<4)B.push(P.splice(Math.floor(rnd()*P.length),1)[0]);O.push({L,g:c.g,b:B})}
  x.er.o=O;
}
const couE=n=>3+Math.floor(n/3);
function lancerE(S,i){const e=S.x.er,o=e?.o[i];if(!o||e.c||rang(S)<RANGE)return false;e.c={L:o.L,b:o.b,f:o.b.map(()=>0),m:DUREEE,n:e.n+1,g:o.g,o:0,r:refE(S)};e.o=[];return true}
function ereMois(S,r,rnd){
  const x=S.x,e=x.er,c=e?.c;if(!c)return;const R=refE(S);
  c.b.forEach(([k,n],i)=>{const f=c.f[i];c.f[i]=k==='pax'?f+r.pax:k==='gain'?f+r.net:k==='rep'?S.rep:k==='ouv'?f+S.lignes.filter(l=>l.age===1).length:k==='top'?f+(place(S)===1):k==='pro'?f+(prof(S,r)>=.85):R[k]-(c.r[k]||0)});
  c.o=rnd()<.45?1:0;
  if(--c.m>0)return;
  const n=c.b.filter(([k,q],i)=>c.f[i]>=q).length,g=n===4?couE(c.n):n===3?Math.ceil(couE(c.n)/3):0;e.c=null;
  if(n>2){e.n++;if(n===4)e.p++;x.cou+=g;x.cot+=g;const s=n===4?15:8;x.et+=s;x.nm+=s;r.msg.push(['Ère gagnée','Niveau '+c.n+'. Objectifs atteints : '+n+' sur 4. Couronnes : '+g+'. '+plur(s,'étoile')+'.',Math.round(Math.max(1e6,(S.der?.rec||0)*.3)/1e6)*1e6,1]);S.caisse+=r.msg.at(-1)[2]}
  else r.msg.push(['Ère perdue','Objectifs atteints : '+n+' sur 4. Il en fallait 3. Tu peux retenter ce niveau.',0]);
  offresE(S,rnd);
}
const prof=(S,r)=>{const L=lignesOk(S,r);return L.length?L.filter(y=>y.net>=0).length/L.length:0};

// ---------- pouvoirs : achetés en couronnes, dix niveaux chacun
const MAXP=10;
const POUVOIRS={
  marque:{nom:'Légende vivante',txt:'2 % de clients en plus par niveau.'},
  couts:{nom:'Organisation parfaite',txt:'Équipages et entretien 2 % moins chers par niveau.'},
  kero:{nom:'Maître du carburant',txt:'Kérosène 2 % moins cher par niveau.'},
  eclat:{nom:'Éclat',txt:'La réputation visée monte de 1 point par niveau.'},
  equipes:{nom:'Renforts',txt:'Une équipe de plus au centre de contrôle, par niveau.'},
  primes:{nom:'Négociation d’or',txt:'Contrats et vols spéciaux payés 10 % de plus par niveau.'},
  rempart:{nom:'Rempart',txt:'Tes rivales grandissent 7 % moins vite par niveau.'}
};
const nivP=(S,k)=>S.x?.pv?.[k]||0,prixP=(S,k)=>1+nivP(S,k),totP=S=>Object.keys(POUVOIRS).reduce((q,k)=>q+nivP(S,k),0);
function acheterP(S,k){const p=prixP(S,k);if(!POUVOIRS[k]||nivP(S,k)>=MAXP||S.x.cou<p)return false;S.x.cou-=p;(S.x.pv??={})[k]=nivP(S,k)+1;return true}

// ---------- centre de contrôle : chaque mois, plus d'incidents que d'équipes
const RANGC=2,METIERS=['Mécaniciens','Équipages','Accueil'],ICOM=['🔧','👩‍✈️','💬'];
const INCIDENTS={ // m : métiers utiles
  moteur:{nom:'Moteur à changer',m:[0]},pneu:{nom:'Pneu éclaté à l’atterrissage',m:[0]},oiseau:{nom:'Choc avec un oiseau',m:[0]},
  heures:{nom:'Équipage au bout de ses heures',m:[1]},pilote:{nom:'Commandant malade',m:[1]},
  valises:{nom:'Valises perdues',m:[2]},surplus:{nom:'Trop de billets vendus',m:[2]},ecrans:{nom:'Enregistrement en panne',m:[2]},
  detour:{nom:'Avion détourné par l’orage',m:[1,2]},loin:{nom:'Avion bloqué loin de tout',m:[0,2]},urgence:{nom:'Atterrissage d’urgence',m:[0,1]}
};
const PERTEI=[.003,.007,.013];
const capaC=S=>{const b=1+Math.min(3,rang(S)-1),p=nivP(S,'equipes');return[0,1,2].map(i=>b+Math.floor((p+2-i)/3))},libreC=S=>{const c=capaC(S);for(const i of S.x.ct.L)i.q.forEach((q,j)=>c[j]-=q);return c};
const chanceI=(S,i)=>{const w=i.w.reduce((a,b)=>a+b,0),bon=i.q.reduce((a,q,j)=>a+Math.min(q,i.w[j]),0),aut=i.q.reduce((a,q,j)=>a+Math.max(0,q-i.w[j]),0);return Math.round(15+82*Math.min(1,(bon+Math.min(w-bon,aut*.4))/w))};
function incidentsC(S,rnd=Math.random){
  const x=S.x,b=1+Math.min(3,rang(S)-1),L=actives(S);x.ct??={L:[],ok:0,ko:0,s:0,p:0};if(!L.length){x.ct.L=[];return}
  const I=[],K=Object.keys(INCIDENTS);let reste=b*3*(1.1+.03*EE.n(S));
  while(reste>0&&I.length<6&&K.length){const t=K.splice(Math.floor(rnd()*K.length),1)[0],g=1+Math.floor(rnd()*3),w=[0,0,0];for(let j=0;j<=g;j++)w[INCIDENTS[t].m[j%INCIDENTS[t].m.length]]++;reste-=g+1;I.push({t,l:alea(L,rnd).k,g,w,q:[0,0,0]})}
  x.ct.L=I;
}
function repartirC(S){ // une répartition correcte, mais pas la meilleure : les incidents dans l'ordre de gravité
  for(const i of S.x.ct.L)i.q=[0,0,0];const c=capaC(S);
  for(const i of [...S.x.ct.L].sort((a,b)=>b.g-a.g))i.w.forEach((w,j)=>{const n=Math.min(w,c[j]);i.q[j]=n;c[j]-=n});
}
function controleMois(S,r,rnd){
  const x=S.x;if(rang(S)<RANGC||horsE(S))return;if(!x.ct)return incidentsC(S,rnd);
  const T=x.ct;if(T.L.length){
    const auto=T.L.every(i=>!i.q.some(q=>q));if(auto)repartirC(S);let ok=0,perte=0,p=0,e=0;
    for(const i of T.L)if(rnd()*100<chanceI(S,i)-(auto&&!tal(S,'chef')?20:0)){ok++;if(i.g===3)e++}else{perte+=(S.der?.rec||0)*PERTEI[i.g-1];p+=i.g>1?i.g-1:0}
    const n=T.L.length;T.ok+=ok;T.ko+=n-ok;perte=Math.round(perte/1e4)*1e4;S.caisse-=perte;if(p)rep(S,-p);
    if(ok===n){T.s++;T.p++;e+=1+Math.min(3,Math.floor(T.s/3))}else T.s=0;x.et+=e;x.nm+=e;
    r.msg.push(['Centre de contrôle','Incidents réglés : '+ok+' sur '+n+'.'+(e?' '+plur(e,'étoile')+'.':''),-perte||0]);
  }
  incidentsC(S,rnd);
}

// ---------- grands contrats : gros gains, vraies pénalités
const RANGG=3,GC={
  jeux:{nom:'Un grand événement sportif',ico:'🏟️',e:6,txt:'Passagers à transporter vers cette région : {0}'},
  pont:{nom:'Un pont aérien',ico:'🌉',e:7,txt:'Mois avec assez de lignes vers cette région : {0}'},
  neuve:{nom:'La vitrine des constructeurs',ico:'✨',e:7,txt:'Mois avec assez d’avions encore fabriqués : {0}'},
  sans:{nom:'Zéro défaut',ico:'🎯',e:8,txt:'Mois sans incident perdu au centre de contrôle : {0}'},
  plein:{nom:'Pas un siège vide',ico:'💺',e:7,txt:'Mois avec des avions remplis à 90 % en moyenne : {0}'},
  fret:{nom:'Le contrat du siècle',ico:'📦',e:9,txt:'Bénéfice du fret à atteindre : {0}',eu:1}
};
const maxG=S=>2+(tal(S,'nego2')?1:0),versR=(S,g)=>actives(S).filter(l=>VILLES[l.c][5]===g).length;
function offreG(S,rnd){
  const x=S.x,t=alea(Object.keys(GC).filter(k=>!x.gc.o.some(o=>o.t===k)&&!x.gc.c.some(o=>o.t===k)&&(k!=='fret'||x.fr)&&(k!=='sans'||x.ct)),rnd);if(!t)return null;
  const g=alea(REGK,rnd),rec=Math.max(2e6,S.der?.rec||0),o={id:x.gc.n=(x.gc.n||0)+1,t,p:g,q:0,but:0,fait:0,n:10,l:3,e:GC[t].e};
  if(t==='jeux')o.but=Math.max(3e4,Math.round(net(S).filter(y=>VILLES[y.k.slice(4)]?.[5]===g).reduce((a,y)=>a+y.pax,0)*10*(1.12+rnd()*.25)/1e4)*1e4);
  if(t==='pont'){o.q=versR(S,g)+3+Math.floor(rnd()*3);o.but=6}
  if(t==='neuve'){o.q=Math.ceil(S.avions.filter(a=>a.l&&AVIONS[a.t].neuf).length*1.12)+3;o.but=6}
  if(t==='sans')o.but=3;if(t==='plein')o.but=5;
  if(t==='fret')o.but=Math.max(2e6,Math.round(Math.max(gainFr(S),x.fr.max*.45)*10*1.05/1e6)*1e6);
  o.m=Math.round(rec*(.25+rnd()*.2)*(1+.1*nivP(S,'primes'))/1e5)*1e5;o.d=Math.round(rec*.12/1e5)*1e5;return o;
}
const remplirG=(S,rnd=Math.random)=>{const G=S.x.gc;let g=8;while(G.o.length<3&&g--){const o=offreG(S,rnd);if(o)G.o.push(o)}};
function signerG(S,id){const G=S.x.gc,i=G?.o.findIndex(o=>o.id===id);if(!G||i<0||G.c.length>=maxG(S))return false;const[o]=G.o.splice(i,1);G.c.push(o);return true}
function contratsMois(S,r,rnd,parfait){
  const x=S.x;if(rang(S)<RANGG||horsE(S))return;if(!x.gc){x.gc={o:[],c:[],ok:0,n:0};return remplirG(S,rnd)}
  for(const o of [...x.gc.c]){const L=lignesOk(S,r);
    if(o.t==='jeux')o.fait+=L.reduce((a,y)=>a+(VILLES[ligne(S,y.k).c][5]===o.p?y.pax:0),0);
    if(o.t==='pont')o.fait+=L.filter(y=>VILLES[ligne(S,y.k).c][5]===o.p).length>=o.q;
    if(o.t==='neuve')o.fait+=S.avions.filter(a=>a.l&&AVIONS[a.t].neuf).length>=o.q;
    if(o.t==='sans')o.fait+=parfait;if(o.t==='plein')o.fait+=r.places>0&&r.pax/r.places>=.9;if(o.t==='fret')o.fait+=gainFr(S);
    o.n--;const nom=GC[o.t].nom;
    if(o.fait>=o.but){x.gc.c.splice(x.gc.c.indexOf(o),1);x.gc.ok++;x.et+=o.e;x.nm+=o.e;S.caisse+=o.m;rep(S,3);r.msg.push(['Grand contrat réussi',nom+'. '+plur(o.e,'étoile')+'.',o.m,1])}
    else if(o.n<1){x.gc.c.splice(x.gc.c.indexOf(o),1);S.caisse-=o.d;rep(S,-6);r.msg.push(['Grand contrat manqué',nom+'. 6 points de réputation en moins.',-o.d])}}
  x.gc.o=x.gc.o.filter(o=>--o.l>0);remplirG(S,rnd);
}

// ---------- routes de légende : de vraies liaisons célèbres, à voler avec un avion à la hauteur
const GENRES={ // nom, image, mois, étoiles, sièges, année du modèle au plus tard, supersonique
  poste:{nom:'Sur les traces de l’Aéropostale',ico:'✉️',n:2,e:4,s:20,y:1960},
  pion:{nom:'La traversée des pionniers',ico:'🧭',n:2,e:5,s:40,y:1965},
  conc:{nom:'Une route du Concorde',ico:'🚀',n:1,e:6,s:90,c:1},
  long:{nom:'Un des vols les plus longs du monde',ico:'🌙',n:3,e:4,s:220},
  foule:{nom:'Une des lignes les plus fréquentées',ico:'👥',n:3,e:3,s:350},
  bout:{nom:'Au bout du monde',ico:'🧊',n:2,e:3,s:60},
  monts:{nom:'Entre les montagnes',ico:'🏔️',n:2,e:4,s:40},
  kang:{nom:'La route Kangourou',ico:'🦘',n:2,e:4,s:400}
};
const LEG='poste:TLSCMN CMNDSS GIGEZE EZESCL/pion:YYTDUB SFOHNL LISREC JFKSNN/conc:CDGJFK LHRJFK DSSGIG LHRBAH/long:SINJFK PERLHR AKLDOH LAXSIN AKLJFK SYDDFW/foule:GMPCJU HNDCTS HNDFUK HANSGN SYDMEL RUHJED/bout:SCLIPC TOSLYR PUQMPN UIOGPS/monts:KTMPBH CUZLPB LXAKTM/kang:SYDSIN SINLHR'.split('/').flatMap(g=>{const[k,v]=g.split(':');return v.split(' ').map(z=>({r:z,g:k,o:z.slice(0,3),c:z.slice(3)}))}).filter(z=>VILLES[z.o]&&VILLES[z.c]);
const okT=(z,t)=>{const G=GENRES[z.g];return AVIONS[t].s>=G.s&&(!G.y||AVIONS[t].y<=G.y)&&(!G.c||AVIONS[t].k==='c')&&peut(t,z.o,z.c)};
let memL=null;const legL=()=>memL??=LEG.filter(z=>Object.keys(AVIONS).some(t=>okT(z,t)));
const okLeg=(S,z,x)=>!x.neuf&&!x.vs&&okT(z,x.t),legC=(S,r)=>S.x.lv?.find(y=>y.r===r);
function lancerLeg(S,r,av){const z=legL().find(y=>y.r===r),x=S.avions.find(y=>y.id===av),L=S.x.lv??=[];if(!z||!x||!okLeg(S,z,x)||S.x.lg?.[r]||legC(S,r)||L.length>=3)return false;
  L.push({r,av,n:GENRES[z.g].n,p:Math.round(chance(x,S)*100)});x.vs='L'+r;x.vl=x.l;x.l=null;return true}
function legMois(S,r,rnd){
  for(const c of [...S.x.lv||[]])if(--c.n<1){S.x.lv.splice(S.x.lv.indexOf(c),1);const x=S.avions.find(y=>y.id===c.av),z=legL().find(y=>y.r===c.r);if(!x||!z)continue;
    delete x.vs;if(x.vl&&ligne(S,x.vl))x.l=x.vl;delete x.vl;const n=nomV(z.o)+' – '+nomV(z.c),e=GENRES[z.g].e;
    if(rnd()*100<c.p){(S.x.lg??={})[c.r]=1;S.x.et+=e;S.x.nm+=e;rep(S,2);r.msg.push(['Route de légende réussie',n+'. '+plur(e,'étoile')+'.',0,1])}
    else r.msg.push(['Route de légende manquée',n+'. L’avion a eu une panne. Tu peux réessayer.',0])}
}

// ---------- le titre mondial : une fois première, les rivales grandissent pour te rattraper (croissance simulée)
const NBRV=12,mR=(S,x,i)=>x.m*(i<NBRV&&S.x?.rv?S.x.rv.g:1);
const prixCA=S=>Math.max(5e6,Math.round((S.der?.rec||0)*.12/1e6)*1e6);
function contreAttaque(S){const v=S.x.rv,p=prixCA(S);if(!v||v.a>0||S.caisse<p)return false;S.caisse-=p;v.g=Math.max(1,v.g*.95);v.a=3;return true}
function rivalesMois(S,r,rnd){
  const x=S.x;if(horsE(S))return;let v=x.rv;const p=place(S);
  if(!v){if(p===1){x.rv={g:1,t:0,ti:0,a:0,p:1};r.msg.push(['Première compagnie du monde','Tes rivales vont grandir pour te reprendre ta place. Chaque décembre, la première gagne un titre.',0,1])}return}
  if(v.a>0)v.a--;const avant=v.p;v.g=Math.min(Math.max(v.g,parAn(S)/1e6*1.12/CLASSEMENT[0].m),v.g*(1+(.007+.0015*Math.min(12,x.er?.n||0))*(1-.07*nivP(S,'rempart'))*(.4+1.2*rnd())));
  const q=v.p=place(S);if(q===1)v.t++;if(avant===1&&q>1)r.msg.push(['Première place perdue',CLASSEMENT[0].nom+' est passée devant. Transporte plus de passagers, ou lance une contre-attaque dans Classement.',0]);
  if(avant>1&&q===1)r.msg.push(['Première place reprise','Tu es de nouveau en tête du classement mondial.',0,1]);
  if(S.mois%12===11&&q===1){v.ti++;const e=6+Math.min(6,v.ti);x.et+=e;x.nm+=e;r.msg.push(['Titre mondial','Titre numéro '+v.ti+'. '+plur(e,'étoile')+'.',0,1])}
}

// ---------- actionnaires : une très grande compagnie riche partage ses bénéfices
function dividendes(S,r){
  if(S.mois%12!==11||rang(S)<5||horsE(S)||S.caisse<(S.der?.rec||0)*6)return;const b=S.hist.slice(-12).reduce((a,h)=>a+h.net,0),d=Math.round(Math.max(0,b)*.4/1e6)*1e6;
  if(d){S.caisse-=d;rep(S,2);r.msg.push(['Dividendes','Ta caisse est pleine : tes actionnaires reçoivent 40 % des bénéfices de l’année.',-d])}
}

// ---------- chaque mois
function empireMois(S,r,rnd){
  const x=S.x;x.cou??=0;x.cot??=0;const p0=x.ct?.p||0;controleMois(S,r,rnd);contratsMois(S,r,rnd,(x.ct?.p||0)>p0);legMois(S,r,rnd);rivalesMois(S,r,rnd);dividendes(S,r);atelierMois(S,r,rnd);
  if(!horsE(S)&&rang(S)>=RANGE&&!x.er)offresE(S,rnd);ereMois(S,r,rnd);
}
function validerEmpire(p){ // une donnée abîmée est retirée, la compagnie reste
  const x=p.x,n=v=>typeof v==='number'&&isFinite(v),o=v=>v&&typeof v==='object'&&!Array.isArray(v),A=Array.isArray,ent=v=>Number.isInteger(v)&&v>=0;
  const bE=b=>A(b)&&b.length===4&&b.every(y=>A(y)&&BUTSX[y[0]]&&n(y[1])),thL=L=>A(L)&&L.length&&L.every(k=>ERES[k]);
  if(!ent(x.cou))x.cou=0;if(!ent(x.cot))x.cot=0;
  if(x.er){if(!(o(x.er)&&ent(x.er.n)&&A(x.er.o)&&x.er.o.every(y=>y&&thL(y.L)&&bE(y.b)&&ent(y.g))))x.er=null;else{x.er.p=ent(x.er.p)?x.er.p:0;const c=x.er.c;if(c&&!(thL(c.L)&&bE(c.b)&&A(c.f)&&c.f.length===4&&c.f.every(n)&&ent(c.m)&&c.m<=DUREEE&&ent(c.n)&&ent(c.g)&&o(c.r)))x.er.c=null;if(!x.er.c&&!x.er.o.length)x.er=null}}
  if(x.ct){if(!(o(x.ct)&&A(x.ct.L)&&['ok','ko','s','p'].every(k=>ent(x.ct[k]))))x.ct=null;else x.ct.L=x.ct.L.filter(i=>i&&INCIDENTS[i.t]&&p.lignes.some(l=>l.k===i.l)&&[1,2,3].includes(i.g)&&[i.w,i.q].every(q=>A(q)&&q.length===3&&q.every(ent)))}
  if(x.gc&&!(o(x.gc)&&A(x.gc.o)&&A(x.gc.c)&&ent(x.gc.ok)&&[...x.gc.o,...x.gc.c].every(y=>y&&GC[y.t]&&REGIONS[y.p]&&['id','q','but','fait','n','l','e','m','d'].every(k=>n(y[k])))))x.gc=null;
  if(x.lg&&!o(x.lg))x.lg=null;if(x.lg)for(const k in x.lg)if(!LEG.some(z=>z.r===k))delete x.lg[k];
  if(x.lv)x.lv=A(x.lv)?x.lv.filter(c=>c&&n(c.n)&&n(c.p)&&LEG.some(z=>z.r===c.r)&&p.avions.some(a=>a.id===c.av&&a.vs==='L'+c.r)):null;
  if(x.rv&&!(o(x.rv)&&n(x.rv.g)&&x.rv.g>=1&&['t','ti','a','p'].every(k=>ent(x.rv[k]))))x.rv=null;
  if(x.pv&&!o(x.pv))x.pv=null;if(x.pv)for(const k in x.pv)if(!POUVOIRS[k]||!ent(x.pv[k])||x.pv[k]>MAXP)delete x.pv[k];
}
