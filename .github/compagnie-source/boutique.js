// Boutique du jeu. AUCUN paiement n'est possible tant que Caisse.prete() est faux.
// Sur le Play Store, seule la facturation Google Play est permise pour ces objets : l'application fournira
// window.AchatsAndroid (acheter, prix, retrouver). Le site n'a aucun moyen de paiement.
const ARTICLES=[
  {id:'argent1',prix:'0,99 €',nom:'Coup de pouce',txt:'5 M€ d’argent du jeu dans la caisse.',m:5e6},
  {id:'argent2',prix:'2,99 €',nom:'Belle avance',txt:'20 M€ d’argent du jeu dans la caisse.',m:20e6},
  {id:'argent3',prix:'6,99 €',nom:'Gros investisseur',txt:'75 M€ d’argent du jeu dans la caisse.',m:75e6},
  {id:'avion1',prix:'1,99 €',nom:'Un avion neuf, moyen-courrier',txt:'Choisis un modèle encore produit, jusqu’à 240 sièges. Il est à toi, sans loyer.',choix:a=>a.neuf&&a.y<=2026&&a.s<=240&&a.s>=60&&a.r<9000},
  {id:'avion2',prix:'4,99 €',nom:'Un avion neuf, long-courrier',txt:'Choisis un gros porteur encore produit. Il est à toi, sans loyer.',choix:a=>a.neuf&&a.y<=2026&&a.s>240},
  {id:'directeur',prix:'4,99 €',nom:'Pack Directeur',unique:1,txt:'Une seule fois, pour toutes tes compagnies : jouer jusqu’à 12 mois d’un coup, et décorer tes avions avec 6 couleurs, 6 dessins de queue et 6 livrées exclusives. Du confort et du style, aucun avantage au classement.'}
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
  if(x.m){S.caisse+=x.m;return x.m/1e6+' M€ ajoutés à ta caisse.'}
  if(x.choix){if(!AVIONS[modele]||!x.choix(AVIONS[modele]))return null;const v=nouvelAvion(S,modele,'neuf');v.paye=0;v.neuf=false;S.avions.push(v);return AVIONS[modele].nom+' livré : il t’attend dans l’onglet Avions.'}
  Droits.ajoute(id);return'Pack Directeur activé pour toutes tes compagnies.';
}
