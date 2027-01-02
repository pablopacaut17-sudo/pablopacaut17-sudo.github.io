// Parle à la page de l'application d'essai et vérifie qu'on peut vraiment jouer.
const quoi=process.argv[2],p=(await (await fetch('http://127.0.0.1:9333/json')).json()).find(x=>x.type==='page');
const ws=new WebSocket(p.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0;const att={};
ws.onmessage=m=>{const d=JSON.parse(m.data);att[d.id]?.(d)};
const js=e=>new Promise((r,x)=>{att[++n]=d=>d.result?.exceptionDetails?x(new Error(JSON.stringify(d.result.exceptionDetails).slice(0,400))):r(d.result.result.value);ws.send(JSON.stringify({id:n,method:'Runtime.evaluate',params:{expression:e,returnByValue:true,awaitPromise:true}}))});
const dors=t=>new Promise(r=>setTimeout(r,t)),clic=async s=>{await js(`document.querySelector(${JSON.stringify(s)}).click()`);await dors(700)};
const ok=(t,v)=>{console.log('ESSAI',v?'OK':'ÉCHEC',t);if(!v)process.exit(1)};
if(quoi==='partie'){
  ok('page '+p.url,p.url.endsWith('/assets/index.html'));
  console.log('ESSAI écran',await js('innerWidth+"x"+innerHeight+" page "+document.documentElement.scrollWidth+" "+navigator.userAgent.match(/Chrome.[0-9]+/)'));
  ok('voix et plein écran du téléphone',await js('typeof Tel.parler+typeof Tel.vol+typeof Tel.photo+speechSynthesis.tel')==='functionfunctionfunctiontrue');
  await js('Tel.vol(true)');await dors(900);const hv=await js('innerHeight');await js('Tel.vol(false)');await dors(900);console.log('ESSAI plein écran',hv,await js('innerHeight'));
  ok('image d’accueil',await js('document.getElementById("heros").naturalWidth===1500'));
  ok('aucune marque sur l’accueil',!(await js('document.body.innerText')).includes('Turkish'));
  await clic('#neuve');await clic('#lancer');ok('partie créée',!(await js('document.getElementById("jeu").hidden')));
  await clic('#dessus button');await clic('[data-a=ouvrirL]');await clic('[data-a=louerici]');await clic('dialog .x');await clic('#jouer');await dors(2500);
  ok('un mois joué : '+(await js('document.querySelector("dialog").innerText')).slice(0,90).replace(/\n+/g,' / '),await js('document.querySelector("dialog").open'));
  ok('pas de boutique tant que les achats sont fermés',await js('document.getElementById("btq").disabled'));
  ok('pas de débordement',await js('document.documentElement.scrollWidth<=innerWidth'));
}
if(quoi==='retour'){let v=true;for(let i=0;i<20&&v;i++){v=await js('document.querySelector("dialog").open');if(v)await dors(500)}ok('la touche retour ferme la feuille',!v)}
if(quoi==='horsligne'){ok('internet vraiment coupé',await js('fetch("https://firestore.googleapis.com/",{mode:"no-cors"}).then(()=>false,()=>true)'));ok('sans connexion : la compagnie est retrouvée',!!(await js('document.querySelector("[data-a=reprendre]")!==null')));ok('page de confidentialité incluse',await js('fetch("confidentialite.html").then(r=>r.ok)'))}
if(quoi==='vol'){
  const r=await js(`(async()=>{const E=[];addEventListener('error',e=>E.push(String(e.message)));await chargerPistes();piloter3D(volLibre({t:typeN('Airbus A320neo'),c:'NCE',r:0,e:0,ph:'fin',te:'jour',ve:'calme',as:0,g:7}),{nom:'Air Essai',teinte:3,teinte2:4,liv:0,motif:1},()=>{});
    const t0=performance.now();let c;while(!(c=document.querySelector('#v3-aide'))&&performance.now()-t0<9e4)await new Promise(r=>setTimeout(r,500));const ouv=Math.round(performance.now()-t0);if(!c)return{ouv,E,echec:'le vol ne s’ouvre pas',ecran:document.body.innerText.slice(0,200)};
    await new Promise(r=>setTimeout(r,4e3));let n=0,go=1;const b=()=>{n++;if(go)requestAnimationFrame(b)};requestAnimationFrame(b);await new Promise(r=>setTimeout(r,8e3));go=0;
    const cg=[...document.querySelectorAll('canvas')].map(x=>x.getContext('webgl')&&x).find(Boolean),gl=cg?.getContext('webgl');const px=gl&&await new Promise(r=>requestAnimationFrame(()=>{const u=new Uint8Array(4),K=new Set;for(let i=0;i<400;i++){gl.readPixels((i%20+.5)*cg.width/20|0,((i/20|0)+.5)*cg.height/20|0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,u);K.add(u[0]>>3<<10|u[1]>>3<<5|u[2]>>3)}r(K.size)}));
    return{ouv,images8s:n,webgl:!!gl,couleurs:px,taille:cg&&cg.width+'x'+cg.height,erreurGL:gl&&gl.getError(),aide:c.textContent,E}})()`);
  console.log('ESSAI vol 3D',JSON.stringify(r));ok('le vol 3D s’ouvre et dessine',r.webgl&&r.couleurs>25&&!r.erreurGL&&!r.E.length)}
process.exit(0);
