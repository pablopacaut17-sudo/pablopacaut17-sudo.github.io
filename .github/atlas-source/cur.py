import csv,json
I=lambda s:[l.split('|') for l in s.strip().split('\n')]
# ports 2024 (k EVP) Wikipedia/WSC-Lloyd's ; 2025 (EVP) Lloyd's 2026 ; id|nom|iso|lon|lat|2024|2025
P=I('''shanghai|Shanghai|CHN|121.9|31.1|51506|55062.5
singapour|Singapour|SGP|103.8|1.25|41124|44660
ningbo|Ningbo-Zhoushan|CHN|121.9|29.9|39308|43872
shenzhen|Shenzhen|CHN|114.2|22.55|33380|35408.4
qingdao|Qingdao|CHN|120.3|36.05|30870|32893
guangzhou|Canton (Guangzhou)|CHN|113.6|22.75|26070|28050.9
busan|Busan|KOR|129.0|35.1|24402|24881
tianjin|Tianjin|CHN|117.75|38.95|23290|24032.9
jebel-ali|Dubaï (Jebel Ali)|ARE|55.05|25.0|15536|15552
port-klang|Port Klang|MYS|101.35|3.0|14645|15138.772
rotterdam|Rotterdam|NLD|4.1|51.95|13820|14245
hong-kong|Hong Kong|HKG|114.12|22.34|13668|12995
anvers|Anvers-Bruges|BEL|4.3|51.28|13532|13630
xiamen|Xiamen|CHN|118.05|24.45|12255|12507.7
tanjung-pelepas|Tanjung Pelepas|MYS|103.55|1.36|12253|
los-angeles|Los Angeles|USA|-118.26|33.74|10297|10239.318
tanger-med|Tanger Med|MAR|-5.5|35.88|10241|11106.164
suzhou|Suzhou (Taicang)|CHN|121.2|31.6|9670|10215
long-beach|Long Beach|USA|-118.2|33.75|9650|9881.595
laem-chabang|Laem Chabang|THA|100.9|13.08|9555|10542.417
kaohsiung|Kaohsiung|TWN|120.3|22.6|9228|8885.854
ho-chi-minh|Hô-Chi-Minh-Ville|VNM|106.8|10.75|9158|8922.818
beibu|Golfe de Beibu|CHN|108.6|21.6|9020|10063
new-york|New York / New Jersey|USA|-74.1|40.67|8698|8897.5
mundra|Mundra|IND|69.7|22.74|8217|8377.663
tanjung-priok|Jakarta (Tanjung Priok)|IDN|106.9|-6.1|7827|8300
hambourg|Hambourg|DEU|9.95|53.53|7800|8323.017
colombo|Colombo|LKA|79.85|6.95|7780|8291.178
haiphong|Haïphong|VNM|106.75|20.85|7151|8323.043
cai-mep|Cai Mep|VNM|107.03|10.53|7083|
nhava-sheva|Nhava Sheva (Jawaharlal Nehru)|IND|72.95|18.95|7053|7944.257
rizhao|Rizhao|CHN|119.55|35.38|6710|
lianyungang|Lianyungang|CHN|119.45|34.75|6691|
yingkou|Yingkou|CHN|122.1|40.28|5560|
savannah|Savannah|USA|-81.14|32.13|5546|
manille|Manille|PHL|120.95|14.6|5503|
santos|Santos|BRA|-46.3|-23.95|5485|
valence|Valence|ESP|-0.32|39.44|5476|
abou-dabi|Abou Dabi|ARE|54.65|24.8|5421|
dalian|Dalian|CHN|121.85|38.98|5400|
colon|Colón|PAN|-79.9|9.36|5395|
yantai|Yantai|CHN|121.4|37.57|5090|
le-piree|Le Pirée|GRC|23.6|37.94|4792|
algesiras|Algésiras|ESP|-5.43|36.14|4713|
tokyo|Tokyo|JPN|139.8|35.62|4701|
breme|Brême / Bremerhaven|DEU|8.55|53.58|4445|
surabaya|Surabaya (Tanjung Perak)|IDN|112.73|-7.2|4300|
houston|Houston|USA|-95.0|29.68|4140|
dongguan|Dongguan|CHN|113.65|22.97|4018|
balboa|Balboa|PAN|-79.57|8.95|4014|
gioia-tauro|Gioia Tauro|ITA|15.9|38.45|3941|''')
ports=[dict(id=a,n=b,c=c,ll=[float(x),float(y)],a=float(u),b=float(v) if v else None) for a,b,c,x,y,u,v in P]
Y=[2022]+list(range(2021,2003,-1))
H=I('''shanghai|47303 47030 43500 43303 42010 40233 37133 36537 35268 33617 32529 31700 29069 25002 27980 26150 21710 18084 14557
singapour|37289 37470 36600 37195 36599 33666 30904 30922 33869 32240 31649 29937 28431 25866 29918 27932 24792 23192 21329
ningbo|33351 31070 28720 27530 26351 24607 21560 20620 19450 17351 16670 14686 13144 10502 11226 9349 7068 5208 4006
shenzhen|30036 28768 26550 25770 25740 25208 23979 24204 23798 23280 22940 22570 22510 18250 21414 21099 18469 16197 13615
qingdao|25670 23710 22000 21010 19315 18262 18010 17510 16624 15520 14503 13020 12012 10260 10320 9462 7702 6307 5140
guangzhou|24857 24180 23190 23236 21992 20370 18858 17625 16160 15309 14744 14400 12550 11190 11001 9200 6600 4685 3308
busan|22078 22706 21590 21992 21662 20493 19850 19469 18423 17690 17046 16185 14157 11954 13425 13270 12039 11843 11430
tianjin|21021 20269 18350 17264 15972 15040 14490 14090 14050 13010 12300 11500 10080 8700 8500 7103 5950 4801 3814
jebel-ali|13970 13742 13488 14111 14954 15368 14772 15592 14750 13641 13270 13000 11600 11124 11827 10653 8923 7619 6429
port-klang|13220 13724 13240 13580 12316 11978 13170 11887 10736 10350 10000 9604 8870 7309 7970 7120 6326 5544 5244''')
for i,v in H:
  p=next(q for q in ports if q['id']==i);v=v.split();assert len(v)==len(Y)
  p['h']=sorted([[y,int(x)] for y,x in zip(Y,v)]+[[2024,p['a']],[2025,p['b']]])
