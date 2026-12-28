// Langue du jeu. Les textes sont dans langues/xx.js, tous embarqués : ça marche hors ligne.
const LANGUES={en:'English',zh:'中文',hi:'हिन्दी',es:'Español',ar:'العربية',fr:'Français',bn:'বাংলা',pt:'Português',id:'Bahasa Indonesia',ur:'اردو',ru:'Русский',de:'Deutsch',ja:'日本語',mr:'मराठी',vi:'Tiếng Việt'};
const LANGUE=(()=>{let c=null;try{c=localStorage.getItem('compagnie-langue')}catch{}
  if(LANGUES[c])return c;for(const l of navigator.languages||[navigator.language||'fr']){const k=l.slice(0,2).toLowerCase();if(LANGUES[k])return k}return'en'})();
// Pour ajouter une langue : i18n/xx.txt (mêmes lignes que fr.txt), puis une ligne ici.
const LOC={en:'en-GB',zh:'zh-CN',hi:'hi-IN',es:'es-ES',ar:'ar-u-nu-latn',fr:'fr-FR',bn:'bn-u-nu-latn',pt:'pt-BR',id:'id-ID',ur:'ur-PK-u-nu-latn',ru:'ru-RU',de:'de-DE',ja:'ja-JP',mr:'mr-u-nu-latn',vi:'vi-VN'}[LANGUE];
document.documentElement.lang=LANGUE;const DROITE=LANGUE==='ar'||LANGUE==='ur';document.documentElement.dir=DROITE?'rtl':'ltr';
var TXT=[];
const TR=(i,...a)=>{const s=TXT[i];return a.length?s.replace(/\{(\d)\}/g,(_,k)=>a[k]??''):s};
// Accord au pluriel. Les formes sont séparées par « ; » dans l'ordre des catégories de la langue.
const FORMES={fr:['one','other'],ru:['one','few','many'],ar:['one','two','few','many']}[LANGUE]||['one','other'],REGLE=new Intl.PluralRules(LOC);
const plur=(n,m)=>{const F=m.split(';'),c=REGLE.select(n);let i=FORMES.indexOf(c);if(i<0)i=F.length-1;return n.toLocaleString(LOC)+(LANGUE==='zh'||LANGUE==='ja'?'':' ')+(F.length===1?F[0]:F[Math.min(i,F.length-1)])};
document.write('<script src="langues/'+LANGUE+'.js"><\/script>');
