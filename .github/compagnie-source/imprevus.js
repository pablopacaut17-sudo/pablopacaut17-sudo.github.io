// Les imprévus du vol complet : une situation, deux réponses, et l'explication. Les bonnes réponses suivent les vraies règles.
const Imprevus=[
  {p:'cr',a:()=>1,q:'Un orage barre la route, droit devant.',o:'Le contourner',n:'Passer au travers',r:'Un pilote contourne toujours un orage, d’au moins 35 km : grêle, foudre et fortes secousses.',s:1},
  {p:'cr de',a:F=>F.A.y>=1990&&!F.petit,q:'« TRAFFIC ! CLIMB ! » L’alarme dit de monter. La tour, elle, dit de descendre.',o:'Monter, comme l’alarme',n:'Descendre, comme la tour',r:'L’alarme anticollision passe toujours avant la tour. Les deux avions reçoivent des ordres opposés.'},
  {p:'cr',a:(F,m)=>m.fl>=300,q:'La pression baisse dans la cabine.',o:'Mettre les masques et descendre',n:'Chercher la panne d’abord',r:'À cette altitude, on perd connaissance en moins d’une minute. Les masques d’abord, puis la descente vers 3 000 m.'},
  {p:'mo de',a:()=>1,q:'Nuage épais et température de −5 °C : du givre se forme.',o:'Allumer l’antigivrage',n:'Chauffer la cabine',r:'Le givre déforme l’aile et la fait moins porter. L’antigivrage chauffe les ailes et les moteurs.'},
  {p:'cr mo',a:F=>F.nm>1,q:'La pression d’huile d’un moteur baisse.',o:'Réduire ce moteur et surveiller',n:'Lui donner plus de gaz',r:'Sans huile, un moteur chauffe et casse. On le ménage, et un avion de ligne vole très bien avec un moteur en moins.'},
  {p:'cr',a:()=>1,q:'Un passager fait un malaise grave. Un médecin à bord s’en occupe.',o:'Demander une arrivée prioritaire',n:'Ne rien dire à la tour',r:'La tour fait passer l’avion devant les autres, et les secours attendent à la porte.'},
  {p:'cr mo de',a:()=>1,q:'La radio ne marche plus. Plus personne ne répond.',o:'Afficher 7600 au transpondeur',n:'Faire demi-tour sans prévenir',r:'7600 veut dire « panne radio » partout dans le monde. La tour comprend et te fait de la place.'},
  {p:'cr',a:F=>!F.piston,q:'Le vent de face est plus fort que prévu et le carburant baisse vite.',o:'Changer d’altitude',n:'Accélérer pour arriver plus tôt',r:'Aller plus vite brûle beaucoup plus. À une autre altitude, le vent est souvent plus faible.'}
];
const Imprevu={
  // un imprévu en croisière à chaque vol, et parfois un autre en montée ou en descente
  pret(s){const T=s.rte,m=s.mi;if(!T||!m||T.att||T.fini)return null;if(T.iv==null){T.iv=T.sens==='cr'||Math.random()<.45?.25+Math.random()*.35:9}if(T.f<T.iv)return null;T.iv=9;m.iv??=[];const L=Imprevus.map((e,i)=>i).filter(i=>!m.iv.some(v=>v[0]===i)&&Imprevus[i].p.includes(T.sens)&&Imprevus[i].a(s.F,m));return L.length?L[Math.floor(Math.random()*L.length)]:null},
  // le confort : inclinaison, secousses, toucher
  confort(s,dt){const m=s.mi;if(!m||s.sol||s.rte||dt<=0){s.cvz=null;return}m.cf??=100;if(s.cvz==null){s.cvz=s.vz;s.caz=0;return}const a=(s.vz-s.cvz)/dt;s.cvz=s.vz;s.caz+=(borne(a,-15,15)-s.caz)*Math.min(1,dt*3);const p=Math.max(0,Math.abs(s.caz)-2.2)*2.2+Math.max(0,Math.abs(s.ph)-31)*.35;m.cf=Math.max(0,m.cf-p*dt)},
  perdre(s,n){if(s.mi)s.mi.cf=Math.max(0,(s.mi.cf??100)-n)}
};
