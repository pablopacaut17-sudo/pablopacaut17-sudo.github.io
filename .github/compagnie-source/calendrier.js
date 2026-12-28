// Vrais événements qui remplissent les avions. mois 0-11, villes, nom, effet sur la demande, années (vide = chaque année)
const CALENDRIER=[
 [1,'GIG','Carnaval de Rio',1.45],[1,'MSY','Mardi gras de La Nouvelle-Orléans',1.4,[2027,2028,2029]],[1,'VCE','Carnaval de Venise',1.3],[1,'NCE','Carnaval de Nice',1.2],
 [1,'PEK PVG CAN HKG SIN KUL TPE','Nouvel An lunaire',1.35,[2027,2029,2030]],[0,'PEK PVG CAN HKG SIN KUL TPE','Nouvel An lunaire',1.35,[2028]],
 [2,'VLC','Fallas de Valence',1.3],[2,'DUB','Fête de la Saint-Patrick',1.3],[2,'HND KIX','Floraison des cerisiers',1.3],[2,'DEL JAI VNS','Fête de Holi',1.25],
 [3,'BKK CNX','Songkran, le Nouvel An thaï',1.3],[3,'SVQ','Feria de Séville',1.35],[3,'AMS','Fête du Roi aux Pays-Bas',1.2],
 [4,'JED MED','Hajj',1.8,[2027,2028]],[3,'JED MED','Hajj',1.8,[2029]],[4,'NCE','Festival de Cannes et Grand Prix de Monaco',1.45],
 [5,'CDG ORY','Salon du Bourget',1.2,[2027,2029,2031]],[5,'GRU GIG BSB CNF POA REC SSA FOR','Été du football féminin au Brésil',1.35,[2027]],
 [5,'LHR MAN BHX NCL GLA CWL DUB','Été du football au Royaume-Uni et en Irlande',1.35,[2028]],[6,'LAX','Été du sport à Los Angeles',1.6,[2028]],
 [6,'LHR','Tournoi de Wimbledon',1.15],[6,'YYC','Stampede de Calgary',1.5],[6,'BRU','Tomorrowland',1.35],[6,'BIO','San Fermín, près de Bilbao',1.2],[6,'AVN MRS','Festival d’Avignon',1.2],
 [7,'EDI','Festivals d’Édimbourg',1.5],[7,'BUD','Festival Sziget',1.35],[7,'ORK SNN','Festivals d’été irlandais',1.1],
 [8,'MUC','Fête de la bière de Munich',1.45],[8,'SIN','Grand Prix de Singapour',1.3],
 [9,'SYD MEL PER BNE ADL','Fête du rugby en Australie',1.4,[2027]],[10,'SYD MEL','Fin de la fête du rugby en Australie',1.35,[2027]],
 [9,'JNB CPT DUR','Fête du cricket en Afrique du Sud',1.35,[2027]],[10,'JNB CPT','Fête du cricket en Afrique du Sud',1.3,[2027]],
 [9,'DEL BOM BLR CCU MAA HYD','Diwali',1.35,[2027,2028]],[10,'DEL BOM BLR CCU MAA HYD','Diwali',1.35,[2029,2030]],[9,'CCU','Durga Puja',1.35],
 [9,'ABQ','Fête des montgolfières d’Albuquerque',1.5],[9,'MEX OAX','Fête des Morts',1.25],
 [10,'DXB','Salon aéronautique de Dubaï',1.25,[2027,2029,2031]],[10,'LAS','Grand Prix de Las Vegas',1.25],[10,'JFK','Marathon de New York et Thanksgiving',1.2],
 [11,'LYS','Fête des Lumières',1.35],[11,'SXB NUE CGN VIE','Marchés de Noël',1.35],[11,'MIA','Art Basel Miami Beach',1.2],[11,'RVN KTT','Saison du Père Noël en Laponie',1.6]
];
const memCal={},evenements=m=>memCal[m]??=(()=>{const o={};for(const [mo,v,nom,x,ans] of CALENDRIER)if(mo===m%12&&(!ans||ans.includes(2027+Math.floor(m/12))))for(const c of v.split(' '))if(VILLES[c])o[c]={nom,x};return o})();