AP='''ATL|Atlanta|USA
DXB|Dubaï International|ARE
HND|Tokyo-Haneda|JPN
DFW|Dallas-Fort Worth|USA
PVG|Shanghai-Pudong|CHN
ORD|Chicago-O'Hare|USA
LHR|Londres-Heathrow|GBR
IST|Istanbul|TUR
CAN|Canton-Baiyun|CHN
DEN|Denver|USA
DEL|Delhi-Indira Gandhi|IND
ICN|Séoul-Incheon|KOR
LAX|Los Angeles|USA
CDG|Paris-Charles de Gaulle|FRA
PEK|Pékin-Capitale|CHN
SIN|Singapour-Changi|SGP
AMS|Amsterdam-Schiphol|NLD
MAD|Madrid-Barajas|ESP
SZX|Shenzhen-Bao'an|CHN
KUL|Kuala Lumpur|MYS
HKG|Hong Kong|HKG
ANC|Anchorage|USA
SDF|Louisville|USA
MIA|Miami|USA
MEM|Memphis|USA
DOH|Doha-Hamad|QAT
TPE|Taipei-Taoyuan|TWN
NRT|Tokyo-Narita|JPN
FRA|Francfort|DEU
LAS|Las Vegas|USA
CLT|Charlotte|USA
DVT|Phoenix-Deer Valley|USA
PHX|Phoenix-Sky Harbor|USA
JFK|New York-JFK|USA
CJU|Jeju|KOR
GMP|Séoul-Gimpo|KOR
CTS|Sapporo-New Chitose|JPN
FUK|Fukuoka|JPN
HAN|Hanoï|VNM
SGN|Hô-Chi-Minh-Ville|VNM
JED|Djeddah|SAU
RUH|Riyad|SAU
MEL|Melbourne|AUS
SYD|Sydney|AUS
BOM|Bombay|IND
OKA|Okinawa-Naha|JPN
SHA|Shanghai-Hongqiao|CHN
KIX|Osaka-Kansai|JPN
CAI|Le Caire|EGY
CGK|Jakarta|IDN
BKK|Bangkok-Suvarnabhumi|THA
MNL|Manille|PHL'''
loc={r['iata_code']:[round(float(r['longitude_deg']),3),round(float(r['latitude_deg']),3)] for r in csv.DictReader(open('../raw/airports.csv')) if r['iata_code']}
A={k:dict(id=k,n=n,c=c,ll=loc.get(k)) for k,n,c in I(AP)}
if not A['DVT']['ll']:A['DVT']['ll']=[-112.083,33.688]
def put(k,s):
  for r,l in enumerate(s.strip().split('\n'),1):
    c,v,d,e=l.split();A[c][k]=[r,int(v),float(d),float(e)]
