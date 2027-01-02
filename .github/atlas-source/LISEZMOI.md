# Atlas de la mondialisation : sources

Application : `/atlas-mondialisation/` (`app.js`, `index.html`, `sources.js`, `rubriques.js` s'éditent directement).
`donnees.js` et `carte.js` sont produits par `build.py` (fiches pays), `cur.py` (ports, aéroports, canaux, routes, commerce) puis `map.mjs` (positions et fond de carte).
Fichiers bruts attendus dans `../raw` : factbook/factbook.json, datasets/gdp, datasets/population, datasets/country-codes, ourairports-data. Paquets npm : world-atlas, i18n-iso-countries, d3-geo, topojson-client, sharp.
À chaque modification : augmenter le numéro de version `V` dans `sw.js`, sinon les téléphones gardent l'ancienne version.
Règles : chaque chiffre a une source et une année ; « non trouvé » plutôt qu'une invention ; débats équilibrés ; ni robot ni crédits API.
`obj.mjs` : rubrique « Voyage d'un objet ».
`rubriques.js` (dans l'application, éditable directement) : multinationales, tourisme et migrations, câbles, histoire, débats, « En ce moment ».
`extra.mjs` : tracés des câbles et des routes de la soie. `migrants.txt` : migrants par pays (ONU 2024). `energy.csv` et `co2.csv` (Our World in Data) dans `../raw`.
Version 4 : `mer.js` (bateaux, avions-cargos, accords, monnaies) s'édite directement. `produits.js` et `lieux.js` sont produits par `prod.py` puis `map.mjs`. `obj2.mjs` : neuf objets de plus. `mer.mjs` : ports en tonnes.
Dépôts publics attendus dans `../raw/mc` : crop-production-prediction (FAO), usgs-mineral-commodity-summaries, metals-production-by-country, owid-datasets, ports.
Version 5 : `monde.js` (villes, environnement, travail, culture, numérique, santé, armes, débats) s'édite directement. `monde2.js` : plastique et Big Mac. `villes.mjs`, `obj3.mjs` : villes et quatre objets. Dépôt attendu en plus : TheEconomist/big-mac-data.
Version 6 : `plus.js` (parcours guidés, page France, actualités et sources ajoutées) s'édite directement. `reseau.js` (calculateur de trajet) vient de `reseau.py` (paquet pip searoute, environ 2 minutes) puis `reseau.mjs`. Favoris, pages vues, taille du texte et couleurs : stockage local, clés `atlas-*`.
Version 8 : près de 6 millions de chiffres. Dossier `grand/` : `indic.py` (Banque mondiale via open-numbers, energy-data, co2-data), `commerce.py` (BACI du CEPII via GeorgiyKvatsbaya/mirror-flows), `autres.py` (FAO, centrales WRI, lignes OpenFlights), puis `meta.py` qui écrit `grand.js`. Noms français : `hs_fr.txt`, `ind_fr.txt`. Dépôts à cloner dans `raw/big/` sous la forme proprietaire_depot. Les fichiers `chiffres1/*.dat` sont du JSON compressé (gzip), gardés dans le cache `atlas-donnees-1` : pour les mettre à jour, changer le nom du dossier et du cache (constantes DD et DC dans app.js) et supprimer l'ancien cache.
Version 9 : 24 millions de chiffres. `ind2.py` complète `ind_fr.txt` et écrit `ind_tout.txt` (839 indicateurs), puis `indic.py`, `commerce.py`, `detail.py` (un fichier x-PAYS par vendeur), `icio.py` (OCDE 2020-2024, trade-data-lab/OECD_ICIO_2026, zip recomposé dans raw/big/icio), `autres.py` (récoltes, centrales, flotte CNUCED), `meta.py`. Dossier `chiffres2`, cache `atlas-donnees-2`. Aviation réduite à une page, à la demande de Pablo. Après `map.mjs`, vider la partie "A" de lieux.js.
Version 10 : résumé « En bref » sur chaque fiche pays, dépendances (`dep.py` -> d-dep.dat, calcul), points forts, croisement de deux indicateurs, téléchargement CSV. Les calculs de dépendance ne sont pas ajoutés au total des chiffres.

## Version 11
Recherche qui répond (`repondre`, mots dans `SYN`/`VID`), lecture des cartes année par année (`LEC` dans `anq`), pages `bloc-…` (groupes et régions, membres actuels appliqués à toutes les années) et `duel-aaa-bbb` (deux pays sur tous les indicateurs). Essai : `test_v11.py`.

## Version 12
Pages `crises` et `avant-AAAA-AAAA[-iso]` (deux années du commerce, textes dans `CRI`), `change-iso` (depuis 2000, indicateurs dans `CHI`), `annee-AAAA` (1960 à 2025), questions avec une année dans la recherche. Essai : `test_v12.py`.

## Version 13
`grand/plus13.py` ajoute 76 indicateurs (thèmes 16 à 20, fichiers i16 à i20) et les fichiers g-*.dat : migrants et réfugiés entre pays, prix mensuels, mines, 28 détroits, Maddison, baromètre. Sources clonées : dépôts `datasets/*` (DataHub), `cran/refugees` (HCR), copie du Pink Sheet. À lancer après `meta.py`. Pages `migr-`, `refu-`, `prix-`, `mine-`, `detroit-`, `long`, `barometre`. OICA et SIPRI n'ont pas été repris : leurs conditions ne le permettent pas librement. Essais : `test_v13.py`, `verif_v13.py` (comparaison aux fichiers d'origine).

## Version 14
Grands textes (chiffres clés et axes ne débordent plus), cartes décrites par « couleur vive », juste aussi en mode sombre. Essai : `test_taille_texte.py`.

## Version 15
`QS` dans app.js : 18 questions, réponses calculées (`question-…`). `sol-iso` : mines d'un pays. `voir()` relie produits, codes douaniers, prix et mines. Essais : `test_v15.py`, `verif_v15.py`.

## Version 16
`CHN` dans app.js : 48 chaînes de fabrication (`chaine-…`, `chaines`), faites de codes douaniers à 4 chiffres. `rupt()` signale les sauts aux années de révision des codes. 11 mots de plus au lexique. Essais : `test_v16.py`, `verif_v16.js`.

## Version 17
Accueil réorganisé (`GRP`), `plan`, « Mon pays » (`mpl()`, stockage local), fiches pays avec clients et produits CEPII 2024 (`avecH`), langues par pays (`grand/langues.mjs`, à lancer après `plus13.py`). Essais : `test_v17.py`, `test_liens.py` (liens morts).

## Version 19
`grand/plus19.py` (à lancer après `langues.mjs`) écrit `g-liens.dat` : gaz de l'UE (Eurostat), vetos (ONU), sanctions (OFAC), satellites (GCAT), migrants disparus par zone (OIM), terres (Land Matrix). Pages `lien-aaa-bbb`, `gaz`, `gaz-iso`, `terres`, `terre-iso`, `sanctions`, `vetos`, `satellites`, `disparus`. La recherche ignore les petits mots. Essais : `test_v19.py`, `verif_v19.js`.

## Version 20
`grand/plus20.py` (après `plus19.py`) écrit `g-inventions.dat` : base CHAT ramenée à la population, valeurs aberrantes retirées (liste affichée). Pages `inventions`, `invention-xxx` (`INV`). Treize questions de plus (`QS.push`). Essais : `test_v20.py`, `verif_v20.py`.

## Version 21
`grand/plus21.py` (après `plus20.py`) écrit `g-monde.dat` (guerres UCDP, eau Aqueduct) et `i21.dat` (thème 21 : bonheur, eau, Ukrainiens protégés, satellites, terres ; sources dans `SRQ`). Pages `guerres`, `guerre-iso`, `eau`. Quatre débats et six parcours ajoutés dans app.js (`R2.deb.push`, `R5.parc.push`) : leurs chiffres sont écrits à la main, à revoir si les données changent. Essais : `test_v21.py`, `verif_v21.py`.

## Version 22
`grand/plus22.py` (après `plus21.py`) écrit `g-climat.dat` (NASA, NOAA, casques bleus). Pages `climat`, `casques`. Recherche par sujet (`SJ`, `sujets`), capitales, habitants d'un pays dans un autre (`gens9`), repli quand aucun texte ne contient tous les mots. Migrants ou réfugiés absents de la base : « non trouvé », plus « 0 ». Fiches pays : liens rangés en quatre groupes. Essais : `test_v22.py` (parcourt tout le site : clair, sombre, grand texte, contrastes), `test_recherche.py` (143 questions).

## Version 23
Relecture : nombre de débats calculé, titres des dépendances entre deux pays, six records de plus.

## Version 24
Vitesse : `grand/fiches.py`, à lancer en tout dernier après chaque changement de données, écrit `e-fiches-XXXX.dat` (résumé, clients et produits de chaque pays ; le nom change avec le contenu, `GD.fi`). Sans ce fichier, la fiche se calcule comme avant. Essais : `verif_v24.py` (fiches identiques avec et sans), `mesure_vitesse.py`.

## Version 25
`grand/maj_fiches.mjs` (après `map.mjs` et les données de `grand/`, avant `fiches.py`) remplace dans donnees.js les valeurs du Factbook par les plus récentes de la Banque mondiale et de l ONU. La page Comparer utilise le commerce de 2024.

## Version 26
Heure, visas, frontières, indépendances, religions, drogues, football, population 1950-2100, carte d identité des pays.
Ordre : `grand/plus26.py` (g-pays, g-foot, i22), `grand/plus27.py` (g-avenir), `grand/pop_manquante.mjs`, puis `fiches.py` si le résumé change. `fbk.py` lit le Factbook. Visas : base libre arrêtée au 12 janvier 2025 (la suite ne donne pas de droits sur ses données).

## Version 28
Accueil court (Mes rubriques au choix, rubriques repliées), pages `actualite`, `mes-rubriques`, `manques` (recherches sans réponse, gardées sur l appareil). Actualités : tableau `actu` de rubriques.js, complété dans plus.js.

## Version 29
Pauvreté, IDH, PIB, inégalités, santé, école, libertés, armées, hard power, soft power, bilan par pays. `grand/plus29.py` (après tous les autres plusNN.py) écrit g-niveau.dat : dernier chiffre connu depuis 2012.

## Version 30
Toutes les pages rangées en dix thèmes (`THM`), pages `themes`, `menu-…` et `az`, lien vers le thème en haut de chaque page et pages voisines en bas (`situer`). Milliards au lieu de billions, drapeaux, page `nobel` (base CC0, `plus30.py`). Toute nouvelle page doit être ajoutée dans `THM`.

## Version 31
Treize pages : relief, catastrophes, poles, especes, patrimoine, capitales, fetes, coups, tension, asile, logement, quotidien, abonnes. Données `g-terre.dat`, `g-etats.dat`, `i23.dat`, `i24.dat` (`plus31.py`, dépôts DataHub et Factbook). Base des famines (World Peace Foundation) écartée : droits réservés.

## Version 32
Pages convertisseur (BCE), inflation, revenus, limites, amazonie, elnino ; tableaux femmes, enfants, propre ; trois questions et cinq débats de plus ; « 100 euros en roupies » dans la recherche. Données `g-actuel.dat` et `i25.dat` (`plus32.py`). Avant de créer un fichier de données, vérifier que son nom n'existe pas déjà.

## Version 33
Fiche pays en onglets (`onglets33`), recherche qui montre d'abord la bonne page (`VED`, à compléter pour chaque nouveau sujet), page `definition`.

## Version 34
Unité écrite au-dessus de chaque courbe (`courbe`, options `u` et `t`), sources repliées quand il y en a plusieurs (`src`), questions et débats rangés par sujet (`GQ34`, `GD34` : y ajouter les nouveaux), comparaison avec « En bref », recherches récentes, même PIB partout (`corr34`).

## Version 35
Mots du lexique à toucher dans les pages (`MT35` relie un mot écrit à une entrée de `LX`), bouton « Écouter cette page » (voix du téléphone, `ecoute35`), pays du jour (`pdj35`).

## Version 36
Trois sources écrasées par des homonymes corrigées (`wri`, `cofer`, `onuv`). À chaque version, lancer `node verifier-sources.js` dans le dossier de l'application : il doit n'afficher qu'un nombre. Année commune écrite une seule fois sous les classements (`rang`), filtre automatique au-dessus des listes de 30 lignes et plus (`filtre37`), récoltes avec tonnage et premier producteur.

## Version 37
Pages : peche, ocean, assiette, vivres, cafe-cacao, carburants, maladies, corruption, peine-mort, essais, debris, incertitude, deficit, accidents. Débats : viande, equitable, impot, ia. Questions : essence, poissons, viande. Parcours : assiette. Données : `plus37.py` -> g-mers.dat, g-table.dat, g-suivi.dat, i26.dat (thème 26). Recherche : deux pays avec « comparer », « contre », « et » ; viande mangée ou vendue.

## Version 38
Pages : prets-chine, defauts, dette-usa, budget-ue, taxes-usa, logistique, petrole, energie-maison, chaleur, paysage, elevage, volcans, langues-danger, salaires, greves, prisons, droits-femmes, europe, mariages, ia. Questions : chineprets, chaud, langues. Bilan d'un pays et records complétés avec les versions 37 et 38. Données : `plus38.py` -> g-dettes.dat, g-planete.dat, g-societe.dat, i27.dat, i28.dat. Liste complète des jeux de données libres de DataHub : https://datahub.io/sitemap.xml (chemins `/core/…`).

## Version 39
Douze thèmes au lieu de dix (`THM`) : La nourriture et L'Europe en plus. Pages : progres, electrique, morts-europe, regions, courses, trains, poubelles, nuits, inventeurs, acceleration, nouveautes. Accueil : bloc « Nouveau » (`NV39`, à compléter en tête à chaque version). Fiche pays : « Au quotidien » (`quoti39`). Données : `plus39.py` -> g-europe.dat, g-mieux.dat, i29.dat.

## Version 40

Pages OTAN, Brexit, impôts, milliardaires, piraterie, homosexualité, jeunes ; questions « Combien de pays ? » et « Où vit-on le mieux ? » ; « Au quotidien » dans la comparaison de deux pays ; nouvelles d'Ormuz au 2 janvier 2027 ; une vingtaine de recherches corrigées ; équipes de football des territoires (Martinique, Guadeloupe…) ouvertes. Les données (ONS, ministère de l'Intérieur britannique, OCDE via DataHub ; OTAN via Visual Capitalist) sont écrites directement dans app.js : IR40, CF40, UE40, MI40, OT40, MD40.

