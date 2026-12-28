// 1 000 aéroports avec vols réguliers. Code|nom|lat|lon|taille 1-10|saison (s été, h hiver, a affaires)|région|pays
// Positions : OurAirports (domaine public). Classement par nombre de lignes : OpenFlights (licence ODbL).
const VILLES={};
`CDG|Paris|49.01|2.55|10|a|EU|FR
LYS|Lyon|45.73|5.09|6|a|EU|FR
MRS|Marseille|43.44|5.21|6|s|EU|FR
NCE|Nice|43.66|7.22|6|s|EU|FR
TLS|Toulouse|43.63|1.36|5|a|EU|FR
BOD|Bordeaux|44.83|-0.72|5|s|EU|FR
NTE|Nantes|47.15|-1.61|5|s|EU|FR
AJA|Ajaccio|41.92|8.8|4|s|EU|FR
LHR|Londres|51.47|-0.46|10|a|EU|GB
EDI|Édimbourg|55.95|-3.37|5|s|EU|GB
DUB|Dublin|53.43|-6.26|6|a|EU|IE
AMS|Amsterdam|52.31|4.76|7|a|EU|NL
BRU|Bruxelles|50.9|4.48|6|a|EU|BE
GVA|Genève|46.24|6.11|6|a|EU|CH
FRA|Francfort|50.03|8.56|8|a|EU|DE
MUC|Munich|48.35|11.79|7|a|EU|DE
BER|Berlin|52.36|13.5|7|a|EU|DE
VIE|Vienne|48.11|16.57|6|a|EU|AT
PRG|Prague|50.1|14.26|6|s|EU|CZ
BUD|Budapest|47.43|19.26|6|s|EU|HU
WAW|Varsovie|52.17|20.97|6|a|EU|PL
CPH|Copenhague|55.62|12.66|6|a|EU|DK
ARN|Stockholm|59.65|17.93|6|a|EU|SE
OSL|Oslo|60.19|11.1|5|a|EU|NO
HEL|Helsinki|60.32|24.96|5|a|EU|FI
KEF|Reykjavik|63.99|-22.61|3|s|EU|IS
MAD|Madrid|40.49|-3.57|7|a|EU|ES
BCN|Barcelone|41.3|2.08|8|s|EU|ES
PMI|Palma|39.55|2.74|6|s|EU|ES
LIS|Lisbonne|38.78|-9.14|7|s|EU|PT
OPO|Porto|41.25|-8.68|5|s|EU|PT
TFS|Tenerife|28.04|-16.57|5|h|EU|ES
FCO|Rome|41.8|12.25|7|s|EU|IT
MXP|Milan|45.63|8.73|7|a|EU|IT
VCE|Venise|45.51|12.35|5|s|EU|IT
NAP|Naples|40.89|14.29|5|s|EU|IT
ATH|Athènes|37.94|23.94|6|s|EU|GR
HER|Héraklion|35.34|25.18|5|s|EU|GR
SPU|Split|43.54|16.3|4|s|EU|HR
OTP|Bucarest|44.57|26.1|5|a|EU|RO
IST|Istanbul|41.27|28.73|8|a|EU|TR
CMN|Casablanca|33.37|-7.59|6|a|AF|MA
RAK|Marrakech|31.6|-8.04|5|h|AF|MA
TUN|Tunis|36.85|10.23|5|s|AF|TN
ALG|Alger|36.69|3.21|6|a|AF|DZ
CAI|Le Caire|30.11|31.4|6|h|AF|EG
DSS|Dakar|14.67|-17.07|5|h|AF|SN
ABJ|Abidjan|5.26|-3.93|5|a|AF|CI
LOS|Lagos|6.58|3.32|6|a|AF|NG
ADD|Addis-Abeba|8.98|38.8|5|a|AF|ET
NBO|Nairobi|-1.32|36.93|4|h|AF|KE
ZNZ|Zanzibar|-6.22|39.22|3|h|AF|TZ
TNR|Antananarivo|-18.8|47.48|3|h|AF|MG
RUN|La Réunion|-20.89|55.52|5|h|AF|RE
MRU|Île Maurice|-20.43|57.68|5|h|AF|MU
SEZ|Seychelles|-4.67|55.52|3|h|AF|SC
JNB|Johannesburg|-26.14|28.25|5|a|AF|ZA
CPT|Le Cap|-33.97|18.6|5|h|AF|ZA
DXB|Dubaï|25.25|55.37|8|h|AS|AE
DOH|Doha|25.27|51.61|7|h|AS|QA
AMM|Amman|31.72|35.99|4|a|AS|JO
TAS|Tachkent|41.26|69.28|4|a|AS|UZ
DEL|Delhi|28.56|77.1|9|h|AS|IN
BOM|Mumbai|19.09|72.87|9|h|AS|IN
BLR|Bangalore|13.2|77.71|7|a|AS|IN
MAA|Chennai|12.99|80.17|6|h|AS|IN
CCU|Calcutta|22.65|88.45|6|h|AS|IN
JAI|Jaipur|26.82|75.81|4|h|AS|IN
GOI|Goa|15.38|73.83|5|h|AS|IN
COK|Kochi|10.15|76.4|5|h|AS|IN
CMB|Colombo|7.18|79.88|5|h|AS|LK
MLE|Malé|4.19|73.53|4|h|AS|MV
KTM|Katmandou|27.7|85.36|4|h|AS|NP
BKK|Bangkok|13.68|100.75|8|h|AS|TH
HKT|Phuket|8.11|98.32|5|h|AS|TH
SGN|Hô-Chi-Minh-Ville|10.82|106.65|7|h|AS|VN
HAN|Hanoï|21.22|105.81|6|h|AS|VN
KUL|Kuala Lumpur|2.75|101.71|7|a|AS|MY
SIN|Singapour|1.35|103.99|8|a|AS|SG
CGK|Jakarta|-6.13|106.66|8|a|AS|ID
DPS|Bali|-8.75|115.17|6|s|AS|ID
MNL|Manille|14.51|121.02|7|h|AS|PH
HKG|Hong Kong|22.31|113.91|8|a|AS|HK
CAN|Canton|23.39|113.3|8|a|AS|CN
PVG|Shanghai|31.14|121.81|9|a|AS|CN
PEK|Pékin|40.08|116.6|9|a|AS|CN
ICN|Séoul|37.47|126.45|8|a|AS|KR
HND|Tokyo|35.55|139.79|10|a|AS|JP
KIX|Osaka|34.43|135.24|7|s|AS|JP
YUL|Montréal|45.47|-73.74|7|a|AM|CA
YYZ|Toronto|43.68|-79.63|8|a|AM|CA
YVR|Vancouver|49.19|-123.18|6|s|AM|CA
JFK|New York|40.64|-73.78|10|a|AM|US
BOS|Boston|42.36|-71.01|6|a|AM|US
IAD|Washington|38.94|-77.46|7|a|AM|US
ORD|Chicago|41.98|-87.9|8|a|AM|US
ATL|Atlanta|33.64|-84.43|8|a|AM|US
MIA|Miami|25.8|-80.29|7|h|AM|US
DFW|Dallas|32.9|-97.04|8|a|AM|US
DEN|Denver|39.86|-104.67|6|a|AM|US
LAS|Las Vegas|36.08|-115.15|7|a|AM|US
LAX|Los Angeles|33.94|-118.41|9|a|AM|US
SFO|San Francisco|37.62|-122.37|8|a|AM|US
HNL|Honolulu|21.32|-157.93|5|h|AM|US
MEX|Mexico|19.44|-99.07|7|h|AM|MX
CUN|Cancún|21.04|-86.87|6|h|AM|MX
PUJ|Punta Cana|18.57|-68.36|5|h|AM|DO
PTP|Pointe-à-Pitre|16.27|-61.53|5|h|AM|GP
FDF|Fort-de-France|14.59|-61.0|5|h|AM|MQ
CAY|Cayenne|4.82|-52.36|3|a|AM|GF
BOG|Bogota|4.7|-74.15|6|a|AM|CO
LIM|Lima|-12.02|-77.11|6|a|AM|PE
GRU|São Paulo|-23.43|-46.47|7|a|AM|BR
GIG|Rio de Janeiro|-22.81|-43.25|7|h|AM|BR
EZE|Buenos Aires|-34.82|-58.54|6|h|AM|AR
SCL|Santiago|-33.39|-70.79|5|h|AM|CL
SYD|Sydney|-33.95|151.18|8|h|OC|AU
MEL|Melbourne|-37.67|144.84|7|h|OC|AU
PER|Perth|-31.94|115.97|5|h|OC|AU
AKL|Auckland|-37.01|174.79|5|h|OC|NZ
NOU|Nouméa|-22.01|166.21|3|h|OC|NC
PPT|Tahiti|-17.55|-149.61|3|s|OC|PF
LGW|Londres Gatwick|51.15|-0.19|8|a|EU|GB
EWR|New York Newark|40.69|-74.17|8|a|AM|US
DME|Moscou Domodedovo|55.41|37.91|7|a|EU|RU
CTU|Chengdu Shuangliu|30.56|103.95|8|a|AS|CN
MAN|Manchester|53.35|-2.28|7|a|EU|GB
CLT|Charlotte|35.21|-80.94|8|a|AM|US
PHL|Philadelphie|39.87|-75.24|7|a|AM|US
NRT|Tokyo Narita|35.77|140.39|8|a|AS|JP
DUS|Düsseldorf|51.29|6.77|7|a|EU|DE
XIY|Xi’an|34.44|108.76|7|a|AS|CN
KMG|Kunming|25.11|102.94|7|a|AS|CN
CKG|Chongqing|29.71|106.65|7|a|AS|CN
TPE|Taipei|25.08|121.23|8|a|AS|TW
PHX|Phoenix|33.44|-112.01|8|a|AM|US
HGH|Hangzhou|30.24|120.43|7|a|AS|CN
PKX|Pékin Daxing|39.5|116.41|7|a|AS|CN
ZRH|Zurich|47.46|8.55|7|a|EU|CH
IAH|Houston|29.98|-95.34|8|a|AM|US
AUH|Abou Dabi|24.44|54.65|6|a|AS|AE
MCO|Orlando|28.43|-81.31|8|a|AM|US
SZX|Shenzhen|22.64|113.8|8|h|AS|CN
XMN|Xiamen|24.54|118.13|6|a|AS|CN
DTW|Detroit|42.21|-83.35|6|a|AM|US
MSP|Minneapolis|44.88|-93.22|6|a|AM|US
SHA|Shanghai Hongqiao|31.2|121.33|8|a|AS|CN
AGP|Malaga|36.68|-4.5|6|s|EU|ES
ORY|Paris Orly|48.73|2.36|7|a|EU|FR
SEA|Seattle|47.45|-122.31|8|a|AM|US
TFU|Chengdu Tianfu|30.31|104.44|6|a|AS|CN
SVO|Moscou Cheremetievo|55.98|37.39|6|a|EU|RU
DCA|Washington Reagan|38.85|-77.04|6|a|AM|US
JED|Djeddah|21.68|39.16|7|h|AS|SA
CSX|Changsha|28.19|113.22|6|a|AS|CN
TAO|Qingdao|36.36|120.09|6|a|AS|CN
FLL|Fort Lauderdale|26.07|-80.15|6|a|AM|US
WUH|Wuhan|30.77|114.21|6|a|AS|CN
LED|Saint-Pétersbourg|59.8|30.26|6|a|EU|RU
CGO|Zhengzhou|34.53|113.85|6|a|AS|CN
STN|Londres Stansted|51.88|0.23|6|a|EU|GB
NKG|Nanjing|31.74|118.87|6|a|AS|CN
HAM|Hambourg|53.63|9.99|6|a|EU|DE
LGA|New York LaGuardia|40.78|-73.87|7|a|AM|US
ALC|Alicante|38.28|-0.56|6|s|EU|ES
LPA|Grande Canarie|27.93|-15.39|6|a|AF|ES
URC|Ürümqi|43.91|87.48|6|a|AS|CN
BNE|Brisbane|-27.38|153.12|6|h|OC|AU
TSN|Tianjin|39.12|117.35|6|a|AS|CN
SAW|Istanbul Sabiha|40.9|29.31|7|a|AS|TR
BWI|Baltimore|39.18|-76.67|5|a|AM|US
DLC|Dalian|38.97|121.54|5|a|AS|CN
SLC|Salt Lake City|40.79|-111.98|5|a|AM|US
TPA|Tampa|27.98|-82.53|5|a|AM|US
RUH|Riyad|24.96|46.7|7|a|AS|SA
KWE|Guiyang|26.54|106.8|5|a|AS|CN
STR|Stuttgart|48.69|9.22|5|a|EU|DE
SHE|Shenyang|41.64|123.48|5|a|AS|CN
MDW|Chicago Midway|41.79|-87.75|5|a|AM|US
TLV|Tel-Aviv|32.01|34.89|5|a|AS|IL
TNA|Jinan|36.86|117.22|5|a|AS|CN
FOC|Fuzhou|25.93|119.67|5|a|AS|CN
CGN|Cologne|50.87|7.14|5|a|EU|DE
BHX|Birmingham|52.45|-1.75|5|a|EU|GB
HRB|Harbin|45.62|126.25|5|a|AS|CN
AYT|Antalya|36.9|30.8|5|s|AS|TR
MSY|La Nouvelle-Orléans|29.99|-90.26|5|a|AM|US
KWI|Koweït|29.22|47.97|5|a|AS|KW
SAN|San Diego|32.73|-117.19|5|a|AM|US
ACE|Lanzarote|28.95|-13.61|5|a|AF|ES
CTA|Catane|37.47|15.07|5|s|EU|IT
PDX|Portland|45.59|-122.6|5|a|AM|US
YYC|Calgary|51.12|-114.01|5|a|AM|CA
NNG|Nanning|22.6|108.18|5|h|AS|CN
MLA|Malte|35.85|14.49|5|s|EU|MT
STL|Saint-Louis|38.75|-90.37|5|a|AM|US
KTI|Phnom Penh|11.36|104.92|5|h|AS|KH
TYN|Taiyuan|37.75|112.63|5|a|AS|CN
SYX|Sanya|18.3|109.41|5|s|AS|CN
HAK|Haikou|19.93|110.46|5|h|AS|CN
LTN|Londres Luton|51.87|-0.37|5|a|EU|GB
KWL|Guilin|25.22|110.04|5|a|AS|CN
PTY|Panama|9.07|-79.38|5|h|AM|PA
FAO|Faro|37.02|-7.97|5|s|EU|PT
MCT|Mascate|23.6|58.29|5|h|AS|OM
SJU|San Juan|18.44|-66.0|5|h|AM|PR
RIX|Riga|56.92|23.97|5|a|EU|LV
IBZ|Ibiza|38.87|1.37|5|s|EU|ES
BRS|Bristol|51.38|-2.72|5|a|EU|GB
NQZ|Astana|51.03|71.47|5|a|AS|KZ
SVX|Iekaterinbourg|56.74|60.8|5|a|AS|RU
BSB|Brasilia|-15.87|-47.92|5|a|AM|BR
GLA|Glasgow|55.87|-4.43|5|a|EU|GB
SHJ|Charjah|25.33|55.52|5|a|AS|AE
EMA|Nottingham|52.83|-1.33|5|a|EU|GB
FUE|Fuerteventura|28.45|-13.86|5|a|AF|ES
LCA|Larnaca|34.88|33.62|5|s|AS|CY
BSL|Bâle-Mulhouse|47.6|7.52|5|a|EU|FR
GDL|Guadalajara|20.52|-103.31|5|h|AM|MX
CCS|Caracas|10.6|-66.99|5|a|AM|VE
OVB|Novossibirsk|55.02|82.62|5|a|EU|RU
BLQ|Bologne|44.54|11.29|5|a|EU|IT
HET|Hohhot|40.48|111.57|5|a|AS|CN
SKG|Thessalonique|40.52|22.97|5|a|EU|GR
KHN|Nanchang|28.86|115.9|5|a|AS|CN
BEG|Belgrade|44.82|20.31|5|a|EU|RS
VKO|Moscou Vnoukovo|55.59|37.26|5|a|EU|RU
BAH|Bahreïn|26.27|50.64|5|a|AS|BH
FUK|Fukuoka|33.59|130.45|5|a|AS|JP
NGO|Nagoya|34.86|136.8|5|a|AS|JP
CRL|Charleroi|50.46|4.46|5|a|EU|BE
RHO|Rhodes|36.41|28.09|5|s|AS|GR
LHW|Lanzhou|36.52|103.62|5|a|AS|CN
NGB|Ningbo|29.83|121.46|5|a|AS|CN
AUS|Austin|30.2|-97.66|5|a|AM|US
RDU|Raleigh|35.88|-78.79|5|a|AM|US
NCL|Newcastle|55.04|-1.69|5|a|EU|GB
BNA|Nashville|36.12|-86.68|5|a|AM|US
DMM|Dammam|26.47|49.8|5|a|AS|SA
SJW|Shijiazhuang|38.28|114.7|5|a|AS|CN
VLC|Valence|39.49|-0.48|5|s|EU|ES
BGY|Bergame|45.67|9.71|5|a|EU|IT
CTS|Sapporo|42.77|141.69|5|a|AS|JP
WNZ|Wenzhou|27.91|120.85|5|a|AS|CN
CLE|Cleveland|41.41|-81.85|5|a|AM|US
LBA|Leeds|53.87|-1.66|5|a|EU|GB
PUS|Busan|35.18|128.94|5|a|AS|KR
SAI|Siem Reap|13.37|104.22|5|h|AS|KH
MCI|Kansas City|39.3|-94.71|4|a|AM|US
MFM|Macao|22.15|113.59|4|h|AS|MO
HFE|Hefei|31.99|116.98|4|a|AS|CN
HAJ|Hanovre|52.46|9.69|4|a|EU|DE
PSA|Pise|43.68|10.39|4|s|EU|IT
CVG|Cincinnati|39.05|-84.67|4|a|AM|US
HOU|Houston Hobby|29.65|-95.28|4|a|AM|US
SJO|San José|9.99|-84.21|4|h|AM|CR
PIT|Pittsburgh|40.49|-80.23|4|a|AM|US
DAC|Dacca|23.84|90.4|6|h|AS|BD
HYD|Hyderabad|17.23|78.43|7|h|AS|IN
MTY|Monterrey|25.78|-100.11|4|a|AM|MX
LUX|Luxembourg|49.63|6.21|4|a|EU|LU
YEG|Edmonton|53.31|-113.58|4|a|AM|CA
IND|Indianapolis|39.72|-86.29|4|a|AM|US
BGO|Bergen|60.29|5.22|4|a|EU|NO
SAT|San Antonio|29.53|-98.47|4|a|AM|US
EIN|Eindhoven|51.45|5.37|4|a|EU|NL
NAS|Nassau|25.04|-77.47|4|a|AM|BS
ALA|Almaty|43.35|77.04|4|a|AS|KZ
DMK|Bangkok Don Mueang|13.91|100.61|4|h|AS|TH
ADB|Izmir|38.29|27.16|4|s|AS|TR
BEY|Beyrouth|33.82|35.49|4|a|AS|LB
SOF|Sofia|42.7|23.42|4|a|EU|BG
SUB|Surabaya|-7.38|112.79|4|h|AS|ID
INC|Yinchuan|38.32|106.39|4|a|AS|CN
CGQ|Changchun|44.0|125.68|4|a|AS|CN
RMO|Chisinau|46.93|28.93|4|a|EU|MD
KHH|Kaohsiung|22.58|120.35|4|h|AS|TW
LJG|Lijiang|26.68|100.24|4|a|AS|CN
CMH|Columbus|40.0|-82.89|4|a|AM|US
RSW|Fort Myers|26.53|-81.75|4|a|AM|US
BIO|Bilbao|43.3|-2.91|4|a|EU|ES
MHD|Mashhad|36.23|59.64|4|a|AS|IR
AEP|Buenos Aires Aeroparque|-34.56|-58.42|4|a|AM|AR
GYD|Bakou|40.47|50.05|4|a|AS|AZ
SVQ|Séville|37.42|-5.89|4|s|EU|ES
PMO|Palerme|38.18|13.09|4|s|EU|IT
MKE|Milwaukee|42.95|-87.9|4|a|AM|US
THR|Téhéran Mehrabad|35.69|51.31|4|a|AS|IR
KHI|Karachi|24.91|67.16|4|a|AS|PK
OKA|Okinawa|26.19|127.64|4|s|AS|JP
IKA|Téhéran|35.42|51.15|4|a|AS|IR
DBV|Dubrovnik|42.56|18.27|4|s|EU|HR
SJC|San José (Californie)|37.36|-121.93|4|a|AM|US
BVA|Beauvais|49.45|2.11|4|a|EU|FR
LIN|Milan Linate|45.45|9.28|4|a|EU|IT
ZUH|Zhuhai|22.01|113.38|4|h|AS|CN
ANC|Anchorage|61.18|-149.99|4|a|AM|US
CJU|Jeju|33.51|126.49|4|s|AS|KR
ISB|Islamabad|33.55|72.83|4|a|AS|PK
LPL|Liverpool|53.33|-2.85|4|a|EU|GB
VNO|Vilnius|54.63|25.29|4|a|EU|LT
DLM|Dalaman|36.71|28.79|4|s|AS|TR
SSA|Salvador|-12.91|-38.32|4|a|AM|BR
KRK|Cracovie|50.08|19.78|4|a|EU|PL
VCP|Campinas|-23.01|-47.13|4|a|AM|BR
SXM|Saint-Martin|18.04|-63.11|4|h|AM|SX
MEM|Memphis|35.04|-89.98|4|a|AM|US
UPG|Makassar|-5.08|119.55|4|h|AS|ID
YNT|Yantai|37.66|120.98|4|a|AS|CN
OAK|Oakland|37.72|-122.22|4|a|AM|US
LHE|Lahore|31.52|74.4|4|a|AS|PK
CNF|Belo Horizonte|-19.64|-43.97|4|a|AM|BR
CNS|Cairns|-16.88|145.75|4|h|OC|AU
SMF|Sacramento|38.7|-121.59|4|a|AM|US
MSQ|Minsk|53.89|28.04|4|a|EU|BY
ACC|Accra|5.61|-0.17|4|a|AF|GH
SVG|Stavanger|58.88|5.64|4|a|EU|NO
GOT|Göteborg|57.66|12.28|4|a|EU|SE
FLR|Florence|43.81|11.2|4|s|EU|IT
DYU|Douchanbé|38.54|68.82|4|s|AS|TJ
ESB|Ankara|40.13|33.0|4|a|AS|TR
SAL|San Salvador|13.44|-89.06|4|h|AM|SV
OLB|Olbia|40.9|9.52|4|s|EU|IT
FNC|Madère|32.7|-16.77|4|s|EU|PT
BKI|Kota Kinabalu|5.93|116.05|4|h|AS|MY
BDL|Hartford|41.94|-72.69|4|a|AM|US
CFU|Corfou|39.6|19.91|4|s|EU|GR
POM|Port Moresby|-9.44|147.22|4|h|OC|PG
ADL|Adelaide|-34.95|138.53|4|a|OC|AU
GDN|Gdansk|54.38|18.47|4|a|EU|PL
SJD|Los Cabos|23.15|-109.72|4|h|AM|MX
BRE|Brême|53.05|8.79|4|a|EU|DE
BRI|Bari|41.14|16.76|4|s|EU|IT
CIA|Rome Ciampino|41.8|12.6|4|a|EU|IT
RGN|Rangoun|16.91|96.13|4|h|AS|MM
XNN|Xining|36.53|102.04|4|a|AS|CN
DLA|Douala|4.01|9.72|4|a|AF|CM
GRO|Gérone|41.9|2.76|4|a|EU|ES
MED|Médine|24.55|39.71|4|a|AS|SA
SFB|Orlando Sanford|28.77|-81.23|4|a|AM|US
CEB|Cebu|10.31|123.98|4|h|AS|PH
YHZ|Halifax|44.88|-63.51|4|a|AM|CA
NUE|Nuremberg|49.5|11.08|4|a|EU|DE
CNX|Chiang Mai|18.77|98.96|4|h|AS|TH
HHN|Francfort-Hahn|49.95|7.26|4|a|EU|DE
BLL|Billund|55.74|9.16|4|a|EU|DK
CGH|São Paulo Congonhas|-23.63|-46.65|4|a|AM|BR
WUX|Wuxi|31.5|120.43|4|a|AS|CN
SDQ|Saint-Domingue|18.43|-69.67|4|h|AM|DO
PVR|Puerto Vallarta|20.68|-105.25|4|h|AM|MX
DWC|Dubaï Al Maktoum|24.9|55.16|4|a|AS|AE
KJA|Krasnoïarsk|56.18|92.49|4|a|AS|RU
JAX|Jacksonville|30.49|-81.69|4|a|AM|US
KRR|Krasnodar|45.03|39.17|4|a|EU|RU
KGS|Kos|36.79|27.09|4|s|AS|GR
CHQ|La Canée|35.53|24.15|4|s|EU|GR
AUA|Aruba|12.5|-70.01|4|h|AM|AW
EVN|Erevan|40.15|44.4|4|a|AS|AM
DRW|Darwin|-12.41|130.88|4|h|OC|AU
UBN|Oulan-Bator|47.65|106.82|4|a|AS|MN
YOW|Ottawa|45.32|-75.67|4|a|AM|CA
MBJ|Montego Bay|18.5|-77.91|4|h|AM|JM
LCY|Londres City|51.51|0.06|4|a|EU|GB
JJN|Quanzhou|24.8|118.59|4|a|AS|CN
HAV|La Havane|22.99|-82.41|4|h|AM|CU
TRD|Trondheim|63.46|10.92|4|a|EU|NO
SNA|Orange County|33.68|-117.87|4|a|AM|US
CAG|Cagliari|39.25|9.05|4|s|EU|IT
TRN|Turin|45.2|7.65|4|a|EU|IT
CWB|Curitiba|-25.53|-49.18|4|a|AM|BR
POA|Porto Alegre|-29.99|-51.17|4|a|AM|BR
PFO|Paphos|34.72|32.49|4|s|AS|CY
ZAG|Zagreb|45.74|16.07|4|a|EU|HR
OGG|Maui|20.9|-156.43|4|s|OC|US
ITM|Osaka Itami|34.78|135.44|4|a|AS|JP
TRV|Thiruvananthapuram|8.48|76.92|4|h|AS|IN
PEN|Penang|5.3|100.28|4|h|AS|MY
ABQ|Albuquerque|35.04|-106.61|4|a|AM|US
SDF|Louisville|38.17|-85.74|4|a|AM|US
TIJ|Tijuana|32.54|-116.97|4|a|AM|MX
NAN|Fidji Nadi|-17.76|177.44|4|h|OC|FJ
ABZ|Aberdeen|57.2|-2.2|4|a|EU|GB
IKT|Irkoutsk|52.27|104.4|4|a|AS|RU
YWG|Winnipeg|49.91|-97.24|4|a|AM|CA
HBE|Alexandrie|30.93|29.7|4|a|AF|EG
KRT|Khartoum|15.59|32.55|4|h|AF|SD
OKC|Oklahoma City|35.39|-97.6|4|a|AM|US
COO|Cotonou|6.36|2.38|4|h|AF|BJ
LIL|Lille|50.57|3.1|4|a|EU|FR
TSA|Taipei Songshan|25.07|121.55|4|a|AS|TW
LEJ|Leipzig|51.42|12.23|4|a|EU|DE
HRG|Hurghada|27.18|33.8|4|a|AF|EG
KGL|Kigali|-1.97|30.14|4|h|AF|RW
SYZ|Chiraz|29.54|52.59|4|a|AS|IR
GMP|Séoul Gimpo|37.56|126.79|4|a|AS|KR
UIO|Quito|-0.13|-78.35|4|h|AM|EC
SSH|Charm el-Cheikh|27.98|34.39|4|a|AS|EG
VRN|Vérone|45.39|10.89|4|a|EU|IT
GUA|Guatemala City|14.58|-90.53|4|h|AM|GT
NRN|Weeze|51.6|6.14|4|a|EU|DE
TLL|Tallinn|59.41|24.83|4|a|EU|EE
RIC|Richmond|37.51|-77.32|4|a|AM|US
TSF|Trévise|45.65|12.19|4|a|EU|IT
YKS|Iakoutsk|62.09|129.77|4|a|AS|RU
DAL|Dallas Love Field|32.84|-96.85|4|a|AM|US
SAH|Sanaa|15.48|44.22|4|h|AS|YE
TRF|Oslo Sandefjord|59.19|10.26|3|a|EU|NO
ORF|Norfolk|36.9|-76.2|3|a|AM|US
DJE|Djerba|33.88|10.78|3|s|AF|TN
TIA|Tirana|41.41|19.72|3|s|EU|AL
BIA|Bastia|42.55|9.48|3|s|EU|FR
CHC|Christchurch|-43.49|172.53|3|a|OC|NZ
REC|Recife|-8.13|-34.92|3|a|AM|BR
BPN|Balikpapan|-1.27|116.89|3|h|AS|ID
BHM|Birmingham (Alabama)|33.56|-86.75|3|a|AM|US
BUF|Buffalo|42.94|-78.73|3|a|AM|US
FOR|Fortaleza|-3.78|-38.53|3|a|AM|BR
GYE|Guayaquil|-2.16|-79.88|3|h|AM|EC
SWA|Jieyang|23.55|116.5|3|h|AS|CN
BFS|Belfast|54.66|-6.22|3|a|EU|GB
MAH|Minorque|39.86|4.22|3|s|EU|ES
SCQ|Saint-Jacques-de-Compostelle|42.9|-8.42|3|a|EU|ES
GUM|Guam|13.48|144.8|3|h|OC|GU
BEL|Belém|-1.38|-48.48|3|a|AM|BR
POS|Port-d’Espagne|10.6|-61.34|3|h|AM|TT
AMD|Ahmedabad|23.08|72.63|3|h|AS|IN
CHS|Charleston|32.9|-80.04|3|a|AM|US
OMA|Omaha|41.3|-95.89|3|a|AM|US
SXB|Strasbourg|48.54|7.63|3|a|EU|FR
SZG|Salzbourg|47.79|13.0|3|a|EU|AT
ANU|Antigua|17.14|-61.79|3|h|AM|AG
TBS|Tbilissi|41.67|44.95|3|a|AS|GE
ORN|Oran|35.62|-0.62|3|a|AF|DZ
ORK|Cork|51.84|-8.49|3|a|EU|IE
MYR|Myrtle Beach|33.68|-78.93|3|a|AM|US
PNQ|Pune|18.58|73.92|3|h|AS|IN
DTM|Dortmund|51.52|7.61|3|a|EU|DE
LUN|Lusaka|-15.33|28.45|3|h|AF|ZM
DAR|Dar es Salam|-6.87|39.21|3|h|AF|TZ
EBB|Entebbe|0.04|32.44|3|h|AF|UG
OUA|Ouagadougou|12.35|-1.51|3|h|AF|BF
RTM|Rotterdam|51.96|4.44|3|a|EU|NL
WRO|Wroclaw|51.1|16.88|3|a|EU|PL
TFN|Tenerife Nord|28.48|-16.34|3|a|AF|ES
LJU|Ljubljana|46.22|14.46|3|a|EU|SI
CGB|Cuiabá|-15.65|-56.12|3|a|AM|BR
STT|Saint-Thomas|18.34|-64.97|3|h|AM|VI
LBD|Khodjent|40.22|69.69|3|a|AS|TJ
DAD|Da Nang|16.04|108.2|3|h|AS|VN
WLG|Wellington|-41.33|174.81|3|a|OC|NZ
MAO|Manaus|-3.04|-60.05|3|a|AM|BR
CWL|Cardiff|51.4|-3.34|3|a|EU|GB
BJV|Bodrum|37.25|27.66|3|s|AS|TR
CUR|Curaçao|12.19|-68.96|3|h|AM|CW
GAU|Guwahati|26.11|91.59|3|a|AS|IN
NYO|Stockholm Skavsta|58.79|16.91|3|a|EU|SE
PIE|Tampa Saint Petersburg|27.91|-82.69|3|a|AM|US
TUS|Tucson|32.12|-110.94|3|a|AM|US
TYS|Knoxville|35.81|-83.99|3|a|AM|US
PLS|Providenciales|21.77|-72.27|3|h|AM|TC
SDJ|Sendai|38.14|140.92|3|a|AS|JP
SDU|Rio Santos-Dumont|-22.91|-43.16|3|a|AM|BR
CCJ|Kozhikode|11.14|75.96|3|h|AS|IN
ABV|Abuja|9.01|7.26|3|a|AF|NG
ALB|Albany|42.75|-73.8|3|a|AM|US
ROC|Rochester|43.12|-77.67|3|a|AM|US
PEW|Peshawar|33.99|71.51|3|a|AS|PK
EBL|Erbil|36.24|43.95|3|a|AS|IQ
OSS|Och|40.61|72.79|3|a|AS|KG
LXA|Lhassa|29.3|90.91|3|a|AS|CN
SNN|Shannon|52.7|-8.92|3|a|EU|IE
KIN|Kingston|17.94|-76.79|3|h|AM|JM
RMQ|Taichung|24.26|120.62|3|a|AS|TW
SZB|Kuala Lumpur Subang|3.13|101.55|3|h|AS|MY
BAV|Baotou|40.56|110.0|3|a|AS|CN
YCU|Yuncheng|35.12|111.03|3|a|AS|CN
YQB|Québec|46.79|-71.39|3|a|AM|CA
HRE|Harare|-17.93|31.09|3|h|AF|ZW
DSM|Des Moines|41.53|-93.66|3|a|AM|US
CLO|Cali|3.54|-76.38|3|a|AM|CO
KTW|Katowice|50.48|19.08|3|a|EU|PL
AGA|Agadir|30.32|-9.41|3|a|AF|MA
GRR|Grand Rapids|42.88|-85.52|3|a|AM|US
RNO|Reno|39.5|-119.77|3|a|AM|US
BZE|Belize|17.54|-88.3|3|h|AM|BZ
VLI|Port Vila|-17.7|168.32|3|h|OC|VU
KZN|Kazan|55.61|49.28|3|a|AS|RU
OOL|Gold Coast|-28.17|153.51|3|a|OC|AU
FIH|Kinshasa|-4.39|15.44|3|a|AF|CD
BKO|Bamako|12.53|-7.95|3|h|AF|ML
PVD|Providence|41.73|-71.43|3|a|AM|US
TUL|Tulsa|36.2|-95.89|3|a|AM|US
KBL|Kaboul|34.57|69.21|3|a|AS|AF
KUF|Samara|53.5|50.16|3|a|EU|RU
BTH|Batam|1.12|104.12|3|h|AS|ID
TOS|Tromso|69.68|18.92|3|a|EU|NO
WMI|Varsovie Modlin|52.45|20.65|3|a|EU|PL
SYR|Syracuse|43.11|-76.11|3|a|AM|US
ZAD|Zadar|44.1|15.35|3|s|EU|HR
MDE|Medellín|6.16|-75.42|3|a|AM|CO
VVO|Vladivostok|43.4|132.15|3|a|AS|RU
AER|Sotchi|43.45|39.96|3|s|EU|RU
KCH|Kuching|1.49|110.35|3|h|AS|MY
TXN|Huangshan|29.73|118.26|3|a|AS|CN
BZV|Brazzaville|-4.25|15.25|3|h|AF|CG
GSO|Greensboro|36.1|-79.94|3|a|AM|US
PSP|Palm Springs|33.83|-116.51|3|a|AM|US
GCM|Îles Caïmans|19.29|-81.36|3|h|AM|KY
LPB|La Paz|-16.51|-68.19|3|h|AM|BO
NBE|Enfidha|36.08|10.44|3|s|AF|TN
BEN|Benghazi|32.1|20.27|3|a|AF|LY
ONT|Ontario (Californie)|34.06|-117.6|3|a|AM|US
SUF|Lamezia Terme|38.91|16.25|3|a|EU|IT
VTE|Vientiane|17.99|102.57|3|h|AS|LA
DSN|Ordos|39.49|109.86|3|a|AS|CN
HIR|Honiara|-9.43|160.05|3|h|OC|SB
LBV|Libreville|0.46|9.41|3|h|AF|GA
MPL|Montpellier|43.58|3.96|3|a|EU|FR
SKP|Skopje|41.96|21.62|3|a|EU|MK
HMO|Hermosillo|29.09|-111.05|3|a|AM|MX
PAP|Port-au-Prince|18.58|-72.29|3|h|AM|HT
AWZ|Ahvaz|31.34|48.76|3|a|AS|IR
VVI|Santa Cruz|-17.64|-63.14|3|h|AM|BO
JHG|Xishuangbanna|21.97|100.76|3|h|AS|CN
ELP|El Paso|31.81|-106.38|3|a|AM|US
PDL|Ponta Delgada|37.74|-25.7|3|s|EU|PT
FMM|Memmingen|47.99|10.24|3|a|EU|DE
SAV|Savannah|32.13|-81.2|3|a|AM|US
SAP|San Pedro Sula|15.45|-87.92|3|h|AM|HN
MVD|Montevideo|-34.84|-56.03|3|a|AM|UY
BGI|La Barbade|13.07|-59.49|3|h|AM|BB
UFA|Oufa|54.56|55.87|3|a|EU|RU
BWN|Bandar Seri Begawan|4.94|114.93|3|h|AS|BN
LIR|Liberia (Costa Rica)|10.59|-85.54|3|h|AM|CR
TJM|Tioumen|57.18|65.33|3|a|AS|RU
DRS|Dresde|51.13|13.77|3|a|EU|DE
FNA|Freetown|8.62|-13.2|3|h|AF|SL
BDS|Brindisi|40.66|17.95|3|s|EU|IT
ADE|Aden|12.83|45.03|3|h|AS|YE
MRV|Mineralnye Vody|44.23|43.08|3|a|EU|RU
YYT|Saint-Jean de Terre-Neuve|47.62|-52.75|3|a|AM|CA
GYN|Goiânia|-16.63|-49.22|3|a|AM|BR
PRN|Pristina|42.57|21.04|3|a|EU|XK
PIK|Glasgow Prestwick|55.5|-4.58|3|a|EU|GB
POZ|Poznan|52.42|16.82|3|a|EU|PL
DUR|Durban|-29.61|31.12|3|a|AF|ZA
PNS|Pensacola|30.47|-87.19|3|a|AM|US
CLJ|Cluj-Napoca|46.79|23.69|3|a|EU|RO
LIH|Kauai|21.97|-159.34|3|s|OC|US
FLN|Florianópolis|-27.67|-48.55|3|a|AM|BR
SCO|Aktaou|43.86|51.09|3|a|AS|KZ
MDC|Manado|1.55|124.93|3|h|AS|ID
DYG|Zhangjiajie|29.1|110.44|3|a|AS|CN
LFW|Lomé|6.17|1.25|3|h|AF|TG
AAL|Aalborg|57.09|9.85|3|a|EU|DK
JRO|Kilimandjaro|-3.43|37.07|3|h|AF|TZ
BOI|Boise|43.56|-116.22|3|a|AM|US
KOA|Kona|19.74|-156.05|3|s|OC|US
FKB|Karlsruhe|48.78|8.08|3|a|EU|DE
JIB|Djibouti|11.55|43.16|3|h|AF|DJ
FAT|Fresno|36.78|-119.72|3|a|AM|US
GOA|Gênes|44.41|8.84|3|a|EU|IT
BTS|Bratislava|48.17|17.21|3|a|EU|SK
IFN|Ispahan|32.76|51.88|3|a|AS|IR
CEK|Tcheliabinsk|55.3|61.5|3|a|AS|RU
MDT|Harrisburg|40.19|-76.76|3|a|AM|US
REU|Reus|41.15|1.17|3|a|EU|ES
PMV|Isla Margarita|10.91|-63.97|3|a|AM|VE
KUN|Kaunas|54.96|24.09|3|a|EU|LT
NSI|Yaoundé|3.72|11.55|3|a|AF|CM
WDH|Windhoek|-22.48|17.47|3|h|AF|NA
TNG|Tanger|35.73|-5.92|3|a|AF|MA
GRZ|Graz|46.99|15.44|3|a|EU|AT
BND|Bandar Abbas|27.22|56.38|3|a|AS|IR
ZHA|Zhanjiang|21.48|110.59|3|h|AS|CN
UVF|Sainte-Lucie|13.73|-60.95|3|h|AM|LC
JER|Jersey|49.21|-2.2|3|a|EU|JE
PNR|Pointe-Noire|-4.82|11.89|3|h|AF|CG
FEZ|Fès|33.93|-4.98|3|a|AF|MA
NDR|Nador|34.99|-3.03|3|a|AF|MA
CKY|Conakry|9.58|-13.61|3|h|AF|GN
BUR|Burbank|34.2|-118.36|3|a|AM|US
LGB|Long Beach|33.82|-118.15|3|a|AM|US
KOJ|Kagoshima|31.8|130.72|3|a|AS|JP
KLO|Boracay Kalibo|11.68|122.38|3|h|AS|PH
ASU|Asunción|-25.24|-57.52|3|h|AM|PY
GOJ|Nijni Novgorod|56.23|43.79|3|a|EU|RU
LKO|Lucknow|26.76|80.89|3|a|AS|IN
VTZ|Visakhapatnam|17.97|83.5|3|h|AS|IN
USM|Ko Samui|9.55|100.06|3|h|AS|TH
JHB|Johor Bahru|1.64|103.67|3|h|AS|MY
HLD|Hulunbuir|49.21|119.82|3|a|AS|CN
YIW|Yiwu|29.34|120.03|3|a|AS|CN
BOO|Bodo|67.27|14.37|3|a|EU|NO
SID|Sal|16.74|-22.95|3|h|AF|CV
KHV|Khabarovsk|48.53|135.19|3|a|AS|RU
DJJ|Jayapura|-2.58|140.52|3|h|AS|ID
NIM|Niamey|13.48|2.18|3|h|AF|NE
MPM|Maputo|-25.92|32.57|3|h|AF|MZ
RAI|Praia|14.94|-23.48|3|h|AF|CV
OVD|Oviedo|43.56|-6.03|3|a|EU|ES
BES|Brest|48.45|-4.42|3|a|EU|FR
NGS|Nagasaki|32.92|129.91|3|a|AS|JP
KMQ|Komatsu|36.39|136.41|3|a|AS|JP
HIJ|Hiroshima|34.44|132.92|3|a|AS|JP
OMS|Omsk|54.96|73.31|3|a|AS|RU
CJB|Coimbatore|11.03|77.04|3|h|AS|IN
SRG|Semarang|-6.97|110.37|3|h|AS|ID
LGK|Langkawi|6.33|99.73|3|h|AS|MY
CZX|Changzhou|31.92|119.78|3|a|AS|CN
YNZ|Yancheng|33.43|120.21|3|a|AS|CN
ZTH|Zante|37.75|20.88|3|s|AS|GR
CUU|Chihuahua|28.7|-105.96|3|a|AM|MX
KIH|Kish|26.53|53.98|3|a|AS|IR
UUS|Ioujno-Sakhaline|46.89|142.72|3|a|AS|RU
MDL|Mandalay|21.7|95.98|3|h|AS|MM
CZL|Constantine|36.28|6.62|3|a|AF|DZ
MMX|Malmö|55.54|13.38|3|a|EU|SE
ROB|Monrovia|6.23|-10.36|3|h|AF|LR
SJJ|Sarajevo|43.82|18.33|3|a|EU|BA
TGD|Podgorica|42.36|19.25|3|s|EU|ME
CUL|Culiacán|24.77|-107.48|3|a|AM|MX
CZM|Cozumel|20.51|-86.93|3|h|AM|MX
VER|Veracruz|19.14|-96.19|3|h|AM|MX
KIJ|Niigata|37.95|139.11|3|a|AS|JP
NAT|Natal|-5.77|-35.37|3|a|AM|BR
VIX|Vitória|-20.26|-40.28|3|a|AM|BR
IDR|Indore|22.72|75.8|3|h|AS|IN
IXB|Bagdogra|26.68|88.33|3|a|AS|IN
CGP|Chittagong|22.25|91.81|3|h|AS|BD
KBV|Krabi|8.1|98.99|3|h|AS|TH
LOP|Lombok|-8.76|116.28|3|h|AS|ID
LYG|Lianyungang|34.41|119.18|3|a|AS|CN
JTR|Santorin|36.4|25.48|2|s|EU|GR
SLZ|São Luís|-2.59|-44.24|2|a|AM|BR
IXE|Mangaluru|12.95|74.89|2|h|AS|IN
YLW|Kelowna|49.96|-119.38|2|a|AM|CA
YXE|Saskatoon|52.17|-106.7|2|a|AM|CA
NOC|Knock|53.91|-8.82|2|a|EU|IE
DZA|Mayotte|-12.81|45.28|2|h|AF|YT
GEG|Spokane|47.62|-117.53|2|a|AM|US
PUY|Pula|44.89|13.92|2|s|EU|HR
MID|Mérida|20.93|-89.65|2|h|AM|MX
MZT|Mazatlàn|23.16|-106.26|2|h|AM|MX
FPO|Freeport|26.56|-78.7|2|a|AM|BS
TBZ|Tabriz|38.13|46.24|2|a|AS|IR
BDA|Bermudes|32.36|-64.68|2|a|AM|BM
KGD|Kaliningrad|54.89|20.6|2|a|EU|RU
ASB|Achgabat|37.99|58.36|2|a|AS|TM
NAG|Nagpur|21.09|79.05|2|h|AS|IN
BJX|León|20.99|-101.48|2|h|AM|MX
MGA|Managua|12.14|-86.17|2|h|AM|NI
AHB|Abha|18.24|42.66|2|h|AS|SA
GND|Grenade (Antilles)|12.0|-61.79|2|h|AM|GD
NSK|Norilsk|69.31|87.33|2|a|AS|RU
SXR|Srinagar|33.99|74.77|2|a|AS|IN
BDJ|Banjarmasin|-3.44|114.76|2|h|AS|ID
SSG|Malabo|3.76|8.71|2|h|AF|GQ
BVC|Boa Vista|16.14|-22.89|2|h|AF|CV
FSC|Figari|41.5|9.1|2|s|EU|FR
RTB|Roatán|16.32|-86.52|2|h|AM|HN
UET|Quetta|30.25|66.94|2|a|AS|PK
BGW|Bagdad|33.26|44.23|2|a|AS|IQ
DVO|Davao|7.13|125.65|2|h|AS|PH
MAR|Maracaibo|10.56|-71.73|2|a|AM|VE
NJC|Nijnevartovsk|60.95|76.48|2|a|AS|RU
SGC|Sourgout|61.34|73.41|2|a|AS|RU
AMQ|Ambon|-3.71|128.09|2|h|AS|ID
BJM|Bujumbura|-3.32|29.32|2|h|AF|BI
COS|Colorado Springs|38.81|-104.7|2|a|AM|US
TLC|Toluca|19.34|-99.57|2|h|AM|MX
RAR|Rarotonga|-21.2|-159.81|2|h|OC|CK
YYJ|Victoria|48.65|-123.43|2|a|AM|CA
FDH|Friedrichshafen|47.67|9.51|2|a|EU|DE
SOU|Southampton|50.95|-1.36|2|a|EU|GB
AES|Alesund|62.56|6.11|2|a|EU|NO
BJL|Banjul|13.34|-16.65|2|h|AF|GM
MBA|Mombasa|-4.03|39.59|2|h|AF|KE
SRQ|Sarasota|27.39|-82.55|2|a|AM|US
TSR|Timisoara|45.81|21.34|2|a|EU|RO
VSA|Villahermosa|17.99|-92.82|2|h|AM|MX
TIF|Taëf|21.48|40.54|2|h|AS|SA
OKJ|Okayama|34.76|133.85|2|a|AS|JP
CRK|Clark|15.19|120.56|2|h|AS|PH
COR|Córdoba|-31.31|-64.21|2|a|AM|AR
MCZ|Maceió|-9.51|-35.79|2|a|AM|BR
LPQ|Luang Phabang|19.9|102.17|2|h|AS|LA
HSN|Zhoushan|29.93|122.36|2|a|AS|CN
KHG|Kachgar|39.54|76.02|2|a|AS|CN
LLW|Lilongwe|-13.79|33.78|2|h|AF|MW
ELQ|Qassim|26.3|43.77|2|a|AS|SA
TMP|Tampere|61.41|23.6|2|a|EU|FI
MGQ|Mogadiscio|2.01|45.3|2|h|AF|SO
JUB|Djouba|4.87|31.6|2|h|AF|SS
DAY|Dayton|39.9|-84.22|2|a|AM|US
AZA|Phoenix Mesa|33.31|-111.65|2|a|AM|US
BOJ|Bourgas|42.57|27.52|2|s|EU|BG
IAS|Iasi|47.18|27.62|2|a|EU|RO
CJS|Ciudad Juárez|31.64|-106.43|2|a|AM|MX
VRA|Varadero|23.03|-81.44|2|h|AM|CU
MUX|Multan|30.2|71.42|2|a|AS|PK
UKB|Kobe|34.63|135.22|2|a|AS|JP
MYJ|Matsuyama|33.83|132.7|2|a|AS|JP
IGU|Iguaçu|-25.59|-54.49|2|a|AM|BR
CTG|Carthagène|10.44|-75.51|2|a|AM|CO
EIS|Îles Vierges britanniques|18.45|-64.54|2|h|AM|VG
BME|Broome|-17.95|122.23|2|h|OC|AU
HIA|Huai'an|33.79|119.13|2|a|AS|CN
NKC|Nouakchott|18.31|-15.97|2|h|AF|MR
LNZ|Linz|48.24|14.19|2|a|EU|AT
SUV|Fidji Suva|-18.04|178.56|2|h|OC|FJ
SKT|Sialkot|32.54|74.36|2|a|AS|PK
LAE|Lae|-6.57|146.73|2|h|OC|PG
FMO|Münster|52.13|7.69|2|a|EU|DE
PAD|Paderborn|51.61|8.62|2|a|EU|DE
IOM|Île de Man|54.08|-4.62|2|a|EU|IM
KRS|Kristiansand|58.2|8.09|2|a|EU|NO
RZE|Rzeszow|50.11|22.02|2|a|EU|PL
RBA|Rabat|34.05|-6.75|2|a|AF|MA
AHO|Alghero|40.63|8.29|2|a|EU|IT
TRS|Trieste|45.83|13.47|2|a|EU|IT
STI|Santiago (Saint-Domingue)|19.4|-70.6|2|h|AM|DO
ZAH|Zahedan|29.48|60.91|2|a|AS|IR
RIY|Moukalla|14.66|49.38|2|h|AS|YE
KMI|Miyazaki|31.88|131.45|2|a|AS|JP
JPA|João Pessoa|-7.15|-34.95|2|a|AM|BR
ANF|Antofagasta|-23.45|-70.45|2|h|AM|CL
ADZ|San Andrés|12.58|-81.71|2|a|AM|CO
CUZ|Cusco|-13.54|-71.94|2|h|AM|PE
BLA|Barcelona (Venezuela)|10.11|-64.69|2|a|AM|VE
PZO|Ciudad Guayana|8.29|-62.76|2|a|AM|VE
SKB|Saint-Christophe|17.31|-62.72|2|h|AM|KN
HTA|Tchita|52.03|113.31|2|a|AS|RU
UUD|Oulan-Oude|51.81|107.44|2|a|AS|RU
IXZ|Port Blair|11.64|92.73|2|h|AS|IN
CEI|Chiang Rai|19.95|99.88|2|h|AS|TH
DAT|Datong|40.06|113.48|2|a|AS|CN
NJF|Najaf|31.99|44.41|2|a|AS|IQ
MDZ|Mendoza|-32.83|-68.79|2|a|AM|AR
BPS|Porto Seguro|-16.44|-39.08|2|a|AM|BR
CIT|Chymkent|42.37|69.48|2|a|AS|KZ
NLA|Ndola|-12.97|28.52|2|h|AF|ZM
FBM|Lubumbashi|-11.59|27.53|2|a|AF|CD
OUD|Oujda|34.79|-1.93|2|a|AF|MA
LXR|Louxor|25.67|32.71|2|a|AF|EG
PWM|Portland (Maine)|43.65|-70.31|2|a|AM|US
LRM|La Romana|18.45|-68.91|2|h|AM|DO
MLM|Morelia|19.85|-101.03|2|h|AM|MX
HOG|Holguín|20.79|-76.32|2|h|AM|CU
HKD|Hakodate|41.77|140.82|2|a|AS|JP
FSZ|Shizuoka|34.8|138.19|2|a|AS|JP
ILO|Iloilo|10.83|122.49|2|h|AS|PH
PMC|Puerto Montt|-41.44|-73.09|2|a|AM|CL
BAQ|Barranquilla|10.89|-74.78|2|a|AM|CO
PBM|Paramaribo|5.45|-55.19|2|h|AM|SR
AQP|Arequipa|-16.34|-71.57|2|h|AM|PE
VLN|Valencia (Venezuela)|10.15|-67.93|2|a|AM|VE
GUW|Atyrau|47.12|51.82|2|a|AS|KZ
VOG|Volgograd|48.78|44.34|2|a|EU|RU
VNS|Varanasi|25.45|82.86|2|a|AS|IN
MST|Maastricht|50.91|5.77|2|a|EU|NL
NDJ|N’Djaména|12.13|15.03|2|h|AF|TD
YNB|Yanbu|24.14|38.06|2|a|AS|SA
ROR|Palaos|7.37|134.54|2|h|OC|PW
IQQ|Iquique|-20.54|-70.18|2|h|AM|CL
CBB|Cochabamba|-17.42|-66.18|2|h|AM|BO
GOH|Nuuk|64.19|-51.68|2|a|AM|GL
YZF|Yellowknife|62.46|-114.44|2|a|AM|CA
AAE|Annaba|36.83|7.81|2|a|AF|DZ
EVE|Harstad-Narvik|68.49|16.68|2|a|EU|NO
PLZ|Port Elizabeth|-33.99|25.62|2|a|AF|ZA
GBE|Gaborone|-24.56|25.92|2|h|AF|BW
APL|Nampula|-15.11|39.28|2|h|AF|MZ
HMB|Sohag|26.34|31.74|2|a|AF|EG
GSP|Greenville|34.9|-82.22|2|a|AM|US
LIT|Little Rock|34.73|-92.22|2|a|AM|US
VAR|Varna|43.23|27.83|2|s|EU|BG
CFE|Clermont-Ferrand|45.79|3.17|2|a|EU|FR
PSR|Pescara|42.43|14.18|2|a|EU|IT
GZT|Gaziantep|36.95|37.48|2|a|AS|TR
AGU|Aguascalientes|21.7|-102.32|2|h|AM|MX
ZIH|Ixtapa|17.6|-101.46|2|h|AM|MX
SNU|Santa Clara (Cuba)|22.49|-79.94|2|h|AM|CU
TUU|Tabuk|28.37|36.62|2|a|AS|SA
KMJ|Kumamoto|32.84|130.85|2|a|AS|JP
CJJ|Cheongju|36.72|127.5|2|a|AS|KR
PPS|Puerto Princesa|9.74|118.76|2|h|AS|PH
PVH|Porto Velho|-8.71|-63.9|2|a|AM|BR
BON|Kralendijk|12.13|-68.27|2|h|AM|BQ
IMF|Imphal|24.76|93.9|2|a|AS|IN
ATQ|Amritsar|31.71|74.8|2|a|AS|IN
IXC|Chandigarh|30.67|76.79|2|a|AS|IN
TRZ|Tiruchirappalli|10.76|78.72|2|h|AS|IN
JOG|Yogyakarta|-7.79|110.43|2|h|AS|ID
HBA|Hobart|-42.84|147.51|2|a|OC|AU
LYA|Luoyang|34.74|112.39|2|a|AS|CN
ACA|Acapulco|16.76|-99.75|2|h|AM|MX
ZQN|Queenstown|-45.02|168.75|2|a|OC|NZ
BET|Bethel|60.78|-161.84|2|a|AM|US
BBI|Bhubaneswar|20.25|85.81|2|h|AS|IN
PHC|Port Harcourt|5.02|6.95|2|a|AF|NG
TKU|Turku|60.51|22.26|2|a|EU|FI
AAR|Aarhus|56.3|10.62|2|a|EU|DK
UME|Umeå|63.79|20.28|2|a|EU|SE
VBY|Visby|57.66|18.35|2|a|EU|SE
ZAZ|Saragosse|41.67|-1.04|2|a|EU|ES
TPS|Trapani|37.91|12.49|2|a|EU|IT
INN|Innsbruck|47.26|11.34|2|a|EU|AT
GSM|Qeshm|26.75|55.9|2|a|AS|IR
BSR|Bassorah|30.55|47.66|2|a|AS|IQ
TAK|Takamatsu|34.21|134.02|2|a|AS|JP
GEO|Georgetown|6.5|-58.25|2|h|AM|GY
UKK|Oskemen|50.04|82.5|2|a|AS|KZ
KUT|Koutaïssi|42.18|42.49|2|a|AS|GE
ASF|Astrakhan|46.28|48.01|2|a|AS|RU
SOC|Surakarta|-7.52|110.76|2|h|AS|ID
PHE|Port Hedland|-20.38|118.63|2|h|OC|AU
NTL|Newcastle (Australie)|-32.8|151.84|2|a|OC|AU
NDG|Qiqihar|47.23|123.91|2|a|AS|CN
HGA|Hargeisa|9.51|44.08|1|h|AF|SO
ASR|Kayseri|38.77|35.5|1|a|AS|TR
UGC|Ourguentch|41.58|60.64|1|a|AS|UZ
SKD|Samarcande|39.7|66.98|1|a|AS|UZ
KAN|Kano|12.05|8.52|1|a|AF|NG
SZZ|Szczecin|53.58|14.9|1|a|EU|PL
BMA|Stockholm Bromma|59.35|17.94|1|a|EU|SE
MUB|Maun|-19.97|23.43|1|h|AF|BW
LVI|Livingstone|-17.82|25.82|1|h|AF|ZM
BEW|Beira|-19.8|34.91|1|h|AF|MZ
TET|Tete|-16.1|33.64|1|h|AF|MZ
VFA|Chutes Victoria|-18.1|25.84|1|h|AF|ZW
OXB|Bissau|11.89|-15.65|1|h|AF|GW
RJK|Rijeka|45.22|14.57|1|a|EU|HR
KLU|Klagenfurt|46.64|14.34|1|a|EU|AT
PBC|Puebla|19.16|-98.37|1|h|AM|MX
QRO|Querétaro|20.62|-100.19|1|h|AM|MX
SLL|Salalah|17.04|54.09|1|h|AS|OM
FAI|Fairbanks|64.82|-147.86|1|a|AM|US
CGY|Cagayan de Oro|8.61|124.46|1|h|AS|PH
ROS|Rosario|-32.9|-60.78|1|a|AM|AR
CRD|Comodoro Rivadavia|-45.79|-67.46|1|a|AM|AR
BRC|Bariloche|-41.15|-71.16|1|a|AM|AR
NVT|Navegantes|-26.88|-48.65|1|a|AM|BR
IQT|Iquitos|-3.78|-73.31|1|h|AM|PE
KGF|Karaganda|49.67|73.33|1|a|AS|KZ
AKX|Aktobe|50.25|57.2|1|a|AS|KZ
MMK|Mourmansk|68.78|32.75|1|a|EU|RU
BHO|Bhopal|23.29|77.34|1|h|AS|IN
CXR|Nha Trang|12.0|109.22|1|h|AS|VN
PDG|Padang|-0.79|100.28|1|h|AS|ID
DNH|Dunhuang|40.16|94.81|1|a|AS|CN
JGN|Jiayuguan|39.86|98.34|1|a|AS|CN
GRQ|Groningen|53.12|6.58|1|a|EU|NL
TMM|Toamasina|-18.11|49.39|1|h|AF|MG
EFL|Céphalonie|38.12|20.5|1|s|AS|GR
PUQ|Punta Arenas|-53.0|-70.85|1|a|AM|CL
JUL|Juliaca|-15.47|-70.16|1|h|AM|PE
TJU|Kouliab|37.99|69.81|1|a|AS|TJ
BHK|Boukhara|39.78|64.48|1|a|AS|UZ
BJA|Béjaïa|36.71|5.07|1|a|AF|DZ
TLM|Tlemcen|35.01|-1.46|1|a|AF|DZ
ERF|Erfurt|50.98|10.96|1|a|EU|DE
LUZ|Lublin|51.24|22.71|1|a|EU|PL
LLA|Lulea|65.54|22.12|1|a|EU|SE
VXE|São Vicente|16.83|-25.06|1|h|AF|CV
ATZ|Assiout|27.05|31.01|1|a|AF|EG
RMF|Marsa Alam|25.56|34.59|1|a|AF|EG
MWZ|Mwanza|-2.45|32.94|1|h|AF|TZ
KVA|Kavala|40.91|24.62|1|a|EU|GR
GIB|Gibraltar|36.15|-5.35|1|a|EU|GI
OAX|Oaxaca|17.0|-96.73|1|h|AM|MX
HEA|Hérat|34.21|62.23|1|a|AS|AF
ABD|Abadan|30.37|48.23|1|a|AS|IR
MWX|Muan|34.99|126.38|1|a|AS|KR
TAE|Daegu|35.89|128.66|1|a|AS|KR
ZAM|Zamboanga|6.92|122.06|1|h|AS|PH
BCD|Bacolod City|10.78|123.02|1|h|AS|PH
SLA|Salta|-24.86|-65.49|1|h|AM|AR
NQN|Neuquén|-38.95|-68.16|1|a|AM|AR
SRE|Sucre|-19.25|-65.15|1|h|AM|BO
PCL|Pucallpa|-8.38|-74.57|1|h|AM|PE
BUS|Batoumi|41.61|41.6|1|a|AS|GE
PKC|Petropavlovsk-Kamtchatski|53.17|158.45|1|a|AS|RU
PEE|Perm|57.91|56.02|1|a|AS|RU
HDY|Hat Yai|6.93|100.39|1|h|AS|TH
UTH|Udon Thani|17.39|102.79|1|h|AS|TH
PNK|Pontianak|-0.15|109.4|1|h|AS|ID
SCU|Santiago de Cuba|19.97|-75.84|1|h|AM|CU
APW|Apia|-13.83|-172.01|1|h|OC|WS
TUK|Turbat|25.98|63.03|1|a|AS|PK
RGL|Rio Gallegos|-51.61|-69.31|1|a|AM|AR
CCP|Concepción|-36.77|-73.06|1|a|AM|CL
JAV|Ilulissat|69.25|-51.05|1|a|AM|GL
VAA|Vaasa|63.05|21.76|1|a|EU|FI
ELS|East London|-33.04|27.83|1|a|AF|ZA
GRJ|George|-34.01|22.38|1|a|AF|ZA
BLZ|Blantyre|-15.68|34.97|1|h|AF|MW
PZU|Port Sudan|19.43|37.23|1|h|AF|SD
PEG|Pérouse|43.1|12.51|1|a|EU|IT
GNY|Sanliurfa|37.45|38.9|1|a|AS|TR
TBU|Tonga|-21.24|-175.15|1|h|OC|TO
KDH|Kandahar|31.51|65.85|1|a|AS|AF
HAS|Hail|27.44|41.69|1|a|AS|SA
GXF|Seiyun|15.97|48.79|1|h|AS|YE
MZG|Penghu|23.57|119.63|1|h|AS|TW
AOJ|Aomori|40.73|140.69|1|a|AS|JP
GES|General Santos|6.06|125.1|1|h|AS|PH
RBR|Rio Branco|-9.87|-67.89|1|a|AM|BR
BRM|Barquisimeto|10.04|-69.36|1|a|AM|VE
TOF|Tomsk|56.38|85.21|1|a|AS|RU
BDQ|Vadodara|22.34|73.23|1|h|AS|IN
ZYL|Sylhet|24.96|91.86|1|a|AS|BD
PKZ|Pakse|15.13|105.78|1|h|AS|LA
PBH|Paro|27.4|89.42|1|a|AS|BT
PQC|Phu Quoc|10.17|103.99|1|h|AS|VN
BTJ|Banda Aceh|5.53|95.42|1|h|AS|ID
MCY|Sunshine Coast|-26.59|153.08|1|h|OC|AU
FNJ|Pyongyang|39.22|125.67|1|a|AS|KP
EXT|Exeter|50.73|-3.41|1|a|EU|GB
SBZ|Sibiu|45.79|24.09|1|a|EU|RO
OME|Nome|64.51|-165.45|1|a|AM|US
TAB|Tobago|11.15|-60.83|1|h|AM|TT
SVD|Saint-Vincent|13.16|-61.15|1|h|AM|VC
KQT|Bokhtar|37.87|68.86|1|a|AS|TJ
YHM|Hamilton|43.17|-79.93|1|a|AM|CA
YRT|Rankin Inlet|62.81|-92.12|1|a|AM|CA
TMR|Tamanrasset|22.81|5.45|1|h|AF|DZ
BLJ|Batna|35.75|6.31|1|a|AF|DZ
BSK|Biskra|34.79|5.74|1|a|AF|DZ
KMS|Kumasi|6.71|-1.59|1|a|AF|GH
OUL|Oulu|64.93|25.35|1|a|EU|FI
FAE|Îles Féroé|62.06|-7.28|1|a|EU|FO
BFN|Bloemfontein|-29.09|26.3|1|a|AF|ZA
MQP|Kruger Nelspruit|-25.38|31.11|1|h|AF|ZA
HLA|Johannesburg Lanseria|-25.94|27.93|1|h|AF|ZA
BBK|Kasane|-17.83|25.17|1|h|AF|BW
NOS|Nosy Be|-13.31|48.31|1|h|AF|MG
BUQ|Bulawayo|-20.02|28.62|1|h|AF|ZW
EUN|Laâyoune|27.14|-13.22|1|a|AF|EH
NDB|Nouadhibou|20.93|-17.03|1|h|AF|MR
BSA|Bosaso|11.28|49.14|1|h|AF|SO
ASW|Assouan|23.96|32.82|1|h|AF|EG
XNA|Fayetteville|36.28|-94.31|1|a|AM|US
OSR|Ostrava|49.7|18.11|1|a|EU|CZ
MZR|Mazar-e-Charif|36.7|67.21|1|a|AS|AF
KER|Kerman|30.27|56.95|1|a|AS|IR
MAJ|Majuro|7.07|171.27|1|h|OC|MH
CXI|Kiritimati|1.99|-157.35|1|h|OC|KI
HUN|Hualien|24.02|121.62|1|a|AS|TW
KCZ|Kochi (Japon)|33.55|133.67|1|a|AS|JP
AGT|Ciudad del Este|-25.46|-54.84|1|h|AM|PY
KZO|Kyzylorda|44.71|65.59|1|a|AS|KZ
ABA|Abakan|53.74|91.39|1|a|AS|RU
MCX|Makhatchkala|42.82|47.65|1|a|AS|RU
NCU|Noukous|42.49|59.62|1|a|AS|UZ
HPH|Haïphong|20.82|106.72|1|h|AS|VN
HUI|Hué|16.4|107.7|1|h|AS|VN
MYY|Miri|4.32|113.99|1|h|AS|MY
DIL|Dili|-8.55|125.52|1|h|AS|TL
YIH|Yichang|30.55|111.48|1|a|AS|CN
TMS|São Tomé|0.38|6.71|1|h|AF|ST
EDL|Eldoret|0.4|35.24|1|h|AF|KE
KYA|Konya|37.98|32.56|1|a|AS|TR
DMB|Taraz|42.85|71.3|1|a|AS|KZ
YQG|Windsor|42.28|-82.96|1|a|AM|CA
TML|Tamale|9.55|-0.87|1|a|AF|GH
ENU|Enugu|6.47|7.56|1|a|AF|NG
LPP|Lappeenranta|61.04|28.14|1|a|EU|FI
KRN|Kiruna|67.82|20.34|1|a|EU|SE
VST|Stockholm Västerås|59.59|16.63|1|a|EU|SE
PLQ|Palanga|55.97|21.09|1|a|EU|LT
BGF|Bangui|4.4|18.52|1|h|AF|CF
ZSE|La Réunion Pierrefonds|-21.32|55.42|1|h|AF|RE
MJN|Mahajanga|-15.67|46.35|1|h|AF|MG
WVB|Walvis Bay|-22.98|14.65|1|h|AF|NA
GOM|Goma|-1.67|29.24|1|a|AF|CD
VIL|Dakhla|23.72|-15.93|1|h|AF|EH
DIR|Dire Dawa|9.62|41.86|1|h|AF|ET
JIJ|Jijiga|9.33|42.91|1|h|AF|ET
LAQ|Al Baïda|32.79|21.95|1|a|AF|LY
HPN|White Plains|41.07|-73.71|1|a|AM|US
RMI|Rimini|44.02|12.61|1|a|EU|IT
BNX|Banja Luka|44.94|17.3|1|a|EU|BA
TZL|Tuzla|44.46|18.72|1|a|EU|BA
HUX|Huatulco|15.78|-96.26|1|h|AM|MX
CAP|Cap-Haïtien|19.73|-72.2|1|h|AM|HT
CMW|Camagüey|21.42|-77.85|1|h|AM|CU
TRW|Tarawa|1.38|173.15|1|h|OC|KI
WLS|Wallis|-13.24|-176.2|1|h|OC|WF
HOF|Hofuf|25.29|49.49|1|a|AS|SA
GWD|Gwadar|25.3|62.5|1|a|AS|PK
KKJ|Kitakyushu|33.85|131.04|1|a|AS|JP
TAG|Bohol|9.57|123.77|1|h|AS|PH
ZCO|Temuco|-38.93|-72.65|1|a|AM|CL
ESM|Esmeraldas|0.98|-79.63|1|h|AM|EC
ORU|Oruro|-17.96|-67.08|1|h|AM|BO
URA|Oural|51.15|51.54|1|a|AS|KZ
PWQ|Pavlodar|52.19|77.07|1|a|AS|KZ
PLX|Semeï|50.35|80.23|1|a|AS|KZ
KSN|Kostanaï|53.21|63.55|1|a|AS|KZ`.split('\n').forEach(l=>{const [c,n,a,o,t,s,r,p]=l.split('|');VILLES[c]=[n,+a,+o,+t,s,r,p]});
