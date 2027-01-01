# Atlas de la mondialisation : sources

Application : `/atlas-mondialisation/` (`app.js`, `index.html`, `sources.js`, `rubriques.js` s'éditent directement).
`donnees.js` et `carte.js` sont produits par `build.py` (fiches pays), `cur.py` (ports, aéroports, canaux, routes, commerce) puis `map.mjs` (positions et fond de carte).
Fichiers bruts attendus dans `../raw` : factbook/factbook.json, datasets/gdp, datasets/population, datasets/country-codes, ourairports-data. Paquets npm : world-atlas, i18n-iso-countries, d3-geo, topojson-client, sharp.
À chaque modification : augmenter le numéro de version `V` dans `sw.js`, sinon les téléphones gardent l'ancienne version.
Règles : chaque chiffre a une source et une année ; « non trouvé » plutôt qu'une invention ; débats équilibrés ; ni robot ni crédits API.
`obj.mjs` : rubrique « Voyage d'un objet ».
`rubriques.js` (dans l'application, éditable directement) : multinationales, tourisme et migrations, câbles, histoire, débats, « En ce moment ».
`extra.mjs` : tracés des câbles et des routes de la soie. `migrants.txt` : migrants par pays (ONU 2024). `energy.csv` et `co2.csv` (Our World in Data) dans `../raw`.