## Version 41

17 pages : continents (et une page par continent), Airbnb, géants du numérique, enseignes, faillites, cyberattaques, OGM, Jeux olympiques, épidémies, murs, Lune, ponts et tours, quatre tableaux sur l'Europe, fruits et poisson. Données : plus41.py crée g-villes.dat, i30.dat et i31.dat (thèmes 30 et 31). Route ajoutée : continent-<nom>.

## Version 42

Pages gaz en réserve, loyers, dettes d'Europe, cerisiers de Kyoto (plus42.py crée g-hiver.dat) ; 3 débats (Airbnb, OGM, murs), 4 questions, 2 parcours ; bilan d'un pays et recherche complétés.

## Version 43

Correction : liste « Tous ses pays » des pages continent.

## Version 44

Pages « Vrai ou faux ? » (ID44) et petits colis ; débat sur les petits colis ; questions taille des pays et Chine ; une trentaine de recherches corrigées.

## Version 45

Pages BYD contre Tesla, pétrole et gaz américains, frontière du Mexique, entreprises françaises ; impôts de 143 pays (thème 32, i32.dat) ; g-usa.dat ; filtre en haut des grands menus ; recherche : œ = oe.

## Version 46

La page « Ce qui a changé » affiche d'abord les chiffres, puis charge le commerce. Traits de légende dessinés au lieu d'être écrits.

## Version 47

Page crise-ormuz (chronologie, Brent jour par jour, navires par jour) ; nouvelles du 2 janvier au soir ; « En ce moment » en haut de l'accueil ; recherche dans les questions et les débats ; recherche « ormuz », « crise pétrole ».

## Version 48

Pages robots, liquide, porte-avions, armes-feu, crise-1929, amerique-nord, animaux ; débats robots et argent liquide ; courbe de la France dans « La montée de la Chine » ; recherches ajoutées.
