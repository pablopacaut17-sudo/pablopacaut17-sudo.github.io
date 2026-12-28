// Contenu réservé à la future version complète (achat unique). AUCUN paiement ici.
// toutOuvert=true : tout le jeu est accessible. Dans l'application, mettre false,
// puis versionComplete=true quand la boutique confirme l'achat.
// boutique=true : application Android (image sans marque et données sous licence libre, voir .github/android/assembler.py).
const EDITION={boutique:false,toutOuvert:true,versionComplete:false,
  gratuit:{hub:['LYS','MRS','CDG','CMN','YUL','DEL'],avion:['AT4','ATR','E95','A223','B38','A320','XLR','A330']}};
const verrou=(genre,id)=>!EDITION.toutOuvert&&!EDITION.versionComplete&&!EDITION.gratuit[genre].includes(id);
