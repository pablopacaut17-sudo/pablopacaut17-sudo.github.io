// Langue du jeu. Les textes sont dans langues/xx.js, tous embarqués : ça marche hors ligne.
const LANGUES={fr:'Français',en:'English',es:'Español',pt:'Português',de:'Deutsch',hi:'हिन्दी',ar:'العربية',zh:'中文'};
const LANGUE=(()=>{let c=null;try{c=localStorage.getItem('compagnie-langue')}catch{}
  if(LANGUES[c])return c;for(const l of navigator.languages||[navigator.language||'fr']){const k=l.slice(0,2).toLowerCase();if(LANGUES[k])return k}return'en'})();
// Pour ajouter une langue : i18n/xx.txt (mêmes lignes que fr.txt), puis une ligne ici.
const LOC={fr:'fr-FR',en:'en-GB',es:'es-ES',pt:'pt-BR',de:'de-DE',it:'it-IT',tr:'tr-TR',ru:'ru-RU',ar:'ar-u-nu-latn',hi:'hi-IN',id:'id-ID',zh:'zh-CN',ja:'ja-JP'}[LANGUE];
document.documentElement.lang=LANGUE;document.documentElement.dir=LANGUE==='ar'?'rtl':'ltr';
var TXT=[];
const TR=(i,...a)=>{const s=TXT[i];return a.length?s.replace(/\{(\d)\}/g,(_,k)=>a[k]??''):s};
// Accord au pluriel. Les formes sont séparées par « ; » dans l'ordre des catégories de la langue.
const FORMES={fr:['one','other'],ru:['one','few','many'],ar:['one','two','few','many']}[LANGUE]||['one','other'],REGLE=new Intl.PluralRules(LOC);
const plur=(n,m)=>{const F=m.split(';'),c=REGLE.select(n);let i=FORMES.indexOf(c);if(i<0)i=F.length-1;return n.toLocaleString(LOC)+(LANGUE==='zh'||LANGUE==='ja'?'':' ')+(F.length===1?F[0]:F[Math.min(i,F.length-1)])};
document.write('<script src="langues/'+LANGUE+'.js"><\/script>');
