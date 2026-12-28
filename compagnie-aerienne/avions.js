// 200 avions de ligne réels, chiffres typiques et arrondis.
// Nom|sièges|autonomie km|vitesse km/h|année|type|N si on peut encore l'acheter neuf|identifiant ancien
// type : h 2 hélices, H 4 hélices, m 1 hélice, j 2 réacteurs sous l'aile, r 2 réacteurs arrière, t 3 réacteurs, q 4 sous l'aile, Q 4 arrière, p deux ponts, c supersonique
const AVIONS={};
`ATR 42-600|48|1300|535|2012|h|N|AT4
ATR 72-600|70|1500|510|2011|h|N|ATR
Embraer E195-E2|132|4800|830|2019|j|N|E95
Airbus A220-300|145|6300|830|2016|j|N|A223
Boeing 737-8|178|6500|839|2017|j|N|B38
Airbus A320neo|180|6000|833|2016|j|N|A320
Airbus A321neo|220|7000|833|2017|j|N|A21N
Airbus A321XLR|200|8500|833|2024|j|N|XLR
Airbus A330-900|290|13000|871|2018|j|N|A330
Boeing 787-9|294|14000|903|2014|j|N|B789
Airbus A350-900|325|15000|903|2015|j|N|A350
Boeing 777-300ER|370|13600|905|2004|j||B77W
Airbus A350-1000|370|16000|903|2018|j|N|A35K
Airbus A380-800|510|15000|903|2007|p||A388
Airbus A300B2|250|3000|870|1974|j
Airbus A300B4|266|5400|870|1975|j
Airbus A300-600|266|6800|833|1984|j
Airbus A300-600R|266|7500|833|1988|j
Airbus A310-200|220|6500|850|1983|j
Airbus A310-300|220|8000|850|1985|j
Airbus A318|107|5700|829|2003|j
Airbus A319|124|6900|829|1996|j
Airbus A319neo|140|6900|833|2019|j|N
Airbus A320-100|150|3500|829|1988|j
Airbus A320-200|164|6100|829|1989|j
Airbus A321-100|185|4300|829|1994|j
Airbus A321-200|200|5900|829|1997|j
Airbus A321LR|206|7400|833|2018|j|N
Airbus A330-200|250|13400|871|1998|j
Airbus A330-300|290|11700|871|1994|j
Airbus A330-800|250|15000|871|2020|j|N
Airbus A340-200|240|12400|871|1993|q
Airbus A340-300|280|13500|871|1993|q
Airbus A340-500|293|16600|871|2003|q
Airbus A340-600|350|14400|871|2002|q
Airbus A220-100|120|6300|830|2016|j|N
ATR 42-300|48|1100|490|1985|h
ATR 42-500|48|1300|555|1995|h
ATR 72-200|66|1300|510|1989|h
ATR 72-500|68|1500|510|1997|h
Boeing 707-120|140|6500|960|1958|q
Boeing 707-320|150|9900|960|1959|q
Boeing 720|130|6000|960|1960|q
Boeing 717-200|110|3800|811|1999|r
Boeing 727-100|110|4200|930|1964|t
Boeing 727-200|150|4400|930|1967|t
Boeing 737-100|100|2800|780|1968|j
Boeing 737-200|115|4200|780|1968|j
Boeing 737-300|130|4200|790|1984|j
Boeing 737-400|150|3800|790|1988|j
Boeing 737-500|110|4400|790|1990|j
Boeing 737-600|115|5900|828|1998|j
Boeing 737-700|132|6200|828|1998|j
Boeing 737-800|170|5400|828|1998|j
Boeing 737-900|180|5000|828|2001|j
Boeing 737-900ER|184|5900|828|2007|j
Boeing 737-7|146|7000|839|2026|j|N
Boeing 737-8-200|197|5000|839|2021|j|N
Boeing 737-9|195|6100|839|2018|j|N
Boeing 737-10|210|5700|839|2026|j|N
Boeing 747-100|400|9000|895|1970|p
Boeing 747SP|280|12300|895|1976|p
Boeing 747-200|400|12100|895|1971|p
Boeing 747-300|420|11700|905|1983|p
Boeing 747-400|416|13400|913|1989|p
Boeing 747-8|467|14300|914|2012|p
Boeing 757-200|200|7200|854|1983|j
Boeing 757-300|243|6300|854|1999|j
Boeing 767-200|200|7200|851|1982|j
Boeing 767-200ER|200|12200|851|1984|j
Boeing 767-300|250|7200|851|1986|j
Boeing 767-300ER|250|11000|851|1988|j
Boeing 767-400ER|270|10400|851|2000|j
Boeing 777-200|320|9700|905|1995|j
Boeing 777-200ER|313|13000|905|1997|j
Boeing 777-200LR|301|15800|905|2006|j
Boeing 777-300|380|11100|905|1998|j
Boeing 777-9|426|13500|905|2027|j|N
Boeing 787-8|248|13500|903|2011|j|N
Boeing 787-10|336|11700|903|2018|j|N
Embraer EMB 110 Bandeirante|18|1900|410|1973|h
Embraer EMB 120 Brasilia|30|1700|550|1985|h
Embraer ERJ 135|37|3200|830|1999|r
Embraer ERJ 145|50|2800|830|1996|r
Embraer E170|72|3900|830|2004|j
Embraer E175|78|4000|830|2005|j|N
Embraer E190|98|4500|830|2005|j
Embraer E195|112|4200|830|2006|j
Embraer E190-E2|104|5200|830|2018|j|N
Bombardier CRJ100|50|1800|786|1992|r
Bombardier CRJ200|50|3000|786|1996|r
Bombardier CRJ700|70|2500|829|2001|r
Bombardier CRJ900|85|2900|829|2003|r
Bombardier CRJ1000|100|3000|829|2010|r
De Havilland Dash 7|50|1300|420|1978|H
De Havilland Dash 8-100|37|1800|500|1984|h
De Havilland Dash 8-300|50|1700|530|1989|h
De Havilland Dash 8-400|78|2000|660|2000|h
De Havilland DHC-6 Twin Otter|19|1400|300|1966|h
De Havilland Twin Otter Classic 300-G|19|1400|310|2025|h|N
Douglas DC-3|28|2400|330|1936|h
Douglas DC-4|60|5300|365|1942|H
Douglas DC-6|80|6000|500|1947|H
Douglas DC-7|95|8000|570|1953|H
Douglas DC-8-50|150|9200|895|1961|q
Douglas DC-8-61|210|6000|895|1967|q
Douglas DC-8-63|210|7200|895|1968|q
McDonnell Douglas DC-9-10|85|2400|890|1965|r
McDonnell Douglas DC-9-30|110|2800|890|1967|r
McDonnell Douglas DC-9-50|130|2700|890|1975|r
McDonnell Douglas DC-10-10|270|6100|900|1971|t
McDonnell Douglas DC-10-30|270|9600|900|1972|t
McDonnell Douglas MD-11|298|12400|886|1990|t
McDonnell Douglas MD-81|150|2900|811|1980|r
McDonnell Douglas MD-82|150|3800|811|1981|r
McDonnell Douglas MD-83|150|4600|811|1985|r
McDonnell Douglas MD-88|150|3800|811|1988|r
McDonnell Douglas MD-90|155|3900|811|1995|r
Lockheed L-1011-1 TriStar|270|5000|890|1972|t
Lockheed L-1011-200 TriStar|270|6700|890|1977|t
Lockheed L-1011-500 TriStar|240|9900|890|1979|t
Lockheed L-049 Constellation|60|6400|500|1945|H
Lockheed L-1049 Super Constellation|95|8300|530|1951|H
Lockheed L-188 Electra|95|4300|600|1958|H
Convair CV-240|40|1900|450|1948|h
Convair CV-580|52|2900|550|1964|h
Convair 880|100|5500|970|1960|q
Convair 990|110|6100|990|1962|q
Concorde|100|7000|2150|1976|c
Sud Aviation Caravelle III|80|1700|800|1960|r
Sud Aviation Caravelle 12|128|2700|825|1971|r
Dassault Mercure|140|1700|925|1974|j
Nord 262|27|1100|380|1964|h
Breguet 763 Deux-Ponts|107|2200|390|1953|H
British Aerospace 146-100|80|2900|750|1983|q
British Aerospace 146-200|95|2900|750|1983|q
British Aerospace 146-300|105|2800|750|1988|q
Avro RJ70|75|3000|760|1994|q
Avro RJ85|90|2900|760|1993|q
Avro RJ100|105|2700|760|1993|q
British Aerospace ATP|64|1800|490|1988|h
British Aerospace Jetstream 41|29|1400|540|1992|h
Hawker Siddeley HS 748|48|1700|450|1962|h
Hawker Siddeley Trident 1|100|2200|970|1964|t
Hawker Siddeley Trident 3B|150|3300|970|1971|t
BAC One-Eleven 500|110|2700|870|1968|r
De Havilland Comet 4|80|5200|810|1958|q
Vickers Viscount 800|68|2200|560|1957|H
Vickers Vanguard|130|2900|680|1961|H
Vickers VC10|135|9400|930|1964|Q
Vickers Super VC10|163|7600|930|1965|Q
Bristol Britannia|115|7000|575|1957|H
Short 360|36|1100|390|1981|h
Britten-Norman Islander|9|1000|250|1967|h|N
Britten-Norman Trislander|16|1000|270|1971|h
Fokker F27 Friendship|48|1900|460|1958|h
Fokker F28 Fellowship 1000|65|1700|840|1969|r
Fokker F28 Fellowship 4000|85|1900|840|1976|r
Fokker 50|50|1700|500|1987|h
Fokker 70|79|3400|845|1994|r
Fokker 100|100|3100|845|1988|r
Saab 340A|34|1300|465|1984|h
Saab 340B|34|1500|520|1989|h
Saab 2000|50|2200|660|1994|h
Dornier 228|19|1100|410|1982|h|N
Dornier 328|32|1300|620|1993|h
VFW 614|40|1200|700|1975|j
CASA C-212 Aviocar|24|1300|350|1974|h
CASA/IPTN CN-235|42|1500|450|1988|h
Let L-410 Turbolet|19|1400|380|1970|h|N
Beechcraft 1900C|19|1500|480|1984|h
Beechcraft 1900D|19|1300|510|1991|h
Fairchild Metro 23|19|1800|530|1990|h
Cessna 208B Grand Caravan|12|1500|320|1990|m|N
Cessna 408 SkyCourier|19|1500|390|2022|h|N
Pilatus PC-12|9|2800|500|1994|m|N
Antonov An-24|48|1500|450|1962|h
Antonov An-140|50|2000|530|2002|h
Antonov An-148|75|3500|820|2009|j
Iliouchine Il-14|28|1500|320|1954|h
Iliouchine Il-18|100|4500|625|1959|H
Iliouchine Il-62|170|8300|870|1967|Q
Iliouchine Il-62M|175|9700|870|1974|Q
Iliouchine Il-86|320|4000|900|1980|q
Iliouchine Il-96-300|262|11000|870|1993|q|N
Tupolev Tu-104|100|2700|800|1956|r
Tupolev Tu-114|180|8800|770|1961|H
Tupolev Tu-124|56|1600|800|1962|r
Tupolev Tu-134|76|2500|850|1967|r
Tupolev Tu-154M|165|4500|900|1984|t
Tupolev Tu-204|196|4500|830|1996|j
Yakovlev Yak-40|32|1500|510|1968|t
Yakovlev Yak-42|110|2600|740|1980|t
Yakovlev MC-21-300|181|5000|850|2026|j|N
Superjet 100|98|3300|830|2011|j
COMAC C909|85|2900|830|2016|r|N
COMAC C919|164|4600|830|2023|j|N
Xian MA60|56|1600|430|2000|h
Harbin Y-12|17|1300|290|1985|h|N
Mitsubishi YS-11|64|1200|450|1965|h`.split('\n').forEach(x=>{
  const [nom,s0,r0,v0,y0,k,n,id]=x.split('|'),s=+s0,r=+r0,y=+y0,he='hHm'.includes(k),vieux=Math.max(0,2012-y),mult='tqQpH'.includes(k);
  const t=id||nom.normalize('NFD').replace(/[^A-Za-z0-9]/g,'').slice(-22);
  const f=(s*(he?.0125:.0112)+.1)*(r>9000?1.17:1)*(1+Math.min(.75,vieux*.017))*(mult?1.1:1)*(k==='c'?6:1);
  const h=(90+s*(he?7.4:12))*(s>300?.95:1)*(1+Math.min(.5,vieux*.009))*(mult?1.08:1)*(k==='c'?2.4:1);
  const l=(s*(1850+r*.075)+6e3)*Math.max(.28,1-Math.max(0,2016-y)*.02)*(k==='c'?6:1);
  AVIONS[t]={nom,fam:y<1980?'Historique':he?'À hélices':s<=135&&r<5500?'Régional':r<9000?'Moyen-courrier':s>345?'Très gros porteur':'Long-courrier',mar:marque(nom),s,r,v:+v0*(he?.93:.985),y,k,neuf:n==='N',
    f:Math.round(f*100)/100,h:Math.round(h/10)*10,e:Math.min(3,.4+s*.0045+(s>200?.4:0)),l:Math.round(l/1e3)*1e3,rec:k==='c'?2.1:1};
});
function marque(n){return n.match(/^(De Havilland|McDonnell Douglas|British Aerospace|Sud Aviation|Hawker Siddeley|Handley Page|Britten-Norman)/)?.[0]||(n.startsWith('Superjet')?'Yakovlev':n.startsWith('CASA')?'CASA':n==='Concorde'?'Concorde':n.split(' ')[0])}