put('p','''ATL 106302208 -1.6 -3.8
DXB 95192160 3.1 10.2
HND 91679814 6.7 7.2
DFW 85660127 -2.5 14.1
PVG 84994548 10.7 11.6
ORD 84856018 6.0 0.2
LHR 84482126 0.7 4.4
IST 84437710 5.5 61.8
CAN 83582952 9.5 13.9
DEN 82427962 0.1 19.4
DEL 78148081 0.4 14.1
ICN 74126912 4.1 4.1
LAX 73709594 -3.8 -16.3
CDG 72029407 2.5 -5.4
PEK 70742712 5.0 -29.3
SIN 69982000 3.5 2.5
AMS 68771592 2.9 -4.1
MAD 68118754 3.0 10.4
SZX 66485213 8.2 25.6
KUL 63409501 11.0 1.7''')
put('f','''HKG 5066345 2.7 5.3
PVG 4091941 8.3 12.6
ANC 3854614 4.2 40.4
SDF 3396437 13.5 21.7
MIA 3128165 13.6 49.5
MEM 2969502 -20.9 -31.3
ICN 2954684 0.3 6.9
DOH 2614214 -0.1 18.0
TPE 2499899 10.1 14.6
CAN 2439248 2.4 27.0
DXB 2146173 -1.4 -14.7
ORD 2125628 2.5 20.9
NRT 2097966 4.7 -0.3
SIN 2093900 4.3 1.8
LAX 2070220 -4.8 -1.0
SZX 2061455 9.6 60.6
FRA 2026789 1.8 -3.1
IST 1980600 -0.2 288.8
CDG 1939526 1.3 -7.7
LHR 1591964 0.8 -4.8''')
put('m','''ORD 857392 10.5 -6.8
ATL 807625 1.4 -10.7
DFW 743394 0.0 3.2
DEN 701335 1.7 11.0
LAS 586871 -4.4 6.1
LAX 580996 -0.1 -16.0
CLT 574193 -3.8 -0.7
PVG 557043 5.5 8.8
CAN 550512 7.5 12.1
IST 549309 6.2 66.5
MIA 502771 3.6 20.6
AMS 499057 0.8 -3.2
DVT 490702 13.4 7.4
HND 490224 2.1 6.9
PHX 487142 0.3 11.0
DEL 481856 0.9 3.3
LHR 480005 0.8 0.4
CDG 479575 2.8 -5.0
JFK 464281 -0.9 1.8
FRA 460272 4.4 -10.4''')
air=[[t,*l.split()] for t,s in(('d','''CJU GMP 13.4 -7
CTS HND 12.6 4
FUK HND 11.6 1
HAN SGN 11.6 5
JED RUH 9.6 -2
MEL SYD 8.7 -3
BOM DEL 8.3 9
HND OKA 8.0 0
PEK SHA 7.5 0
SHA SZX 7.4 4'''),('i','''HKG TPE 6.7 -3
ICN NRT 6.3 24
ICN KIX 5.6 13
CAI JED 5.6 -3
KUL SIN 5.3 -5
CGK SIN 4.5 -3
NRT TPE 4.2 5
BKK HKG 3.9 -6
FUK ICN 3.9 3
HKG MNL 3.8 4''')) for l in s.split('\n')]
air=[[t,a,b,float(s),int(d)] for t,a,b,s,d in air]
q=lambda s:[float(x) for x in s.split()]
S=I('''malacca|Détroit de Malacca|99.5|4.4|22.8 22.1 23.0 24.0 22.5 23.2|22.3 23.9 23.5 25.0 21.4 16.7 19.4|Entre la Malaisie et l'Indonésie. C'est la voie la plus courte entre l'océan Indien et la mer de Chine méridionale, et le premier passage pétrolier du monde.
ormuz|Détroit d'Ormuz|56.5|26.6|19.2 19.7 21.9 21.8 20.7 20.9|20.9 21.1 21.4 21.6 15.0 5.1 9.1|Seule sortie maritime du golfe Persique, entre l'Iran et Oman. Le trafic y est perturbé en 2026 par le conflit entre les États-Unis et l'Iran ; des attaques contre des pétroliers étaient encore signalées en décembre 2026.
cap|Cap de Bonne-Espérance|18.4|-35|7.9 7.2 6.1 6.2 9.3 9.1|9.0 9.4 9.1 10.0 8.3 9.5 8.7|Ce n'est pas un détroit mais la route de contournement de l'Afrique : son trafic monte quand Suez ou la mer Rouge deviennent difficiles.
suez-petrole|Canal de Suez et oléoduc SUMED|32.4|30.4|5.4 5.2 7.3 8.8 4.8 4.9|4.6 5.1 5.6 5.9 5.7 5.8 7.1|Le pétrole passe ici par le canal ou par l'oléoduc SUMED, qui relie la mer Rouge à la Méditerranée.
bab|Bab el-Mandeb|43.4|12.6|5.7 6.0 8.0 9.3 4.1 4.2|3.9 4.5 4.7 5.4 5.6 8.1 6.3|Porte sud de la mer Rouge, entre le Yémen et Djibouti. Les attaques contre les navires depuis fin 2023 y ont fait chuter le trafic.
danois|Détroits danois|11|55.7|3.1 3.1 4.2 5.0 4.9 4.9|5.0 4.8 5.0 5.0 4.9 4.7 4.5|Passages entre la mer Baltique et la mer du Nord, le long du Danemark et de la Suède.
turcs|Détroits turcs|28.9|40.9|3.2 3.3 3.2 3.5 3.6 3.7|3.8 3.7 3.7 3.7 3.3 4.1 3.4|Le Bosphore et les Dardanelles relient la mer Noire à la Méditerranée.
panama-petrole|Canal de Panama|-79.7|9.1|1.7 1.8 2.2 2.2 2.0 2.3|2.8 2.5 2.8 2.8 2.9 3.2 3.0|Le pétrole y compte moins qu'à Suez ; le canal sert surtout aux conteneurs, au gaz et au vrac.''')
st=[dict(id=a,n=b,ll=[float(x),float(y)],y=q(u),q=q(v),t=t) for a,b,x,y,u,v,t in S]
canals=[dict(id='suez',n='Canal de Suez',c='EGY',ll=[32.4,30.6],len='193,3 km',op='17 novembre 1869',lock='Aucune',own='Suez Canal Authority (Égypte)',
  s=[['Navires par an','navires',[[2020,18829],[2021,20694],[2022,23851],[2023,26434],[2024,13213],[2025,12758]]],['Tonnage net','millions de tonnes',[[2020,1170],[2021,1270],[2023,1568],[2024,524.5],[2025,522.1]]],['Recettes','milliards de dollars',[[2020,5.61],[2021,6.3],[2022,7.934],[2023,10.25],[2024,3.991]]]],
  f=[['Recettes 2025 (année civile)','non trouvé'],['Exercice 2025/26 (juillet à juin)','13 607 navires, 590,7 Mt nettes']],
  t="Il évite le tour de l'Afrique entre l'Asie et l'Europe. Après le record de 2023, les attaques en mer Rouge ont fait chuter le trafic de moitié. Une reprise se dessine en 2026 : l'Autorité du canal annonce 780 millions de dollars de recettes pour novembre 2026, soit 105 % de plus qu'en novembre 2025.",src=['suez','suezh','suezl','suezn']),
 dict(id='panama',n='Canal de Panama',c='PAN',ll=[-79.7,9.1],len='≈ 82 km',op='1914',lock='Oui (écluses Panamax et Neopanamax)',own='Autoridad del Canal de Panamá',
  s=[['Transits par exercice','transits',[[2021,13342],[2022,14239],[2023,14080],[2024,11240],[2025,13404],[2026,13951]]],['Tonnage','millions de tonnes PC/UMS',[[2021,516.4],[2022,518.8],[2023,511.1],[2024,423.1],[2025,489.2],[2026,521]]]],
  f=[['Recettes 2025 (exercice)','5,705 milliards de dollars'],['Recettes 2026 (exercice, non auditées)','≈ 6,6 milliards de dollars'],['Part des écluses Neopanamax (2026)','52,2 % du tonnage']],
  t="Il relie l'Atlantique au Pacifique grâce à des écluses alimentées en eau douce. En 2024, la sécheresse a obligé à limiter les passages. L'exercice va d'octobre à septembre : « 2026 » veut dire octobre 2025 à septembre 2026.",src=['panama','panamah','panamar','canaux']),
 dict(id='kiel',n='Canal de Kiel',c='DEU',ll=[9.7,54.25],len='98,26 km',op='1895',lock='Oui, à Brunsbüttel et Kiel-Holtenau',own='Administration fédérale allemande (WSV)',
  s=[['Navires par an','navires',[[2024,24866],[2025,22262]]],['Marchandises','millions de tonnes',[[2024,75.6],[2025,69.5]]]],f=[['Recettes','non trouvé']],
  t="Il relie la mer du Nord à la Baltique et évite le tour du Danemark. Le trafic lié aux ports russes y est passé de 14,2 Mt en 2021 à 1,8 Mt en 2025.",src=['kiel','kielb','kiell'])]
