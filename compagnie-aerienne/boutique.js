// Boutique du jeu. AUCUN paiement n'est possible tant que Caisse.prete() est faux.
// Sur le Play Store, seule la facturation Google Play est permise pour ces objets : l'application fournira
// window.AchatsAndroid (acheter, prix, retrouver). Le site n'a aucun moyen de paiement.
const ARTICLES=[
  {id:'argent1',prix:'0,99 €',nom:TR(382),txt:TR(383),m:5e6},
  {id:'argent2',prix:'2,99 €',nom:TR(384),txt:TR(385),m:20e6},
  {id:'argent3',prix:'6,99 €',nom:TR(386),txt:TR(387),m:75e6},
  {id:'avion1',prix:'1,99 €',nom:TR(388),txt:TR(389),choix:a=>a.neuf&&a.y<=2026&&a.s<=240&&a.s>=60&&a.r<9000},
  {id:'avion2',prix:'4,99 €',nom:TR(390),txt:TR(391),choix:a=>a.neuf&&a.y<=2026&&a.s>240},
  {id:'directeur',prix:'4,99 €',nom:TR(392),unique:1,txt:TR(1208)}
];
const COULEURS_LIBRES=12;
const Caisse={prete:()=>!!window.AchatsAndroid?.pret,visible:()=>!EDITION.boutique||Caisse.prete(),
  prix:x=>window.AchatsAndroid?.prix?.(x.id)||x.prix};
const Droits=(()=>{const K='compagnie-droits';let L=[];try{L=JSON.parse(localStorage.getItem(K))||[]}catch{}
  return{a:id=>L.includes(id),ajoute:id=>{if(!L.includes(id))L.push(id);try{localStorage.setItem(K,JSON.stringify(L))}catch{}}}})();
// Remet l'article acheté. Appelée uniquement après confirmation du paiement par la boutique d'applications.
// Argent et avions achetés : la compagnie quitte le classement des joueurs, pour rester juste avec ceux qui n'achètent rien.
const avantage=x=>!!(x.m||x.choix), enDefiJour=S=>S.x?.defi?.id==='jour'&&!S.x.defi.f;
function livrer(S,id,modele){
  const x=ARTICLES.find(a=>a.id===id);if(!x)return null;
  if(avantage(x))ext(S).ach=1;
  if(x.m){S.caisse+=x.m;return TR(394,x.m/1e6)}
  if(x.choix){if(!AVIONS[modele]||!x.choix(AVIONS[modele]))return null;const v=nouvelAvion(S,modele,'neuf');v.paye=0;v.neuf=false;S.avions.push(v);return TR(395,AVIONS[modele].nom)}
  Droits.ajoute(id);return TR(396);
}
