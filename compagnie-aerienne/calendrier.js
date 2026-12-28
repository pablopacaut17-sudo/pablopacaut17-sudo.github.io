// Vrais événements qui remplissent les avions. mois 0-11, villes, nom, effet sur la demande, années (vide = chaque année)
const CALENDRIER=[
 [1,'GIG',TR(6),1.45],[1,'MSY',TR(7),1.4,[2027,2028,2029]],[1,'VCE',TR(8),1.3],[1,'NCE',TR(9),1.2],
 [1,'PEK PVG CAN HKG SIN KUL TPE',TR(10),1.35,[2027,2029,2030]],[0,'PEK PVG CAN HKG SIN KUL TPE',TR(10),1.35,[2028]],
 [2,'VLC',TR(11),1.3],[2,'DUB',TR(12),1.3],[2,'HND KIX',TR(13),1.3],[2,'DEL JAI VNS',TR(14),1.25],
 [3,'BKK CNX',TR(15),1.3],[3,'SVQ',TR(16),1.35],[3,'AMS',TR(17),1.2],
 [4,'JED MED','Hajj',1.8,[2027,2028]],[3,'JED MED','Hajj',1.8,[2029]],[4,'NCE',TR(18),1.45],
 [5,'CDG ORY',TR(19),1.2,[2027,2029,2031]],[5,'GRU GIG BSB CNF POA REC SSA FOR',TR(20),1.35,[2027]],
 [5,'LHR MAN BHX NCL GLA CWL DUB',TR(21),1.35,[2028]],[6,'LAX',TR(22),1.6,[2028]],
 [6,'LHR',TR(23),1.15],[6,'YYC',TR(24),1.5],[6,'BRU','Tomorrowland',1.35],[6,'BIO',TR(25),1.2],[6,'AVN MRS',TR(26),1.2],
 [7,'EDI',TR(27),1.5],[7,'BUD',TR(28),1.35],[7,'ORK SNN',TR(29),1.1],
 [8,'MUC',TR(30),1.45],[8,'SIN',TR(31),1.3],
 [9,'SYD MEL PER BNE ADL',TR(32),1.4,[2027]],[10,'SYD MEL',TR(33),1.35,[2027]],
 [9,'JNB CPT DUR',TR(34),1.35,[2027]],[10,'JNB CPT',TR(34),1.3,[2027]],
 [9,'DEL BOM BLR CCU MAA HYD','Diwali',1.35,[2027,2028]],[10,'DEL BOM BLR CCU MAA HYD','Diwali',1.35,[2029,2030]],[9,'CCU','Durga Puja',1.35],
 [9,'ABQ',TR(35),1.5],[9,'MEX OAX',TR(36),1.25],
 [10,'DXB',TR(37),1.25,[2027,2029,2031]],[10,'LAS',TR(38),1.25],[10,'JFK',TR(39),1.2],
 [11,'LYS',TR(40),1.35],[11,'SXB NUE CGN VIE',TR(41),1.35],[11,'MIA','Art Basel Miami Beach',1.2],[11,'RVN KTT',TR(42),1.6]
];
const memCal={},evenements=m=>memCal[m]??=(()=>{const o={};for(const [mo,v,nom,x,ans] of CALENDRIER)if(mo===m%12&&(!ans||ans.includes(2027+Math.floor(m/12))))for(const c of v.split(' '))if(VILLES[c])o[c]={nom,x};return o})();