SH=[[122.3,31],[122.6,29],[119.8,24.6],[117,21],[112,14],[109.6,10],[105.6,5],[104.4,1.35]]
MA=[[104.4,1.35],[103.4,1.15],[101.2,2.7],[99.3,4.6],[95.2,6.3]]
IO=[[95.2,6.3],[80.5,5.5]]
SZ=[[60,11],[52,12.6],[45,12.1],[43.3,12.7],[41,16],[37.5,21.5],[34.2,27.3],[32.6,29.7],[32.35,31.4],[25,33.8],[15.5,35.6],[11.2,37.7],[5,37.9],[-2,36.3],[-5.6,35.95]]
EU=[[-5.6,35.95],[-9.4,36.6],[-10,39],[-10,43.6],[-6,48.6],[-1.5,50],[1.4,50.95],[3.2,51.9],[4.1,52]]
CAPE=[[60,-20],[35,-33],[25,-35.4],[18,-35.3],[8,-22],[-10,0],[-18.6,13],[-18.3,22],[-12,34],[-10,39]]
PA=[[-79.5,8.8],[-79.9,9.4],[-76.5,14.5],[-74.2,19.5],[-73.8,24],[-74,35],[-73.9,40.4]]
R=[dict(id='sha-rtm-suez',n='Shanghai – Rotterdam par Suez',nm=10600,l=SH+MA[1:]+IO[1:]+SZ+EU[1:],src='pemp',g='sr'),
 dict(id='sha-rtm-cap',n='Shanghai – Rotterdam par le Cap',nm=13800,l=SH+MA[1:]+CAPE+EU[3:],src='pemp',g='sr'),
 dict(id='sha-nyc-panama',n='Shanghai – New York par Panama',nm=10582,l=[[122.3,31],[131,30.3],[145,37],[165,44],[180,46],[-160,46],[-140,41],[-122,29],[-108,18],[-95,12],[-85,7.5],[-80,6.6]]+PA,src='shipau',g='sn'),
 dict(id='sha-nyc-suez',n='Shanghai – New York par Suez',nm=12370,l=SH+MA[1:]+IO[1:]+SZ+[[-9.4,36.6],[-40,40],[-65,40.5],[-73.9,40.4]],src='shipau',g='sn'),
 dict(id='sha-nyc-cap',n='Shanghai – New York par le Cap',nm=14468,l=SH+MA[1:]+CAPE[:4]+[[0,-20],[-25,2],[-50,23],[-70,38],[-73.9,40.4]],src='shipau',g='sn'),
 dict(id='sin-rtm-suez',n='Singapour – Rotterdam par Suez',nm=8440,l=MA+IO[1:]+SZ+EU[1:],src='canaux',g='gr'),
 dict(id='sin-rtm-cap',n='Singapour – Rotterdam par le Cap',nm=11940,l=MA+CAPE+EU[3:],src='canaux',g='gr'),
 dict(id='bom-rtm-suez',n='Bombay – Rotterdam par Suez',nm=6374,l=[[72.8,18.9],[64,15.5],[52,12.9]]+SZ[2:]+EU[1:],src='canaux',g='br'),
 dict(id='bom-rtm-cap',n='Bombay – Rotterdam par le Cap',nm=10667,l=[[72.8,18.9],[62,3],[50,-22],[35,-33]]+CAPE[2:]+EU[3:],src='canaux',g='br'),
 dict(id='nyc-lax-panama',n='New York – Los Angeles par Panama',nm=4970,l=PA[::-1]+[[-80,6.6],[-86,8.8],[-96,13.5],[-108,20],[-114.5,27],[-118.3,33.6]],src='canaux',g='nl'),
 dict(id='nyc-lax-magellan',n='New York – Los Angeles par le détroit de Magellan',nm=12350,l=[[-73.9,40.4],[-55,20],[-33,-6],[-38,-22],[-55,-38],[-67,-52],[-70.9,-53.6],[-75,-52.8],[-77,-40],[-82,-10],[-100,13],[-114.5,26],[-118.3,33.6]],src='canaux',g='nl')]
rail=dict(l=[[108.9,34.3],[103.8,36],[87.6,43.8],[80.4,44.2],[71.4,51.2],[61.4,55.2],[49.1,55.8],[37.6,55.7],[27.6,53.9],[23.6,52.05],[21,52.2],[13.4,52.5],[6.75,51.4]])
W=I('''CHN|3771|14.4|5
USA|2180|8.3|6
DEU|1765|6.7|5
NLD|989|3.8|7
HKG|754|2.9|18
JPN|738|2.8|4
ITA|727|2.8|8
ARE|725|2.8|14
KOR|709|2.7|4
FRA|685|2.6|7
MEX|665|2.5|8
TWN|641|2.4|35
BEL|569|2.2|3
SGP|567|2.2|12
GBR|555|2.1|6
CAN|555|2.1|-2
CHE|554|2.1|24
VNM|473|1.8|17
IND|445|1.7|0
ESP|445|1.7|4
RUS|422|1.6|-3
POL|414|1.6|8
MYS|376|1.4|14
BRA|348|1.3|3
THA|340|1.3|13
AUS|338|1.3|-1
SAU|312|1.2|2
IRL|290|1.1|20
CZE|284|1.1|8
IDN|283|1.1|6''')
WM=I('''USA|3505|13.2|4
CHN|2588|9.7|0
DEU|1538|5.8|9
GBR|949|3.6|16
NLD|873|3.3|7
HKG|832|3.1|19
FRA|791|3.0|5
JPN|757|2.8|2
IND|755|2.8|5
MEX|683|2.6|4
ITA|669|2.5|8
KOR|632|2.4|0
ARE|611|2.3|17
CAN|578|2.2|1
BEL|540|2.0|3
ESP|520|1.9|8
CHE|510|1.9|37
SGP|506|1.9|10
TWN|494|1.9|23
VNM|454|1.7|19
POL|421|1.6|10
TUR|365|1.4|6
THA|345|1.3|13
MYS|340|1.3|13
AUS|310|1.2|5
RUS|305|1.1|1
BRA|294|1.1|6
CZE|254|1.0|9
SAU|253|1.0|9
IDN|242|0.9|3''')
n3=lambda w:[[a,float(b),float(c),float(d)] for a,b,c,d in w]
def sr(y0,s,skip=()):  # descending from y0
  r=[];y=y0
  for x in s.split():
    while y in skip:y-=1
    if x!='-':r.append([y,float(x)])
    y-=1
  return r[::-1]
ts=dict(
 ouv=sr(2024,'56.72 58.07 62.15 56.50 51.87 55.80 56.99 55.46 53.79 55.62 58.03 58.63 59.30 59.31 56.19 51.89 60.32 58.74 58.36 56.22 54.19 50.66 49.00 49.01 50.12 45.76 45.29 44.63 42.82 42.74 41.02 40.17 40.65 37.76 38.10 38.05 37.66 35.86 34.59 37.06 37.51 36.22 37.06 39.07 38.63 35.66 33.49 33.09 32.73 31.94 33.74 29.00 25.98 25.79 25.75'),
 march=sr(2025,'26386.8 24622.1 24020.3 25037.9 22400.0 17734.6 19101.9 19643.7 17825.3 16128.6 16646.1 19104.3 19055.5 18605.8 18432.0 15381.3 12648.9 16273.3 14113.1 12203.9 10576.6 9268.0 7627.9 6531.5 6225.5 6485.1 5748.9 5528.0 5629.0 5433.6 5183.5 4343.8 3810.1 3804.6 3547.8 3463.2 3033.5 2795.3 2436.8 2067.5 1896.2 1876.1 1759.7 1808.6 1952.2 1973.5 1604.8 1259.0 1086.1 957.0 845.1 815.3 555.7 400.2 338.2 301.9 262.6 230.0 206.8 195.9 179.0 165.0 146.8 133.9 128.2 122.8'),
 serv=sr(2025,'9562.6 8880.0 8045.3 7369.3 6362.6 5328.0 6384.6 6202.4 5658.0 5197.4 5113.9 5363.3 5046.4 4718.3 4571.3 4049.9 3697.6 4123.4 3657.7 3058.9 2713.0 2452.9 2015.6 1821.6 1704.1 1704.2 1590.7 1502.1 1477.2 1377.8 1285.5 1123.3 1036.4 1031.2 920.1 877.3 725.0 668.3 604.4 514.3 437.1 419.6 410.4 419.0 422.0 410.8 346.0 289.5 239.9 206.7'),
 evp=sr(2024,'913.279 853.612 850.417 844.570 791.062 803.124 784.295 746.692 700.904 684.527 675.126 643.970 623.442 593.376 547.128'),
 pax=sr(2023,'4268.98 3230.29 2279.97 1771.89 4455.69 4293.92 4025.62 3760.77 3525.12 3285.08 3100.20 2943.25 2833.21 2669.41 2249.73 2208.22 2209.14 2072.41 1969.59 1888.70 1665.31 1627.40 1655.23 1674.06 1562.26 1466.96 1455.10 1390.96 1302.89 1233.23 1142.27 1145.44 1133.23 1024.98 983.21 953.90 904.84 842.59 783.20 732.41 685.10 654.48 640.62 641.87 648.40 576.09 513.27 471.77 432.28 421.15 401.57 331.60 310.44',skip=(1972,)),
 CHN=sr(2025,'3771.8 3575.8 3379.0 3544.4 3316.0 2590.0 2499.5 2486.7 2263.3 2097.6 2273.5 2342.3 2209.0 2048.7 1898.4 1577.8 1201.6 1430.7 1220.5 969.0 762.0 593.3 438.2 325.6 266.1 249.2 194.9 183.7 182.8 151.0 148.8 121.0 91.7 84.9 71.9 62.1 52.5 47.5 39.4 30.9 27.4 26.1 22.2 22.3 22.0 18.1 13.6 10.0 7.5 6.9 7.7 7.1 5.9 3.7 2.8 2.3 2.4 2.3 2.4 2.7 2.6 2.3 2.0 1.9 1.9 2.6'),
 USA=sr(2025,'2185.2 2061.7 2018.1 2065.2 1754.3 1424.9 1643.2 1664.0 1546.3 1451.0 1502.6 1620.5 1579.6 1545.7 1482.5 1278.5 1056.0 1287.4 1148.2 1026.0 901.1 814.9 724.8 693.1 729.1 781.9 695.8 682.1 689.2 625.1 584.7 512.6 464.8 448.2 421.7 393.6 363.8 322.4 254.1 227.2 218.8 224.0 205.6 216.4 238.7 225.6 186.4 145.8 123.2 116.8 108.9 99.4 70.8 49.2 43.5 43.2 37.3 34.1 30.9 29.4 26.7 25.7 22.4 21.0 20.2 19.6'),
 DEU=sr(2025,'1764.2 1676.4 1702.3 1676.5 1627.4 1382.5 1489.4 1560.5 1448.2 1334.4 1326.2 1494.2 1445.1 1401.1 1474.0 1258.9 1120.0 1446.2 1321.2 1108.1 970.9 909.9 751.6 615.8 571.6 551.8 543.5 543.8 512.9 524.6 523.5 426.9 380.1 430.0 402.8 421.1 341.2 323.3 294.4 243.3 183.9 171.7 169.4 176.4 176.0 192.9 171.8 142.5 118.1 102.2 90.2 89.4 67.6 46.7 38.8 34.2 28.9 24.9 21.8 20.2 17.9 16.2 14.6 13.2 12.7 11.4'),
 JPN=sr(2025,'738.0 707.0 717.3 746.8 756.0 641.3 705.6 738.1 698.3 645.1 624.9 690.2 715.1 798.6 823.2 769.8 580.7 781.4 714.3 646.7 594.9 565.7 471.8 416.7 403.5 479.2 417.6 387.9 421.0 410.9 443.1 397.0 362.2 339.9 314.8 287.6 273.9 264.9 231.3 210.8 177.2 169.7 147.0 138.4 151.5 130.4 102.3 98.2 81.1 67.3 55.8 55.5 37.0 29.1 24.0 19.3 16.0 13.0 10.4 9.8 8.5 6.7 5.5 4.9 4.2 4.1'),
 IND=sr(2025,'445.3 442.9 431.6 453.4 395.4 276.4 324.3 324.8 299.2 264.5 268.0 322.7 314.8 296.8 302.9 226.4 164.9 194.8 150.2 121.8 99.6 76.6 59.0 49.3 43.4 42.4 35.7 33.4 35.0 33.1 30.6 25.0 21.6 19.6 17.7 18.0 15.9 13.2 11.3 9.4 9.1 9.5 9.1 9.4 8.3 8.6 7.8 6.7 6.4 5.5 4.4 3.9 2.9 2.4 2.0 2.0 1.8 1.8 1.6 2.0 1.7 1.7 1.6 1.4 1.4 1.3'))
for k,f,n in(('ouv',1970,55),('march',1960,66),('serv',1976,50),('evp',2010,15),('pax',1970,53),('CHN',1960,66),('USA',1960,66),('DEU',1960,66),('JPN',1960,66),('IND',1960,66)):
  assert ts[k][0][0]==f and len(ts[k])==n,(k,ts[k][0],len(ts[k]))
json.dump(dict(ports=ports,air=A,routes=air,st=st,can=canals,sea=R,rail=rail,wx=n3(W),wm=n3(WM),ts=ts),open('cur.json','w'),ensure_ascii=False,separators=(',',':'))
print('ok',sum(x[1] for x in n3(W))/26275,sum(x[1] for x in n3(WM))/26651,sum(a['p'][1] for a in A.values() if 'p' in a)/1e9,sum(a['f'][1] for a in A.values() if 'f' in a)/1e6,sum(a['m'][1] for a in A.values() if 'm' in a)/1e6,[k for k in A if not A[k]['ll']])
