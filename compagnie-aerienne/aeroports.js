// Tous les aéroports du monde avec vols réguliers et code IATA (OurAirports, domaine public ; importance d'après le nombre de lignes et de compagnies, septembre 2026).
// Code|nom|lat|lon|taille|saison (s été, h hiver, a affaires)|région|pays|OACI|altitude m|piste la plus longue m|nombre de pistes|revêtue|nom officiel|article Wikipédia
const VILLES={};
`CDG|Paris|49.009|2.554|10|a|EU|FR|LFPG|119|4215|5|1|Charles de Gaulle International Airport|Charles de Gaulle Airport
LYS|Lyon|45.726|5.09|6|a|EU|FR|LFLL|250|4000|2|1|Lyon Saint-Exupéry Airport|Lyon–Saint-Exupéry Airport
MRS|Marseille|43.438|5.213|6|s|EU|FR|LFML|23|3500|2|1|Marseille Provence Airport|=
NCE|Nice|43.658|7.216|6|s|EU|FR|LFMN|4|2962|2|1|Nice-Côte d'Azur Airport|Côte d'Azur International Airport
TLS|Toulouse|43.629|1.364|5|a|EU|FR|LFBO|152|3500|2|1|Toulouse-Blagnac Airport|Toulouse Blagnac International Airport
BOD|Bordeaux|44.829|-0.715|5|s|EU|FR|LFBD|49|3100|2|1|Bordeaux–Mérignac Airport|=
NTE|Nantes|47.153|-1.611|5|s|EU|FR|LFRS|27|2899|1|1|Nantes Atlantique Airport|=
AJA|Ajaccio|41.924|8.803|4|s|EU|FR|LFKJ|5|2407|1|1|Ajaccio Napoléon Bonaparte airport|Ajaccio - Campo dell'Oro Airport
LHR|Londres|51.471|-0.46|10|a|EU|GB|EGLL|25|3901|2|1|London Heathrow Airport|Heathrow Airport
EDI|Édimbourg|55.95|-3.372|6|s|EU|GB|EGPH|41|2557|1|1|Edinburgh Airport|=
DUB|Dublin|53.429|-6.262|7|a|EU|IE|EIDW|74|3109|3|1|Dublin Airport|=
AMS|Amsterdam|52.309|4.764|8|a|EU|NL|EHAM|-3|3799|6|1|Amsterdam Airport Schiphol|=
BRU|Bruxelles|50.901|4.484|7|a|EU|BE|EBBR|53|3638|3|1|Brussels Airport|=
GVA|Genève|46.238|6.109|6|a|EU|CH|LSGG|430|3899|1|1|Geneva International Airport|Geneva Airport
FRA|Francfort|50.027|8.558|9|a|EU|DE|EDDF|111|3999|4|1|Frankfurt Main Airport|Frankfurt Airport
MUC|Munich|48.354|11.786|8|a|EU|DE|EDDM|453|3999|2|1|Munich Airport|=
BER|Berlin|52.362|13.502|7|a|EU|DE|EDDB|48|3999|2|1|Berlin Brandenburg Airport|=
VIE|Vienne|48.11|16.57|7|a|EU|AT|LOWW|183|3599|2|1|Vienna International Airport|=
PRG|Prague|50.101|14.26|7|s|EU|CZ|LKPR|380|3715|2|1|Václav Havel Airport Prague|=
BUD|Budapest|47.43|19.262|6|s|EU|HU|LHBP|151|3706|2|1|Budapest Liszt Ferenc International Airport|Budapest Ferenc Liszt International Airport
WAW|Varsovie|52.166|20.967|6|a|EU|PL|EPWA|110|3689|2|1|Warsaw Chopin Airport|Warsaw Frederic Chopin Airport
CPH|Copenhague|55.618|12.656|7|a|EU|DK|EKCH|5|3599|3|1|Copenhagen Kastrup Airport|Copenhagen Airport
ARN|Stockholm|59.648|17.929|7|a|EU|SE|ESSA|42|3300|3|1|Stockholm-Arlanda Airport|=
OSL|Oslo|60.194|11.1|6|a|EU|NO|ENGM|208|3599|2|1|Oslo Airport|Oslo Airport, Gardermoen
HEL|Helsinki|60.318|24.963|5|a|EU|FI|EFHK|55|3500|3|1|Helsinki Vantaa Airport|Helsinki Airport
KEF|Reykjavik|63.985|-22.606|4|s|EU|IS|BIKF|52|3065|2|1|Keflavik International Airport|Keflavík International Airport
MAD|Madrid|40.493|-3.572|8|a|EU|ES|LEMD|609|4349|4|1|Adolfo Suárez Madrid–Barajas Airport|=
BCN|Barcelone|41.297|2.078|8|s|EU|ES|LEBL|4|3352|3|1|Josep Tarradellas Barcelona-El Prat Airport|Barcelona–El Prat Airport
PMI|Palma|39.552|2.739|7|s|EU|ES|LEPA|8|3269|2|1|Palma de Mallorca Airport|Son Sant Joan Airport
LIS|Lisbonne|38.781|-9.136|7|s|EU|PT|LPPT|114|3810|1|1|Lisbon Humberto Delgado Airport|Lisbon Airport
OPO|Porto|41.248|-8.681|6|s|EU|PT|LPPR|69|3479|1|1|Francisco de Sá Carneiro Airport|Francisco Sá Carneiro Airport
TFS|Tenerife|28.044|-16.573|6|h|EU|ES|GCTS|64|3200|1|1|Tenerife Sur Airport|Tenerife–South Airport
FCO|Rome|41.805|12.252|8|s|EU|IT|LIRF|4|3901|3|1|Rome–Fiumicino Leonardo da Vinci International Airport|Rome Fiumicino Airport
MXP|Milan|45.631|8.728|8|a|EU|IT|LIMC|234|3920|2|1|Milan Malpensa International Airport|Malpensa Airport
VCE|Venise|45.505|12.352|5|s|EU|IT|LIPZ|2|3300|2|1|Venice Marco Polo Airport|=
NAP|Naples|40.886|14.291|6|s|EU|IT|LIRN|90|2627|1|1|Naples International Airport|=
ATH|Athènes|37.936|23.945|7|s|EU|GR|LGAV|94|3999|2|1|Athens Eleftherios Venizelos International Airport|Athens International Airport
HER|Héraklion|35.34|25.18|6|s|EU|GR|LGIR|35|2713|2|1|Heraklion International Nikos Kazantzakis Airport|Heraklion International Airport "Nikos Kazantzakis"
SPU|Split|43.539|16.298|5|s|EU|HR|LDSP|24|2549|1|1|Split Saint Jerome Airport|Split Airport
OTP|Bucarest|44.572|26.103|6|a|EU|RO|LROP|96|3500|2|1|Bucharest Henri Coandă International Airport|Henri Coandă International Airport
IST|Istanbul|41.275|28.732|8|a|EU|TR|LTFM|99|4099|6|1|İstanbul Airport|Istanbul Airport
CMN|Casablanca|33.367|-7.59|6|a|AF|MA|GMMN|200|3720|2|1|Mohammed V International Airport|=
RAK|Marrakech|31.605|-8.036|5|h|AF|MA|GMMX|471|3099|1|1|Marrakesh Menara Airport|Menara International Airport
TUN|Tunis|36.851|10.227|5|s|AF|TN|DTTA|7|3200|2|1|Tunis Carthage International Airport|Tunis-Carthage International Airport
ALG|Alger|36.694|3.215|6|a|AF|DZ|DAAG|25|3500|2|1|Houari Boumediene Airport|=
CAI|Le Caire|30.112|31.397|7|h|AF|EG|HECA|98|4000|3|1|Cairo International Airport|=
DSS|Dakar|14.671|-17.073|5|h|AF|SN|GOBD|88|3500|1|1|Blaise Diagne International Airport|=
ABJ|Abidjan|5.261|-3.926|5|a|AF|CI|DIAP|6|3000|1|1|Félix-Houphouët-Boigny International Airport|=
LOS|Lagos|6.577|3.321|5|a|AF|NG|DNMM|41|3899|2|1|Murtala Muhammed International Airport|=
ADD|Addis-Abeba|8.978|38.799|5|a|AF|ET|HAAB|2326|3799|2|1|Addis Ababa Bole International Airport|=
NBO|Nairobi|-1.319|36.928|4|h|AF|KE|HKJK|1625|4116|1|1|Jomo Kenyatta International Airport|=
ZNZ|Zanzibar|-6.222|39.225|4|h|AF|TZ|HTZA|16|3022|1|1|Abeid Amani Karume International Airport|=
TNR|Antananarivo|-18.797|47.479|3|h|AF|MG|FMMI|1280|3100|1|1|Ivato International Airport|Ivato Airport
RUN|La Réunion|-20.89|55.519|4|h|AF|RE|FMEE|20|3200|2|1|Roland Garros Airport|=
MRU|Île Maurice|-20.43|57.684|4|h|AF|MU|FIMP|57|3369|1|1|Sir Seewoosagur Ramgoolam International Airport|=
SEZ|Seychelles|-4.674|55.522|3|h|AF|SC|FSIA|3|2987|1|1|Seychelles International Airport|=
JNB|Johannesburg|-26.14|28.247|5|a|AF|ZA|FAOR|1694|4418|2|1|O.R. Tambo International Airport|O. R. Tambo International Airport
CPT|Le Cap|-33.974|18.604|5|h|AF|ZA|FACT|46|3201|2|1|Cape Town International Airport|=
DXB|Dubaï|25.25|55.371|8|h|AS|AE|OMDB|19|4447|2|1|Dubai International Airport|=
DOH|Doha|25.273|51.608|7|h|AS|QA|OTHH|4|4849|2|1|Hamad International Airport|=
AMM|Amman|31.723|35.993|5|a|AS|JO|OJAI|730|3660|2|1|Queen Alia International Airport|=
TAS|Tachkent|41.258|69.281|5|a|AS|UZ|UZTT|432|3999|2|1|Tashkent International Airport|=
DEL|Delhi|28.556|77.095|9|h|AS|IN|VIDP|237|4429|4|1|Indira Gandhi International Airport|=
BOM|Mumbai|19.089|72.868|9|h|AS|IN|VABB|12|3508|2|1|Chhatrapati Shivaji Maharaj International Airport|Chhatrapati Shivaji International Airport
BLR|Bangalore|13.198|77.706|7|a|AS|IN|VOBL|914|3999|2|1|Kempegowda International Airport Bengaluru|Kempegowda International Airport
MAA|Chennai|12.99|80.169|5|h|AS|IN|VOMM|16|3660|2|1|Chennai International Airport|=
CCU|Calcutta|22.654|88.448|5|h|AS|IN|VECC|5|3632|2|1|Netaji Subhash Chandra Bose International Airport|=
JAI|Jaipur|26.824|75.812|4|h|AS|IN|VIJP|385|2797|2|1|Jaipur International Airport|=
GOI|Goa|15.38|73.833|4|h|AS|IN|VOGO|46|3457|1|1|Goa Dabolim International Airport|Dabolim Airport
COK|Kochi|10.151|76.401|5|h|AS|IN|VOCI|9|3400|1|1|Cochin International Airport|=
CMB|Colombo|7.181|79.884|5|h|AS|LK|VCBI|9|3350|1|1|Bandaranaike International Colombo Airport|Bandaranaike International Airport
MLE|Malé|4.192|73.529|4|h|AS|MV|VRMM|2|3400|1|1|Velana International Airport|Malé International Airport
KTM|Katmandou|27.697|85.359|4|h|AS|NP|VNKT|1338|3350|1|1|Tribhuvan International Airport|=
BKK|Bangkok|13.681|100.747|8|h|AS|TH|VTBS|2|3999|3|1|Suvarnabhumi Airport|=
HKT|Phuket|8.113|98.317|5|h|AS|TH|VTSP|25|3100|1|1|Phuket International Airport|=
SGN|Hô-Chi-Minh-Ville|10.819|106.652|7|h|AS|VN|VVTS|10|3800|2|1|Tan Son Nhat International Airport|=
HAN|Hanoï|21.221|105.807|6|h|AS|VN|VVNB|12|3799|2|1|Noi Bai International Airport|=
KUL|Kuala Lumpur|2.746|101.71|8|a|AS|MY|WMKK|21|4123|3|1|Kuala Lumpur International Airport|=
SIN|Singapour|1.35|103.994|8|a|AS|SG|WSSS|7|3999|3|1|Singapore Changi Airport|=
CGK|Jakarta|-6.126|106.656|8|a|AS|ID|WIII|10|3660|3|1|Soekarno-Hatta International Airport|=
DPS|Bali|-8.748|115.167|6|s|AS|ID|WADD|4|2983|1|1|Denpasar I Gusti Ngurah Rai International Airport|Ngurah Rai International Airport
MNL|Manille|14.509|121.02|7|h|AS|PH|RPLL|23|3737|2|1|Ninoy Aquino International Airport|=
HKG|Hong Kong|22.312|113.915|8|a|AS|HK|VHHH|9|3799|3|1|Hong Kong International Airport|=
CAN|Canton|23.392|113.299|9|a|AS|CN|ZGGG|15|3799|5|1|Guangzhou Baiyun International Airport|=
PVG|Shanghai|31.143|121.805|10|a|AS|CN|ZSPD|4|3999|5|1|Shanghai Pudong International Airport|=
PEK|Pékin|40.077|116.597|9|a|AS|CN|ZBAA|35|3799|3|1|Beijing Capital International Airport|=
ICN|Séoul|37.469|126.451|9|a|AS|KR|RKSI|7|3999|4|1|Incheon International Airport|=
HND|Tokyo|35.55|139.787|10|a|AS|JP|RJTT|11|3360|4|1|Tokyo Haneda International Airport|Tokyo International Airport
KIX|Osaka|34.427|135.244|6|s|AS|JP|RJBB|8|3999|2|1|Kansai International Airport|=
YUL|Montréal|45.468|-73.742|7|a|AM|CA|CYUL|36|3352|2|1|Montreal / Pierre Elliott Trudeau International Airport|Montréal–Trudeau International Airport
YYZ|Toronto|43.676|-79.629|8|a|AM|CA|CYYZ|173|3389|5|1|Toronto Pearson International Airport|=
YVR|Vancouver|49.194|-123.184|6|s|AM|CA|CYVR|4|3505|3|1|Vancouver International Airport|=
JFK|New York|40.639|-73.779|10|a|AM|US|KJFK|4|4422|4|1|John F. Kennedy International Airport|=
BOS|Boston|42.362|-71.008|7|a|AM|US|KBOS|6|3073|6|1|Boston Logan International Airport|Logan International Airport
IAD|Washington|38.944|-77.456|7|a|AM|US|KIAD|95|3505|4|1|Washington Dulles International Airport|=
ORD|Chicago|41.979|-87.905|9|a|AM|US|KORD|207|3962|8|1|Chicago O'Hare International Airport|O'Hare International Airport
ATL|Atlanta|33.637|-84.428|8|a|AM|US|KATL|313|3776|5|1|Hartsfield Jackson Atlanta International Airport|Hartsfield–Jackson Atlanta International Airport
MIA|Miami|25.796|-80.29|7|h|AM|US|KMIA|2|3967|4|1|Miami International Airport|=
DFW|Dallas|32.897|-97.038|8|a|AM|US|KDFW|185|4084|7|1|Dallas Fort Worth International Airport|Dallas/Fort Worth International Airport
DEN|Denver|39.86|-104.674|7|a|AM|US|KDEN|1655|4876|6|1|Denver International Airport|=
LAS|Las Vegas|36.083|-115.152|7|a|AM|US|KLAS|665|4521|4|1|Harry Reid International Airport|=
LAX|Los Angeles|33.943|-118.408|9|a|AM|US|KLAX|38|3930|4|1|Los Angeles International Airport|=
SFO|San Francisco|37.62|-122.375|8|a|AM|US|KSFO|4|3617|4|1|San Francisco International Airport|=
HNL|Honolulu|21.318|-157.926|5|h|AM|US|PHNL|4|3767|6|1|Daniel K. Inouye International Airport|=
MEX|Mexico|19.436|-99.07|7|h|AM|MX|MMMX|2230|3952|2|1|Mexico City Benito Juárez International Airport|Mexico City International Airport
CUN|Cancún|21.041|-86.873|6|h|AM|MX|MMUN|7|3500|2|1|Cancún International Airport|Cancun International Airport
PUJ|Punta Cana|18.567|-68.365|5|h|AM|DO|MDPC|14|3100|2|1|Punta Cana International Airport|=
PTP|Pointe-à-Pitre|16.265|-61.533|4|h|AM|GP|TFFR|11|3504|1|1|Maryse Condé International Airport|Pointe-à-Pitre International Airport
FDF|Fort-de-France|14.591|-61.003|4|h|AM|MQ|TFFF|5|3000|1|1|Martinique Aimé Césaire International Airport|=
CAY|Cayenne|4.82|-52.361|3|a|AM|GF|SOCA|8|3196|1|1|Cayenne – Félix Eboué Airport|=
BOG|Bogota|4.702|-74.147|6|a|AM|CO|SKBO|2548|3799|2|1|El Dorado International Airport|=
LIM|Lima|-12.022|-77.114|6|a|AM|PE|SPJC|34|3507|2|1|Jorge Chávez International Airport|=
GRU|São Paulo|-23.431|-46.47|7|a|AM|BR|SBGR|750|3699|2|1|São Paulo/Guarulhos–Governor André Franco Montoro International Airport|São Paulo-Guarulhos International Airport
GIG|Rio de Janeiro|-22.81|-43.251|6|h|AM|BR|SBGL|9|3999|2|1|Rio de Janeiro Galeão – Tom Jobim International Airport|Rio de Janeiro-Galeão International Airport
EZE|Buenos Aires|-34.822|-58.536|6|h|AM|AR|SAEZ|20|3300|2|1|Ezeiza International Airport - Ministro Pistarini|Ministro Pistarini International Airport
SCL|Santiago|-33.39|-70.795|5|h|AM|CL|SCEL|474|3749|2|1|Comodoro Arturo Merino Benítez International Airport|=
SYD|Sydney|-33.946|151.177|8|h|OC|AU|YSSY|6|3962|3|1|Sydney Kingsford Smith International Airport|Sydney Airport
MEL|Melbourne|-37.671|144.838|6|h|OC|AU|YMML|132|3656|2|1|Melbourne Airport|=
PER|Perth|-31.94|115.967|5|h|OC|AU|YPPH|20|3443|2|1|Perth International Airport|Perth Airport
AKL|Auckland|-37.012|174.786|5|h|OC|NZ|NZAA|7|3635|1|1|Auckland International Airport|=
NOU|Nouméa|-22.015|166.213|3|h|OC|NC|NWWW|16|3250|1|1|La Tontouta International Airport|=
PPT|Tahiti|-17.553|-149.607|3|s|OC|PF|NTAA|2|3462|1|1|Fa'a'ā International Airport|Faa'a International Airport
LGW|Londres Gatwick|51.149|-0.186|8|a|EU|GB|EGKK|62|3317|2|1|London Gatwick Airport|Gatwick Airport
EWR|New York Newark|40.689|-74.171|8|a|AM|US|KEWR|5|3352|3|1|Newark Liberty International Airport|=
DME|Moscou Domodedovo|55.409|37.906|6|a|EU|RU|UUDD|179|3500|2|1|Domodedovo International Airport|=
CTU|Chengdu Shuangliu|30.558|103.946|8|a|AS|CN|ZUUU|495|3599|2|1|Chengdu Shuangliu International Airport|=
MAN|Manchester|53.349|-2.28|8|a|EU|GB|EGCC|78|3050|2|1|Manchester Airport|=
CLT|Charlotte|35.214|-80.943|8|a|AM|US|KCLT|228|3048|3|1|Charlotte Douglas International Airport|Charlotte/Douglas International Airport
PHL|Philadelphie|39.872|-75.241|7|a|AM|US|KPHL|11|3657|4|1|Philadelphia International Airport|=
NRT|Tokyo Narita|35.769|140.389|8|a|AS|JP|RJAA|43|3999|2|1|Narita International Airport|=
DUS|Düsseldorf|51.29|6.767|7|a|EU|DE|EDDL|45|2999|2|1|Düsseldorf Airport|=
XIY|Xi’an|34.442|108.762|8|a|AS|CN|ZLXY|479|3799|4|1|Xi'an Xianyang International Airport|=
KMG|Kunming|25.11|102.937|8|a|AS|CN|ZPPP|2104|4500|2|1|Kunming Changshui International Airport|=
CKG|Chongqing|29.712|106.652|8|a|AS|CN|ZUCK|416|3799|4|1|Chongqing Jiangbei International Airport|=
TPE|Taipei|25.078|121.233|8|a|AS|TW|RCTP|32|3660|2|1|Taiwan Taoyuan International Airport|
PHX|Phoenix|33.435|-112.006|8|a|AM|US|KPHX|346|3501|3|1|Phoenix Sky Harbor International Airport|=
HGH|Hangzhou|30.236|120.429|8|a|AS|CN|ZSHC|7|3599|2|1|Hangzhou Xiaoshan International Airport|=
PKX|Pékin Daxing|39.501|116.414|8|a|AS|CN|ZBAD|30|3799|4|1|Beijing Daxing International Airport|=
ZRH|Zurich|47.458|8.548|7|a|EU|CH|LSZH|432|3699|4|1|Zürich Airport|Zurich Airport
IAH|Houston|29.984|-95.341|8|a|AM|US|KIAH|30|3657|5|1|George Bush Intercontinental Airport|=
AUH|Abou Dabi|24.441|54.649|6|a|AS|AE|OMAA|27|4105|2|1|Zayed International Airport|Abu Dhabi International Airport
MCO|Orlando|28.429|-81.309|8|a|AM|US|KMCO|29|3659|4|1|Orlando International Airport|=
SZX|Shenzhen|22.639|113.803|8|h|AS|CN|ZGSZ|4|3799|3|1|Shenzhen Bao'an International Airport|=
XMN|Xiamen|24.544|118.127|6|a|AS|CN|ZSAM|18|3400|1|1|Xiamen Gaoqi International Airport|=
DTW|Detroit|42.214|-83.354|6|a|AM|US|KDTW|197|3658|6|1|Detroit Metropolitan Wayne County Airport|Detroit Metropolitan Airport
MSP|Minneapolis|44.88|-93.222|7|a|AM|US|KMSP|256|3354|4|1|Minneapolis–Saint Paul International Airport / Wold–Chamberlain Field|Minneapolis–Saint Paul International Airport
SHA|Shanghai Hongqiao|31.198|121.334|8|a|AS|CN|ZSSS|3|3399|2|1|Shanghai Hongqiao International Airport|=
AGP|Malaga|36.678|-4.5|7|s|EU|ES|LEMG|16|3200|2|1|Málaga-Costa del Sol Airport|Málaga Airport
ORY|Paris Orly|48.729|2.359|7|a|EU|FR|LFPO|89|3649|3|1|Paris-Orly Airport|Orly Airport
SEA|Seattle|47.448|-122.31|8|a|AM|US|KSEA|132|3627|3|1|Seattle–Tacoma International Airport|=
TFU|Chengdu Tianfu|30.313|104.441|8|a|AS|CN|ZUTF|439|3999|3|1|Chengdu Tianfu International Airport|=
SVO|Moscou Cheremetievo|55.977|37.387|6|a|EU|RU|UUEE|190|3699|3|1|Sheremetyevo International Airport|=
DCA|Washington Reagan|38.852|-77.038|6|a|AM|US|KDCA|5|2185|3|1|Ronald Reagan Washington National Airport|=
JED|Djeddah|21.68|39.157|7|h|AS|SA|OEJN|15|3999|3|1|King Abdulaziz International Airport|=
CSX|Changsha|28.189|113.22|7|a|AS|CN|ZGHA|66|3799|2|1|Changsha Huanghua International Airport|=
TAO|Qingdao|36.362|120.088|6|a|AS|CN|ZSQD|9|3599|2|1|Qingdao Jiaodong International Airport|=
FLL|Fort Lauderdale|26.073|-80.153|6|a|AM|US|KFLL|3|2743|2|1|Fort Lauderdale Hollywood International Airport|Fort Lauderdale–Hollywood International Airport
WUH|Wuhan|30.775|114.214|7|a|AS|CN|ZHHH|34|3599|3|1|Wuhan Tianhe International Airport|=
LED|Saint-Pétersbourg|59.8|30.263|6|a|EU|RU|ULLI|24|3780|2|1|Pulkovo Airport|=
CGO|Zhengzhou|34.526|113.849|7|a|AS|CN|ZHCC|151|3400|2|1|Zhengzhou Xinzheng International Airport|=
STN|Londres Stansted|51.885|0.235|7|a|EU|GB|EGSS|106|3048|1|1|London Stansted Airport|=
NKG|Nanjing|31.735|118.866|7|a|AS|CN|ZSNJ|15|3599|2|1|Nanjing Lukou International Airport|=
HAM|Hambourg|53.63|9.988|6|a|EU|DE|EDDH|16|3666|2|1|Hamburg Helmut Schmidt Airport|Hamburg Airport
LGA|New York LaGuardia|40.777|-73.873|6|a|AM|US|KLGA|6|2134|2|1|LaGuardia Airport|=
ALC|Alicante|38.282|-0.558|6|s|EU|ES|LEAL|43|2999|1|1|Alicante-Elche Miguel Hernández Airport|Alicante–Elche Miguel Hernández Airport
LPA|Grande Canarie|27.932|-15.387|6|a|AF|ES|GCLP|24|3100|2|1|Gran Canaria Airport|=
URC|Ürümqi|43.914|87.479|7|a|AS|CN|ZWWW|648|3599|3|1|Ürümqi Tianshan International Airport|=
BNE|Brisbane|-27.384|153.117|6|h|OC|AU|YBBN|4|3560|2|1|Brisbane International Airport|Brisbane Airport
TSN|Tianjin|39.124|117.346|6|a|AS|CN|ZBTJ|3|3599|2|1|Tianjin Binhai International Airport|=
SAW|Istanbul Sabiha|40.899|29.309|7|a|AS|TR|LTFJ|95|3539|2|1|Istanbul Sabiha Gökçen International Airport|=
BWI|Baltimore|39.175|-76.668|5|a|AM|US|KBWI|45|3201|3|1|Baltimore/Washington International Thurgood Marshall Airport|Baltimore/Washington International Airport
DLC|Dalian|38.966|121.538|6|a|AS|CN|ZYTL|33|3300|1|1|Dalian Zhoushuizi International Airport|=
SLC|Salt Lake City|40.789|-111.98|5|a|AM|US|KSLC|1288|3658|5|1|Salt Lake City International Airport|=
TPA|Tampa|27.976|-82.533|5|a|AM|US|KTPA|8|3353|3|1|Tampa International Airport|=
RUH|Riyad|24.958|46.699|7|a|AS|SA|OERK|625|4205|2|1|King Khalid International Airport|=
KWE|Guiyang|26.542|106.804|6|a|AS|CN|ZUGY|1139|3999|2|1|Guiyang Longdongbao International Airport|Guiyang Longdongbao Airport
STR|Stuttgart|48.69|9.222|5|a|EU|DE|EDDS|389|3344|3|1|Stuttgart Airport|=
SHE|Shenyang|41.64|123.484|6|a|AS|CN|ZYTX|60|3200|1|1|Shenyang Taoxian International Airport|=
MDW|Chicago Midway|41.786|-87.752|5|a|AM|US|KMDW|189|1987|4|1|Chicago Midway International Airport|Midway International Airport
TLV|Tel-Aviv|32.011|34.887|6|a|AS|IL|LLBG|41|4062|3|1|Ben Gurion International Airport|=
TNA|Jinan|36.857|117.216|5|a|AS|CN|ZSJN|23|3600|1|1|Jinan Yaoqiang International Airport|=
FOC|Fuzhou|25.929|119.673|5|a|AS|CN|ZSFZ|14|3599|2|1|Fuzhou Changle International Airport|=
CGN|Cologne|50.866|7.143|6|a|EU|DE|EDDK|92|3814|3|1|Cologne Bonn Airport|=
BHX|Birmingham|52.454|-1.748|6|a|EU|GB|EGBB|100|3051|1|1|Birmingham Airport|=
HRB|Harbin|45.623|126.25|6|a|AS|CN|ZYHB|139|3599|2|1|Harbin Taiping International Airport|=
AYT|Antalya|36.899|30.801|7|s|AS|TR|LTAI|54|3400|3|1|Antalya International Airport|Antalya Airport
MSY|La Nouvelle-Orléans|29.993|-90.265|5|a|AM|US|KMSY|1|3079|2|1|Louis Armstrong New Orleans International Airport|=
KWI|Koweït|29.224|47.97|5|a|AS|KW|OKKK|63|4579|3|1|Kuwait International Airport|=
SAN|San Diego|32.734|-117.19|5|a|AM|US|KSAN|5|2865|1|1|San Diego International Airport|=
ACE|Lanzarote|28.945|-13.605|5|a|AF|ES|GCRR|14|2399|1|1|César Manrique-Lanzarote Airport|Lanzarote Airport
CTA|Catane|37.467|15.066|5|s|EU|IT|LICC|12|2435|1|1|Catania-Fontanarossa Airport|=
PDX|Portland|45.589|-122.598|5|a|AM|US|KPDX|9|3352|3|1|Portland International Airport|=
YYC|Calgary|51.119|-114.01|5|a|AM|CA|CYYC|1084|4267|3|1|Calgary International Airport|=
NNG|Nanning|22.598|108.182|5|h|AS|CN|ZGNN|128|3799|2|1|Nanning Wuxu International Airport|=
MLA|Malte|35.846|14.492|5|s|EU|MT|LMML|91|3350|2|1|Malta International Airport|=
STL|Saint-Louis|38.749|-90.37|5|a|AM|US|KSTL|188|3358|4|1|St. Louis Lambert International Airport|=
KTI|Phnom Penh|11.36|104.921|5|h|AS|KH|VDTI|6|3999|1|1|Techo International Airport|Techo International Airport (Cambodia)
TYN|Taiyuan|37.747|112.628|5|a|AS|CN|ZBYN|785|3599|2|1|Taiyuan Wusu International Airport|=
SYX|Sanya|18.303|109.412|6|s|AS|CN|ZJSY|28|3400|1|1|Sanya Phoenix International Airport|=
HAK|Haikou|19.935|110.459|6|h|AS|CN|ZJHK|23|3599|2|1|Haikou Meilan International Airport|=
LTN|Londres Luton|51.875|-0.368|6|a|EU|GB|EGGW|160|2161|1|1|London Luton Airport|Luton Airport
KWL|Guilin|25.22|110.04|5|a|AS|CN|ZGKL|174|3200|1|1|Guilin Liangjiang International Airport|=
PTY|Panama|9.071|-79.383|5|h|AM|PA|MPTO|41|3049|2|1|Tocumen International Airport|=
FAO|Faro|37.016|-7.971|5|s|EU|PT|LPFR|7|2489|1|1|Faro - Gago Coutinho International Airport|Faro Airport (Portugal)
MCT|Mascate|23.6|58.285|5|h|AS|OM|OOMS|15|4080|2|1|Muscat International Airport|Seeb International Airport
SJU|San Juan|18.439|-66.002|5|h|AM|PR|TJSJ|3|3169|2|1|Luis Munoz Marin International Airport|Luis Muñoz Marín International Airport
RIX|Riga|56.921|23.971|5|a|EU|LV|EVRA|11|3200|1|1|Riga International Airport|=
IBZ|Ibiza|38.873|1.373|5|s|EU|ES|LEIB|7|2799|1|1|Ibiza Airport|=
BRS|Bristol|51.382|-2.716|6|a|EU|GB|EGGD|190|2011|1|1|Bristol Airport|=
NQZ|Astana|51.027|71.467|5|a|AS|KZ|UACC|355|3500|1|1|Nursultan Nazarbayev International Airport|=
SVX|Iekaterinbourg|56.743|60.803|5|a|AS|RU|USSS|233|3025|2|1|Koltsovo Airport|=
BSB|Brasilia|-15.869|-47.921|5|a|AM|BR|SBBR|1066|3300|2|1|Presidente Juscelino Kubitschek International Airport|Brasília International Airport
GLA|Glasgow|55.872|-4.433|5|a|EU|GB|EGPF|8|2660|1|1|Glasgow Airport|Glasgow International Airport
SHJ|Charjah|25.329|55.517|5|a|AS|AE|OMSJ|34|4059|1|1|Sharjah International Airport|=
EMA|Nottingham|52.831|-1.328|5|a|EU|GB|EGNX|93|2894|1|1|East Midlands Airport|=
FUE|Fuerteventura|28.453|-13.864|5|a|AF|ES|GCFV|26|3419|1|1|Fuerteventura Airport|=
LCA|Larnaca|34.875|33.625|5|s|AS|CY|LCLK|2|2994|1|1|Larnaca International Airport|=
BSL|Bâle-Mulhouse|47.601|7.521|5|a|EU|FR|LFSB|270|3899|2|1|EuroAirport Basel–Mulhouse–Freiburg|EuroAirport Basel-Mulhouse-Freiburg
GDL|Guadalajara|20.523|-103.31|5|h|AM|MX|MMGL|1529|3999|2|1|Guadalajara International Airport|Don Miguel Hidalgo y Costilla International Airport
CCS|Caracas|10.602|-66.991|4|a|AM|VE|SVMI|71|3500|2|1|Maiquetía Simón Bolívar International Airport|Simón Bolívar International Airport
OVB|Novossibirsk|55.02|82.619|5|a|EU|RU|UNNT|111|3602|2|1|Novosibirsk Tolmachevo Airport|Tolmachevo Airport
BLQ|Bologne|44.535|11.289|5|a|EU|IT|LIPE|37|2802|1|1|Bologna Guglielmo Marconi Airport|Bologna Airport
HET|Hohhot|40.48|111.573|5|a|AS|CN|ZBHH|1038|3799|2|1|Hohhot Shengle International Airport|=
SKG|Thessalonique|40.519|22.97|5|a|EU|GR|LGTS|7|3439|2|1|Thessaloniki Macedonia International Airport|Thessaloniki Airport
KHN|Nanchang|28.865|115.903|5|a|AS|CN|ZSCN|44|3400|1|1|Nanchang Changbei International Airport|=
BEG|Belgrade|44.818|20.309|5|a|EU|RS|LYBE|102|3500|2|1|Belgrade Nikola Tesla Airport|=
VKO|Moscou Vnoukovo|55.591|37.262|5|a|EU|RU|UUWW|209|3500|2|1|Vnukovo International Airport|=
BAH|Bahreïn|26.267|50.638|5|a|AS|BH|OBBI|2|3955|2|1|Bahrain International Airport|=
FUK|Fukuoka|33.586|130.451|5|a|AS|JP|RJFF|10|2799|2|1|Fukuoka Airport|=
NGO|Nagoya|34.858|136.805|5|a|AS|JP|RJGG|5|3500|1|1|Chubu Centrair International Airport|Chūbu Centrair International Airport
CRL|Charleroi|50.462|4.46|5|a|EU|BE|EBCI|187|3055|1|1|Brussels South Charleroi Airport|=
RHO|Rhodes|36.405|28.086|5|s|AS|GR|LGRP|5|3305|1|1|Rhodes International Airport "Diagoras"|Rhodes International Airport
LHW|Lanzhou|36.515|103.62|6|a|AS|CN|ZLLL|1947|3999|3|1|Lanzhou Zhongchuan International Airport|Lanzhou Airport
NGB|Ningbo|29.827|121.462|5|a|AS|CN|ZSNB|4|3200|1|1|Ningbo Lishe International Airport|=
AUS|Austin|30.198|-97.662|5|a|AM|US|KAUS|165|3733|2|1|Austin Bergstrom International Airport|Austin-Bergstrom International Airport
RDU|Raleigh|35.879|-78.787|5|a|AM|US|KRDU|133|3048|3|1|Raleigh-Durham International Airport|=
NCL|Newcastle|55.038|-1.69|5|a|EU|GB|EGNT|81|2329|1|1|Newcastle International Airport|=
BNA|Nashville|36.124|-86.678|5|a|AM|US|KBNA|183|3361|4|1|Nashville International Airport|=
DMM|Dammam|26.469|49.798|5|a|AS|SA|OEDF|22|4000|2|1|King Fahd International Airport|=
SJW|Shijiazhuang|38.281|114.697|5|a|AS|CN|ZBSJ|71|3400|1|1|Shijiazhuang Zhengding International Airport|=
VLC|Valence|39.489|-0.481|5|s|EU|ES|LEVC|73|2699|1|1|Valencia Airport|=
BGY|Bergame|45.669|9.709|5|a|EU|IT|LIME|238|2873|2|1|Il Caravaggio International Airport|Orio al Serio International Airport
CTS|Sapporo|42.775|141.69|5|a|AS|JP|RJCC|25|3000|2|1|New Chitose Airport|=
WNZ|Wenzhou|27.911|120.853|5|a|AS|CN|ZSWZ|4|3200|1|1|Wenzhou Longwan International Airport|=
CLE|Cleveland|41.412|-81.85|5|a|AM|US|KCLE|241|3033|3|1|Cleveland Hopkins International Airport|=
LBA|Leeds|53.866|-1.661|5|a|EU|GB|EGNM|208|2249|1|1|Leeds Bradford Airport|Leeds Bradford International Airport
PUS|Busan|35.18|128.938|5|a|AS|KR|RKPK|2|3200|2|1|Gimhae International Airport|=
SAI|Siem Reap|13.37|104.224|4|h|AS|KH|VDSA|58|3604|1|1|Siem Reap-Angkor International Airport|Siem Reap–Angkor International Airport
MCI|Kansas City|39.302|-94.714|4|a|AM|US|KMCI|313|3292|3|1|Kansas City International Airport|=
MFM|Macao|22.15|113.592|4|h|AS|MO|VMMC|6|3213|1|1|Macau International Airport|=
HFE|Hefei|31.988|116.977|5|a|AS|CN|ZSOF|63|3400|1|1|Hefei Xinqiao International Airport|=
HAJ|Hanovre|52.461|9.685|4|a|EU|DE|EDDV|56|3789|3|1|Hannover Airport|Hanover/Langenhagen International Airport
PSA|Pise|43.684|10.393|4|s|EU|IT|LIRP|2|2993|2|1|Pisa International Airport|=
CVG|Cincinnati|39.049|-84.668|4|a|AM|US|KCVG|273|3657|4|1|Cincinnati Northern Kentucky International Airport|Cincinnati/Northern Kentucky International Airport
HOU|Houston Hobby|29.645|-95.277|4|a|AM|US|KHOU|14|2317|3|1|William P. Hobby Airport|=
SJO|San José|9.994|-84.209|4|h|AM|CR|MROC|921|3012|1|1|Juan Santamaría International Airport|=
PIT|Pittsburgh|40.492|-80.233|4|a|AM|US|KPIT|367|3505|4|1|Pittsburgh International Airport|=
DAC|Dacca|23.843|90.398|5|h|AS|BD|VGHS|9|3200|1|1|Hazrat Shahjalal International Airport|
HYD|Hyderabad|17.231|78.43|6|h|AS|IN|VOHS|617|4259|2|1|Rajiv Gandhi International Airport|=
MTY|Monterrey|25.779|-100.107|4|a|AM|MX|MMMY|390|3000|2|1|Monterrey International Airport|General Mariano Escobedo International Airport
LUX|Luxembourg|49.627|6.212|5|a|EU|LU|ELLX|376|3999|1|1|Luxembourg-Findel International Airport|=
YEG|Edmonton|53.31|-113.58|4|a|AM|CA|CYEG|723|3352|2|1|Edmonton International Airport|=
IND|Indianapolis|39.717|-86.294|4|a|AM|US|KIND|243|3413|3|1|Indianapolis International Airport|=
BGO|Bergen|60.293|5.218|4|a|EU|NO|ENBR|52|2990|1|1|Bergen Airport, Flesland|=
SAT|San Antonio|29.534|-98.47|4|a|AM|US|KSAT|247|2592|3|1|San Antonio International Airport|=
EIN|Eindhoven|51.45|5.375|4|a|EU|NL|EHEH|23|3000|1|1|Eindhoven Airport|=
NAS|Nassau|25.039|-77.466|4|a|AM|BS|MYNN|5|3385|2|1|Lynden Pindling International Airport|=
ALA|Almaty|43.354|77.043|5|a|AS|KZ|UAAA|681|4500|2|1|Almaty International Airport|=
DMK|Bangkok Don Mueang|13.913|100.607|5|h|AS|TH|VTBD|3|3699|2|1|Don Mueang International Airport|=
ADB|Izmir|38.292|27.157|5|s|AS|TR|LTBJ|126|3240|2|1|Adnan Menderes International Airport|Adnan Menderes Airport
BEY|Beyrouth|33.82|35.487|4|a|AS|LB|OLBA|27|3799|3|1|Beirut Rafic Hariri International Airport|=
SOF|Sofia|42.696|23.418|5|a|EU|BG|LBSF|531|3599|1|1|Sofia Airport|=
SUB|Surabaya|-7.38|112.787|4|h|AS|ID|WARR|3|3000|1|1|Juanda International Airport|=
INC|Yinchuan|38.323|106.393|5|a|AS|CN|ZLIC|1141|3599|1|1|Yinchuan Hedong International Airport|=
CGQ|Changchun|43.996|125.685|5|a|AS|CN|ZYCC|215|3200|1|1|Changchun Longjia International Airport|=
RMO|Chisinau|46.928|28.932|5|a|EU|MD|LUKK|122|3589|2|1|Chişinău International Airport|=
KHH|Kaohsiung|22.577|120.35|4|h|AS|TW|RCKH|9|3150|1|1|Kaohsiung International Airport|=
LJG|Lijiang|26.677|100.245|5|a|AS|CN|ZPLJ|2243|3000|1|1|Lijiang Sanyi International Airport|Lijiang Sanyi Airport
CMH|Columbus|39.998|-82.892|4|a|AM|US|KCMH|248|3082|2|1|John Glenn Columbus International Airport|=
RSW|Fort Myers|26.535|-81.753|5|a|AM|US|KRSW|9|3657|1|1|Southwest Florida International Airport|=
BIO|Bilbao|43.301|-2.911|5|a|EU|ES|LEBB|42|2599|2|1|Bilbao Airport|=
MHD|Mashhad|36.235|59.643|4|a|AS|IR|OIMM|995|3924|2|1|Mashhad International Airport|=
AEP|Buenos Aires Aeroparque|-34.559|-58.416|4|a|AM|AR|SABE|5|2350|1|1|Aeroparque Jorge Newbery|=
GYD|Bakou|40.473|50.051|5|a|AS|AZ|UBBB|3|3999|2|1|Heydar Aliyev International Airport|=
SVQ|Séville|37.418|-5.893|5|s|EU|ES|LEZL|34|3361|1|1|Seville Airport|=
PMO|Palerme|38.176|13.091|5|s|EU|IT|LICJ|20|3325|2|1|Falcone–Borsellino Airport|=
MKE|Milwaukee|42.947|-87.897|4|a|AM|US|KMKE|220|3044|5|1|General Mitchell International Airport|=
THR|Téhéran Mehrabad|35.689|51.314|4|a|AS|IR|OIII|1208|4041|2|1|Mehrabad International Airport|=
KHI|Karachi|24.907|67.161|4|a|AS|PK|OPKC|30|3400|2|1|Jinnah International Airport|=
OKA|Okinawa|26.192|127.64|4|s|AS|JP|ROAH|4|2999|2|1|Naha International Airport|Naha Airport
IKA|Téhéran|35.416|51.152|4|a|AS|IR|OIIE|1007|4197|2|1|Imam Khomeini International Airport|=
DBV|Dubrovnik|42.562|18.266|4|s|EU|HR|LDDU|161|3229|1|1|Dubrovnik Ruđer Bošković Airport|Dubrovnik Airport
SJC|San José (Californie)|37.362|-121.929|4|a|AM|US|KSJC|19|3352|2|1|Mineta San Jose International Airport|San Jose International Airport
BVA|Beauvais|49.454|2.113|4|a|EU|FR|LFOB|109|2429|2|1|Beauvais-Tillé airport|Paris Beauvais Tillé Airport
LIN|Milan Linate|45.445|9.277|4|a|EU|IT|LIML|108|2442|1|1|Milano Linate Airport|Linate Airport
ZUH|Zhuhai|22.006|113.376|5|h|AS|CN|ZGSD|7|4119|1|1|Zhuhai Jinwan Airport|=
ANC|Anchorage|61.179|-149.993|4|a|AM|US|PANC|46|3779|3|1|Ted Stevens Anchorage International Airport|=
CJU|Jeju|33.512|126.493|4|s|AS|KR|RKPC|36|3179|2|1|Jeju International Airport|=
ISB|Islamabad|33.549|72.826|4|a|AS|PK|OPIS|537|3657|2|1|Islamabad International Airport|=
LPL|Liverpool|53.335|-2.85|5|a|EU|GB|EGGP|24|2285|1|1|Liverpool John Lennon Airport|=
VNO|Vilnius|54.634|25.286|4|a|EU|LT|EYVI|198|2514|1|1|Vilnius International Airport|=
DLM|Dalaman|36.713|28.793|4|s|AS|TR|LTBS|6|2999|1|1|Dalaman International Airport|Dalaman Airport
SSA|Salvador|-12.909|-38.322|4|a|AM|BR|SBSV|20|3005|2|1|Deputado Luiz Eduardo Magalhães International Airport|Deputado Luís Eduardo Magalhães International Airport
KRK|Cracovie|50.078|19.785|5|a|EU|PL|EPKK|241|2549|1|1|Kraków John Paul II International Airport|=
VCP|Campinas|-23.007|-47.135|4|a|AM|BR|SBKP|661|3240|1|1|Viracopos International Airport|Viracopos-Campinas International Airport
SXM|Saint-Martin|18.041|-63.109|4|h|AM|SX|TNCM|4|2300|1|1|Princess Juliana International Airport|=
MEM|Memphis|35.044|-89.976|4|a|AM|US|KMEM|104|3389|4|1|Frederick W. Smith International Airport|Memphis International Airport
UPG|Makassar|-5.076|119.554|4|h|AS|ID|WAAA|14|3100|2|1|Sultan Hasanuddin International Airport|=
YNT|Yantai|37.66|120.978|4|a|AS|CN|ZSYT|47|3400|1|1|Yantai Penglai International Airport|=
OAK|Oakland|37.72|-122.221|4|a|AM|US|KOAK|3|3206|4|1|Oakland San Francisco Bay Airport|Oakland International Airport
LHE|Lahore|31.522|74.404|4|a|AS|PK|OPLA|217|3360|2|1|Allama Iqbal International Airport|=
CNF|Belo Horizonte|-19.636|-43.967|4|a|AM|BR|SBCF|829|3599|1|1|Tancredo Neves International Airport|Belo Horizonte International Airport
CNS|Cairns|-16.879|145.749|4|h|OC|AU|YBCS|3|3197|1|1|Cairns International Airport|=
SMF|Sacramento|38.695|-121.591|4|a|AM|US|KSMF|8|2622|2|1|Sacramento International Airport|=
MSQ|Minsk|53.888|28.04|4|a|EU|BY|UMMS|204|3699|2|1|Minsk National Airport|=
ACC|Accra|5.605|-0.167|4|a|AF|GH|DGAA|62|3403|1|1|Kotoka International Airport|=
SVG|Stavanger|58.877|5.638|4|a|EU|NO|ENZV|9|2855|2|1|Stavanger Airport, Sola|=
GOT|Göteborg|57.663|12.28|4|a|EU|SE|ESGG|154|3298|1|1|Göteborg Landvetter Airport|=
FLR|Florence|43.809|11.203|4|s|EU|IT|LIRQ|43|1559|1|1|Florence Airport, Peretola|Florence Airport
DYU|Douchanbé|38.544|68.823|4|s|AS|TJ|UTDD|785|3099|1|1|Dushanbe International Airport|=
ESB|Ankara|40.128|32.995|5|a|AS|TR|LTAC|952|3752|3|1|Esenboğa International Airport|=
SAL|San Salvador|13.444|-89.056|4|h|AM|SV|MSLP|31|3200|1|1|El Salvador International Airport Saint Óscar Arnulfo Romero y Galdámez|El Salvador International Airport
OLB|Olbia|40.899|9.518|5|s|EU|IT|LIEO|11|2740|1|1|Olbia Costa Smeralda Airport|=
FNC|Madère|32.698|-16.775|4|s|EU|PT|LPMA|59|2776|1|1|Cristiano Ronaldo International Airport|Madeira Airport
BKI|Kota Kinabalu|5.933|116.049|4|h|AS|MY|WBKK|3|3780|1|1|Kota Kinabalu International Airport|=
BDL|Hartford|41.939|-72.688|4|a|AM|US|KBDL|53|2898|2|1|Bradley International Airport|=
CFU|Corfou|39.601|19.912|5|s|EU|GR|LGKR|2|2375|1|1|Corfu Ioannis Kapodistrias International Airport|Corfu International Airport
POM|Port Moresby|-9.443|147.22|4|h|OC|PG|AYPY|45|2749|2|1|Port Moresby Jacksons International Airport|Jacksons International Airport
ADL|Adelaide|-34.948|138.533|4|a|OC|AU|YPAD|6|3100|2|1|Adelaide International Airport|Adelaide Airport
GDN|Gdansk|54.378|18.466|5|a|EU|PL|EPGD|149|2799|1|1|Gdańsk Lech Wałęsa Airport|=
SJD|Los Cabos|23.152|-109.721|4|h|AM|MX|MMSD|114|3000|1|1|Los Cabos International Airport|=
BRE|Brême|53.047|8.789|4|a|EU|DE|EDDW|4|2634|2|1|Bremen Airport|=
BRI|Bari|41.139|16.761|5|s|EU|IT|LIBD|59|3000|1|1|Bari Karol Wojtyła International Airport|Bari Karol Wojtyła Airport
CIA|Rome Ciampino|41.799|12.595|4|a|EU|IT|LIRA|130|2202|1|1|Ciampino–G. B. Pastine International Airport|=
RGN|Rangoun|16.907|96.133|4|h|AS|MM|VYYY|33|3413|1|1|Yangon International Airport|=
XNN|Xining|36.528|102.04|5|a|AS|CN|ZLXN|2170|3799|1|1|Xining Caojiabao International Airport|=
DLA|Douala|4.006|9.719|4|a|AF|CM|FKKD|10|2849|1|1|Douala International Airport|=
GRO|Gérone|41.905|2.762|4|a|EU|ES|LEGE|143|2399|1|1|Girona-Costa Brava Airport|=
MED|Médine|24.553|39.705|5|a|AS|SA|OEMA|656|4334|2|1|Prince Mohammad Bin Abdulaziz Airport|=
SFB|Orlando Sanford|28.774|-81.235|4|a|AM|US|KSFB|17|3353|4|1|Orlando Sanford International Airport|=
CEB|Cebu|10.309|123.98|4|h|AS|PH|RPVM|9|3310|2|1|Mactan Cebu International Airport|Mactan-Cebu International Airport
YHZ|Halifax|44.881|-63.509|4|a|AM|CA|CYHZ|145|3200|2|1|Halifax / Stanfield International Airport|Halifax International Airport
NUE|Nuremberg|49.499|11.078|4|a|EU|DE|EDDN|319|2699|1|1|Nuremberg Airport|=
CNX|Chiang Mai|18.767|98.963|4|h|AS|TH|VTCC|316|3400|1|1|Chiang Mai International Airport|=
HHN|Francfort-Hahn|49.946|7.262|4|a|EU|DE|EDFH|503|3799|1|1|Frankfurt-Hahn Airport|=
BLL|Billund|55.74|9.157|4|a|EU|DK|EKBI|75|3100|1|1|Billund Airport|=
CGH|São Paulo Congonhas|-23.628|-46.655|4|a|AM|BR|SBSP|802|1940|2|1|Congonhas–Deputado Freitas Nobre Airport|Congonhas-São Paulo International Airport
WUX|Wuxi|31.497|120.43|4|a|AS|CN|ZSWX|7|3200|1|1|Sunan Shuofang International Airport|Wuxi Shuofang Airport
SDQ|Saint-Domingue|18.43|-69.669|4|h|AM|DO|MDSD|18|3352|2|1|Las Américas International Airport|=
PVR|Puerto Vallarta|20.68|-105.254|4|h|AM|MX|MMPR|7|3100|1|1|Puerto Vallarta International Airport|Lic. Gustavo Díaz Ordaz International Airport
DWC|Dubaï Al Maktoum|24.896|55.162|4|a|AS|AE|OMDW|35|4500|2|1|Al Maktoum International Airport|=
KJA|Krasnoïarsk|56.176|92.486|4|a|AS|RU|UNKL|287|3699|1|1|Krasnoyarsk International Airport|=
JAX|Jacksonville|30.492|-81.688|4|a|AM|US|KJAX|9|3048|2|1|Jacksonville International Airport|=
KRR|Krasnodar|45.034|39.174|4|a|EU|RU|URKK|36|2997|2|1|Krasnodar Pashkovsky International Airport|Pashkovsky Airport
KGS|Kos|36.795|27.091|4|s|AS|GR|LGKO|126|2389|1|1|Kos International Airport "Ippokratis"|Kos International Airport
CHQ|La Canée|35.531|24.151|4|s|EU|GR|LGSA|149|3347|1|1|Chania International Airport|=
AUA|Aruba|12.501|-70.014|4|h|AM|AW|TNCA|18|2743|1|1|Queen Beatrix International Airport|=
EVN|Erevan|40.149|44.398|5|a|AS|AM|UDYZ|865|3849|1|1|Zvartnots International Airport|=
DRW|Darwin|-12.415|130.882|4|h|OC|AU|YPDN|31|3354|2|1|Darwin International Airport / RAAF Darwin|Darwin International Airport
UBN|Oulan-Bator|47.647|106.82|4|a|AS|MN|ZMCK|1366|3599|1|1|Ulaanbaatar Chinggis Khaan International Airport|New Ulaanbaatar International Airport
YOW|Ottawa|45.322|-75.669|4|a|AM|CA|CYOW|114|3049|3|1|Ottawa Macdonald-Cartier International Airport|Ottawa Macdonald–Cartier International Airport
MBJ|Montego Bay|18.503|-77.913|4|h|AM|JM|MKJS|1|3059|1|1|Sangster International Airport|=
LCY|Londres City|51.505|0.055|4|a|EU|GB|EGLC|6|1508|1|1|London City Airport|=
JJN|Quanzhou|24.796|118.589|4|a|AS|CN|ZSQZ|12|2599|1|1|Quanzhou Jinjiang International Airport|=
HAV|La Havane|22.989|-82.409|4|h|AM|CU|MUHA|64|3999|1|1|José Martí International Airport|=
TRD|Trondheim|63.458|10.924|4|a|EU|NO|ENVA|17|2759|1|1|Trondheim Airport, Værnes|=
SNA|Orange County|33.675|-117.869|4|a|AM|US|KSNA|17|1737|2|1|John Wayne Orange County International Airport|John Wayne Airport
CAG|Cagliari|39.251|9.054|4|s|EU|IT|LIEE|4|2802|1|1|Cagliari Elmas Airport|=
TRN|Turin|45.201|7.65|4|a|EU|IT|LIMF|301|3300|1|1|Turin Airport|Turin International Airport
CWB|Curitiba|-25.529|-49.176|4|a|AM|BR|SBCT|911|2218|2|1|Curitiba-Afonso Pena International Airport|Afonso Pena International Airport
POA|Porto Alegre|-29.994|-51.167|4|a|AM|BR|SBPA|3|3200|1|1|Porto Alegre-Salgado Filho International Airport|Salgado Filho International Airport
PFO|Paphos|34.718|32.486|4|s|AS|CY|LCPH|12|2699|1|1|Paphos International Airport|=
ZAG|Zagreb|45.743|16.069|4|a|EU|HR|LDZA|108|3251|1|1|Zagreb Franjo Tuđman International Airport|Zagreb Airport
OGG|Maui|20.896|-156.432|4|s|OC|US|PHOG|16|2132|2|1|Kahului International Airport|Kahului Airport
ITM|Osaka Itami|34.781|135.441|4|a|AS|JP|RJOO|15|2999|2|1|Osaka Itami International Airport|Osaka International Airport
TRV|Thiruvananthapuram|8.482|76.92|4|h|AS|IN|VOTV|5|3397|1|1|Thiruvananthapuram International Airport|Trivandrum International Airport
PEN|Penang|5.296|100.276|4|h|AS|MY|WMKP|3|3351|1|1|Penang International Airport|=
ABQ|Albuquerque|35.04|-106.609|4|a|AM|US|KABQ|1632|4204|3|1|Albuquerque International Sunport|=
SDF|Louisville|38.171|-85.735|4|a|AM|US|KSDF|153|3623|3|1|Louisville Muhammad Ali International Airport|Louisville International Airport
TIJ|Tijuana|32.541|-116.97|4|a|AM|MX|MMTJ|149|2959|1|1|General Abelardo L. Rodriguez International Airport|General Abelardo L. Rodríguez International Airport
NAN|Fidji Nadi|-17.762|177.438|4|h|OC|FJ|NFFN|18|3273|2|1|Nadi International Airport|=
ABZ|Aberdeen|57.202|-2.198|4|a|EU|GB|EGPD|66|1952|1|1|Aberdeen International Airport|Aberdeen Airport
IKT|Irkoutsk|52.267|104.396|4|a|AS|RU|UIII|511|3564|1|1|Irkutsk International Airport|Irkutsk Airport
YWG|Winnipeg|49.91|-97.24|4|a|AM|CA|CYWG|239|3352|2|1|Winnipeg / James Armstrong Richardson International Airport|Winnipeg James Armstrong Richardson International Airport
HBE|Alexandrie|30.932|29.696|4|a|AF|EG|HEAX|52|3400|2|1|Alexandria International Airport|Borg El Arab Airport
KRT|Khartoum|15.589|32.553|3|h|AF|SD|HSSK|386|2972|1|1|Khartoum International Airport|=
OKC|Oklahoma City|35.393|-97.598|4|a|AM|US|KOKC|395|2987|4|1|OKC Will Rogers World Airport|Will Rogers World Airport
COO|Cotonou|6.357|2.384|3|h|AF|BJ|DBBB|6|2409|1|1|Cotonou Cadjehoun International Airport|Cadjehoun Airport
LIL|Lille|50.567|3.102|4|a|EU|FR|LFQQ|48|2824|2|1|Lille Airport|=
TSA|Taipei Songshan|25.067|121.553|4|a|AS|TW|RCSS|5|2605|1|1|Taipei Songshan International Airport|Taipei Songshan Airport
LEJ|Leipzig|51.421|12.233|4|a|EU|DE|EDDP|142|3599|2|1|Leipzig/Halle Airport|=
HRG|Hurghada|27.177|33.797|5|a|AF|EG|HEGN|10|4014|2|1|Hurghada International Airport|=
KGL|Kigali|-1.969|30.14|4|h|AF|RW|HRYR|1481|3500|1|1|Kigali International Airport|=
SYZ|Chiraz|29.539|52.59|3|a|AS|IR|OISS|1502|4372|2|1|Shiraz Shahid Dastghaib International Airport|Shiraz International Airport
GMP|Séoul Gimpo|37.558|126.791|4|a|AS|KR|RKSS|18|3599|2|1|Seoul Gimpo International Airport|Gimpo International Airport
UIO|Quito|-0.125|-78.354|4|h|AM|EC|SEQM|2390|4098|1|1|Mariscal Sucre International Airport|=
SSH|Charm el-Cheikh|27.977|34.395|5|a|AS|EG|HESH|58|3080|2|1|Sharm El Sheikh International Airport|Sharm el-Sheikh International Airport
VRN|Vérone|45.395|10.887|5|a|EU|IT|LIPX|73|3067|1|1|Verona Villafranca Valerio Catullo Airport|Verona Airport
GUA|Guatemala City|14.583|-90.528|4|h|AM|GT|MGGT|1509|2987|1|1|La Aurora International Airport|=
NRN|Weeze|51.601|6.141|4|a|EU|DE|EDLV|32|2439|1|1|Weeze (Niederrhein) Airport|Airport Weeze
TLL|Tallinn|59.413|24.833|4|a|EU|EE|EETN|40|3479|1|1|Lennart Meri Tallinn Airport|Tallinn Airport
RIC|Richmond|37.505|-77.32|4|a|AM|US|KRIC|51|2744|2|1|Richmond International Airport|=
TSF|Trévise|45.648|12.194|4|a|EU|IT|LIPH|18|2420|1|1|Treviso Airport|=
YKS|Iakoutsk|62.093|129.771|4|a|AS|RU|UEEE|99|3400|1|1|Platon Oyunsky Yakutsk International Airport|Yakutsk Airport
DAL|Dallas Love Field|32.845|-96.848|4|a|AM|US|KDAL|148|2682|2|1|Dallas Love Field|=
SAH|Sanaa|15.476|44.22|1|h|AS|YE|OYSN|2199|3251|1|1|Sanaa International Airport|=
TRF|Oslo Sandefjord|59.187|10.259|3|a|EU|NO|ENTO|87|2809|1|1|Sandefjord Airport, Torp|=
ORF|Norfolk|36.895|-76.201|3|a|AM|US|KORF|8|2743|2|1|Norfolk International Airport|=
DJE|Djerba|33.875|10.777|4|s|AF|TN|DTTJ|6|3100|1|1|Djerba Zarzis International Airport|Djerba-Zarzis Airport
TIA|Tirana|41.415|19.721|4|s|EU|AL|LATI|38|3000|1|1|Tirana International Airport Mother Teresa|Tirana International Airport Nënë Tereza
BIA|Bastia|42.553|9.484|3|s|EU|FR|LFKB|8|2519|1|1|Bastia-Poretta International airport|Bastia - Poretta Airport
CHC|Christchurch|-43.489|172.532|3|a|OC|NZ|NZCH|37|3287|3|1|Christchurch International Airport|=
REC|Recife|-8.127|-34.923|4|a|AM|BR|SBRF|10|3006|1|1|Recife/Guararapes - Gilberto Freyre International Airport|Recife/Guararapes–Gilberto Freyre International Airport
BPN|Balikpapan|-1.268|116.895|3|h|AS|ID|WALL|4|2499|1|1|Sultan Aji Muhammad Sulaiman Sepinggan International Airport|Sultan Aji Muhamad Sulaiman Airport
BHM|Birmingham (Alabama)|33.563|-86.751|3|a|AM|US|KBHM|198|3659|2|1|Birmingham-Shuttlesworth International Airport|Birmingham International Airport (US)
BUF|Buffalo|42.94|-78.732|3|a|AM|US|KBUF|222|2691|2|1|Buffalo Niagara International Airport|=
FOR|Fortaleza|-3.776|-38.533|3|a|AM|BR|SBFZ|25|2755|1|1|Pinto Martins International Airport|=
GYE|Guayaquil|-2.157|-79.884|3|h|AM|EC|SEGU|6|2790|1|1|José Joaquín de Olmedo International Airport|=
SWA|Jieyang|23.552|116.503|4|h|AS|CN|ZGOW|0|3200|1|1|Jieyang Chaoshan International Airport|=
BFS|Belfast|54.658|-6.216|4|a|EU|GB|EGAA|82|2780|2|1|Belfast International Airport|=
MAH|Minorque|39.863|4.219|4|s|EU|ES|LEMH|92|2549|1|1|Menorca Airport|=
SCQ|Saint-Jacques-de-Compostelle|42.896|-8.415|3|a|EU|ES|LEST|370|3200|1|1|Santiago-Rosalía de Castro Airport|Santiago de Compostela Airport
GUM|Guam|13.485|144.797|3|h|OC|GU|PGUM|91|3662|2|1|Antonio B. Won Pat International Airport|=
BEL|Belém|-1.379|-48.476|3|a|AM|BR|SBBE|16|2799|2|1|Val de Cans/Júlio Cezar Ribeiro International Airport|Val de Cans International Airport
POS|Port-d’Espagne|10.595|-61.338|3|h|AM|TT|TTPP|18|3200|1|1|Piarco International Airport|=
AMD|Ahmedabad|23.077|72.635|4|h|AS|IN|VAAH|58|3504|1|1|Sardar Vallabh Patel International Airport|Sardar Vallabhbhai Patel International Airport
CHS|Charleston|32.896|-80.038|4|a|AM|US|KCHS|14|2743|2|1|Charleston International Airport|=
OMA|Omaha|41.303|-95.894|3|a|AM|US|KOMA|300|2896|3|1|Eppley Airfield|=
SXB|Strasbourg|48.538|7.628|4|a|EU|FR|LFST|154|2399|1|1|Strasbourg Airport|=
SZG|Salzbourg|47.793|13.004|4|a|EU|AT|LOWS|430|2749|1|1|Salzburg Airport|=
ANU|Antigua|17.137|-61.793|3|h|AM|AG|TAPA|19|2744|1|1|V. C. Bird International Airport|VC Bird International Airport
TBS|Tbilissi|41.669|44.955|4|a|AS|GE|UGTB|495|3000|1|1|Tbilisi International Airport|=
ORN|Oran|35.621|-0.622|4|a|AF|DZ|DAOO|90|3599|2|1|Oran Es-Sénia (Ahmed Ben Bella) International Airport|Oran Es Senia Airport
ORK|Cork|51.841|-8.491|4|a|EU|IE|EICK|153|2132|2|1|Cork International Airport|Cork Airport
MYR|Myrtle Beach|33.68|-78.928|3|a|AM|US|KMYR|8|2896|1|1|Myrtle Beach International Airport|=
PNQ|Pune|18.582|73.92|4|h|AS|IN|VAPO|592|3048|2|1|Pune International Airport|Pune Airport
DTM|Dortmund|51.518|7.612|3|a|EU|DE|EDLW|130|2000|1|1|Dortmund Airport|=
LUN|Lusaka|-15.331|28.453|3|h|AF|ZM|FLKK|1152|3961|2|1|Kenneth Kaunda International Airport|=
DAR|Dar es Salam|-6.873|39.207|4|h|AF|TZ|HTDA|55|3000|2|1|Julius Nyerere International Airport|=
EBB|Entebbe|0.042|32.444|3|h|AF|UG|HUEN|1153|3657|2|1|Entebbe International Airport|=
OUA|Ouagadougou|12.353|-1.512|3|h|AF|BF|DFFD|316|3000|1|1|Ouagadougou Thomas Sankara International Airport|Ouagadougou Airport
RTM|Rotterdam|51.957|4.437|4|a|EU|NL|EHRD|-5|2200|1|1|Rotterdam The Hague Airport|=
WRO|Wroclaw|51.104|16.882|4|a|EU|PL|EPWR|123|2503|1|1|Copernicus Wrocław Airport|Copernicus Airport Wrocław
TFN|Tenerife Nord|28.483|-16.342|3|a|AF|ES|GCXO|633|3171|1|1|Tenerife Norte-Ciudad de La Laguna Airport|Los Rodeos Airport
LJU|Ljubljana|46.224|14.458|3|a|EU|SI|LJLJ|388|3300|1|1|Ljubljana Jože Pučnik Airport|=
CGB|Cuiabá|-15.653|-56.117|3|a|AM|BR|SBCY|188|2300|1|1|Várzea Grande–Marechal Rondon International Airport|Marechal Rondon International Airport
STT|Saint-Thomas|18.337|-64.973|3|h|AM|VI|TIST|7|2134|1|1|Cyril E. King Airport|=
LBD|Khodjent|40.215|69.695|3|a|AS|TJ|UTDL|442|3179|1|1|Khujand International Airport|Khudzhand Airport
DAD|Da Nang|16.044|108.199|4|h|AS|VN|VVDN|10|3500|2|1|Da Nang International Airport|=
WLG|Wellington|-41.327|174.807|3|a|OC|NZ|NZWN|12|2053|1|1|Wellington International Airport|Wellington Airport
MAO|Manaus|-3.039|-60.05|3|a|AM|BR|SBEG|80|2699|1|1|Eduardo Gomes International Airport|=
CWL|Cardiff|51.397|-3.343|3|a|EU|GB|EGFF|67|2353|1|1|Cardiff International Airport|Cardiff Airport
BJV|Bodrum|37.249|27.664|4|s|AS|TR|LTFE|6|3000|2|1|Milas Bodrum International Airport|Milas-Bodrum Airport
CUR|Curaçao|12.189|-68.96|3|h|AM|CW|TNCC|9|3410|1|1|Hato International Airport|=
GAU|Guwahati|26.107|91.585|3|a|AS|IN|VEGT|49|2743|1|1|Lokpriya Gopinath Bordoloi International Airport|=
NYO|Stockholm Skavsta|58.79|16.911|2|a|EU|SE|ESKN|43|2877|2|1|Stockholm Skavsta Airport|Stockholm-Skavsta Airport
PIE|Tampa Saint Petersburg|27.91|-82.687|4|a|AM|US|KPIE|3|2965|2|1|St. Petersburg Clearwater International Airport|St. Petersburg-Clearwater International Airport
TUS|Tucson|32.115|-110.938|3|a|AM|US|KTUS|806|3351|2|1|Tucson International Airport|=
TYS|Knoxville|35.811|-83.994|4|a|AM|US|KTYS|299|3048|2|1|McGhee Tyson Airport|=
PLS|Providenciales|21.774|-72.268|3|h|AM|TC|MBPV|5|2315|1|1|Providenciales International Airport|=
SDJ|Sendai|38.14|140.917|3|a|AS|JP|RJSS|5|2999|2|1|Sendai Airport|=
SDU|Rio Santos-Dumont|-22.91|-43.163|3|a|AM|BR|SBRJ|3|1323|2|1|Santos Dumont Airport|=
CCJ|Kozhikode|11.136|75.955|3|h|AS|IN|VOCL|104|2859|1|1|Calicut International Airport|=
ABV|Abuja|9.007|7.263|4|a|AF|NG|DNAA|342|3609|1|1|Nnamdi Azikiwe International Airport|=
ALB|Albany|42.748|-73.802|3|a|AM|US|KALB|87|2590|2|1|Albany International Airport|=
ROC|Rochester|43.119|-77.672|3|a|AM|US|KROC|170|2438|3|1|Frederick Douglass Greater Rochester International Airport|Greater Rochester International Airport
PEW|Peshawar|33.994|71.515|3|a|AS|PK|OPPS|353|2743|1|1|Bacha Khan International Airport|Peshawar International Airport
EBL|Erbil|36.236|43.947|3|a|AS|IQ|ORER|409|4799|1|1|Erbil International Airport|=
OSS|Och|40.609|72.793|3|a|AS|KG|UCFO|892|3211|1|1|Osh International Airport|Osh Airport
LXA|Lhassa|29.298|90.912|4|a|AS|CN|ZULS|3570|3999|3|1|Lhasa Gonggar International Airport|Lhasa Gonggar Airport
SNN|Shannon|52.702|-8.925|3|a|EU|IE|EINN|14|3200|1|1|Shannon Airport|=
KIN|Kingston|17.936|-76.787|3|h|AM|JM|MKJP|3|2712|1|1|Norman Manley International Airport|=
RMQ|Taichung|24.265|120.621|3|a|AS|TW|RCMQ|202|3657|1|1|Taichung International Airport / Ching Chuang Kang Air Base|Taichung Airport
SZB|Kuala Lumpur Subang|3.131|101.549|3|h|AS|MY|WMSA|27|3781|1|1|Sultan Abdul Aziz Shah International Airport|Sultan Abdul Aziz Shah Airport
BAV|Baotou|40.56|109.997|3|a|AS|CN|ZBOW|1012|2799|1|1|Baotou Donghe International Airport|Baotou Airport
YCU|Yuncheng|35.118|111.034|3|a|AS|CN|ZBYC|379|3200|1|1|Yuncheng Yanhu International Airport|Yuncheng Zhangxiao Airport
YQB|Québec|46.791|-71.393|4|a|AM|CA|CYQB|74|2743|2|1|Quebec Jean Lesage International Airport|Québec/Jean Lesage International Airport
HRE|Harare|-17.932|31.093|3|h|AF|ZW|FVRG|1490|4725|1|1|Robert Gabriel Mugabe International Airport|Harare International Airport
DSM|Des Moines|41.534|-93.657|3|a|AM|US|KDSM|292|2744|2|1|Des Moines International Airport|=
CLO|Cali|3.543|-76.382|3|a|AM|CO|SKCL|964|2999|1|1|Alfonso Bonilla Aragon International Airport|Alfonso Bonilla Aragón International Airport
KTW|Katowice|50.476|19.081|4|a|EU|PL|EPKT|303|3200|1|1|Katowice Wojciech Korfanty International Airport|Katowice International Airport
AGA|Agadir|30.322|-9.412|4|a|AF|MA|GMAD|76|3200|1|1|Al Massira Airport|=
GRR|Grand Rapids|42.881|-85.523|3|a|AM|US|KGRR|242|3048|3|1|Gerald R. Ford International Airport|=
RNO|Reno|39.499|-119.768|3|a|AM|US|KRNO|1346|3353|3|1|Reno Tahoe International Airport|Reno-Tahoe International Airport
BZE|Belize|17.54|-88.304|3|h|AM|BZ|MZBZ|5|2949|1|1|Philip S. W. Goldson International Airport|=
VLI|Port Vila|-17.699|168.32|3|h|OC|VU|NVVV|21|2599|2|1|Bauerfield International Airport|=
KZN|Kazan|55.606|49.279|4|a|AS|RU|UWKD|125|3749|1|1|Kazan International Airport|=
OOL|Gold Coast|-28.166|153.507|3|a|OC|AU|YBCG|6|2492|2|1|Gold Coast Airport|=
FIH|Kinshasa|-4.386|15.445|3|a|AF|CD|FZAA|313|3999|1|1|Ndjili International Airport|N'djili Airport
BKO|Bamako|12.534|-7.95|3|h|AF|ML|GABS|380|3199|1|1|Modibo Keita International Airport|Bamako–Sénou International Airport
PVD|Providence|41.725|-71.426|3|a|AM|US|KPVD|17|2651|2|1|Rhode Island T. F. Green International Airport|T. F. Green Airport
TUL|Tulsa|36.197|-95.886|3|a|AM|US|KTUL|206|3048|3|1|Tulsa International Airport|=
KBL|Kaboul|34.566|69.212|3|a|AS|AF|OAKB|1791|3500|1|1|Kabul International Airport|=
KUF|Samara|53.505|50.164|3|a|EU|RU|UWWW|145|3001|2|1|Kurumoch International Airport|=
BTH|Batam|1.121|104.119|3|h|AS|ID|WIDD|38|4028|1|1|Hang Nadim International Airport|Hang Nadim Airport
TOS|Tromso|69.683|18.919|4|a|EU|NO|ENTC|9|2450|1|1|Tromsø Airport|=
WMI|Varsovie Modlin|52.451|20.652|4|a|EU|PL|EPMO|104|2499|1|1|Warsaw Modlin Airport|=
SYR|Syracuse|43.111|-76.106|3|a|AM|US|KSYR|128|2747|2|1|Syracuse Hancock International Airport|=
ZAD|Zadar|44.097|15.354|4|s|EU|HR|LDZD|88|2499|2|1|Zadar Airport|=
MDE|Medellín|6.165|-75.423|4|a|AM|CO|SKRG|2120|3439|1|1|Jose Maria Córdova International Airport|José María Córdova International Airport
VVO|Vladivostok|43.396|132.148|4|a|AS|RU|UHWW|18|3500|1|1|Vladivostok International Airport|=
AER|Sotchi|43.45|39.957|4|s|EU|RU|URSS|27|2894|2|1|Sochi International Airport|=
KCH|Kuching|1.487|110.353|3|h|AS|MY|WBGG|27|3780|1|1|Kuching International Airport|=
TXN|Huangshan|29.733|118.256|2|a|AS|CN|ZSTX|0|2599|1|1|Huangshan Tunxi International Airport|=
BZV|Brazzaville|-4.252|15.253|3|h|AF|CG|FCBB|319|3300|1|1|Maya-Maya International Airport|Maya-Maya Airport
GSO|Greensboro|36.099|-79.937|3|a|AM|US|KGSO|282|3048|3|1|Piedmont Triad International Airport|=
PSP|Palm Springs|33.83|-116.507|3|a|AM|US|KPSP|145|3048|2|1|Palm Springs International Airport|=
GCM|Îles Caïmans|19.293|-81.358|3|h|AM|KY|MWCR|2|2397|1|1|Owen Roberts International Airport|=
LPB|La Paz|-16.51|-68.189|2|h|AM|BO|SLLP|4071|3999|2|1|El Alto International Airport|=
NBE|Enfidha|36.076|10.439|3|s|AF|TN|DTNH|6|3300|1|1|Enfidha - Hammamet International Airport|Enfidha–Hammamet International Airport
BEN|Benghazi|32.097|20.27|3|a|AF|LY|HLLB|132|3575|2|1|Benina International Airport|=
ONT|Ontario (Californie)|34.056|-117.601|3|a|AM|US|KONT|288|3717|2|1|Ontario International Airport|LA/Ontario International Airport
SUF|Lamezia Terme|38.906|16.246|4|a|EU|IT|LICA|12|3016|1|1|Lamezia Terme Sant'Eufemia International Airport|Lamezia Terme International Airport
VTE|Vientiane|17.985|102.567|3|h|AS|LA|VLVT|172|3000|1|1|Wattay International Airport|=
DSN|Ordos|39.494|109.86|3|a|AS|CN|ZBDS|1389|3200|1|1|Ordos Ejin Horo International Airport|Ordos Ejin Horo Airport
HIR|Honiara|-9.428|160.055|3|h|OC|SB|AGGH|9|2200|1|1|Honiara International Airport|=
LBV|Libreville|0.459|9.412|3|h|AF|GA|FOOL|12|3000|1|1|Libreville Leon M'ba International Airport|Libreville International Airport
MPL|Montpellier|43.576|3.963|3|a|EU|FR|LFMT|5|2599|2|1|Montpellier-Méditerranée Airport|Montpellier - Méditerranée Airport
SKP|Skopje|41.958|21.623|4|a|EU|MK|LWSK|238|2949|1|1|Skopje International Airport|Skopje Airport
HMO|Hermosillo|29.093|-111.053|3|a|AM|MX|MMHO|191|2300|1|1|General Ignacio L. Pesqueira International Airport|Hermosillo International Airport
PAP|Port-au-Prince|18.58|-72.293|2|h|AM|HT|MTPP|37|3040|1|1|Toussaint Louverture International Airport|=
AWZ|Ahvaz|31.336|48.764|2|a|AS|IR|OIAW|20|3398|1|1|Qasem Soleimani International Airport|Ahvaz International Airport
VVI|Santa Cruz|-17.645|-63.135|3|h|AM|BO|SLVR|373|3500|1|1|Viru Viru International Airport|=
JHG|Xishuangbanna|21.975|100.762|4|h|AS|CN|ZPJH|553|2399|1|1|Xishuangbanna Gasa International Airport|=
ELP|El Paso|31.81|-106.376|3|a|AM|US|KELP|1207|3663|3|1|El Paso International Airport|=
PDL|Ponta Delgada|37.741|-25.698|3|s|EU|PT|LPPD|79|2496|1|1|João Paulo II Airport|=
FMM|Memmingen|47.988|10.238|4|a|EU|DE|EDJA|633|2630|1|1|Memmingen Allgau Airport|Memmingen Airport
SAV|Savannah|32.127|-81.2|3|a|AM|US|KSAV|15|2850|2|1|Savannah Hilton Head International Airport|Savannah/Hilton Head International Airport
SAP|San Pedro Sula|15.453|-87.924|3|h|AM|HN|MHLM|28|2805|1|1|Ramón Villeda Morales International Airport|=
MVD|Montevideo|-34.836|-56.026|3|a|AM|UY|SUMU|32|3200|2|1|Carrasco General Cesáreo L. Berisso International Airport|Carrasco International Airport
BGI|La Barbade|13.075|-59.491|4|h|AM|BB|TBPB|52|3352|1|1|Grantley Adams International Airport|=
UFA|Oufa|54.557|55.874|4|a|EU|RU|UWUU|137|3760|2|1|Ufa International Airport|=
BWN|Bandar Seri Begawan|4.944|114.928|3|h|AS|BN|WBSB|22|3657|1|1|Brunei International Airport|=
LIR|Liberia (Costa Rica)|10.593|-85.544|3|h|AM|CR|MRLB|82|2749|1|1|Daniel Oduber Quirós International Airport|Guanacaste Airport
TJM|Tioumen|57.179|65.328|4|a|AS|RU|USTR|115|3002|2|1|Roshchino International Airport|Roschino International Airport
DRS|Dresde|51.134|13.768|3|a|EU|DE|EDDC|230|2849|1|1|Dresden Airport|=
FNA|Freetown|8.616|-13.195|2|h|AF|SL|GFLL|26|3199|1|1|Lungi International Airport|=
BDS|Brindisi|40.658|17.947|4|s|EU|IT|LIBR|14|3048|2|1|Brindisi Airport|=
ADE|Aden|12.83|45.03|3|h|AS|YE|OYAA|2|3100|1|1|Aden International Airport|=
MRV|Mineralnye Vody|44.225|43.082|4|a|EU|RU|URMM|321|3899|1|1|Mineralnye Vody Airport|=
YYT|Saint-Jean de Terre-Neuve|47.619|-52.752|3|a|AM|CA|CYYT|141|2591|2|1|St. John's International Airport|=
GYN|Goiânia|-16.632|-49.221|3|a|AM|BR|SBGO|747|2286|1|1|Santa Genoveva International Airport|Santa Genoveva Airport
PRN|Pristina|42.573|21.036|3|a|EU|XK|BKPR|545|3040|1|1|Priština Adem Jashari International Airport|Pristina International Airport
PIK|Glasgow Prestwick|55.501|-4.577|3|a|EU|GB|EGPK|20|2987|2|1|Glasgow Prestwick Airport|Glasgow Prestwick International Airport
POZ|Poznan|52.422|16.823|3|a|EU|PL|EPPO|94|2503|1|1|Poznań-Ławica Airport|=
DUR|Durban|-29.613|31.118|3|a|AF|ZA|FALE|90|3699|1|1|King Shaka International Airport|=
PNS|Pensacola|30.473|-87.187|3|a|AM|US|KPNS|37|2134|2|1|Pensacola International Airport|Pensacola Regional Airport
CLJ|Cluj-Napoca|46.786|23.686|4|a|EU|RO|LRCL|317|2040|1|1|Avram Iancu Cluj International Airport|Cluj International Airport
LIH|Kauai|21.974|-159.337|3|s|OC|US|PHLI|47|1981|2|1|Lihue Airport|Lihu'e Airport
FLN|Florianópolis|-27.67|-48.553|3|a|AM|BR|SBFL|5|2399|2|1|Hercílio Luz International Airport|=
SCO|Aktaou|43.86|51.091|3|a|AS|KZ|UATE|22|3051|1|1|Aktau International Airport|Aktau Airport
MDC|Manado|1.549|124.926|3|h|AS|ID|WAMM|80|2649|1|1|Sam Ratulangi International Airport|Sam Ratulangi Airport
DYG|Zhangjiajie|29.105|110.443|3|a|AS|CN|ZGDY|2600|2599|1|0|Zhangjiajie Hehua International Airport|Zhangjiajie Hehua Airport
LFW|Lomé|6.166|1.255|3|h|AF|TG|DXXX|22|3001|1|1|Lomé–Tokoin International Airport|=
AAL|Aalborg|57.095|9.85|3|a|EU|DK|EKYT|3|2653|2|1|Aalborg Airport|=
JRO|Kilimandjaro|-3.427|37.074|3|h|AF|TZ|HTKJ|894|3599|1|1|Kilimanjaro International Airport|=
BOI|Boise|43.564|-116.223|3|a|AM|US|KBOI|875|3048|2|1|Boise Air Terminal/Gowen Field|Boise Airport
KOA|Kona|19.739|-156.046|3|s|OC|US|PHKO|14|3352|1|1|Ellison Onizuka Kona International Airport at Keāhole|Kona International Airport
FKB|Karlsruhe|48.779|8.081|3|a|EU|DE|EDSB|124|2983|1|1|Karlsruhe Baden-Baden Airport|Baden Airpark
JIB|Djibouti|11.547|43.16|2|h|AF|DJ|HDAM|15|3150|1|1|Djibouti-Ambouli Airport|Djibouti-Ambouli International Airport
FAT|Fresno|36.776|-119.718|3|a|AM|US|KFAT|102|2907|2|1|Fresno Yosemite International Airport|=
GOA|Gênes|44.412|8.841|3|a|EU|IT|LIMJ|4|2915|1|1|Genoa Cristoforo Colombo Airport|=
BTS|Bratislava|48.17|17.213|4|a|EU|SK|LZIB|133|3190|2|1|M. R. Štefánik Airport|=
IFN|Ispahan|32.755|51.884|2|a|AS|IR|OIFM|1542|4396|2|1|Isfahan Shahid Beheshti International Airport|Isfahan International Airport
CEK|Tcheliabinsk|55.303|61.505|3|a|AS|RU|USCC|234|3200|1|1|Kurchatov Chelyabinsk International Airport|Chelyabinsk Airport
MDT|Harrisburg|40.193|-76.762|3|a|AM|US|KMDT|94|3048|1|1|Harrisburg International Airport|=
REU|Reus|41.148|1.168|3|a|EU|ES|LERS|71|2454|1|1|Reus Airport|=
PMV|Isla Margarita|10.913|-63.967|3|a|AM|VE|SVMG|23|3179|2|1|Del Caribe Santiago Mariño International Airport|Del Caribe International General Santiago Marino Airport
KUN|Kaunas|54.964|24.086|3|a|EU|LT|EYKA|78|3250|1|1|Kaunas International Airport|Kaunas Airport
NSI|Yaoundé|3.723|11.553|3|a|AF|CM|FKYS|694|3400|1|1|Yaoundé Nsimalen International Airport|=
WDH|Windhoek|-22.48|17.471|3|h|AF|NA|FYWH|1719|4575|2|1|Hosea Kutako International Airport|Windhoek Hosea Kutako International Airport
TNG|Tanger|35.732|-5.921|4|a|AF|MA|GMTT|19|3500|1|1|Tangier Ibn Battuta Airport|Tangier Ibn Battouta Airport
GRZ|Graz|46.991|15.44|3|a|EU|AT|LOWG|340|2999|3|1|Graz Airport|=
BND|Bandar Abbas|27.218|56.378|2|a|AS|IR|OIKB|7|3660|2|1|Bandar Abbas International Airport|=
ZHA|Zhanjiang|21.482|110.59|3|h|AS|CN|ZGZJ|0|3200|1|0|Zhanjiang Wuchuan International Airport|Zhanjiang Wuchuan Airport
UVF|Sainte-Lucie|13.733|-60.953|3|h|AM|LC|TLPL|4|2744|1|1|Hewanorra International Airport|=
JER|Jersey|49.208|-2.196|3|a|EU|JE|EGJJ|84|1705|1|1|Jersey Airport|=
PNR|Pointe-Noire|-4.816|11.887|2|h|AF|CG|FCPP|17|2599|1|1|Antonio Agostinho-Neto International Airport|Agostinho-Neto International Airport
FEZ|Fès|33.927|-4.978|3|a|AF|MA|GMFF|579|3200|1|1|Fes Saïss International Airport|Saïss Airport
NDR|Nador|34.989|-3.028|3|a|AF|MA|GMMW|175|2999|1|1|Nador Al Aaroui International Airport|Nador International Airport
CKY|Conakry|9.577|-13.612|3|h|AF|GN|GUCY|22|3299|1|1|Ahmed Sékou Touré International Airport|=
BUR|Burbank|34.203|-118.358|3|a|AM|US|KBUR|237|2098|2|1|Hollywood Burbank/Bob Hope Airport|Hollywood Burbank Airport
LGB|Long Beach|33.817|-118.15|3|a|AM|US|KLGB|18|3048|3|1|Long Beach International Airport|Long Beach Airport
KOJ|Kagoshima|31.803|130.719|3|a|AS|JP|RJFK|276|2999|1|1|Kagoshima Airport|=
KLO|Boracay Kalibo|11.679|122.376|2|h|AS|PH|RPVK|4|2186|1|1|Kalibo International Airport|=
ASU|Asunción|-25.24|-57.519|3|h|AM|PY|SGAS|89|3351|1|1|Silvio Pettirossi International Airport|=
GOJ|Nijni Novgorod|56.227|43.785|3|a|EU|RU|UWGG|78|3000|4|1|Nizhny Novgorod / Strigino International Airport|Nizhny Novgorod International Airport
LKO|Lucknow|26.761|80.889|3|a|AS|IN|VILK|125|2741|1|1|Chaudhary Charan Singh International Airport|Amausi Airport
VTZ|Visakhapatnam|17.972|83.504|3|h|AS|IN|VOVI|57|3799|1|1|Alluri Sitarama Raju International Airport (Vizag)|Alluri Sitarama Raju International Airport
USM|Ko Samui|9.548|100.062|2|h|AS|TH|VTSM|20|2060|1|1|Samui International Airport|Samui Airport
JHB|Johor Bahru|1.641|103.67|3|h|AS|MY|WMKJ|41|3799|1|1|Senai International Airport|=
HLD|Hulunbuir|49.209|119.822|4|a|AS|CN|ZBLA|661|2599|1|1|Hulunbuir Hailar Airport|=
YIW|Yiwu|29.342|120.031|3|a|AS|CN|ZSYW|80|3000|1|1|Yiwu Airport|=
BOO|Bodo|67.269|14.365|3|a|EU|NO|ENBO|13|2794|1|1|Bodø Airport|=
SID|Sal|16.741|-22.949|4|h|AF|CV|GVAC|54|3279|1|1|Amílcar Cabral International Airport|=
KHV|Khabarovsk|48.528|135.189|4|a|AS|RU|UHHH|74|4000|2|1|Khabarovsk Novy Airport|=
DJJ|Jayapura|-2.58|140.52|3|h|AS|ID|WAJJ|88|2999|1|1|Dortheys Hiyo Eluay International Airport|=
NIM|Niamey|13.482|2.184|3|h|AF|NE|DRRN|223|3000|2|1|Diori Hamani International Airport|=
MPM|Maputo|-25.921|32.573|3|h|AF|MZ|FQMA|44|3660|2|1|Maputo Airport|Maputo International Airport
RAI|Praia|14.941|-23.485|3|h|AF|CV|GVNP|70|2100|1|1|Nelson Mandela International Airport|=
OVD|Oviedo|43.564|-6.035|3|a|EU|ES|LEAS|127|2200|1|1|Asturias Airport|=
BES|Brest|48.448|-4.419|3|a|EU|FR|LFRB|99|3100|2|1|Brest Bretagne airport|Brest Bretagne Airport
NGS|Nagasaki|32.917|129.914|3|a|AS|JP|RJFU|5|2999|1|1|Nagasaki Airport|=
KMQ|Komatsu|36.393|136.407|3|a|AS|JP|RJNK|11|2699|1|1|Komatsu Airport / JASDF Komatsu Air Base|Komatsu Airport
HIJ|Hiroshima|34.436|132.919|3|a|AS|JP|RJOA|332|2999|1|1|Hiroshima Airport|=
OMS|Omsk|54.963|73.312|3|a|AS|RU|UNOO|95|2499|3|1|Omsk Central Airport|Tsentralny Airport
CJB|Coimbatore|11.03|77.043|3|h|AS|IN|VOCB|404|2584|1|1|Coimbatore International Airport|Coimbatore Airport
SRG|Semarang|-6.971|110.373|3|h|AS|ID|WAHS|3|2560|1|1|Jenderal Ahmad Yani Airport|Achmad Yani Airport
LGK|Langkawi|6.33|99.729|3|h|AS|MY|WMKL|9|3810|1|1|Langkawi International Airport|=
CZX|Changzhou|31.92|119.775|4|a|AS|CN|ZSCG|10|3400|1|1|Changzhou Benniu International Airport|=
YNZ|Yancheng|33.428|120.205|3|a|AS|CN|ZSYN|3|2799|1|1|Yancheng Nanyang International Airport|=
ZTH|Zante|37.751|20.884|4|s|AS|GR|LGZA|4|2228|1|1|Zakynthos International Airport "Dionysios Solomos"|Zakynthos International Airport
CUU|Chihuahua|28.703|-105.964|3|a|AM|MX|MMCU|1360|2599|3|1|General Roberto Fierro Villalobos International Airport|Chihuahua International Airport
KIH|Kish|26.525|53.98|2|a|AS|IR|OIBK|31|3658|1|1|Kish International Airport|Kish Airport
UUS|Ioujno-Sakhaline|46.885|142.717|3|a|AS|RU|UHSS|18|3400|1|1|Yuzhno-Sakhalinsk International Airport|Yuzhno-Sakhalinsk Airport
MDL|Mandalay|21.702|95.978|3|h|AS|MM|VYMD|91|4268|1|1|Mandalay International Airport|=
CZL|Constantine|36.276|6.62|3|a|AF|DZ|DABC|690|3000|2|1|Mohamed Boudiaf International Airport|=
MMX|Malmö|55.536|13.376|3|a|EU|SE|ESMS|72|2799|2|1|Malmö Sturup Airport|Malmö Airport
ROB|Monrovia|6.234|-10.362|2|h|AF|LR|GLRB|9|3352|1|1|Roberts International Airport|=
SJJ|Sarajevo|43.825|18.331|3|a|EU|BA|LQSA|521|2641|1|1|Sarajevo International Airport|=
TGD|Podgorica|42.359|19.252|3|s|EU|ME|LYPG|43|2499|1|1|Podgorica Airport / Podgorica Golubovci Airbase|Podgorica Airport
CUL|Culiacán|24.765|-107.475|3|a|AM|MX|MMCL|33|2244|1|1|Bachigualato Federal International Airport|=
CZM|Cozumel|20.515|-86.929|3|h|AM|MX|MMCZ|5|2699|1|1|Cozumel International Airport|=
VER|Veracruz|19.14|-96.189|3|h|AM|MX|MMVR|27|2399|1|1|General Heriberto Jara International Airport|=
KIJ|Niigata|37.954|139.112|3|a|AS|JP|RJSN|9|2499|2|1|Niigata Airport|=
NAT|Natal|-5.77|-35.367|3|a|AM|BR|SBSG|83|3000|1|1|Rio Grande do Norte/São Gonçalo do Amarante–Governador Aluízio Alves International Airport|Greater Natal International Airport
VIX|Vitória|-20.258|-40.285|3|a|AM|BR|SBVT|10|2058|2|1|Eurico de Aguiar Salles International Airport|Eurico de Aguiar Salles Airport
IDR|Indore|22.721|75.801|3|h|AS|IN|VAID|564|2753|1|1|Devi Ahilya Bai Holkar International Airport|Devi Ahilyabai Holkar International Airport
IXB|Bagdogra|26.681|88.329|3|a|AS|IN|VEBD|126|2753|1|1|Bagdogra Airport|=
CGP|Chittagong|22.25|91.813|3|h|AS|BD|VGEG|4|2940|1|1|Shah Amanat International Airport|=
KBV|Krabi|8.096|98.989|3|h|AS|TH|VTSG|25|2999|1|1|Krabi International Airport|=
LOP|Lombok|-8.76|116.278|3|h|AS|ID|WADL|97|3299|1|1|Lombok International Airport|=
LYG|Lianyungang|34.414|119.179|3|a|AS|CN|ZSLG|0|2799|1|0|Lianyungang Huaguoshan International Airport|=
JTR|Santorin|36.4|25.479|3|s|EU|GR|LGSR|39|2196|1|1|Santorini International Airport|Santorini (Thira) National Airport
SLZ|São Luís|-2.586|-44.235|2|a|AM|BR|SBSL|54|2385|1|1|Marechal Cunha Machado International Airport|=
IXE|Mangaluru|12.955|74.887|2|h|AS|IN|VOML|103|2449|1|1|Mangaluru International Airport|Mangalore International Airport
YLW|Kelowna|49.956|-119.378|3|a|AM|CA|CYLW|433|2754|1|1|Kelowna International Airport|=
YXE|Saskatoon|52.171|-106.701|2|a|AM|CA|CYXE|504|2529|2|1|Saskatoon John G. Diefenbaker International Airport|Saskatoon/John G. Diefenbaker International Airport
NOC|Knock|53.91|-8.817|2|a|EU|IE|EIKN|203|2300|1|1|Ireland West Airport Knock|=
DZA|Mayotte|-12.809|45.282|2|h|AF|YT|FMCZ|7|1929|1|1|Dzaoudzi Pamandzi International Airport|=
GEG|Spokane|47.62|-117.534|3|a|AM|US|KGEG|724|3353|2|1|Spokane International Airport|=
PUY|Pula|44.894|13.922|3|s|EU|HR|LDPL|84|2949|1|1|Pula Airport|=
MID|Mérida|20.93|-89.645|3|h|AM|MX|MMMD|12|3200|2|1|Manuel Crescencio Rejón International Airport|=
MZT|Mazatlàn|23.163|-106.265|3|h|AM|MX|MMMZ|12|2702|1|1|General Rafael Buelna International Airport|Mazatlán International Airport
FPO|Freeport|26.558|-78.696|2|a|AM|BS|MYGF|2|3358|1|1|Grand Bahama International Airport|=
TBZ|Tabriz|38.134|46.235|2|a|AS|IR|OITT|1359|3604|2|1|Tabriz International Airport|=
BDA|Bermudes|32.364|-64.678|2|a|AM|BM|TXKF|4|2958|1|1|L.F. Wade International Airport|=
KGD|Kaliningrad|54.892|20.599|3|a|EU|RU|UMKK|13|3350|1|1|Khrabrovo Airport|=
ASB|Achgabat|37.987|58.361|2|a|AS|TM|UTAA|211|3799|2|1|Ashgabat International Airport|=
NAG|Nagpur|21.092|79.047|2|h|AS|IN|VANP|315|3200|1|1|Dr. Babasaheb Ambedkar International Airport|=
BJX|León|20.993|-101.48|3|h|AM|MX|MMLO|1815|3500|1|1|Guanajuato International Airport|Del Bajío International Airport
MGA|Managua|12.142|-86.168|2|h|AM|NI|MNMG|59|2442|1|1|Augusto C. Sandino (Managua) International Airport|Augusto C. Sandino International Airport
AHB|Abha|18.24|42.657|3|h|AS|SA|OEAB|2090|3350|1|1|Abha International Airport|=
GND|Grenade (Antilles)|12.004|-61.785|2|h|AM|GD|TGPY|12|2744|1|1|Maurice Bishop International Airport|Point Salines International Airport
NSK|Norilsk|69.308|87.326|2|a|AS|RU|UOOO|175|3430|1|1|Alykel International Airport|Norilsk Alykel Airport
SXR|Srinagar|33.987|74.774|2|a|AS|IN|VISR|1655|3685|1|1|Srinagar International Airport|Srinagar Airport
BDJ|Banjarmasin|-3.44|114.761|2|h|AS|ID|WAOO|20|2499|1|1|Syamsudin Noor International Airport|Syamsudin Noor Airport
SSG|Malabo|3.755|8.709|2|h|AF|GQ|FGSL|23|2940|1|1|Malabo International Airport|=
BVC|Boa Vista|16.136|-22.889|2|h|AF|CV|GVBA|21|2100|1|1|Aristides Pereira International Airport|Rabil Airport
FSC|Figari|41.502|9.097|3|s|EU|FR|LFKF|26|2479|1|1|Figari Sud-Corse Airport|=
RTB|Roatán|16.317|-86.523|2|h|AM|HN|MHRO|12|2239|1|1|Juan Manuel Gálvez International Airport|=
UET|Quetta|30.251|66.938|2|a|AS|PK|OPQT|1605|3657|2|1|Quetta International Airport|=
BGW|Bagdad|33.263|44.235|3|a|AS|IQ|ORBI|35|4000|2|1|Baghdad International Airport / New Al Muthana Air Base|Baghdad International Airport
DVO|Davao|7.126|125.646|2|h|AS|PH|RPMD|29|2999|1|1|Francisco Bangoy International Airport|=
MAR|Maracaibo|10.558|-71.729|2|a|AM|VE|SVMC|73|3000|2|1|La Chinita International Airport|=
NJC|Nijnevartovsk|60.949|76.484|3|a|AS|RU|USNN|54|3200|1|1|Nizhnevartovsk Airport|=
SGC|Sourgout|61.341|73.406|3|a|AS|RU|USRR|61|2790|1|1|Surgut International Airport|Surgut Airport
AMQ|Ambon|-3.71|128.089|2|h|AS|ID|WAPP|10|2499|1|1|Pattimura International Airport|Pattimura Airport
BJM|Bujumbura|-3.324|29.319|2|h|AF|BI|HBBA|787|3599|1|1|Bujumbura Melchior Ndadaye International Airport|Bujumbura International Airport
COS|Colorado Springs|38.806|-104.701|2|a|AM|US|KCOS|1886|4114|3|1|Colorado Springs Airport|=
TLC|Toluca|19.337|-99.566|2|h|AM|MX|MMTO|2580|4200|1|1|Adolfo López Mateos International Airport|Lic. Adolfo López Mateos International Airport
RAR|Rarotonga|-21.203|-159.806|2|h|OC|CK|NCRG|6|2328|1|1|Rarotonga International Airport|=
YYJ|Victoria|48.647|-123.428|2|a|AM|CA|CYYJ|19|2133|3|1|Victoria International Airport|=
FDH|Friedrichshafen|47.671|9.511|2|a|EU|DE|EDNY|417|2355|2|1|Bodensee Airport Friedrichshafen|Friedrichshafen Airport
SOU|Southampton|50.95|-1.357|2|a|EU|GB|EGHI|13|1887|1|1|Southampton Airport|=
AES|Alesund|62.56|6.111|2|a|EU|NO|ENAL|21|2314|1|1|Ålesund Airport|Ålesund Airport, Vigra
BJL|Banjul|13.338|-16.652|2|h|AF|GM|GBYD|29|3599|1|1|Banjul International Airport|=
MBA|Mombasa|-4.035|39.594|3|h|AF|KE|HKMO|61|3350|2|1|Moi International Airport|=
SRQ|Sarasota|27.395|-82.554|3|a|AM|US|KSRQ|9|2895|2|1|Sarasota Bradenton International Airport|Sarasota-Bradenton International Airport
TSR|Timisoara|45.81|21.338|3|a|EU|RO|LRTR|106|3500|1|1|Timișoara Traian Vuia International Airport|Traian Vuia International Airport
VSA|Villahermosa|17.994|-92.818|2|h|AM|MX|MMVA|14|2200|1|1|Carlos Rovirosa Pérez International Airport|Villahermosa International Airport
TIF|Taëf|21.485|40.544|2|h|AS|SA|OETF|1478|3735|2|1|Taif International Airport|Ta’if Regional Airport
OKJ|Okayama|34.757|133.855|2|a|AS|JP|RJOB|246|3000|1|1|Okayama Momotaro Airport|Okayama Airport
CRK|Clark|15.186|120.56|3|h|AS|PH|RPLC|148|3200|1|1|Clark International Airport / Clark Air Base|Clark International Airport
COR|Córdoba|-31.312|-64.208|3|a|AM|AR|SACO|489|3200|2|1|Ingeniero Aeronáutico Ambrosio L.V. Taravella International Airport|Ingeniero Ambrosio L.V. Taravella International Airport
MCZ|Maceió|-9.513|-35.792|2|a|AM|BR|SBMO|118|2602|1|1|Zumbi dos Palmares International Airport|=
LPQ|Luang Phabang|19.904|102.167|2|h|AS|LA|VLLB|291|2499|1|1|Luang Phabang International Airport|Luang Prabang International Airport
HSN|Zhoushan|29.934|122.362|3|a|AS|CN|ZSZS|2|2499|1|1|Zhoushan Putuoshan International Airport|=
KHG|Kachgar|39.542|76.02|3|a|AS|CN|ZWSH|1380|3200|1|1|Kashgar Laining International Airport|=
LLW|Lilongwe|-13.789|33.781|2|h|AF|MW|FWKI|1230|3539|1|1|Kamuzu International Airport|=
ELQ|Qassim|26.303|43.774|2|a|AS|SA|OEGS|648|3000|1|1|Prince Naif bin Abdulaziz International Airport|=
TMP|Tampere|61.414|23.604|2|a|EU|FI|EFTP|119|2699|1|1|Tampere-Pirkkala Airport|=
MGQ|Mogadiscio|2.014|45.305|2|h|AF|SO|HCMM|9|3183|1|1|Aden Adde International Airport|=
JUB|Djouba|4.872|31.601|2|h|AF|SS|HJJJ|461|3100|1|1|Juba International Airport|Juba Airport
DAY|Dayton|39.902|-84.219|2|a|AM|US|KDAY|308|3322|3|1|James M. Cox Dayton International Airport|Dayton International Airport
AZA|Phoenix Mesa|33.308|-111.655|3|a|AM|US|KIWA|421|3170|3|1|Mesa Gateway Airport|Phoenix–Mesa Gateway Airport
BOJ|Bourgas|42.57|27.515|3|s|EU|BG|LBBG|41|3200|1|1|Burgas Airport|=
IAS|Iasi|47.18|27.621|3|a|EU|RO|LRIA|125|2399|1|1|Iaşi International Airport|=
CJS|Ciudad Juárez|31.637|-106.429|2|a|AM|MX|MMCS|1190|2699|2|1|Abraham González International Airport|=
VRA|Varadero|23.034|-81.435|2|h|AM|CU|MUVR|64|3502|1|1|Juan Gualberto Gomez International Airport|Juan Gualberto Gómez Airport
MUX|Multan|30.203|71.419|3|a|AS|PK|OPMT|123|3765|1|1|Multan International Airport|=
UKB|Kobe|34.633|135.224|3|a|AS|JP|RJBE|7|2499|1|1|Kobe Airport|=
MYJ|Matsuyama|33.827|132.7|2|a|AS|JP|RJOM|8|2499|1|1|Matsuyama Airport|=
IGU|Iguaçu|-25.594|-54.489|2|a|AM|BR|SBFI|240|2705|1|1|Cataratas International Airport|Foz do Iguaçu International Airport
CTG|Carthagène|10.442|-75.513|3|a|AM|CO|SKCG|1|2599|1|1|Rafael Nuñez International Airport|Rafael Núñez International Airport
EIS|Îles Vierges britanniques|18.445|-64.542|2|h|AM|VG|TUPJ|5|1414|1|1|Terrance B. Lettsome International Airport|=
BME|Broome|-17.949|122.228|2|h|OC|AU|YBRM|17|2367|1|1|Broome International Airport|=
HIA|Huai'an|33.793|119.127|3|a|AS|CN|ZSSH|9|2799|1|1|Huai'an Lianshui Airport|Huai'an Lianshui International Airport
NKC|Nouakchott|18.31|-15.97|2|h|AF|MR|GQNO|3|3400|2|1|Nouakchott–Oumtounsy International Airport|=
LNZ|Linz|48.235|14.188|2|a|EU|AT|LOWL|299|3000|2|1|Linz-Hörsching Airport|Linz Airport
SUV|Fidji Suva|-18.044|178.561|2|h|OC|FJ|NFNA|5|2147|1|1|Nausori International Airport|=
SKT|Sialkot|32.536|74.365|2|a|AS|PK|OPST|255|3599|1|1|Sialkot International Airport|=
LAE|Lae|-6.568|146.727|2|h|OC|PG|AYNZ|73|2438|1|1|Nadzab Tomodachi International Airport|Lae Nadzab Airport
FMO|Münster|52.134|7.688|3|a|EU|DE|EDDG|49|2169|1|1|Münster Osnabrück Airport|Münster Osnabrück International Airport
PAD|Paderborn|51.613|8.617|2|a|EU|DE|EDLP|213|2179|1|1|Paderborn Lippstadt Airport|=
IOM|Île de Man|54.083|-4.624|2|a|EU|IM|EGNS|16|2110|2|1|Isle of Man Airport|=
KRS|Kristiansand|58.204|8.085|2|a|EU|NO|ENCN|17|2035|1|1|Kristiansand Airport|Kristiansand Airport, Kjevik
RZE|Rzeszow|50.11|22.024|2|a|EU|PL|EPRZ|211|3199|4|1|Rzeszów-Jasionka Airport|=
RBA|Rabat|34.051|-6.752|3|a|AF|MA|GMME|84|3500|1|1|Rabat-Salé Airport|Sale Airport
AHO|Alghero|40.632|8.291|3|a|EU|IT|LIEA|27|3000|1|1|Alghero-Fertilia Airport|=
TRS|Trieste|45.828|13.467|3|a|EU|IT|LIPQ|12|3000|1|1|Trieste Airport|Trieste – Friuli Venezia Giulia Airport
STI|Santiago (Saint-Domingue)|19.404|-70.604|2|h|AM|DO|MDST|172|2619|1|1|Cibao International Airport|=
ZAH|Zahedan|29.476|60.906|2|a|AS|IR|OIZH|1391|4280|2|1|Zahedan International Airport|=
RIY|Moukalla|14.662|49.375|2|h|AS|YE|OYRN|16|3000|1|1|Riyan International Airport|
KMI|Miyazaki|31.877|131.449|2|a|AS|JP|RJFM|6|2499|1|1|Miyazaki Airport|=
JPA|João Pessoa|-7.149|-34.951|2|a|AM|BR|SBJP|66|2514|1|1|Presidente Castro Pinto International Airport|=
ANF|Antofagasta|-23.445|-70.445|2|h|AM|CL|SCFA|139|2799|1|1|Andrés Sabella Gálvez International Airport|=
ADZ|San Andrés|12.584|-81.711|2|a|AM|CO|SKSP|6|2379|1|1|Gustavo Rojas Pinilla International Airport|=
CUZ|Cusco|-13.536|-71.939|2|h|AM|PE|SPZO|3310|3397|1|1|Alejandro Velasco Astete International Airport|=
BLA|Barcelona (Venezuela)|10.111|-64.692|2|a|AM|VE|SVBC|9|2999|2|1|General José Antonio Anzoategui International Airport|General José Antonio Anzoátegui International Airport
PZO|Ciudad Guayana|8.289|-62.76|2|a|AM|VE|SVPR|144|2050|1|1|General Manuel Carlos Piar International Airport|Manuel Carlos Piar Guayana Airport
SKB|Saint-Christophe|17.311|-62.719|3|h|AM|KN|TKPK|52|2317|1|1|Robert L. Bradshaw International Airport|=
HTA|Tchita|52.026|113.305|2|a|AS|RU|UIAA|693|2874|2|1|Chita-Kadala International Airport|Kadala Airport
UUD|Oulan-Oude|51.809|107.44|2|a|AS|RU|UIUU|515|3400|1|1|Baikal International Airport|Ulan-Ude Airport
IXZ|Port Blair|11.64|92.729|2|h|AS|IN|VOPB|4|3290|1|1|Veer Savarkar International Airport / INS Utkrosh|Veer Savarkar International Airport
CEI|Chiang Rai|19.952|99.883|2|h|AS|TH|VTCT|390|3000|1|1|Mae Fah Luang - Chiang Rai International Airport|Chiang Rai International Airport
DAT|Datong|40.061|113.481|3|a|AS|CN|ZBDT|1049|3000|1|1|Datong Yungang International Airport|Datong Yungang Airport
NJF|Najaf|31.991|44.405|3|a|AS|IQ|ORNI|31|2999|1|1|Al Najaf International Airport|=
MDZ|Mendoza|-32.832|-68.793|2|a|AM|AR|SAME|704|2834|1|1|Governor Francisco Gabrielli International Airport|=
BPS|Porto Seguro|-16.438|-39.081|3|a|AM|BR|SBPS|52|2000|1|1|Porto Seguro International Airport|Porto Seguro Airport
CIT|Chymkent|42.365|69.476|3|a|AS|KZ|UAII|422|2799|1|1|Shymkent International Airport|Shymkent Airport
NLA|Ndola|-12.965|28.516|2|h|AF|ZM|FLSK|1313|3500|1|1|Simon Mwansa Kapwepwe International Airport|=
FBM|Lubumbashi|-11.591|27.531|2|a|AF|CD|FZQA|1309|3237|1|1|Lubumbashi International Airport|=
OUD|Oujda|34.79|-1.926|3|a|AF|MA|GMFO|468|3000|2|1|Oujda Angads Airport|Angads Airport
LXR|Louxor|25.671|32.706|3|a|AF|EG|HELX|84|3000|1|1|Luxor International Airport|=
PWM|Portland (Maine)|43.646|-70.309|3|a|AM|US|KPWM|23|2194|2|1|Portland International Jetport|=
LRM|La Romana|18.452|-68.911|2|h|AM|DO|MDLR|65|2949|1|1|Casa De Campo International Airport|La Romana International Airport
MLM|Morelia|19.85|-101.025|2|h|AM|MX|MMMM|1839|3400|1|1|General Francisco J. Mujica International Airport|=
HOG|Holguín|20.785|-76.316|2|h|AM|CU|MUHG|110|3238|1|1|Frank Pais International Airport|Frank País Airport
HKD|Hakodate|41.77|140.822|2|a|AS|JP|RJCH|46|2999|1|1|Hakodate Airport|=
FSZ|Shizuoka|34.795|138.191|2|a|AS|JP|RJNS|132|2499|1|1|Mount Fuji Shizuoka Airport|Shizuoka Airport
ILO|Iloilo|10.833|122.493|2|h|AS|PH|RPVI|8|2499|1|1|Iloilo International Airport|=
PMC|Puerto Montt|-41.443|-73.094|2|a|AM|CL|SCTE|90|2649|1|1|El Tepual International Airport|El Tepual Airport
BAQ|Barranquilla|10.89|-74.781|3|a|AM|CO|SKBQ|30|2999|1|1|Ernesto Cortissoz International Airport|=
PBM|Paramaribo|5.453|-55.188|2|h|AM|SR|SMJP|18|3479|1|1|Johan Adolf Pengel International Airport|=
AQP|Arequipa|-16.341|-71.569|2|h|AM|PE|SPQU|2562|2980|1|1|Rodríguez Ballón International Airport|Rodriguez Ballon International Airport
VLN|Valencia (Venezuela)|10.15|-67.928|3|a|AM|VE|SVVA|430|2999|1|1|Arturo Michelena International Airport|=
GUW|Atyrau|47.121|51.82|2|a|AS|KZ|UATG|-22|2999|1|1|Atyrau International Airport|Atyrau Airport
VOG|Volgograd|48.781|44.339|2|a|EU|RU|URWW|147|2799|1|1|Volgograd International Airport|=
VNS|Varanasi|25.452|82.863|3|a|AS|IN|VEBN|81|2745|1|1|Lal Bahadur Shastri International Airport|Lal Bahadur Shastri Airport
MST|Maastricht|50.911|5.769|3|a|EU|NL|EHBK|114|2749|1|1|Maastricht Aachen Airport|=
NDJ|N’Djaména|12.134|15.034|2|h|AF|TD|FTTJ|295|2799|1|1|N'Djamena International Airport|=
YNB|Yanbu|24.144|38.063|2|a|AS|SA|OEYN|8|3210|1|1|Prince Abdulmohsen Bin Abdulaziz International Airport|=
ROR|Palaos|7.367|134.544|2|h|OC|PW|PTRO|54|2194|1|1|Roman Tmetuchl International Airport|Palau International Airport
IQQ|Iquique|-20.536|-70.181|2|h|AM|CL|SCDA|47|3350|1|1|Diego Aracena International Airport|=
CBB|Cochabamba|-17.421|-66.177|2|h|AM|BO|SLCB|2548|3797|2|1|Jorge Wilsterman International Airport|Jorge Wilstermann International Airport
GOH|Nuuk|64.191|-51.679|2|a|AM|GL|BGGH|86|2199|1|1|Nuuk International Airport|Nuuk Airport
YZF|Yellowknife|62.463|-114.44|3|a|AM|CA|CYZF|206|2286|2|1|Yellowknife International Airport|Yellowknife Airport
AAE|Annaba|36.827|7.813|2|a|AF|DZ|DABB|5|3000|2|1|Annaba Rabah Bitat Airport|Rabah Bitat Airport
EVE|Harstad-Narvik|68.491|16.678|2|a|EU|NO|ENEV|26|2815|1|1|Harstad/Narvik Airport|Harstad/Narvik Airport, Evenes
PLZ|Port Elizabeth|-33.99|25.617|2|a|AF|ZA|FAPE|69|2160|2|1|Chief Dawid Stuurman International Airport|=
GBE|Gaborone|-24.555|25.918|2|h|AF|BW|FBSK|1006|3999|1|1|Sir Seretse Khama International Airport|=
APL|Nampula|-15.106|39.282|2|h|AF|MZ|FQNP|440|2000|2|1|Nampula Airport|=
HMB|Sohag|26.343|31.743|2|a|AF|EG|HESG|98|3000|1|1|Suhaj International Airport|Sohag International Airport
GSP|Greenville|34.896|-82.219|3|a|AM|US|KGSP|294|3353|1|1|Greenville-Spartanburg International Airport|=
LIT|Little Rock|34.729|-92.224|3|a|AM|US|KLIT|80|2521|3|1|Bill & Hillary Clinton National Airport/Adams Field|Little Rock National Airport
VAR|Varna|43.232|27.825|3|s|EU|BG|LBWN|70|2517|1|1|Varna Airport|=
CFE|Clermont-Ferrand|45.787|3.169|2|a|EU|FR|LFLC|332|3012|3|1|Clermont-Ferrand Auvergne airport|Clermont-Ferrand Auvergne Airport
PSR|Pescara|42.431|14.183|3|a|EU|IT|LIBP|15|2417|1|1|Abruzzo Airport|=
GZT|Gaziantep|36.947|37.479|3|a|AS|TR|LTAJ|706|2999|1|1|Gaziantep Oğuzeli International Airport|Oğuzeli Airport
AGU|Aguascalientes|21.7|-102.318|2|h|AM|MX|MMAS|1863|3000|1|1|Aguascalientes International Airport|=
ZIH|Ixtapa|17.602|-101.461|2|h|AM|MX|MMZH|8|2506|1|1|Ixtapa-Zihuatanejo International Airport|=
SNU|Santa Clara (Cuba)|22.492|-79.943|2|h|AM|CU|MUSC|103|3016|1|1|Abel Santamaria International Airport|Abel Santa María Airport
TUU|Tabuk|28.371|36.625|2|a|AS|SA|OETB|778|3350|2|1|Prince Sultan bin Abdulaziz International Airport|Prince Sultan bin Abdulaziz Airport
KMJ|Kumamoto|32.837|130.855|2|a|AS|JP|RJFT|196|2999|1|1|Kumamoto Airport|=
CJJ|Cheongju|36.716|127.5|3|a|AS|KR|RKTU|58|2743|2|1|Cheongju International Airport|=
PPS|Puerto Princesa|9.742|118.759|2|h|AS|PH|RPVP|22|2599|1|1|Puerto Princesa International Airport / PAF Antonio Bautista Air Base|Puerto Princesa Airport
PVH|Porto Velho|-8.708|-63.902|2|a|AM|BR|SBPV|90|2399|1|1|Governador Jorge Teixeira de Oliveira International Airport|=
BON|Kralendijk|12.131|-68.269|2|h|AM|BQ|TNCB|6|2880|1|1|Flamingo International Airport|=
IMF|Imphal|24.76|93.897|2|a|AS|IN|VEIM|774|2745|1|1|Bir Tikendrajit International Airport|Imphal Airport
ATQ|Amritsar|31.71|74.797|3|a|AS|IN|VIAR|230|3657|1|1|Sri Guru Ram Das Ji International Airport|Sri Guru Ram Dass Jee International Airport
IXC|Chandigarh|30.674|76.788|3|a|AS|IN|VICG|308|3799|1|1|Shaheed Bhagat Singh International Airport|Chandigarh Airport
TRZ|Tiruchirappalli|10.763|78.718|2|h|AS|IN|VOTR|88|1863|1|1|Tiruchirappalli International Airport|=
JOG|Yogyakarta|-7.788|110.432|2|h|AS|ID|WAHH|116|2199|2|1|Adisutjipto International Airport|Adisutjipto Airport
HBA|Hobart|-42.837|147.513|2|a|OC|AU|YMHB|4|2727|1|1|Hobart International Airport|=
LYA|Luoyang|34.741|112.388|3|a|AS|CN|ZHLY|256|2499|1|1|Luoyang Beijiao Airport|=
ACA|Acapulco|16.757|-99.753|2|h|AM|MX|MMAA|5|3301|2|1|General Juan N. Álvarez International Airport|Acapulco International Airport
ZQN|Queenstown|-45.019|168.746|2|a|OC|NZ|NZQN|357|1890|2|1|Queenstown Airport|Queenstown International Airport
BET|Bethel|60.78|-161.838|2|a|AM|US|PABE|38|1950|3|1|Bethel Airport|=
BBI|Bhubaneswar|20.251|85.815|3|h|AS|IN|VEBS|42|2744|2|1|Biju Patnaik International Airport|Biju Patnaik Airport
PHC|Port Harcourt|5.015|6.95|2|a|AF|NG|DNPO|27|3000|1|1|Port Harcourt International Airport|=
TKU|Turku|60.514|22.263|2|a|EU|FI|EFTU|49|2499|1|1|Turku Airport|=
AAR|Aarhus|56.303|10.618|2|a|EU|DK|EKAH|25|2777|2|1|Aarhus Airport|=
UME|Umeå|63.792|20.283|2|a|EU|SE|ESNU|7|2301|1|1|Umeå Airport|=
VBY|Visby|57.663|18.346|2|a|EU|SE|ESSV|50|2000|2|1|Visby Airport|=
ZAZ|Saragosse|41.666|-1.042|2|a|EU|ES|LEZG|263|3717|2|1|Zaragoza Airport|=
TPS|Trapani|37.911|12.488|3|a|EU|IT|LICT|8|2698|1|1|Vincenzo Florio Airport Trapani-Birgi|Vincenzo Florio Airport Trapani–Birgi
INN|Innsbruck|47.26|11.344|3|a|EU|AT|LOWI|581|2000|2|1|Innsbruck Airport|=
GSM|Qeshm|26.755|55.902|2|a|AS|IR|OIKQ|14|4225|1|1|Qeshm International Airport|=
BSR|Bassorah|30.549|47.662|2|a|AS|IQ|ORMM|3|4000|1|1|Basra International Airport|=
TAK|Takamatsu|34.215|134.015|2|a|AS|JP|RJOT|185|2499|1|1|Takamatsu Airport|=
GEO|Georgetown|6.499|-58.254|3|h|AM|GY|SYCJ|29|3359|2|1|Cheddi Jagan International Airport|=
UKK|Oskemen|50.035|82.496|2|a|AS|KZ|UASK|286|2799|2|1|Oskemen International Airport|Ust-Kamenogorsk Airport
KUT|Koutaïssi|42.177|42.485|3|a|AS|GE|UGKO|68|2499|1|1|David the Builder Kutaisi International Airport|=
ASF|Astrakhan|46.283|48.011|2|a|AS|RU|URWA|-20|3200|2|1|Astrakhan Narimanovo Boris M. Kustodiev International Airport|Narimanovo Airport
SOC|Surakarta|-7.516|110.757|2|h|AS|ID|WAHQ|128|2599|1|1|Adisoemarmo International Airport|Adisumarmo Airport
PHE|Port Hedland|-20.383|118.63|2|h|OC|AU|YPPD|10|2499|2|1|Port Hedland International Airport|=
NTL|Newcastle (Australie)|-32.796|151.835|2|a|OC|AU|YWLM|9|3058|1|1|Newcastle Airport|Newcastle Airport (Williamtown)
NDG|Qiqihar|47.23|123.914|2|a|AS|CN|ZYQQ|145|3599|2|1|Qiqihar Sanjiazi Airport|Qiqihar Airport
HGA|Hargeisa|9.514|44.083|1|h|AF|SO|HCMH|1363|3699|1|1|Egal International Airport|Hargeisa International Airport
ASR|Kayseri|38.77|35.495|2|a|AS|TR|LTAU|1056|2999|1|1|Kayseri Erkilet International Airport|Erkilet Airport
UGC|Ourguentch|41.583|60.643|2|a|AS|UZ|UZNU|98|3000|1|1|Urgench International Airport|Urgench Airport
SKD|Samarcande|39.702|66.981|2|a|AS|UZ|UZSS|678|3104|1|1|Samarkand International Airport|Samarkand Airport
KAN|Kano|12.046|8.524|2|a|AF|NG|DNKN|476|3301|2|1|Mallam Aminu Kano International Airport|=
SZZ|Szczecin|53.585|14.902|1|a|EU|PL|EPSC|47|2499|1|1|Solidarity Szczecin–Goleniów Airport|Szczecin-Goleniów "Solidarność" Airport
BMA|Stockholm Bromma|59.354|17.942|1|a|EU|SE|ESSB|14|1667|1|1|Stockholm-Bromma Airport|=
MUB|Maun|-19.97|23.431|1|h|AF|BW|FBMN|943|2000|1|1|Maun International Airport|Maun Airport
LVI|Livingstone|-17.822|25.82|1|h|AF|ZM|FLHN|1006|3000|2|1|Harry Mwanga Nkumbula International Airport|=
BEW|Beira|-19.796|34.908|1|h|AF|MZ|FQBR|10|2399|1|1|Beira International Airport|Beira Airport
TET|Tete|-16.105|33.64|1|h|AF|MZ|FQTT|160|2506|1|1|Tete Airport|Chingozi Airport
VFA|Chutes Victoria|-18.097|25.837|2|h|AF|ZW|FVFA|1064|3999|1|1|Victoria Falls International Airport|Victoria Falls Airport
OXB|Bissau|11.894|-15.654|1|h|AF|GW|GGOV|39|3200|1|1|Osvaldo Vieira International Airport|=
RJK|Rijeka|45.216|14.571|2|a|EU|HR|LDRI|85|2488|1|1|Rijeka Airport|=
KLU|Klagenfurt|46.643|14.338|1|a|EU|AT|LOWK|449|2720|2|1|Klagenfurt Airport|=
PBC|Puebla|19.158|-98.372|2|h|AM|MX|MMPB|2244|3599|1|1|Hermanos Serdán International Airport|=
QRO|Querétaro|20.619|-100.186|2|h|AM|MX|MMQT|1919|3500|1|1|Querétaro Intercontinental Airport|Querétaro International Airport
SLL|Salalah|17.039|54.091|2|h|AS|OM|OOSA|22|3999|1|1|Salalah International Airport|Salalah Airport
FAI|Fairbanks|64.815|-147.856|2|a|AM|US|PAFA|134|3596|4|1|Fairbanks International Airport|=
CGY|Cagayan de Oro|8.612|124.456|1|h|AS|PH|RPMY|58|2100|1|1|Laguindingan International Airport|=
ROS|Rosario|-32.904|-60.785|2|a|AM|AR|SAAR|26|2999|1|1|Rosario Islas Malvinas International Airport|Rosario International Airport
CRD|Comodoro Rivadavia|-45.787|-67.463|1|a|AM|AR|SAVC|58|2809|1|1|General Enrique Mosconi International Airport|=
BRC|Bariloche|-41.151|-71.158|2|a|AM|AR|SAZS|846|2347|1|1|Teniente Luis Candelaria International Airport|San Carlos de Bariloche Airport
NVT|Navegantes|-26.879|-48.651|1|a|AM|BR|SBNF|5|1800|1|1|Ministro Victor Konder International Airport|Navegantes Airport
IQT|Iquitos|-3.785|-73.309|1|h|AM|PE|SPQT|93|2499|1|1|Coronel FAP Francisco Secada Vignetta International Airport|Crnl. FAP Francisco Secada Vignetta International Airport
KGF|Karaganda|49.671|73.334|1|a|AS|KZ|UAKK|538|3600|1|1|Sary-Arka Airport|=
AKX|Aktobe|50.248|57.204|2|a|AS|KZ|UATT|225|3201|1|1|Aktobe International Airport|Aktobe Airport
MMK|Mourmansk|68.782|32.751|2|a|EU|RU|ULMM|81|2499|1|1|Emperor Nicholas II Murmansk Airport|Murmansk Airport
BHO|Bhopal|23.288|77.337|2|h|AS|IN|VABP|522|2749|1|1|Raja Bhoj International Airport|Bhopal Airport
CXR|Nha Trang|11.998|109.219|2|h|AS|VN|VVCR|12|3048|2|1|Cam Ranh International Airport / Cam Ranh Air Base|Cam Ranh International Airport
PDG|Padang|-0.786|100.28|2|h|AS|ID|WIEE|5|3000|1|1|Minangkabau International Airport|=
DNH|Dunhuang|40.162|94.813|2|a|AS|CN|ZLDH|0|2799|1|1|Dunhuang Mogao International Airport|Dunhuang Airport
JGN|Jiayuguan|39.859|98.339|2|a|AS|CN|ZLJQ|1558|3000|1|1|Jiayuguan International Airport|Jiayuguan Airport
GRQ|Groningen|53.119|6.578|1|a|EU|NL|EHGG|5|2499|1|1|Groningen Airport Eelde|=
TMM|Toamasina|-18.114|49.392|1|h|AF|MG|FMMT|7|2200|1|1|Toamasina Ambalamanasy Airport|Toamasina Airport
EFL|Céphalonie|38.12|20.5|2|s|AS|GR|LGKF|18|2435|1|1|Kefalonia International Airport "Anna Pollatou"|Kefalonia Island International Airport
PUQ|Punta Arenas|-53.003|-70.855|1|a|AM|CL|SCCI|42|2790|3|1|President Carlos Ibáñez International Airport|Presidente Carlos Ibanez Del Campo International Airport
JUL|Juliaca|-15.468|-70.157|1|h|AM|PE|SPJL|3826|4200|1|1|Inca Manco Capac International Airport|=
TJU|Kouliab|37.988|69.805|1|a|AS|TJ|UTDK|699|3000|1|1|Kulob International Airport|=
BHK|Boukhara|39.775|64.482|2|a|AS|UZ|UZSB|229|3000|1|1|Bukhara International Airport|=
BJA|Béjaïa|36.713|5.07|1|a|AF|DZ|DAAE|6|2399|1|1|Soummam–Abane Ramdane Airport|Abane Ramdane Airport
TLM|Tlemcen|35.013|-1.457|1|a|AF|DZ|DAON|248|2599|1|1|Zenata – Messali El Hadj Airport|=
ERF|Erfurt|50.978|10.961|1|a|EU|DE|EDDE|316|2599|1|1|Erfurt-Weimar Airport|Erfurt Airport
LUZ|Lublin|51.24|22.713|2|a|EU|PL|EPLB|193|2520|1|1|Lublin Airport|=
LLA|Lulea|65.544|22.122|1|a|EU|SE|ESPA|20|3349|1|1|Luleå Airport|=
VXE|São Vicente|16.833|-25.055|2|h|AF|CV|GVSV|20|1999|1|1|Cesaria Evora International Airport|São Pedro Airport
ATZ|Assiout|27.046|31.013|1|a|AF|EG|HEAT|228|3019|1|1|Asyut International Airport|Assiut Airport
RMF|Marsa Alam|25.556|34.592|2|a|AF|EG|HEMA|65|3429|1|1|Marsa Alam International Airport|=
MWZ|Mwanza|-2.447|32.936|1|h|AF|TZ|HTMW|1147|3112|1|1|Mwanza International Airport|Mwanza Airport
KVA|Kavala|40.913|24.619|2|a|EU|GR|LGKV|5|3000|1|1|Kavala Alexander the Great International Airport|Kavala International Airport
GIB|Gibraltar|36.152|-5.35|1|a|EU|GI|LXGB|4|1828|1|1|Gibraltar Airport|=
OAX|Oaxaca|16.999|-96.726|2|h|AM|MX|MMOX|1521|2449|1|1|Xoxocotlán International Airport|=
HEA|Hérat|34.21|62.228|1|a|AS|AF|OAHR|977|3013|1|1|Herat - Khwaja Abdullah Ansari International Airport|Herat International Airport
ABD|Abadan|30.368|48.23|1|a|AS|IR|OIAA|3|3099|2|1|Abadan Ayatollah Jami International Airport|Abadan Airport
MWX|Muan|34.991|126.383|1|a|AS|KR|RKJB|11|2799|1|1|Muan International Airport|=
TAE|Daegu|35.894|128.657|2|a|AS|KR|RKTN|35|2755|2|1|Daegu International Airport|Daegu Airport
ZAM|Zamboanga|6.922|122.06|1|h|AS|PH|RPMZ|10|2609|1|1|Zamboanga International Airport|=
BCD|Bacolod City|10.776|123.019|1|h|AS|PH|RPVB|25|2000|1|1|Bacolod-Silay International Airport|Bacolod–Silay Airport
SLA|Salta|-24.856|-65.486|2|h|AM|AR|SASA|1246|2999|2|1|Martín Miguel de Güemes International Airport|Martín Miguel de Güemes Airport
NQN|Neuquén|-38.949|-68.156|1|a|AM|AR|SAZN|273|2570|1|1|Presidente Perón International Airport|=
SRE|Sucre|-19.247|-65.15|1|h|AM|BO|SLAL|3104|3599|1|1|Alcantarí International Airport|Alcantarí Airport
PCL|Pucallpa|-8.378|-74.574|1|h|AM|PE|SPCL|156|2799|1|1|Cap FAP David Abenzur Rengifo International Airport|Captain Rolden International Airport
BUS|Batoumi|41.609|41.6|2|a|AS|GE|UGSB|32|2499|1|1|Alexander Kartveli Batumi International Airport|Batumi International Airport
PKC|Petropavlovsk-Kamtchatski|53.169|158.451|2|a|AS|RU|UHPP|40|3400|1|1|Yelizovo Airport|Elizovo Airport
PEE|Perm|57.915|56.021|2|a|AS|RU|USPP|123|3206|1|1|Perm International Airport|=
HDY|Hat Yai|6.933|100.393|1|h|AS|TH|VTSS|27|3050|1|1|Hat Yai International Airport|=
UTH|Udon Thani|17.386|102.789|1|h|AS|TH|VTUD|176|3048|1|1|Udon Thani International Airport|=
PNK|Pontianak|-0.152|109.404|2|h|AS|ID|WIOO|3|2599|1|1|Supadio International Airport|Supadio Airport
SCU|Santiago de Cuba|19.975|-75.836|1|h|AM|CU|MUCU|76|4002|2|1|Antonio Maceo International Airport|Antonio Maceo Airport
APW|Apia|-13.83|-172.008|1|h|OC|WS|NSFA|18|3000|1|1|Faleolo International Airport|=
TUK|Turbat|25.985|63.029|1|a|AS|PK|OPTU|152|2749|2|1|Turbat International Airport|Turbat Internatioal Airport
RGL|Rio Gallegos|-51.609|-69.309|1|a|AM|AR|SAWG|19|2749|1|1|Piloto Civil Norberto Fernández International Airport|=
CCP|Concepción|-36.772|-73.063|1|a|AM|CL|SCIE|8|2599|2|1|Carriel Sur International Airport|=
JAV|Ilulissat|69.246|-51.052|2|a|AM|GL|BGJN|29|2200|2|1|Ilulissat Airport|=
VAA|Vaasa|63.05|21.763|1|a|EU|FI|EFVA|6|2659|1|1|Vaasa Airport|=
ELS|East London|-33.036|27.826|1|a|AF|ZA|FAEL|133|1939|2|1|King Phalo Airport|East London Airport
GRJ|George|-34.006|22.379|1|a|AF|ZA|FAGG|198|2000|1|1|George Airport|=
BLZ|Blantyre|-15.677|34.972|1|h|AF|MW|FWCL|779|2325|2|1|Chileka International Airport|=
PZU|Port Sudan|19.435|37.234|2|h|AF|SD|HSPN|41|2499|1|1|Port Sudan New International Airport|=
PEG|Pérouse|43.096|12.513|2|a|EU|IT|LIRZ|212|2199|1|1|Perugia San Francesco d'Assisi – Umbria International Airport|=
GNY|Sanliurfa|37.446|38.896|1|a|AS|TR|LTCS|825|3999|1|1|Şanlıurfa GAP Airport|=
TBU|Tonga|-21.241|-175.149|1|h|OC|TO|NFTF|38|2680|2|1|Fua'amotu International Airport|=
KDH|Kandahar|31.506|65.848|1|a|AS|AF|OAKN|1017|3210|1|1|Ahmad Shah Baba International Airport|Kandahar International Airport
HAS|Hail|27.438|41.686|2|a|AS|SA|OEHL|1015|3719|1|1|Hail International Airport|=
GXF|Seiyun|15.966|48.788|1|h|AS|YE|OYSY|639|3000|1|1|Seiyun Hadhramaut International Airport|Seiyun Airport
MZG|Penghu|23.569|119.628|2|h|AS|TW|RCQC|31|3000|1|1|Penghu Magong Airport|Penghu Airport
AOJ|Aomori|40.734|140.689|1|a|AS|JP|RJSA|202|3001|1|1|Aomori Airport|=
GES|General Santos|6.057|125.096|1|h|AS|PH|RPMR|154|3226|1|1|General Santos International Airport|=
RBR|Rio Branco|-9.869|-67.894|1|a|AM|BR|SBRB|193|2157|1|1|Rio Branco-Plácido de Castro International Airport|Rio Branco International Airport
BRM|Barquisimeto|10.043|-69.359|1|a|AM|VE|SVBM|622|2849|1|1|Jacinto Lara International Airport|=
TOF|Tomsk|56.38|85.208|2|a|AS|RU|UNTT|182|2499|1|1|Tomsk Kamov Airport|Bogashevo Airport
BDQ|Vadodara|22.336|73.226|1|h|AS|IN|VABO|39|2468|1|1|Vadodara International Airport|Vadodara Airport
ZYL|Sylhet|24.964|91.865|2|a|AS|BD|VGSY|15|2888|1|1|Osmany International Airport|Osmani International Airport
PKZ|Pakse|15.134|105.78|1|h|AS|LA|VLPS|107|2399|1|1|Pakse International Airport|Pakse Airport
PBH|Paro|27.403|89.425|2|a|AS|BT|VQPR|2245|2264|1|1|Paro International Airport|Paro Airport
PQC|Phu Quoc|10.17|103.994|2|h|AS|VN|VVPQ|11|3300|2|1|Phú Quốc International Airport|Phu Quoc International Airport
BTJ|Banda Aceh|5.525|95.42|1|h|AS|ID|WITT|20|3000|1|1|Sultan Iskandar Muda International Airport|=
MCY|Sunshine Coast|-26.593|153.083|2|h|OC|AU|YBSU|5|2799|1|1|Sunshine Coast Airport|=
FNJ|Pyongyang|39.224|125.67|1|a|AS|KP|ZKPY|36|3502|1|1|Pyongyang Sunan International Airport|=
EXT|Exeter|50.734|-3.414|2|a|EU|GB|EGTE|31|2075|1|1|Exeter International Airport|=
SBZ|Sibiu|45.786|24.087|1|a|EU|RO|LRSB|456|2630|1|1|Sibiu International Airport|=
OME|Nome|64.512|-165.445|2|a|AM|US|PAOM|11|1882|2|1|Nome Airport|=
TAB|Tobago|11.15|-60.831|1|h|AM|TT|TTCP|12|2743|1|1|A.N.R. Robinson International Airport|=
SVD|Saint-Vincent|13.16|-61.149|2|h|AM|VC|TVSA|41|2743|1|1|Argyle International Airport|
KQT|Bokhtar|37.866|68.864|1|a|AS|TJ|UTDT|449|2285|1|1|Bokhtar International Airport|=
YHM|Hamilton|43.171|-79.929|2|a|AM|CA|CYHM|238|3049|2|1|John C. Munro Hamilton International Airport|Hamilton/John C. Munro International Airport
YRT|Rankin Inlet|62.811|-92.116|1|a|AM|CA|CYRT|29|1828|1|1|Rankin Inlet Airport|=
TMR|Tamanrasset|22.811|5.451|2|h|AF|DZ|DAAT|1377|3599|2|1|Aguenar – Hadj Bey Akhamok Airport|Tamanrasset Airport
BLJ|Batna|35.752|6.309|1|a|AF|DZ|DABT|822|3000|1|1|Batna Mostefa Ben Boulaid Airport|Batna Airport
BSK|Biskra|34.793|5.739|1|a|AF|DZ|DAUB|88|2886|1|1|Biskra - Mohamed Khider Airport|Biskra Airport
KMS|Kumasi|6.715|-1.591|1|a|AF|GH|DGSI|287|2320|1|1|Prempeh I International Airport|=
OUL|Oulu|64.93|25.355|1|a|EU|FI|EFOU|14|2500|1|1|Oulu Airport|=
FAE|Îles Féroé|62.063|-7.276|2|a|EU|FO|EKVG|85|1799|1|1|Vágar Airport|=
BFN|Bloemfontein|-29.093|26.302|1|a|AF|ZA|FABL|1358|2559|2|1|Bram Fischer International Airport|=
MQP|Kruger Nelspruit|-25.383|31.105|1|h|AF|ZA|FAKN|862|3100|1|1|Kruger Mpumalanga International Airport|=
HLA|Johannesburg Lanseria|-25.939|27.927|1|h|AF|ZA|FALA|1377|3046|1|1|Lanseria International Airport|Lanseria Airport
BBK|Kasane|-17.832|25.166|1|h|AF|BW|FBKE|1002|2000|1|1|Kasane International Airport|Kasane Airport
NOS|Nosy Be|-13.312|48.315|2|h|AF|MG|FMNN|11|2189|1|1|Nosy Be International Airport|Fascene Airport
BUQ|Bulawayo|-20.016|28.623|1|h|AF|ZW|FVJN|1329|2588|2|1|Joshua Mqabuko Nkomo International Airport|=
EUN|Laâyoune|27.142|-13.225|1|a|AF|EH|GMML|63|2700|2|1|Laayoune Hassan I International Airport|Hassan Airport
NDB|Nouadhibou|20.932|-17.03|1|h|AF|MR|GQPP|7|2426|1|1|Nouadhibou International Airport|=
BSA|Bosaso|11.275|49.139|1|h|AF|SO|HCMF|1|2399|2|1|Bender Qassim International Airport|Bosaso Airport
ASW|Assouan|23.961|32.82|2|h|AF|EG|HESN|198|3401|1|1|Aswan International Airport|=
XNA|Fayetteville|36.282|-94.307|2|a|AM|US|KXNA|392|2682|2|1|Northwest Arkansas National Airport|Northwest Arkansas Regional Airport
OSR|Ostrava|49.696|18.111|2|a|EU|CZ|LKMT|257|3500|1|1|Leoš Janáček Airport Ostrava|Ostrava Leos Janacek Airport
MZR|Mazar-e-Charif|36.704|67.21|1|a|AS|AF|OAMS|391|3000|1|1|Mazar-i-Sharif International Airport|=
KER|Kerman|30.271|56.95|1|a|AS|IR|OIKK|1750|3851|2|1|Ayatollah Hashemi Rafsanjani International Airport|Ayatollah Hashemi Rafsanjani Airport
MAJ|Majuro|7.065|171.272|1|h|OC|MH|PKMJ|2|2411|1|1|Marshall Islands International Airport|=
CXI|Kiritimati|1.986|-157.35|1|h|OC|KI|PLCH|2|2103|1|1|Cassidy International Airport|=
HUN|Hualien|24.023|121.618|1|a|AS|TW|RCYU|16|2749|2|1|Hualien Chiashan Airport|Hualien Airport
KCZ|Kochi (Japon)|33.545|133.67|1|a|AS|JP|RJOK|13|2500|1|1|Kochi Ryoma Airport|Kōchi Airport
AGT|Ciudad del Este|-25.456|-54.844|1|h|AM|PY|SGES|258|3399|1|1|Guaraní International Airport|Guarani International Airport
KZO|Kyzylorda|44.707|65.592|1|a|AS|KZ|UAOO|132|2699|1|1|Korkyt Ata International Airport|Kyzylorda Airport
ABA|Abakan|53.74|91.385|1|a|AS|RU|UNAA|253|3250|1|1|Abakan International Airport|=
MCX|Makhatchkala|42.817|47.652|2|a|AS|RU|URML|4|2640|1|1|Makhachkala Uytash International Airport|Uytash airport
NCU|Noukous|42.488|59.623|1|a|AS|UZ|UZNN|75|3006|1|1|Nukus International Airport|
HPH|Haïphong|20.817|106.724|2|h|AS|VN|VVCI|2|3050|1|1|Cat Bi International Airport|Cat Bi Airport
HUI|Hué|16.401|107.704|1|h|AS|VN|VVPB|15|2674|1|1|Phu Bai International Airport|=
MYY|Miri|4.322|113.987|2|h|AS|MY|WBGR|18|2745|1|1|Miri Airport|=
DIL|Dili|-8.547|125.525|1|h|AS|TL|WPDL|47|1848|1|1|Presidente Nicolau Lobato International Airport|=
YIH|Yichang|30.554|111.483|3|a|AS|CN|ZHYC|205|3200|1|1|Yichang Sanxia Airport|=
TMS|São Tomé|0.378|6.712|1|h|AF|ST|FPST|10|2219|1|1|São Tomé International Airport|=
EDL|Eldoret|0.404|35.239|1|h|AF|KE|HKEL|2116|3499|1|1|Eldoret International Airport|=
KYA|Konya|37.979|32.562|1|a|AS|TR|LTAN|1034|3349|2|1|Konya Airport|=
DMB|Taraz|42.854|71.304|1|a|AS|KZ|UADD|666|2899|1|1|Taraz International Airport|Taraz Airport
YQG|Windsor|42.276|-82.956|1|a|AM|CA|CYQG|190|2743|2|1|Windsor International Airport|Windsor Airport
TML|Tamale|9.554|-0.866|1|a|AF|GH|DGLE|169|2438|1|1|Yakubu Tali International Airport|Tamale Airport
ENU|Enugu|6.474|7.56|1|a|AF|NG|DNEN|142|2401|1|1|Akanu Ibiam International Airport|=
LPP|Lappeenranta|61.045|28.145|1|a|EU|FI|EFLP|106|2499|1|1|Lappeenranta Airport|=
KRN|Kiruna|67.822|20.337|1|a|EU|SE|ESNQ|460|2502|1|1|Kiruna Airport|=
VST|Stockholm Västerås|59.589|16.634|1|a|EU|SE|ESOW|6|2581|1|1|Stockholm Västerås Airport|Stockholm-Västerås Airport
PLQ|Palanga|55.973|21.094|1|a|EU|LT|EYPA|10|2279|1|1|Palanga International Airport|=
BGF|Bangui|4.398|18.519|1|h|AF|CF|FEFF|368|2599|1|1|Bangui M'Poko International Airport|=
ZSE|La Réunion Pierrefonds|-21.319|55.423|1|h|AF|RE|FMEP|18|2133|1|1|Saint-Pierre Pierrefonds Airport|Pierrefonds Airport
MJN|Mahajanga|-15.667|46.351|1|h|AF|MG|FMNM|27|2200|1|1|Amborovy Airport|=
WVB|Walvis Bay|-22.979|14.647|1|h|AF|NA|FYWB|91|3500|1|1|Walvis Bay International Airport|Walvis Bay Airport
GOM|Goma|-1.667|29.238|1|a|AF|CD|FZNA|1551|2955|1|1|Goma International Airport|=
VIL|Dakhla|23.718|-15.932|1|h|AF|EH|GMMH|11|2999|1|1|Dakhla Airport|=
DIR|Dire Dawa|9.624|41.855|1|h|AF|ET|HADR|1166|2679|1|1|Aba Tenna Dejazmach Yilma International Airport|=
JIJ|Jijiga|9.332|42.912|1|h|AF|ET|HAJJ|1815|2499|1|1|Gerad Wilwal International Airport|Jijiga Airport
LAQ|Al Baïda|32.789|21.955|1|a|AF|LY|HLLQ|657|3603|2|1|Al Abraq International Airport|=
HPN|White Plains|41.067|-73.708|2|a|AM|US|KHPN|134|1996|2|1|Westchester County Airport|=
RMI|Rimini|44.02|12.612|2|a|EU|IT|LIPR|12|2995|1|1|Federico Fellini International Airport|=
BNX|Banja Luka|44.941|17.298|1|a|EU|BA|LQBK|122|2499|1|1|Banja Luka International Airport|=
TZL|Tuzla|44.46|18.724|2|a|EU|BA|LQTZ|239|2484|1|1|Tuzla International Airport|=
HUX|Huatulco|15.775|-96.26|2|h|AM|MX|MMBT|141|2699|1|1|Bahías de Huatulco International Airport|=
CAP|Cap-Haïtien|19.726|-72.201|2|h|AM|HT|MTCH|3|2652|1|1|Cap Haitien International Airport|Cap-Haïtien International Airport
CMW|Camagüey|21.42|-77.848|1|h|AM|CU|MUCM|126|2999|1|1|Ignacio Agramonte International Airport|=
TRW|Tarawa|1.382|173.147|2|h|OC|KI|NGTA|3|2011|1|1|Bonriki International Airport|=
WLS|Wallis|-13.239|-176.199|1|h|OC|WF|NLWW|24|2100|1|1|Hihifo Airport|=
HOF|Hofuf|25.285|49.485|1|a|AS|SA|OEAH|179|3059|1|1|Al-Ahsa International Airport|=
GWD|Gwadar|25.297|62.499|1|a|AS|PK|OPGW|19|3657|1|1|New Gwadar International Airport|=
KKJ|Kitakyushu|33.846|131.035|1|a|AS|JP|RJFR|6|2499|1|1|Kitakyushu Airport|New Kitakyushu Airport
TAG|Bohol|9.573|123.77|2|h|AS|PH|RPSP|13|2499|1|1|Bohol-Panglao International Airport|Bohol–Panglao International Airport
ZCO|Temuco|-38.926|-72.651|1|a|AM|CL|SCQP|101|2439|1|1|La Araucanía International Airport|=
ESM|Esmeraldas|0.979|-79.627|1|h|AM|EC|SETN|10|2399|1|1|Carlos Concha Torres International Airport|Colonel Carlos Concha Torres Airport
ORU|Oruro|-17.956|-67.076|1|h|AM|BO|SLOR|3704|2461|2|1|Juan Mendoza International Airport|Juan Mendoza Airport
URA|Oural|51.152|51.544|1|a|AS|KZ|UARR|38|2798|1|1|Manshuk Mametova International Airport|Oral Ak Zhol Airport
PWQ|Pavlodar|52.195|77.073|1|a|AS|KZ|UASP|125|2499|1|1|Pavlodar International Airport|Pavlodar Airport
PLX|Semeï|50.351|80.234|1|a|AS|KZ|UASS|232|3096|2|1|Semei International Airport|Semey Airport
KSN|Kostanaï|53.207|63.55|1|a|AS|KZ|UAUU|181|2812|1|1|Kostanay International Airport|Kostanai Airport
BAX|Barnaul|53.361|83.54|0.7|a|AS|RU|UNBB|255|2849|1|1|Barnaul Gherman Titov International Airport|
KEJ|Kemerovo|55.27|86.107|0.5|a|AS|RU|UNEE|263|3200|1|1|Alexei Leonov Kemerovo International Airport|
STV|Surat|21.116|72.743|0.7|h|AS|IN|VASU|5|2904|1|1|Surat International Airport|
VGA|Vijayawada|16.53|80.805|0.7|h|AS|IN|VOBZ|25|3359|1|1|Vijayawada International Airport|
GAN|Gan|-0.693|73.153|0.5|h|AS|MV|VRMG|2|3657|1|1|Gan International Airport|
VCA|Can Tho|10.083|105.709|0.5|h|AS|VN|VVCT|3|3000|1|1|Can Tho International Airport|
FKI|Kisangani|0.482|25.338|0.35|h|AF|CD|FZIC|432|3500|1|1|Bangoka International Airport|
KIS|Kisumu|-0.086|34.729|0.5|h|AF|KE|HKKI|1138|3298|1|1|Kisumu International Airport|
OTZ|Kotzebue|66.885|-162.599|0.5|a|AM|US|PAOT|4|1920|2|1|Ralph Wien Memorial Airport|
HSG|Saga|33.15|130.302|0.35|a|AS|JP|RJFS|2|2000|1|1|Kyushu Saga International Airport|
YZV|Sept-Îles|50.223|-66.266|0.7|a|AM|CA|CYZV|55|1997|2|1|Sept-Îles Airport|
BOY|Bobo Dioulasso|11.16|-4.331|0.35|h|AF|BF|DFOO|461|3299|1|1|Bobo Dioulasso Airport|
ABB|Asaba|6.204|6.665|0.5|h|AF|NG|DNAS|93|3400|1|1|Asaba International Airport|
KSF|Cassel|51.418|9.392|0.35|a|EU|DE|EDVK|250|2499|1|1|Kassel Airport|
KTT|Kittilä|67.701|24.847|0.9|a|EU|FI|EFKT|196|2499|1|1|Kittilä International Airport|
RVN|Rovaniemi|66.563|25.83|1|a|EU|FI|EFRO|196|3001|1|1|Rovaniemi Airport|
LPI|Linköping|58.405|15.684|0.35|a|EU|SE|ESSL|52|2134|1|1|Linköping City Airport|
KIM|Kimberley|-28.805|24.765|0.35|a|AF|ZA|FAKM|1204|3000|2|1|Kimberley Airport|
FRW|Francistown|-21.159|27.469|0.35|h|AF|BW|FBPM|1001|3000|2|1|Phillip Gaonwe Matante International Airport|
BSG|Bata|1.905|9.806|0.35|h|AF|GQ|FGBT|4|3310|1|1|Bata International Airport|
GOU|Garoua|9.335|13.372|0.25|h|AF|CM|FKKR|242|3362|1|1|Garoua International Airport|
OZZ|Ouarzazate|30.939|-6.909|0.5|a|AF|MA|GMMZ|1153|2999|1|1|Ouarzazate International Airport|
CAK|Akron|40.916|-81.442|0.9|a|AM|US|KCAK|374|2500|2|1|Akron Canton Regional Airport|
PDV|Plovdiv|42.068|24.851|0.5|a|EU|BG|LBPD|182|2499|1|1|Plovdiv International Airport|
DEB|Debrecen|47.489|21.616|0.5|a|EU|HU|LHDC|109|2498|1|1|Debrecen International Airport|
PED|Pardubice|50.015|15.74|0.35|a|EU|CZ|LKPD|226|2500|1|1|Pardubice Airport|
CRA|Craiova|44.318|23.889|0.7|a|EU|RO|LRCV|191|2500|1|1|Craiova International Airport|
OMR|Oradea|47.025|21.902|0.5|a|EU|RO|LROD|142|2519|1|1|Oradea International Airport|
NAV|Nevşehir|38.772|34.535|0.35|a|AS|TR|LTAZ|945|2999|1|1|Nevşehir Kapadokya Airport|
ULH|Al-Ula|26.484|38.117|0.5|a|AS|SA|OEAO|625|3050|1|1|Al-Ula International Airport|
AQI|Qaisumah|28.336|46.127|0.35|a|AS|SA|OEPA|358|3050|1|1|Qaisumah–Hafar Al-Batin International Airport|
AJF|Al-Jawf|29.783|40.101|0.5|a|AS|SA|OESK|689|3660|1|1|Al-Jawf International Airport|
XBJ|Birjand|32.897|59.281|0.35|a|AS|IR|OIMB|1509|2902|2|1|Birjand International Airport|
AQJ|Aqaba|29.612|35.018|0.5|a|AS|JO|OJAQ|53|3003|1|1|King Hussein International Airport|
AAN|Al Ain|24.262|55.609|0.35|a|AS|AE|OMAL|265|3999|1|1|Al Ain International Airport|
LYP|Faisalabad|31.365|72.995|0.5|a|AS|PK|OPFA|180|2841|2|1|Faisalabad International Airport|
KTN|Ketchikan|55.356|-131.714|0.5|a|AM|US|PAKT|27|2286|1|1|Ketchikan International Airport|
ROP|Rota Island|14.173|145.241|0.35|h|OC|MP|PGRO|185|2133|1|1|Rota International Airport|
TKK|Chuuk|7.462|151.843|0.35|h|OC|FM|PTKK|3|1830|1|1|Chuuk International Airport|
KSA|Okat|5.357|162.958|0.35|h|OC|FM|PTSA|3|1752|1|1|Kosrae International Airport|
YAP|Yap Island|9.499|138.083|0.35|h|OC|FM|PTYA|28|1828|1|1|Yap International Airport|
TKS|Tokushima|34.133|134.608|0.5|a|AS|JP|RJOS|8|2499|1|1|Tokushima Awaodori Airport / JMSDF Tokushima Air Base|
LAO|Laoag City|18.175|120.531|0.35|h|AS|PH|RPLI|8|2779|1|1|Laoag International Airport|
TUC|San Miguel de Tucumán|-26.837|-65.104|0.5|h|AM|AR|SANT|455|3500|1|1|Teniente Benjamín Matienzo International Airport|
JUJ|San Salvador de Jujuy|-24.393|-65.098|0.5|h|AM|AR|SASJ|920|2955|1|1|Gobernador Horacio Guzman International Airport|
IPC|Île de Pâques|-27.165|-109.421|0.35|h|AM|CL|SCIP|69|3300|1|1|Mataveri International Airport|
KOV|Kokshetau|53.329|69.595|0.35|a|AS|KZ|UACK|274|2848|1|1|Kokshetau International Airport|
PPK|Petropavl|54.776|69.187|0.35|a|AS|KZ|UACP|138|2801|1|1|Petropavl International Airport|
DZN|Zhezkazgan|47.709|67.738|0.35|a|AS|KZ|UAKD|381|2599|1|1|Zhezkazgan National Airport|
MQF|Magnitogorsk|53.392|58.755|0.5|a|AS|RU|USCM|436|3250|1|1|Magnitogorsk International Airport|
SKX|Saransk|54.125|45.212|0.5|a|EU|RU|UWPS|206|2799|1|1|Saransk International Airport|
TIR|Tirupati|13.632|79.54|0.5|h|AS|IN|VOTP|107|3810|1|1|Tirupati International Airport|
HAQ|Hanimaadhoo|6.743|73.167|0.35|h|AS|MV|VRMH|1|2464|1|1|Hanimaadhoo International Airport|
UTP|Pattaya U-Tapao|12.68|101.005|0.35|h|AS|TH|VTBU|13|3505|1|1|U-Tapao–Rayong–Pattaya International Airport|
NYT|Naypyitaw|19.624|96.201|0.5|h|AS|MM|VYNT|92|3657|1|1|Nay Pyi Taw International Airport|
IPH|Ipoh|4.567|101.092|0.35|h|AS|MY|WMKI|40|1919|1|1|Sultan Azlan Shah Airport|
DJG|Djanet|24.285|9.464|0.5|a|AF|DZ|DAAJ|968|3000|2|1|Tiska Djanet Airport|
IVL|Ivalo|68.607|27.405|0.7|a|EU|FI|EFIV|147|2499|1|1|Ivalo Airport|
XRY|Jerez de la Frontera|36.745|-6.06|0.9|a|EU|ES|LEJR|28|2300|1|1|Jerez Airport|
MIG|Mianyang|31.428|104.741|1|a|AS|CN|ZUMY|2400|2399|1|0|Mianyang Nanjiao Airport|
AEY|Akureyri|65.657|-18.072|0.5|a|EU|IS|BIAR|2|2699|1|1|Akureyri International Airport|
CFK|Chlef|36.217|1.341|0.35|a|AF|DZ|DAOI|141|2680|2|1|Chlef Aboubakr Belkaid International Airport|
ILR|Ilorin|8.44|4.494|0.35|h|AF|NG|DNIL|343|3099|1|1|General Tunde Idiagbon International Airport|
KAD|Kaduna|10.696|7.32|0.35|h|AF|NG|DNKA|632|3000|1|1|Kaduna International Airport|
SKO|Sokoto|12.916|5.208|0.35|h|AF|NG|DNSO|308|3000|1|1|Sadiq Abubakar III International Airport|
OST|Oostende|51.2|2.875|0.7|a|EU|BE|EBOS|4|3200|1|1|Ostend-Bruges International Airport|
KUO|Kuopio|63.007|27.798|0.35|a|EU|FI|EFKU|98|2799|1|1|Kuopio Airport|
BHD|George Best Belfast City|54.618|-5.872|0.9|a|EU|GB|EGAC|5|1829|1|1|George Best Belfast City Airport|
PTG|Polokwane|-23.845|29.459|0.35|h|AF|ZA|FAPP|1242|2560|2|1|Polokwane International Airport|
MFU|Mfuwe|-13.259|31.937|0.35|h|AF|ZM|FLMF|565|2239|1|1|Mfuwe International Airport|
POG|Port Gentil|-0.712|8.754|0.35|h|AF|GA|FOOG|4|1900|1|1|Port Gentil International Airport|
MSU|Maseru|-29.456|27.554|0.35|a|AF|LS|FXMM|1630|3199|2|1|Moshoeshoe I International Airport|
TTU|Tétouan|35.594|-5.32|0.7|a|AF|MA|GMTN|3|3286|1|1|Sania Ramel Airport|
OMO|Mostar|43.282|17.846|0.5|a|EU|BA|LQMO|48|2399|1|1|Mostar International Airport|
CND|Constanța|44.362|28.488|0.35|a|EU|RO|LRCK|108|3500|1|1|Mihail Kogălniceanu International Airport|
AOE|Eskişehir|39.812|30.519|0.35|a|AS|TR|LTBY|789|2517|1|1|Hasan Polatkan Airport|
EDO|Edremit|39.553|27.01|0.5|a|AS|TR|LTFD|15|2999|1|1|Balıkesir Koca Seyit Airport|
LTO|Loreto|25.99|-111.348|0.5|a|AM|MX|MMLT|10|2200|1|1|Loreto International Airport|
PPG|Pago Pago|-14.331|-170.71|0.5|h|OC|AS|NSTU|10|3048|2|1|Pago Pago International Airport|
FJR|Fujairah|25.108|56.328|0.35|a|AS|AE|OMFJ|46|3050|1|1|Fujairah International Airport|
KDU|Skardu|35.339|75.539|0.5|a|AS|PK|OPSD|2230|3656|2|1|Skardu International Airport|
TNN|Tainan|22.95|120.206|0.5|h|AS|TW|RCNN|19|3050|2|1|Tainan International Airport / Tainan Air Base|
YNY|Yangyang|38.06|128.67|0.35|a|AS|KR|RKNY|73|2499|1|1|Yangyang International Airport|
RES|Resistencia|-27.45|-59.056|0.35|h|AM|AR|SARE|53|2770|1|1|Resistencia International Airport|
UYU|Quijarro|-20.441|-66.858|0.35|h|AM|BO|SLUY|3394|3999|1|1|Joya Andina International Airport|
CIX|Chiclayo|-6.789|-79.828|0.5|h|AM|PE|SPHI|30|2519|1|1|Capitán FAP José A. Quiñones González International Airport|
TRU|Trujillo|-8.082|-79.109|0.35|h|AM|PE|SPRU|32|3023|1|1|Capitán FAP Carlos Martínez de Pinillos International Airport|
NAJ|Nakhchivan|39.189|45.458|0.35|a|AS|AZ|UBBN|873|3299|2|1|Nakhchivan International Airport|
LWN|Gyumri|40.75|43.859|0.35|a|AS|AM|UDSG|1524|3219|1|1|Shirak International Airport|
GRV|Grozny|43.388|45.7|0.7|a|AS|RU|URMG|167|2499|1|1|Akhmat Kadyrov Grozny International Airport|
IAR|Iaroslavl|57.561|40.157|0.5|a|EU|RU|UUDL|87|3008|1|1|Golden Ring Yaroslavl International Airport|
KOS|Preah Sihanouk|10.571|103.632|0.5|h|AS|KH|VDSV|10|2499|1|1|Sihanouk International Airport|
BWA|Lumbini|27.505|83.41|0.5|a|AS|NP|VNBW|109|3000|1|1|Gautam Buddha International Airport|
BDO|Bandung|-6.901|107.576|0.5|h|AS|ID|WICC|742|2249|1|1|Husein Sastranegara International Airport|
AVV|Melbourne Avalon|-38.04|144.467|0.5|a|OC|AU|YMAV|11|3048|1|1|Melbourne Avalon International Airport|
CCK|Îles Cocos|-12.192|96.834|0.35|h|AS|CC|YPCC|3|2438|1|1|Cocos (Keeling) Islands Airport|
WSI|Western Sydney|-33.883|150.713|0.5|a|OC|AU|YSWS|80|3699|1|1|Western Sydney International (Nancy-Bird Walton) Airport|
GJL|Jijel|36.794|5.874|0.35|a|AF|DZ|DAAV|11|2399|1|1|Jijel Ferhat Abbas Airport|
BCU|Bauchi|10.483|9.744|0.35|h|AF|NG|DNBC|599|3399|1|1|Sir Abubakar Tafawa Balewa Bauchi State International Airport|
MIU|Maiduguri|11.854|13.081|0.35|h|AF|NG|DNMA|335|3001|1|1|Maiduguri International Airport|
ODE|Odense|55.475|10.327|0.25|a|EU|DK|EKOD|17|2000|2|1|Odense Hans Christian Andersen Airport|
LCJ|Łódź|51.722|19.398|0.5|a|EU|PL|EPLL|184|2499|1|1|Łódź Władysław Reymont Airport|
SCR|Sälen|61.165|12.834|0.5|a|EU|SE|ESKS|490|2499|1|1|Scandinavian Mountains Airport|
SHO|Eswatini|-26.359|31.717|0.5|h|AF|SZ|FDSK|333|3599|1|1|King Mswati III International Airport|
NBJ|Luanda|-9.051|13.499|1|h|AF|AO|FNBJ|168|3999|2|1|Dr. Antonio Agostinho Neto International Airport|
TOM|Timbuktu|16.73|-3.008|0.25|h|AF|ML|GATB|263|2110|1|1|Tombouktou Airport|
XXX|North Pole|90.0|0.0|0.25|a|AM|GL|XXXX|0|0|0|0|North Pole Santa Airport|
OZG|Zagora|30.266|-5.861|0.35|a|AF|MA|GMAZ|736|3000|1|1|Zagora Airport|
BEM|Beni Mellal|32.402|-6.316|0.35|a|AF|MA|GMMD|516|2489|1|1|Beni Mellal Airport|
AWA|Hawassa|7.101|38.396|0.35|h|AF|ET|HALA|1661|3000|1|1|Hawassa International Airport|
DBB|El Alamein|30.924|28.462|0.5|a|AF|EG|HEAL|47|3498|1|1|El Alamein International Airport|
AAC|El Arish|31.055|33.828|0.25|a|AS|EG|HEAR|36|3019|2|1|El Arish International Airport|
MUH|Marsa Matruh|31.324|27.222|0.5|a|AF|EG|HEMM|23|3000|2|1|Mersa Matruh International Airport|
PSD|Port Said|31.279|32.241|0.25|a|AF|EG|HEPS|3|2349|1|1|Port Said International Airport|
SPX|Le Caire Sphinx|30.108|30.896|0.9|a|AF|EG|HESX|155|3649|1|1|Sphinx International Airport|
MJI|Tripoli|32.892|13.288|1|a|AF|LY|HLLM|11|3400|1|1|Mitiga International Airport|
NMI|Navi Mumbai|18.985|73.065|1|h|AS|IN|VANM|56|3699|2|1|Navi Mumbai International Airport|
DXN|Delhi Noida|28.18|77.612|0.7|a|AS|IN|VIND|196|3954|1|1|Noida International Airport|
DSY|Ta Noun|10.914|103.227|0.35|h|AS|KH|VDDS|18|3199|1|1|Dara Sakor International Airport|
ICT|Wichita|37.65|-97.429|0.7|a|AM|US|KICT|406|3140|3|1|Wichita Dwight D. Eisenhower National Airport|
LEX|Lexington|38.035|-84.607|0.9|a|AM|US|KLEX|298|2134|2|1|Blue Grass Airport|
MHT|Manchester (New Hampshire)|42.933|-71.436|0.7|a|AM|US|KMHT|81|2819|2|1|Manchester-Boston Regional Airport|
DJT|West Palm Beach|26.683|-80.096|1|a|AM|US|KDJT|6|3048|3|1|President Donald J. Trump International Airport|
SBD|San Bernardino|34.097|-117.237|0.35|a|AM|US|KSBD|353|3048|1|1|San Bernardino International Airport|
RMU|Murcie|37.803|-1.125|0.9|a|EU|ES|LEMI|196|2999|1|1|Region of Murcia International Airport|
CLY|Calvi|42.53|8.793|0.7|a|EU|FR|LFKC|64|2310|1|1|Calvi Sainte Catherine Airport|
PEV|Pécs|45.989|18.242|0.25|a|EU|HU|LHPP|198|1500|1|1|Pécs-Pogány International Airport|
JCL|České Budějovice|48.948|14.428|0.25|a|EU|CZ|LKCS|432|2499|1|1|České Budějovice South Bohemian Airport|
ETM|Eilat|29.727|35.014|0.35|a|AS|IL|LLER|88|3599|1|0|Ramon International Airport|
BCM|Bacău|46.522|26.91|0.7|a|EU|RO|LRBC|185|2500|1|1|Bacău George Enescu International  Airport|
BBU|Bucharest|44.503|26.103|0.7|a|EU|RO|LRBS|91|3200|1|1|Bucharest Băneasa Aurel Vlaicu International Airport|
GHV|Brașov|45.706|25.523|0.7|a|EU|RO|LRBV|530|2820|1|1|Brașov-Ghimbav International Airport|
SCV|Suceava|47.688|26.354|0.7|a|EU|RO|LRSV|419|2459|1|1|Suceava Ștefan cel Mare International Airport|
COV|Adana|36.891|35.071|0.9|a|AS|TR|LTDB|11|3499|2|1|Çukurova International Airport|
INI|Niš|43.337|21.856|0.7|a|EU|RS|LYNI|198|2499|1|1|Niš Constantine the Great Airport|
XPL|Palmerola|14.382|-87.621|0.5|h|AM|HN|MHPR|628|2457|1|1|Palmerola International Airport|
NLU|Mexico Felipe Ángeles|19.744|-99.015|2|h|AM|MX|MMSM|2246|4500|3|1|Felipe Ángeles International Airport|
TQO|Tulum|20.172|-87.66|0.7|h|AM|MX|MMTL|20|3699|1|1|Felipe Carrillo Puerto International Airport Tulum|
VAV|Vava'u Island|-18.585|-173.962|0.35|h|OC|TO|NFTV|72|1704|1|1|Vava'u International Airport|
PHH|Pokhara|28.184|84.015|0.5|a|AS|NP|VNPR|791|2499|1|1|Pokhara International Airport|
OCS|Corisco Island|0.911|9.33|0.25|h|AF|GQ|FGCO|17|3115|1|1|Corisco International Airport|
NUM|Sharma|27.924|35.294|0.5|a|AS|SA|OENN|9|3756|1|1|Neom Bay Airport|
PYK|Karaj|35.776|50.827|0.25|a|AS|IR|OIIP|1271|3659|1|1|Payam International Airport|
ADJ|Amman Marka|31.973|35.992|0.7|a|AS|JO|OJAM|779|3275|1|1|Marka International (Amman Civil) Airport|
DQM|Duqm|19.502|57.634|0.35|h|AS|OM|OODQ|111|3999|1|1|Duqm International Airport|
RKT|Ras Al Khaimah|25.614|55.939|0.7|a|AS|AE|OMRK|31|3760|1|1|Ras Al Khaimah International Airport|
KIK|Kirkuk|35.47|44.349|0.5|a|AS|IQ|ORKK|323|2989|2|1|Kirkuk International Airport|
ALP|Aleppo|36.181|37.227|0.7|a|AS|SY|OSAP|389|2909|1|1|Aleppo International Airport|
DAM|Damascus|33.411|36.516|0.9|a|AS|SY|OSDI|616|3599|1|1|Damascus International Airport|
JNU|Juneau|58.355|-134.574|0.7|a|AM|US|PAJN|6|2699|2|1|Juneau International Airport|
SFS|Subic Bay|14.795|120.272|0.25|h|AS|PH|RPLB|20|2744|1|1|Subic Bay International Airport / Naval Air Station Cubi Point|
DRP|Legazpi|13.112|123.677|0.35|h|AS|PH|RPLK|97|2499|1|1|Bicol International Airport|
RSI|Mer Rouge|25.628|37.089|0.7|a|AS|SA|OERS|43|3699|1|1|Red Sea International Airport|
SNC|Salinas (Équateur)|-2.21|-80.985|0.25|h|AM|EC|SESA|5|2630|2|1|General Ulpiano Paez International Airport|
ENO|Encarnación|-27.228|-55.838|0.25|h|AM|PY|SGEN|201|2200|1|1|Teniente Ramon A. Ayub Gonzalez International Airport|
MNI|Montserrat|16.792|-62.193|0.35|h|AM|MS|TRPG|168|599|1|1|John A. Osborne Airport|
BSZ|Bishkek|43.061|74.478|1|a|AS|KG|UCFM|627|4200|1|1|Manas International Airport|
HSA|Turkıstan|43.311|68.55|0.5|a|AS|KZ|UAIT|290|3300|1|1|Hazrat Sultan International Airport|
BXY|Baikonur|45.622|63.211|0.25|a|AS|KZ|UAOL|97|3200|1|1|Baikonur Krayniy International Airport|
GNJ|Ganja|40.739|46.32|0.35|a|AS|AZ|UBBG|330|3300|1|1|Ganja International Airport|
IKU|Tamchy|42.586|76.701|0.35|a|AS|KG|UCFL|1654|3799|1|1|Issyk-Kul International Airport|
SUI|Sukhumi|42.858|41.128|0.7|a|AS|GE|UGSS|16|3661|1|1|Vladislav Ardzinba Sukhum International Airport|
BQT|Brest (Biélorussie)|52.108|23.897|0.35|a|EU|BY|UMBB|143|2620|1|1|Brest International Airport|
TAZ|Daşoguz|41.76|59.836|0.35|a|AS|TM|UTAT|83|3799|1|1|Dashoguz International Airport|
CRZ|Türkmenabat|38.931|63.564|0.35|a|AS|TM|UTAV|198|3799|1|1|Türkmenabat International Airport|
ZIA|Moscou Joukovski|55.553|38.15|0.9|a|EU|RU|UUBW|115|4600|1|1|Zhukovsky International Airport|
GSV|Saratov|51.713|46.171|0.7|a|EU|RU|UWSG|31|3000|1|1|Gagarin International Airport|
HSR|Rajkot|22.379|71.039|0.5|h|AS|IN|VAHS|197|3040|1|1|Rajkot International Airport|
ISK|Nashik|20.119|73.913|0.5|h|AS|IN|VAOZ|579|3000|1|1|Nashik International Airport|
SAG|Shirdi|19.689|74.374|0.35|h|AS|IN|VASD|587|2499|1|0|Shirdi International Airport|
RML|Colombo Ratmalana|6.822|79.886|0.25|h|AS|LK|VCCC|7|1832|1|1|Colombo Ratmalana International Airport|
JAF|Jaffna|9.792|80.07|0.35|h|AS|LK|VCCJ|10|1399|1|1|Jaffna International Airport|
HSS|Hisar|29.186|75.741|0.35|a|AS|IN|VIHR|213|3119|1|1|Maharaja Agrasen International Airport|
HWR|Halwara|30.749|75.63|0.25|a|AS|IN|VIHX|241|3050|1|1|Halwara International Airport|
GOX|Goa Mopa|15.744|73.861|0.9|h|AS|IN|VOGA|168|3500|1|1|Manohar International Airport|
CNN|Kannur|11.916|75.545|0.7|h|AS|IN|VOKN|101|3050|1|1|Kannur International Airport|
YIA|Yogyakarta Kulon Progo|-7.905|110.057|0.9|h|AS|ID|WAHI|7|3250|1|1|Yogyakarta International Airport|
HLP|Jakarta Halim Perdanakusuma|-6.267|106.89|0.7|h|AS|ID|WIHH|26|3000|1|1|Halim Perdanakusuma International Airport|
KNO|Medan|3.638|98.871|0.9|h|AS|ID|WIMM|7|3749|1|1|Kualanamu International Airport|
OEC|Oecussi-Ambeno|-9.198|124.338|0.25|h|AS|TL|WPOC|0|2200|1|1|Oecusse Route of the Sandalwood International Airport|
WTB|Toowoomba|-27.558|151.793|0.35|h|OC|AU|YBWW|460|2869|1|1|Toowoomba Wellcamp Airport|
BHY|Beihai|21.539|109.294|1|h|AS|CN|ZGBH|23|3200|1|1|Beihai Fucheng Airport|
EHU|Ezhou|30.341|115.039|0.35|a|AS|CN|ZHEC|26|3599|2|1|Ezhou Huahu International Airport|
XUZ|Xuzhou|34.059|117.555|1|a|AS|CN|ZSXZ|33|3519|1|1|Xuzhou Guanyin International Airport|
RKZ|Xigazê|29.351|89.299|0.5|a|AS|CN|ZURK|3782|4999|2|1|Xigaze Peace Airport / Shigatse Air Base|
BOH|Bournemouth|50.78|-1.84|1|a|EU|GB|EGHH|12|2271|1|1|Bournemouth Airport|
SDR|Santander|43.427|-3.82|0.9|a|EU|ES|LEXJ|5|2320|1|1|Seve Ballesteros-Santander Airport|
RAO|Ribeirão Preto|-21.134|-47.774|0.7|h|AM|BR|SBRP|550|2100|1|1|Leite Lopes Airport|
WIL|Nairobi Wilson|-1.322|36.815|0.7|h|AF|KE|HKNW|1687|1539|2|1|Nairobi Wilson Airport|
YFB|Iqaluit|63.756|-68.556|0.7|a|AM|CA|CYFB|34|2622|1|1|Iqaluit Airport|
GCI|Guernesey|49.435|-2.602|0.7|a|EU|GG|EGJB|102|1583|1|1|Guernsey Airport|
HSV|Huntsville|34.636|-86.774|0.7|a|AM|US|KHSV|192|3840|2|1|Huntsville International Airport|
JAN|Jackson|32.311|-90.076|0.5|a|AM|US|KJAN|105|2590|2|1|Jackson-Medgar Wiley Evers International Airport|
LEI|Almería|36.844|-2.37|0.9|a|EU|ES|LEAM|21|3200|1|1|Almería Airport|
TGU|Tegucigalpa|14.061|-87.217|0.35|h|AM|HN|MHTG|1004|1862|1|1|Toncontín Airport|
PKU|Pekanbaru|0.459|101.444|0.7|h|AS|ID|WIBB|31|2243|1|1|Sultan Syarif Kasim II International Airport / Roesmin Nurjadin AFB|
LYI|Linyi|35.053|118.412|0.9|a|AS|CN|ZSLY|54|3199|1|1|Linyi Qiyang Airport|
NTG|Nantong|32.074|120.98|1|a|AS|CN|ZSNT|5|3400|1|1|Nantong Xingdong International Airport|
YTY|Yangzhou|32.563|119.72|2|a|AS|CN|ZSYA|2|3200|1|1|Yangzhou Taizhou Airport|
CID|Cedar Rapids|41.885|-91.711|0.7|a|AM|US|KCID|265|2621|2|0|The Eastern Iowa Airport|
PGD|Punta Gorda|26.92|-81.991|1|a|AM|US|KPGD|8|2192|3|1|Punta Gorda Airport|
DOM|La Dominique|15.547|-61.301|0.7|h|AM|DM|TDPD|22|1936|1|1|Douglas-Charles Airport|
YXL|Sioux Lookout|50.114|-91.905|0.7|a|AM|CA|CYXL|383|1615|1|1|Sioux Lookout Airport|
CAE|Columbia|33.938|-81.123|0.7|a|AM|US|KCAE|72|2621|2|1|Columbia Metropolitan Airport|
MSN|Madison|43.14|-89.338|0.9|a|AM|US|KMSN|270|2745|3|1|Dane County Regional Truax Field|
CGR|Campo Grande|-20.47|-54.674|0.5|h|AM|BR|SBCG|559|2599|2|1|Campo Grande Airport|
YQR|Regina|50.432|-104.661|0.7|a|AM|CA|CYQR|577|2407|2|1|Regina International Airport|
EYW|Key West|24.556|-81.76|0.9|a|AM|US|KEYW|1|1547|1|1|Key West International Airport|
ISP|New York Islip|40.796|-73.102|0.9|a|AM|US|KISP|30|2135|3|1|Long Island MacArthur Airport|
CHA|Chattanooga|35.035|-85.204|0.7|a|AM|US|KCHA|208|2255|2|1|Chattanooga Metropolitan Airport (Lovell Field)|
FWA|Fort Wayne|40.979|-85.194|0.7|a|AM|US|KFWA|248|3651|3|1|Fort Wayne International Airport|
NUX|Novy Urengoy|66.069|76.52|0.9|a|AS|RU|USMU|64|2549|1|1|Novy Urengoy Airport|
TSV|Townsville|-19.253|146.767|0.7|h|OC|AU|YBTL|5|2438|2|1|Townsville Airport / RAAF Base Townsville|
CIH|Changzhi|36.248|113.126|0.7|a|AS|CN|ZBCZ|0|2599|1|1|Changzhi Wangcun Airport|
JDZ|Jingdezhen|29.339|117.176|0.5|a|AS|CN|ZSJD|34|2399|1|1|Jingdezhen Luojia Airport|
JZH|Jiuzhaigou|32.853|103.682|0.35|a|AS|CN|ZUJZ|3452|3200|1|1|Jiuzhai Huanglong Airport|
YWK|Wabush|52.922|-66.864|0.5|a|AM|CA|CYWK|551|1829|1|1|Wabush Airport|
MIR|Monastir|35.758|10.755|1|a|AF|TN|DTMB|3|2949|1|1|Monastir Habib Bourguiba International Airport|
YYR|Goose Bay|53.319|-60.426|0.5|a|AM|CA|CYYR|49|3366|2|1|Goose Bay Airport|
MLI|Moline|41.449|-90.507|0.7|a|AM|US|KMLI|180|3048|3|1|Quad City International Airport|
PIA|Peoria|40.664|-89.693|0.7|a|AM|US|KPIA|201|3079|2|1|General Wayne A. Downing Peoria International Airport|
ROA|Roanoke|37.325|-79.975|0.7|a|AM|US|KROA|358|2072|2|1|Roanoke–Blacksburg Regional Airport|
TLH|Tallahassee|30.401|-84.354|0.5|a|AM|US|KTLH|25|2438|2|1|Tallahassee International Airport|
UDI|Uberlândia|-18.884|-48.226|0.7|h|AM|BR|SBUL|943|1950|1|1|Ten. Cel. Aviador César Bombonato Airport|
CIF|Chifeng|42.16|118.841|0.9|a|AS|CN|ZBCF|615|1759|1|0|Chifeng Yulong Airport|
WUS|Wuyishan|27.702|118.001|0.5|a|AS|CN|ZSWY|187|2399|1|0|Nanping Wuyishan Airport|
ZYI|Zunyi|27.811|107.247|0.9|a|AS|CN|ZUZY|830|2799|1|0|Zunyi Xinzhou Airport|
POP|Puerto Plata|19.758|-70.57|0.7|h|AM|DO|MDPP|5|3080|1|1|Gregorio Luperon International Airport|
YTZ|Billy Bishop Toronto City|43.628|-79.396|0.7|a|AM|CA|CYTZ|77|1215|2|1|Billy Bishop Toronto City Airport|
SEN|Southend-on-Sea|51.571|0.694|0.9|a|EU|GB|EGMC|15|1855|1|1|London Southend Airport|
FAR|Fargo|46.921|-96.816|0.7|a|AM|US|KFAR|275|2743|3|1|Hector International Airport|
SGF|Springfield|37.245|-93.389|0.7|a|AM|US|KSGF|386|2438|2|1|Springfield Branson National Airport|
TTN|Trenton|40.277|-74.813|0.5|a|AM|US|KTTN|65|1830|2|1|Trenton Mercer Airport|
BIQ|Biarritz|43.468|-1.523|0.9|a|EU|FR|LFBZ|75|2250|1|1|Biarritz Pays Basque airport|
MHH|Marsh Harbour|26.511|-77.084|0.5|a|AM|BS|MYAM|2|1859|1|1|Leonard M. Thompson International Airport|
ISG|Ishigaki|24.396|124.245|0.7|a|AS|JP|ROIG|31|2000|1|1|New Ishigaki Airport|
STM|Santarém|-2.422|-54.793|0.5|h|AM|BR|SBSN|60|2399|1|1|Santarém - Maestro Wilson Fonseca International Airport|
KBR|Kota Baharu|6.167|102.293|0.7|h|AS|MY|WMKC|5|2399|1|1|Sultan Ismail Petra Airport|
LZH|Liuzhou|24.207|109.391|0.7|a|AS|CN|ZGZH|90|2499|1|0|Liuzhou Bailian Airport / Bailian Air Base|
HYN|Taizhou|28.562|121.429|0.9|a|AS|CN|ZSLQ|0|2499|1|0|Taizhou Luqiao Airport|
YNJ|Yanji|42.883|129.451|0.9|a|AS|CN|ZYYJ|190|2599|1|1|Yanji Chaoyangchuan Airport|
YQT|Thunder Bay|48.372|-89.324|0.7|a|AM|CA|CYQT|199|2230|2|1|Thunder Bay International Airport|
BTV|Burlington|44.472|-73.153|0.7|a|AM|US|KBTV|102|2535|2|1|Patrick Leahy Burlington International Airport|
EUG|Eugene|44.125|-123.212|0.9|a|AM|US|KEUG|114|2441|2|1|Eugene Airport|
PLM|Palembang|-2.898|104.698|0.7|h|AS|ID|WIPP|15|2499|1|1|Sultan Mahmud Badaruddin II Airport|
ABE|Allentown|40.652|-75.443|0.7|a|AM|US|KABE|120|2316|2|1|Lehigh Valley International Airport|
CHO|Charlottesville|38.139|-78.453|0.5|a|AM|US|KCHO|195|2072|1|1|Charlottesville Albemarle Airport|
FNT|Flint|42.969|-83.743|0.7|a|AM|US|KFNT|238|2393|2|1|Bishop International Airport|
FSD|Sioux Falls|43.585|-96.741|0.7|a|AM|US|KFSD|436|2743|3|1|Sioux Falls Regional Airport|
ILM|Wilmington|34.272|-77.905|0.9|a|AM|US|KILM|10|2443|2|1|Wilmington International Airport|
RNS|Rennes|48.069|-1.735|0.7|a|EU|FR|LFRN|38|2100|3|1|Rennes-Saint-Jacques Airport|
JMK|Mykonos|37.435|25.348|1|a|EU|GR|LGMK|123|1901|1|1|Mykonos Island National Airport|
AJU|Aracaju|-10.984|-37.073|0.5|h|AM|BR|SBAR|7|2200|1|1|Aracaju - Santa Maria Airport|
ISA|Mount Isa|-20.666|139.488|0.5|h|OC|AU|YBMA|342|2560|1|1|Mount Isa Airport|
CBR|Canberra|-35.307|149.195|0.7|a|OC|AU|YSCB|575|3283|2|1|Canberra Airport|
TGO|Tongliao|43.557|122.2|0.9|a|AS|CN|ZBTL|730|2300|1|1|Tongliao Airport|
XFN|Xiangyang|32.152|112.292|0.7|a|AS|CN|ZHXF|71|2599|1|1|Xiangyang Liuji Airport|
KOW|Ganzhou|25.853|114.779|0.9|a|AS|CN|ZSGZ|118|2599|1|0|Ganzhou Huangjin Airport|
LZO|Luzhou|29.03|105.468|1|a|AS|CN|ZULZ|325|2699|1|0|Luzhou Yunlong Airport|
RAB|Rabaul|-4.34|152.38|0.5|h|OC|PG|AYTK|15|1719|1|1|Tokua Airport|
YMM|Fort McMurray|56.653|-111.222|0.35|a|AM|CA|CYMM|369|2286|1|1|Fort McMurray International Airport|
ANI|Aniak|61.582|-159.543|0.7|a|AM|US|PANI|27|1889|1|1|Aniak Airport|
PAT|Patna|25.591|85.088|0.9|a|AS|IN|VEPT|52|1953|1|1|Jay Prakash Narayan Airport|
HAU|Karmøy|59.345|5.208|0.5|a|EU|NO|ENHD|26|2120|1|1|Haugesund Airport, Karmøy|
MRA|Misrata|32.325|15.061|0.5|a|AF|LY|HLMS|18|3400|1|1|Misrata International Airport|
AVL|Asheville|35.435|-82.542|0.9|a|AM|US|KAVL|660|2439|1|1|Asheville Regional Airport|
BIL|Billings|45.809|-108.541|0.7|a|AM|US|KBIL|1113|3205|3|1|Billings Logan International Airport|
BMI|Bloomington|40.477|-88.916|0.5|a|AM|US|KBMI|265|2438|2|1|Central Illinois Regional Airport at Bloomington-Normal|
GNV|Gainesville|29.69|-82.272|0.5|a|AM|US|KGNV|46|2287|2|1|Gainesville Regional Airport|
LCG|La Corogne|43.302|-8.377|0.5|a|EU|ES|LECO|99|2187|1|1|A Coruña Airport|
BRN|Bern|46.913|7.499|0.5|a|EU|CH|LSZB|509|1730|5|1|Bern Airport|
NMA|Namangan|40.985|71.558|0.7|a|AS|UZ|UZFN|474|3275|1|1|Namangan International Airport|
IXJ|Jammu|32.689|74.838|0.7|a|AS|IN|VIJU|304|2042|1|1|Jammu Airport|
ASP|Alice Springs|-23.807|133.903|0.5|h|OC|AU|YBAS|545|2438|2|1|Alice Springs Airport|
UYN|Yulin|38.36|109.591|1|a|AS|CN|ZLYL|1186|2799|1|1|Yulin Yuyang Airport|
WXN|Wanzhou|30.802|108.433|0.7|a|AS|CN|ZUWX|0|2399|1|0|Wanzhou Wuqiao Airport|
LDB|Londrina|-23.334|-51.128|0.5|h|AM|BR|SBLO|569|2100|1|1|Governor José Richa Airport|
HGU|Mount Hagen|-5.828|144.299|0.5|h|OC|PG|AYMH|1642|2189|2|1|Mount Hagen Kagamuga Airport|
SPR|San Pedro (Belize)|17.914|-87.971|0.5|h|AM|BZ|MZSP|1|0|0|0|John Greif II Airport|
KOI|Kirkwall|58.958|-2.905|0.5|a|EU|GB|EGPA|15|1429|2|1|Kirkwall Airport|
SBN|South Bend|41.708|-86.317|0.9|a|AM|US|KSBN|244|2563|3|1|South Bend International Airport|
VGO|Vigo|42.232|-8.627|0.5|a|EU|ES|LEVX|261|2399|1|1|Vigo Airport|
EGC|Bergerac|44.825|0.519|0.7|a|EU|FR|LFBE|52|2204|2|1|Bergerac Dordogne-Périgord airport|
LIG|Limoges|45.863|1.179|0.7|a|EU|FR|LFBL|396|2499|2|1|Limoges Airport|
PVK|Preveza|38.925|20.765|1|a|EU|GR|LGPZ|3|2870|1|1|Aktion National Airport|
TER|Terceira|38.762|-27.091|0.7|a|EU|PT|LPLA|55|3313|1|1|Lajes Airport|
TIV|Tivat|42.405|18.723|1|a|EU|ME|LYTV|6|2501|1|1|Tivat Airport|
SON|Espiritu Santo|-15.505|167.22|0.5|h|OC|VU|NVSS|56|1988|1|1|Santo Pekoa International Airport|
MAB|Marabá|-5.369|-49.138|0.35|h|AM|BR|SBMA|109|2000|1|1|João Correa da Rocha Airport|
THE|Teresina|-5.06|-42.824|0.5|h|AM|BR|SBTE|67|2200|1|1|Senador Petrônio Portela Airport|
EOH|Medellín Olaya Herrera|6.22|-75.591|0.9|h|AM|CO|SKMD|1508|2499|1|1|Enrique Olaya Herrera Airport|
RPR|Raipur|21.18|81.739|0.7|h|AS|IN|VERP|317|1954|1|1|Swami Vivekananda Airport|
NZH|Manzhouli|49.567|117.33|0.5|a|AS|CN|ZBMZ|680|2799|1|1|Manzhouli Xijiao Airport|
FUG|Fuyang|32.882|115.734|0.7|a|AS|CN|ZSFY|32|2399|1|1|Fuyang Xiguan Airport|
INV|Inverness|57.542|-4.048|0.7|a|EU|GB|EGPE|9|1887|2|1|Inverness Airport|
CRW|Charleston Yeager|38.373|-81.593|0.5|a|AM|US|KCRW|299|2046|1|1|Yeager Airport|
VPS|Valparaiso|30.481|-86.516|1|a|AM|US|KVPS|27|3658|2|1|Destin-Fort Walton Beach Airport|
SBH|Saint-Barthélemy|17.904|-62.843|0.5|h|AM|BL|TFFJ|15|645|1|1|St. Jean Airport|
SLU|Sainte-Lucie Castries|14.02|-60.993|0.7|h|AM|LC|TLPC|7|1748|1|1|George F. L. Charles Airport|
IXR|Ranchi|23.314|85.322|0.7|h|AS|IN|VERC|655|2699|1|1|Birsa Munda Airport|
KOE|Kupang|-10.172|123.671|0.7|h|AS|ID|WATT|102|2499|2|1|El Tari Airport|
YQM|Moncton|46.113|-64.677|0.7|a|AM|CA|CYQM|71|3048|2|1|Greater Moncton Roméo LeBlanc International Airport|
YXS|Prince George|53.884|-122.667|0.5|a|AM|CA|CYXS|691|3489|3|1|Prince George (International) Airport|
SFA|Sfax|34.718|10.691|0.35|a|AF|TN|DTTX|26|3000|1|1|Sfax Thyna International Airport|
NWI|Norwich|52.676|1.283|0.5|a|EU|GB|EGSH|36|1841|1|1|Norwich Airport|
ALF|Alta|69.976|23.372|0.5|a|EU|NO|ENAT|3|2183|1|1|Alta Airport|
HAH|Moroni|-11.534|43.272|0.5|h|AF|KM|FMCH|28|2899|1|1|Prince Said Ibrahim International Airport|
ACY|Atlantic City|39.456|-74.578|0.7|a|AM|US|KACY|23|3048|2|1|Atlantic City International Airport|
BLI|Bellingham|48.793|-122.538|0.35|a|AM|US|KBLI|52|2042|1|1|Bellingham International Airport|
MRY|Monterey|36.587|-121.844|0.5|a|AM|US|KMRY|78|2186|2|1|Monterey Regional Airport|
LRH|La Rochelle|46.179|-1.195|0.7|a|EU|FR|LFBH|23|2254|1|1|La Rochelle Île de Ré Airport|
CCF|Carcassonne|43.216|2.306|0.5|a|EU|FR|LFMK|132|2050|2|1|Carcassonne Salvaza Airport|
KLX|Kalamata|37.068|22.025|0.9|a|EU|GR|LGKL|8|3000|2|1|Kalamata Airport|
MJT|Mytilene|39.057|26.599|0.7|a|EU|GR|LGMT|18|2406|1|1|Mytilene International Airport|
AOI|Ancône|43.616|13.362|0.7|a|EU|IT|LIPY|15|2962|1|1|Marche Airport|
TZX|Trabzon|40.995|39.79|1|a|AS|TR|LTCG|32|2639|1|1|Trabzon International Airport|
LAP|La Paz (Mexique)|24.072|-110.363|0.7|a|AM|MX|MMLP|21|2499|1|1|Manuel Márquez de León International Airport|
TRC|Torreón|25.562|-103.405|0.5|a|AM|MX|MMTC|1124|2755|2|1|Francisco Sarabia Tinoco International Airport|
RAS|Rasht|37.323|49.618|0.5|a|AS|IR|OIGG|-12|2917|1|1|Sardar-e-Jangal Airport|
ISU|Sulaymaniyah|35.56|45.315|0.5|a|AS|IQ|ORSJ|760|3499|1|1|Jalal Talabani International Airport|
UNK|Unalakleet|63.888|-160.799|0.5|a|AM|US|PAUN|8|1798|2|1|Unalakleet Airport|
SPN|Saipan|15.119|145.729|0.5|h|OC|MP|PGSN|66|2651|2|1|Saipan International Airport|
MGF|Maringá|-23.476|-52.016|0.5|h|AM|BR|SBMG|549|2372|1|1|Regional de Maringá - Sílvio Name Júnior Airport|
JNG|Jining|35.647|116.743|0.9|a|AS|CN|ZSJG|52|2799|1|1|Jining Da'an Airport|
YBP|Yibin|28.858|104.526|0.9|a|AS|CN|ZUYB|420|2599|1|0|Yibin Wuliangye Airport|
HMI|Hami|42.841|93.669|0.9|a|AS|CN|ZWHM|824|2399|1|1|Hami Airport|
KRL|Korla|41.615|86.141|1|a|AS|CN|ZWKL|927|2780|1|0|Korla Licheng Airport|
JMU|Jiamusi|46.843|130.464|0.7|a|AS|CN|ZYJM|80|2499|1|1|Jiamusi Songjiang International Airport|
MDG|Mudanjiang|44.525|129.569|0.25|a|AS|CN|ZYMD|269|2599|1|1|Mudanjiang Hailang International Airport|
YVP|Kuujjuaq|58.096|-68.427|0.5|a|AM|CA|CYVP|39|1828|2|1|Kuujjuaq Airport|
AMA|Amarillo|35.218|-101.706|0.5|a|AM|US|KAMA|1099|4115|2|1|Rick Husband Amarillo International Airport|
AVP|Wilkes-Barre|41.337|-75.724|0.5|a|AM|US|KAVP|293|2286|2|1|Wilkes-Barre/Scranton International Airport|
LBB|Lubbock|33.664|-101.823|0.5|a|AM|US|KLBB|1000|3505|3|1|Lubbock Preston Smith International Airport|
JUV|Upernavik|72.79|-56.131|0.5|a|AM|GL|BGUK|126|798|1|1|Upernavik Airport|
JGS|Ji'an|26.857|114.737|0.5|a|AS|CN|ZSGS|86|2599|1|1|Jinggangshan Airport|
SCN|Saarbrücken|49.215|7.11|0.5|a|EU|DE|EDDR|322|2000|1|1|Saarbrücken Airport|
ATW|Appleton|44.259|-88.519|0.7|a|AM|US|KATW|280|2439|2|1|Appleton International Airport|
EVV|Evansville|38.037|-87.532|0.5|a|AM|US|KEVV|127|2444|3|1|Evansville Regional Airport|
GPT|Gulfport|30.406|-89.07|0.5|a|AM|US|KGPT|9|2743|2|1|Gulfport Biloxi International Airport|
MFR|Medford|42.374|-122.873|0.5|a|AM|US|KMFR|407|2682|1|1|Rogue Valley International-Medford Airport|
MOB|Mobile|30.691|-88.243|0.5|a|AM|US|KMOB|67|2591|2|1|Mobile Regional Airport|
PHF|Newport News|37.132|-76.493|0.35|a|AM|US|KPHF|13|2439|2|1|Newport News Williamsburg International Airport|
GRX|Granada|37.189|-3.777|0.7|a|EU|ES|LEGR|567|2899|1|1|F.G.L. Airport Granada-Jaén Airport|
BZR|Béziers|43.324|3.354|0.5|a|EU|FR|LFMU|17|2000|1|1|Béziers Vias airport|
SMI|Samos Island|37.69|26.912|0.7|a|EU|GR|LGSM|6|2043|1|1|Samos Airport|
HTY|Antakya|36.361|36.286|0.5|a|AS|TR|LTDA|82|2081|1|1|Hatay Airport|
PAC|Panama Albrook|8.973|-79.556|0.35|h|AM|PA|MPMG|9|1800|1|1|Marcos A. Gelabert International Airport|
GGT|Moss Town|23.563|-75.878|0.5|h|AM|BS|MYEF|3|2149|1|1|Exuma International Airport|
OIT|Oita|33.479|131.737|0.5|a|AS|JP|RJFO|6|2999|1|1|Oita Airport|
TOY|Toyama|36.648|137.187|0.35|a|AS|JP|RJNT|29|2000|1|1|Toyama Kitokito Airport|
IOS|Ilhéus|-14.816|-39.033|0.5|h|AM|BR|SBIL|5|1577|1|1|Bahia - Jorge Amado Airport|
STX|Sainte-Croix|17.701|-64.803|0.5|h|AM|VI|TISX|23|3048|1|1|Henry E. Rohlsen Airport|
ARH|Archangelsk|64.6|40.717|0.5|a|EU|RU|ULAA|19|2499|1|1|Talagi Airport|
SCW|Syktyvkar|61.647|50.845|0.5|a|EU|RU|UUYY|104|2500|1|1|Syktyvkar Airport|
SBW|Sibu|2.262|111.985|0.5|h|AS|MY|WBGS|37|2754|1|1|Sibu Airport|
DAX|Dazhou|31.13|107.43|0.25|a|AS|CN|ZUDX|0|2000|1|0|Dachuan Airport|
TZA|Belize City Municipal|17.517|-88.196|0.5|h|AM|BZ|MZBE|2|0|0|0|Sir Barry Bowen Municipal Airport|
LGG|Liège|50.639|5.444|0.35|a|EU|BE|EBLG|201|3689|2|1|Liège Airport|
MAF|Midland|31.942|-102.202|0.5|a|AM|US|KMAF|875|2895|4|1|Midland International Air and Space Port|
GEA|Nouméa Magenta|-22.258|166.473|0.25|h|OC|NC|NWWM|3|1249|1|1|Nouméa Magenta Airport|
ADQ|Kodiak|57.75|-152.494|0.5|a|AM|US|PADQ|24|2296|3|1|Kodiak Airport|
NEV|Nevis|17.206|-62.59|0.5|h|AM|KN|TKPN|4|1217|1|1|Vance W. Amory International Airport|
MJZ|Mirny|62.535|114.039|0.5|a|AS|RU|UERR|352|2800|1|1|Mirny Airport|
MAG|Madang|-5.207|145.789|0.5|h|OC|PG|AYMD|6|1577|1|1|Madang Airport|
SFJ|Kangerlussuaq|67.01|-50.715|0.5|a|AM|GL|BGSF|50|2809|1|1|Kangerlussuaq International Airport|
YEV|Inuvik|68.304|-133.483|0.5|a|AM|CA|CYEV|68|1828|1|1|Inuvik Mike Zubko Airport|
YRL|Red Lake|51.067|-93.793|0.5|a|AM|CA|CYRL|386|1524|1|1|Red Lake Airport|
YYQ|Churchill|58.739|-94.065|0.35|a|AM|CA|CYYQ|29|2804|2|1|Churchill Airport|
YYY|Mont-Joli|48.609|-68.208|0.35|a|AM|CA|CYYY|52|1828|2|1|Mont Joli Airport|
QSF|Sétif|36.178|5.33|0.5|a|AF|DZ|DAAS|1024|2894|1|1|Ain Arnat Airport|
GWT|Sylt|54.913|8.34|0.5|a|EU|DE|EDXW|16|2119|2|1|Westerland Sylt Airport|
HFT|Hammerfest|70.68|23.669|0.5|a|EU|NO|ENHF|81|932|1|1|Hammerfest Airport|
POL|Pemba (Mozambique)|-12.993|40.525|0.35|h|AF|MZ|FQPB|101|1799|1|1|Pemba Airport|
SPC|Sta Cruz de la Palma|28.626|-17.756|0.9|a|AF|ES|GCLA|33|2200|1|1|La Palma Airport|
BGR|Bangor|44.806|-68.827|0.7|a|AM|US|KBGR|59|3486|1|1|Bangor International Airport|
BTR|Baton Rouge|30.533|-91.15|0.7|a|AM|US|KBTR|21|2286|2|1|Baton Rouge Metropolitan Airport|
BZN|Bozeman|45.779|-111.154|1|a|AM|US|KBZN|1363|2741|4|1|Bozeman Yellowstone International Airport|
FAY|Fayetteville (Caroline du Nord)|34.991|-78.88|0.35|a|AM|US|KFAY|58|2349|2|1|Fayetteville Regional Airport - Grannis Field|
GJT|Grand Junction|39.127|-108.529|0.5|a|AM|US|KGJT|1481|2846|2|1|Grand Junction Regional Airport|
GRB|Green Bay|44.483|-88.131|0.5|a|AM|US|KGRB|212|2651|2|1|Austin Straubel International Airport|
LAN|Lansing|42.778|-84.586|0.5|a|AM|US|KLAN|262|2592|3|1|Capital Region International Airport|
PIR|Pierre|44.383|-100.286|0.35|a|AM|US|KPIR|532|2103|2|1|Pierre Regional Airport|
PSC|Pasco|46.265|-119.119|0.7|a|AM|US|KPSC|125|2349|3|1|Tri Cities Airport|
RAP|Rapid City|44.045|-103.057|0.5|a|AM|US|KRAP|977|2652|2|1|Rapid City Regional Airport|
RDM|Redmond|44.254|-121.15|0.7|a|AM|US|KRDM|939|2145|2|1|Roberts Field|
SBA|Santa Barbara|34.426|-119.84|0.7|a|AM|US|KSBA|4|1840|3|1|Santa Barbara Municipal Airport|
SHV|Shreveport|32.445|-93.827|0.5|a|AM|US|KSHV|79|2544|2|1|Shreveport Regional Airport|
CIY|Comiso|36.996|14.609|0.7|a|EU|IT|LICB|230|2459|1|1|Comiso Airport|
REX|Reynosa|26.009|-98.228|0.5|a|AM|MX|MMRX|42|1902|1|1|General Lucio Blanco International Airport|
SLP|San Luis Potosí|22.262|-100.936|0.7|h|AM|MX|MMSP|1839|3007|2|1|Ponciano Arriaga International Airport|
TGZ|Tuxtla Gutiérrez|16.562|-93.026|0.7|h|AM|MX|MMTG|457|2499|1|1|Angel Albino Corzo International Airport|
ELH|North Eleuthera|25.476|-76.681|0.5|a|AM|BS|MYEH|4|1834|1|1|North Eleuthera Airport|
YGJ|Yonago|35.492|133.236|0.35|a|AS|JP|RJOH|6|2499|1|1|Yonago Kitaro Airport / JASDF Miho Air Base|
AXT|Akita|39.616|140.219|0.5|a|AS|JP|RJSK|95|2499|1|1|Akita Airport|
SJP|São José do Rio Preto|-20.817|-49.407|0.7|h|AM|BR|SBSR|544|1640|1|1|Prof. Eribelto Manoel Reino State Airport|
VVC|Villavicencio|4.168|-73.614|0.5|h|AM|CO|SKVV|425|1711|1|1|Vanguardia Airport|
TJA|Tarija|-21.556|-64.701|0.35|h|AM|BO|SLTJ|1853|3050|1|1|Capitan Oriel Lea Plaza Airport|
TDD|Trinidad (Bolivie)|-14.819|-64.918|0.35|h|AM|BO|SLTR|155|2399|1|1|Teniente Av. Jorge Henrich Arauz Airport|
SLY|Salekhard|66.591|66.611|0.7|a|AS|RU|USDD|66|2717|1|1|Salekhard Airport|
HMA|Khanty-Mansiysk|61.029|69.086|0.7|a|AS|RU|USHH|23|2798|1|1|Khanty Mansiysk Airport|
NYM|Nadym|65.481|72.699|0.5|a|AS|RU|USMM|15|2548|1|1|Nadym Airport|
VOZ|Voronezh|51.814|39.231|0.25|a|EU|RU|UUOO|157|2300|1|1|Voronezh International Airport|
IXA|Agartala|23.887|91.24|0.5|h|AS|IN|VEAT|14|2286|1|1|Agartala - Maharaja Bir Bikram Airport|
IXM|Madurai|9.835|78.093|0.7|h|AS|IN|VOMD|140|1825|1|1|Madurai Airport|
HEH|Heho|20.747|96.792|0.5|h|AS|MM|VYHH|1176|2590|1|1|Heho Airport|
TTE|Ternate|0.831|127.382|0.7|h|AS|ID|WAEE|15|1790|1|1|Sultan Babullah Airport|
SOQ|Sorong|-0.894|131.287|0.7|h|AS|ID|WASS|3|1850|1|1|Domine Eduard Osok Airport|
LST|Launceston|-41.545|147.211|0.7|a|OC|AU|YMLT|171|1980|3|1|Launceston Airport|
KNX|Kununurra|-15.778|128.708|0.5|h|OC|AU|YPKU|44|1828|1|1|East Kimberley Regional (Kununurra) Airport|
WUA|Wuhai|39.793|106.799|0.7|a|AS|CN|ZBUH|1113|2599|1|1|Wuhai Airport|
CGD|Changde|28.919|111.64|0.7|a|AS|CN|ZGCD|39|2549|1|0|Changde Taohuayuan Airport|
NNY|Nanyang|32.983|112.617|0.7|a|AS|CN|ZHNY|256|2799|1|0|Nanyang Jiangying Airport|
BFJ|Bijie|27.267|105.472|0.5|a|AS|CN|ZUBJ|1448|2599|1|1|Bijie Feixiong Airport|
GYS|Guangyuan|32.39|105.695|0.7|a|AS|CN|ZUGU|0|2499|1|0|Guangyuan Panlong Airport|
YDF|Deer Lake|49.208|-57.396|0.5|a|AM|CA|CYDF|22|2439|1|1|Deer Lake Airport|
KSU|Kvernberget|63.112|7.825|0.35|a|EU|NO|ENKB|62|2389|1|1|Kristiansund Airport, Kvernberget|
VXO|Växjö|56.929|14.728|0.5|a|EU|SE|ESMX|186|2103|1|1|Växjö Kronoberg Airport|
BBO|Berbera|10.385|44.937|0.25|h|AF|SO|HCMI|9|4139|1|1|Berbera Airport|
ASM|Asmara|15.292|38.911|0.5|h|AF|ER|HHAS|2335|2999|2|1|Asmara International Airport|
HRL|Harlingen|26.229|-97.654|0.5|a|AM|US|KHRL|11|2865|3|1|Valley International Airport|
LCE|La Ceiba|15.742|-86.853|0.5|h|AM|HN|MHLC|12|3009|1|1|Golosón International Airport|
REN|Orenburg|51.793|55.457|0.7|a|AS|RU|UWOO|118|2503|1|1|Orenburg Central Airport|
PLW|Palu|-0.916|119.909|0.7|h|AS|ID|WAFF|87|2066|1|1|Mutiara - SIS Al-Jufrie Airport|
DGA|Dangriga|16.983|-88.231|0.5|h|AM|BZ|MZPB|3|0|0|0|Dangriga Airport|
YEK|Arviat|61.094|-94.071|0.35|a|AM|CA|CYEK|10|1219|1|0|Arviat Airport|
YGW|Kuujjuarapik|55.282|-77.765|0.5|a|AM|CA|CYGW|10|1539|1|0|Kuujjuarapik Airport|
YQQ|Comox|49.711|-124.887|0.5|a|AM|CA|CYQQ|26|3048|2|1|Comox Valley International Airport / CFB Comox|
YVO|Val-d'Or|48.053|-77.783|0.5|a|AM|CA|CYVO|337|3048|1|1|Val-d'Or Airport|
MOL|Molde|62.745|7.263|0.35|a|EU|NO|ENML|3|2109|1|1|Molde Airport, Årø|
VDS|Vadsø|70.065|29.845|0.5|a|EU|NO|ENVD|39|999|1|1|Vadsø Airport|
JJU|Qaqortoq|60.764|-46.065|0.5|a|AM|GL|BGQO|154|1500|1|1|Qaqortoq Airport|
JUH|Chizhou|30.74|117.686|0.5|a|AS|CN|ZSJH|18|2399|1|1|Chizhou Jiuhuashan Airport|
AGS|Augusta|33.37|-81.965|0.7|a|AM|US|KAGS|44|2438|2|1|Augusta Regional At Bush Field|
ECP|Panama City Beach|30.357|-85.795|0.7|a|AM|US|KECP|21|3048|1|1|Northwest Florida Beaches International Airport|
GTF|Great Falls|47.482|-111.371|0.5|a|AM|US|KGTF|1122|3201|3|1|Great Falls International Airport|
MGM|Montgomery|32.301|-86.394|0.5|a|AM|US|KMGM|67|2749|2|1|Montgomery Regional (Dannelly Field) Airport|
MSO|Missoula|46.916|-114.091|0.7|a|AM|US|KMSO|977|2895|1|1|Missoula Montana Airport|
OAJ|Jacksonville (Caroline du Nord)|34.829|-77.612|0.35|a|AM|US|KOAJ|29|2164|1|1|Albert J Ellis Airport|
PBG|Plattsburgh|44.651|-73.468|0.5|a|AM|US|KPBG|71|3584|1|1|Plattsburgh International Airport|
TRI|Tri-Cities|36.475|-82.407|0.5|a|AM|US|KTRI|463|2438|2|1|Tri-Cities Regional TN/VA Airport|
PIS|Poitiers|46.588|0.307|0.35|a|EU|FR|LFBI|129|2350|2|1|Poitiers-Biard Airport|
DIY|Diyarbakır|37.894|40.201|0.7|a|AS|TR|LTCC|686|3549|2|1|Diyarbakır Airport|
TAM|Tampico|22.293|-97.867|0.5|h|AM|MX|MMTM|24|2549|3|1|General Francisco Javier Mina International Airport|
ZCL|Zacatecas|22.895|-102.687|0.5|h|AM|MX|MMZC|2177|3000|1|1|General Leobardo C. Ruiz International Airport|
ZLO|Manzanillo|19.145|-104.559|0.5|h|AM|MX|MMZO|9|2200|1|1|Playa de Oro International Airport|
CCC|Cayo Coco|22.461|-78.328|0.35|h|AM|CU|MUCC|4|2999|1|1|Jardines Del Rey Airport|
AZD|Yazd|31.905|54.277|0.25|a|AS|IR|OIYY|1236|4098|1|1|Shahid Sadooghi Airport|
TAI|Taiz|13.686|44.139|0.25|h|AS|YE|OYTZ|1475|3060|1|1|Taiz International Airport|
GAL|Galena|64.736|-156.937|0.35|a|AM|US|PAGA|47|1828|2|1|Edward G. Pitka Sr Airport|
AKN|King Salmon|58.678|-156.652|0.35|a|AM|US|PAKN|22|2713|3|1|King Salmon Airport|
AKJ|Asahikawa|43.671|142.447|0.5|a|AS|JP|RJEC|220|2499|1|1|Asahikawa Airport|
IMP|Imperatriz|-5.531|-47.46|0.35|h|AM|BR|SBIZ|131|1798|1|1|Prefeito Renato Moreira Airport|
PMW|Palmas|-10.291|-48.357|0.5|h|AM|BR|SBPJ|236|2499|1|1|Brigadeiro Lysias Rodrigues Airport|
LSC|La Serena-Coquimbo|-29.916|-71.2|0.7|a|AM|CL|SCSE|147|1937|1|1|La Florida Airport|
SRZ|Santa Cruz El Trompillo|-17.812|-63.172|0.25|h|AM|BO|SLET|418|2773|1|1|El Trompillo Airport|
CEE|Cherepovets|59.274|38.016|0.7|a|EU|RU|ULWC|115|2499|1|1|Cherepovets Airport|
FEG|Fergana|40.359|71.745|0.7|a|AS|UZ|UZFF|604|2862|1|1|Fergana International Airport|
NBC|Nizhnekamsk|55.565|52.092|0.7|a|AS|RU|UWKE|196|2502|1|1|Begishevo Airport|
UDR|Udaipur|24.618|73.896|0.5|a|AS|IN|VAUD|513|2281|1|1|Maharana Pratap Airport|
IXS|Silchar|24.913|92.979|0.35|a|AS|IN|VEKU|107|1826|1|1|Silchar Airport|
BMV|Buon Ma Thuot|12.668|108.12|0.5|h|AS|VN|VVBM|527|3000|1|1|Buon Ma Thuot Airport|
VII|Vinh|18.738|105.671|0.5|h|AS|VN|VVVH|7|2400|1|1|Vinh Airport|
TRK|Tarakan|3.325|117.564|0.35|h|AS|ID|WAQQ|7|2250|1|1|Juwata International Airport / Suharnoko Harbani AFB|
PKN|Pangkalanbun|-2.705|111.673|0.5|h|AS|ID|WAGI|23|1650|1|1|Iskandar Airport|
MKW|Manokwari|-0.892|134.049|0.5|h|AS|ID|WAUU|7|2000|1|1|Rendani Airport|
BTU|Bintulu|3.124|113.02|0.5|h|AS|MY|WBGB|23|2745|1|1|Bintulu Airport|
TWU|Tawau|4.313|118.122|0.5|h|AS|MY|WBKW|17|2682|1|1|Tawau Airport|
PGK|Pangkal Pinang|-2.162|106.139|0.5|h|AS|ID|WIKK|33|2250|1|1|Depati Amir Airport|
TGG|Kuala Terengganu|5.383|103.103|0.35|h|AS|MY|WMKN|6|3479|1|1|Sultan Mahmud Airport|
HTI|Hamilton Island|-20.358|148.952|0.5|h|OC|AU|YBHM|5|1704|1|1|Hamilton Island Airport|
MKY|Mackay|-21.171|149.183|0.5|h|OC|AU|YBMK|6|1980|1|1|Mackay Airport|
KTA|Karratha|-20.712|116.773|0.35|h|OC|AU|YPKA|9|2279|1|1|Karratha Airport|
HLH|Ulanhot|46.195|122.008|0.7|a|AS|CN|ZBUL|0|1800|1|0|Ulanhot Yilelite Airport|
XIL|Xilinhot|43.916|115.964|0.9|a|AS|CN|ZBXH|0|2799|1|1|Xilinhot Airport|
DLU|Dali|25.649|100.319|2|a|AS|CN|ZPDL|2149|2499|1|1|Dali Fengyi Airport|
DIG|Diqing|27.794|99.677|0.5|a|AS|CN|ZPDQ|3280|3550|1|1|Diqing Shangri-La Airport|
AQG|Anqing|30.582|117.05|0.5|a|AS|CN|ZSAQ|0|2799|1|1|Anqing Tianzhushan Airport / Anqing North Air Base|
WEF|Weifang|36.647|119.119|0.7|a|AS|CN|ZSWF|0|2599|1|1|Weifang Nanyuan Airport|
JIQ|Qianjiang|29.513|108.831|0.35|a|AS|CN|ZUQJ|632|2399|1|0|Qianjiang Wulingshan Airport|
YTH|Thompson|55.801|-97.864|0.35|a|AM|CA|CYTH|222|1767|2|1|Thompson Airport|
KKN|Kirkenes|69.726|29.891|0.5|a|EU|NO|ENKR|86|2115|1|1|Kirkenes Airport, Høybuktmoen|
AOK|Karpathos Island|35.421|27.146|0.7|a|EU|GR|LGKP|20|2399|1|1|Karpathos Airport|
PLJ|Placencia|16.537|-88.362|0.5|h|AM|BZ|MZPL|1|650|1|1|Placencia Airport|
BRW|Utqiaġvik|71.285|-156.766|0.35|a|AM|US|PABR|13|2164|1|1|Wiley Post Will Rogers Memorial Airport|
FYU|Fort Yukon|66.572|-145.25|0.35|a|AM|US|PFYU|132|1524|1|0|Fort Yukon Airport|
CJC|Calama|-22.498|-68.904|0.5|h|AM|CL|SCCF|2299|3040|1|1|El Loa Airport|
HRI|Mattala|6.284|81.124|0.35|h|AS|LK|VCRI|48|3500|1|1|Mattala Rajapaksa International Airport|
NYU|Bagan|21.179|94.93|0.35|h|AS|MM|VYBG|95|2590|1|1|Bagan Airport|
HKN|Hoskins|-5.464|150.407|0.35|h|OC|PG|AYHK|20|2025|1|1|Hoskins Airport|
WWK|Wewak|-3.584|143.669|0.5|h|OC|PG|AYWK|6|1595|1|1|Wewak International Airport|
VDC|Vitória da Conquista|-14.908|-40.915|0.35|h|AM|BR|SBVC|896|2100|1|1|Glauber de Andrade Rocha Airport|
CUK|Caye Caulker|17.735|-88.033|0.5|h|AM|BZ|MZCK|1|0|0|0|Caye Caulker Airport|
ZGS|La Romaine|50.26|-60.674|0.5|a|AM|CA|CTT5|27|1200|1|1|La Romaine Airport|
YBC|Baie-Comeau|49.133|-68.204|0.35|a|AM|CA|CYBC|22|1828|1|1|Baie-Comeau Airport|
YBK|Baker Lake|64.299|-96.078|0.35|a|AM|CA|CYBK|18|1280|1|0|Baker Lake Airport|
YBL|Campbell River|49.951|-125.271|0.35|a|AM|CA|CYBL|105|1980|1|1|Campbell River Airport|
YCB|Cambridge Bay|69.108|-105.138|0.35|a|AM|CA|CYCB|27|1524|1|0|Cambridge Bay Airport|
YCS|Chesterfield Inlet|63.347|-90.731|0.35|a|AM|CA|CYCS|10|1097|1|0|Chesterfield Inlet Airport|
YKQ|Waskaganish|51.473|-78.758|0.35|a|AM|CA|CYKQ|24|1070|1|0|Waskaganish Airport|
YNA|Natashquan|50.19|-61.789|0.35|a|AM|CA|CYNA|12|1369|1|1|Natashquan Airport|
YVQ|Norman Wells|65.282|-126.798|0.5|a|AM|CA|CYVQ|73|1828|1|1|Norman Wells Airport|
YXJ|Fort Saint John|56.238|-120.74|0.35|a|AM|CA|CYXJ|695|2105|2|1|Fort St John / North Peace Regional Airport|
YXU|London|43.033|-81.149|0.5|a|AM|CA|CYXU|278|2682|2|1|London International Airport|
HME|Hassi Messaoud|31.673|6.14|0.35|a|AF|DZ|DAUH|141|3000|1|1|Hassi Messaoud-Oued Irara Krim Belkacem Airport|
NQY|Newquay|50.441|-4.995|0.7|a|EU|GB|EGHQ|119|2744|1|1|Cornwall Airport Newquay|
KIR|Kerry|52.181|-9.524|0.5|a|EU|IE|EIKY|34|2000|1|1|Kerry Airport|
GEV|Gällivare|67.132|20.815|0.35|a|EU|SE|ESNG|313|1713|1|1|Gällivare Airport|
VPE|Ngiva|-17.044|15.684|0.35|h|AF|AO|FNGI|1087|3243|1|1|Ngjiva Pereira Airport|
WJR|Wajir|1.733|40.092|0.35|h|AF|KE|HKWJ|235|2802|1|1|Wajir Airport|
ACK|Nantucket|41.253|-70.06|0.7|a|AM|US|KACK|14|1921|2|1|Nantucket Memorial Airport|
AEX|Alexandria|31.326|-92.547|0.35|a|AM|US|KAEX|27|2850|2|1|Alexandria International Airport|
ALS|Alamosa|37.435|-105.867|0.35|a|AM|US|KALS|2298|2597|1|1|San Luis Valley Regional Airport/Bergman Field|
AZO|Kalamazoo|42.232|-85.55|0.35|a|AM|US|KAZO|266|2118|3|1|Kalamazoo/Battle Creek International Airport|
BFL|Bakersfield|35.434|-119.057|0.5|a|AM|US|KBFL|155|3306|2|1|Meadows Field|
BIS|Bismarck|46.773|-100.747|0.5|a|AM|US|KBIS|506|2680|2|1|Bismarck Municipal Airport|
CYS|Cheyenne|41.156|-104.812|0.35|a|AM|US|KCYS|1877|2825|2|1|Cheyenne Regional Jerry Olson Field|
ELM|Elmira|42.16|-76.892|0.5|a|AM|US|KELM|291|2438|3|1|Elmira Corning Regional Airport|
GRK|Fort Cavazos|31.067|-97.829|0.35|a|AM|US|KGRK|309|3047|1|1|Killeen Regional Airport / Robert Gray Army Airfield|
ILG|Wilmington (Delaware)|39.679|-75.606|0.5|a|AM|US|KILG|24|2217|3|1|Wilmington Airport|
LFT|Lafayette|30.205|-91.988|0.35|a|AM|US|KLFT|13|2438|3|1|Lafayette Regional Airport|
MFE|McAllen|26.176|-98.238|0.5|a|AM|US|KMFE|33|2170|2|1|McAllen Miller International Airport|
MLU|Monroe|32.511|-92.038|0.35|a|AM|US|KMLU|24|2287|2|1|Monroe Regional Airport|
PGA|Page|36.924|-111.448|0.35|a|AM|US|KPGA|1316|1813|2|1|Page Municipal Airport|
SAF|Santa Fe|35.617|-106.089|0.5|a|AM|US|KSAF|1935|2549|3|1|Santa Fe Municipal Airport|
SOW|Show Low|34.264|-110.007|0.35|a|AM|US|KSOW|1955|2195|2|1|Show Low Regional Airport|
STS|Santa Rosa|38.509|-122.813|0.7|a|AM|US|KSTS|39|1828|2|1|Charles M. Schulz Sonoma County Airport|
SWF|New York Stewart|41.504|-74.109|0.5|a|AM|US|KSWF|150|3601|2|1|New York Stewart International Airport|
JKH|Chios Island|38.343|26.141|0.5|a|EU|GR|LGHI|5|1510|1|1|Chios Island National Airport|
JKL|Kalymnos Island|36.963|26.941|0.35|a|EU|GR|LGKY|235|1014|1|1|Kalymnos Airport|
LRS|Leros Island|37.185|26.8|0.35|a|EU|GR|LGLE|12|1011|1|1|Leros Airport|
REG|Reggio Calabria|38.071|15.652|0.7|a|EU|IT|LICR|29|1996|2|1|Reggio Calabria Airport|
HOR|Horta|38.52|-28.716|0.5|a|EU|PT|LPHR|36|1595|1|1|Horta Airport|
EZS|Elazığ|38.598|39.283|0.7|a|AS|TR|LTCA|892|3000|1|1|Elazığ Airport|
GZP|Gazipaşa|36.299|32.297|0.7|a|AS|TR|LTFG|28|2350|1|1|Gazipaşa-Alanya Airport|
AZS|Samana|19.269|-69.737|0.5|h|AM|DO|MDCY|9|3000|1|1|Samaná El Catey International Airport|
PAZ|Poza Rica|20.603|-97.461|0.25|h|AM|MX|MMPA|151|1800|1|1|El Tajín National Airport|
BOB|Bora-Bora|-16.444|-151.751|0.5|h|OC|PF|NTTB|3|1499|1|1|Bora Bora Airport|
GIZ|Jizan|16.901|42.586|0.7|h|AS|SA|OEGN|6|3049|1|1|Jizan Regional Airport / King Abdullah bin Abdulaziz Airport|
KSH|Kermanshah|34.346|47.158|0.35|a|AS|IR|OICC|1313|3417|2|1|Shahid Ashrafi Esfahani Airport|
SRY|Sari|36.644|53.189|0.25|a|AS|IR|OINZ|11|2648|1|1|Sari Dasht-e Naz International Airport|
LRR|Lar|27.675|54.383|0.25|a|AS|IR|OISL|805|3169|1|1|Lar Airport|
ZBR|Konarak|25.443|60.382|0.5|a|AS|IR|OIZC|4|3814|2|1|Chabahar Konarak International Airport|
MCG|McGrath|62.953|-155.606|0.25|a|AM|US|PAMC|104|1809|2|1|McGrath Airport|
MMB|Memanbetsu|43.881|144.164|0.5|a|AS|JP|RJCM|41|2499|1|1|Memanbetsu Airport|
NKM|Nagoya Komaki|35.256|136.924|0.5|a|AS|JP|RJNA|16|2740|1|1|Nagoya Airport / JASDF Komaki Air Base|
LET|Leticia|-4.191|-69.942|0.5|h|AM|CO|SKLT|84|1880|1|1|Alfredo Vásquez Cobo International Airport|
PEI|Pereira|4.813|-75.74|0.7|h|AM|CO|SKPE|1346|2019|1|1|Matecaña International Airport|
UIB|Quibdó|5.691|-76.641|0.5|h|AM|CO|SKUI|62|1399|1|1|El Caraño Airport|
BRA|Barreiras|-12.079|-45.009|0.35|h|AM|BR|SNBR|747|1599|1|1|Dom Ricardo Weberberger Airport|
TPP|Tarapoto|-6.509|-76.373|0.5|h|AM|PE|SPST|265|2599|1|1|Cadete FAP Guillermo Del Castillo Paredes Airport|
VQS|Vieques|18.135|-65.494|0.35|h|AM|PR|TJVQ|15|1310|1|1|Antonio Rivera Rodriguez Airport|
AXA|Anguilla|18.205|-63.054|0.7|h|AM|AI|TQPF|39|1664|1|1|Clayton J. Lloyd International Airport|
ULK|Lensk|60.724|114.825|0.35|a|AS|RU|UERL|244|2000|1|0|Lensk Airport|
GDX|Magadan|59.911|150.72|0.7|a|AS|RU|UHMM|175|3452|1|1|Sokol Airport|
NVI|Navoi|40.118|65.173|0.35|a|AS|UZ|UZSA|347|3999|1|1|Navoi International Airport|
AJL|Aizawl|23.841|92.62|0.5|h|AS|IN|VELP|426|2499|1|1|Lengpui Airport|
DIB|Dibrugarh|27.484|95.017|0.5|a|AS|IN|VEMN|110|1828|1|1|Dibrugarh Airport|
JDH|Jodhpur|26.251|73.049|0.7|a|AS|IN|VIJO|219|2744|1|1|Jodhpur Airport|
IXL|Leh|34.136|77.547|0.5|a|AS|IN|VILH|3256|2755|1|1|Leh Kushok Bakula Rimpochee Airport|
WBB|Stebbins|63.516|-162.278|0.35|a|AM|US|WBB|4|914|1|0|Stebbins Airport|
MUR|Marudi|4.179|114.33|0.5|h|AS|MY|WBGM|31|997|1|1|Marudi Airport|
SDK|Sandakan|5.901|118.059|0.5|h|AS|MY|WBKS|14|2499|1|1|Sandakan Airport|
MZV|Mulu|4.048|114.805|0.35|h|AS|MY|WBMU|24|1499|1|1|Mulu Airport|
DJB|Jambi|-1.639|103.645|0.5|h|AS|ID|WIJJ|25|2602|1|1|Sultan Thaha Airport|
MQL|Mildura|-34.229|142.086|0.35|a|OC|AU|YMIA|51|1830|2|1|Mildura Airport|
PQQ|Port Macquarie|-31.436|152.863|0.35|a|OC|AU|YPMQ|4|1801|1|1|Port Macquarie Airport|
HDG|Handan|36.525|114.424|0.7|a|AS|CN|ZBHD|70|2599|1|0|Handan Airport|
TVS|Tangshan|39.718|118.003|0.5|a|AS|CN|ZBSN|15|2699|1|1|Tangshan Sannühe Airport|
JIC|Jinchang|38.542|102.348|0.5|a|AS|CN|ZLJC|1445|3000|1|1|Jinchang Jinchuan Airport|
IQN|Qingyang|35.803|107.599|0.7|a|AS|CN|ZLQY|0|2599|1|0|Qingyang Xifeng Airport|
LUM|Dehong|24.401|98.532|1|a|AS|CN|ZPMS|881|2200|1|1|Dehong Mangshi International Airport|
DOY|Dongying|37.501|118.79|0.7|a|AS|CN|ZSDY|5|2799|1|1|Dongying Shengli Airport|
JIU|Jiujiang|29.477|115.801|0.5|a|AS|CN|ZSJJ|0|2799|1|1|Jiujiang Lushan Airport|
JUZ|Quzhou|28.966|118.899|0.7|a|AS|CN|ZSJU|65|1900|1|0|Quzhou Airport|
YIC|Yichun|27.802|114.306|0.7|a|AS|CN|ZSYC|131|2399|1|0|Yichun Mingyueshan Airport|
NAO|Nanchong|30.798|106.164|0.9|a|AS|CN|ZUNC|349|2399|1|0|Nanchong Gaoping Airport|
ACX|Xingyi|25.083|104.961|0.9|a|AS|CN|ZUYI|1265|2300|1|0|Xingyi Wanfenglin Airport|
HTN|Hotan|37.039|79.865|1|a|AS|CN|ZWTN|1424|3200|1|1|Hotan Airport|
JXA|Jixi|45.293|131.193|0.5|a|AS|CN|ZYJX|232|2300|1|1|Jixi Xingkaihu Airport|
GUR|Gurney|-10.311|150.334|0.35|h|OC|PG|AYGN|27|1690|1|1|Gurney Airport|
YSB|Sudbury|46.625|-80.799|0.5|a|AM|CA|CYSB|348|2011|2|1|Sudbury Airport|
YTS|Timmins|48.57|-81.377|0.35|a|AM|CA|CYTS|295|1828|2|1|Timmins/Victor M. Power|
YXN|Whale Cove|62.24|-92.598|0.35|a|AM|CA|CYXN|12|1219|1|0|Whale Cove Airport|
YZS|Coral Harbour|64.193|-83.359|0.35|a|AM|CA|CYZS|64|1524|1|0|Coral Harbour Airport|
AZR|Adrar|27.838|-0.186|0.7|a|AF|DZ|DAUA|280|3000|1|1|Touat-Cheikh Sidi Mohamed Belkebir Airport|
OGX|Ouargla|31.917|5.413|0.5|a|AF|DZ|DAUU|150|3100|2|1|Ain Beida Airport|
BVE|Brive|45.04|1.486|0.35|a|EU|FR|LFSL|310|2100|1|1|Brive Souillac airport|
KSC|Košice|48.663|21.241|0.7|a|EU|SK|LZKZ|230|3100|1|1|Košice International Airport|
RGI|Rangiroa|-14.954|-147.661|0.5|h|OC|PF|NTTG|3|2100|1|1|Rangiroa Airport|
BHV|Bahawalpur|29.348|71.718|0.35|a|AS|PK|OPBW|119|2848|1|1|Bahawalpur Airport|
SKZ|Sukkur|27.722|68.792|0.5|a|AS|PK|OPSK|60|2743|1|1|Begum Nusrat Bhutto International Airport Sukkur|
SCC|Deadhorse|70.195|-148.465|0.35|a|AM|US|PASC|20|1981|1|1|Deadhorse Airport|
SKK|Shaktoolik|64.371|-161.224|0.35|a|AM|US|PFSH|7|1219|1|0|Shaktoolik Airport|
REL|Rawson|-43.211|-65.27|0.5|a|AM|AR|SAVT|43|2560|1|1|Almirante Marco Andres Zar Airport|
TKG|Bandar Lampung|-5.247|105.183|0.5|h|AS|ID|WILL|86|2770|1|1|Radin Inten II International Airport|
ENY|Yan'an|36.479|109.464|0.7|a|AS|CN|ZLYA|0|3000|1|0|Yan'an Nanniwan Airport|
AKU|Aksu|41.263|80.292|1|a|AS|CN|ZWAK|1163|2399|1|1|Aksu Hongqipo Airport|
GKA|Goronka|-6.082|145.392|0.35|h|OC|PG|AYGA|1610|1645|2|1|Goroka Airport|
PNP|Popondetta|-8.805|148.309|0.35|h|OC|PG|AYGR|95|1671|1|1|Girua Airport|
MAS|Manus Island|-2.062|147.424|0.35|h|OC|PG|AYMO|4|1870|1|1|Momote Airport|
KUS|Kulusuk|65.574|-37.124|0.35|a|AM|GL|BGKK|36|1199|1|0|Kulusuk Airport|
RKV|Reykjavík|64.129|-21.938|0.5|a|EU|IS|BIRK|15|1566|2|1|Reykjavík Domestic Airport|
YCO|Kugluktuk|67.816|-115.143|0.35|a|AM|CA|CYCO|23|1676|1|0|Kugluktuk Airport|
YGT|Igloolik|69.365|-81.816|0.35|a|AM|CA|CYGT|53|1248|1|0|Igloolik Airport|
YKA|Kamloops|50.703|-120.449|0.5|a|AM|CA|CYKA|345|2438|2|1|Kamloops John Moose Fulton Field Regional Airport|
YKL|Schefferville|54.805|-66.805|0.35|a|AM|CA|CYKL|521|1524|1|1|Schefferville Airport|
YQD|The Pas|53.971|-101.091|0.35|a|AM|CA|CYQD|270|1798|1|1|The Pas Airport|
YUY|Rouyn-Noranda|48.206|-78.836|0.5|a|AM|CA|CYUY|301|2281|1|1|Rouyn Noranda Airport|
YWL|Williams Lake|52.183|-122.054|0.35|a|AM|CA|CYWL|940|2133|1|1|Williams Lake Airport|
YXT|Terrace|54.468|-128.576|0.5|a|AM|CA|CYXT|217|2285|2|1|Northwest Regional Airport Terrace-Kitimat|
YXY|Whitehorse|60.709|-135.066|0.5|a|AM|CA|CYXY|706|2894|2|1|Whitehorse / Erik Nielsen International Airport|
HDF|Heringsdorf|53.879|14.152|0.35|a|EU|DE|EDAH|29|2304|3|1|Heringsdorf Airport|
LDY|Derry|55.043|-7.161|0.5|a|EU|GB|EGAE|7|1969|1|1|City of Derry Airport|
HUY|Humberside|53.576|-0.35|0.35|a|EU|GB|EGNJ|37|2200|2|1|Humberside Airport|
LSI|Shetland|59.879|-1.296|0.5|a|EU|GB|EGPB|6|1498|3|1|Sumburgh Airport|
SYY|Stornoway|58.216|-6.331|0.35|a|EU|GB|EGPO|8|2200|2|1|Stornoway Airport|
BNN|Brønnøy|65.461|12.217|0.35|a|EU|NO|ENBN|8|1199|1|1|Brønnøysund Airport, Brønnøy|
MEH|Mehamn|71.03|27.827|0.35|a|EU|NO|ENMH|12|879|1|1|Mehamn Airport|
HAD|Halmstad|56.691|12.82|0.35|a|EU|SE|ESMT|31|2261|2|1|Halmstad Airport|
SDL|Sundsvall|62.528|17.444|0.35|a|EU|SE|ESNN|5|2090|1|1|Sundsvall-Härnösand Airport|
RLG|Laage|53.918|12.278|0.35|a|EU|DE|ETNL|42|2499|1|1|Rostock-Laage Airport|
DIE|Antisiranana|-12.349|49.292|0.5|h|AF|MG|FMNA|114|1499|1|1|Arrachart Airport|
MLN|Melilla|35.28|-2.956|0.5|a|AF|ES|GEML|48|1432|1|1|Melilla Airport|
MYD|Malindi|-3.229|40.102|0.5|h|AF|KE|HKML|24|1402|2|0|Malindi International Airport|
CRP|Corpus Christi|27.77|-97.501|0.35|a|AM|US|KCRP|13|2289|2|1|Corpus Christi International Airport|
CWA|Wausau|44.777|-89.67|0.35|a|AM|US|KCWA|389|2353|2|1|Central Wisconsin Airport|
DAB|Daytona Beach|29.183|-81.059|0.5|a|AM|US|KDAB|10|3200|3|1|Daytona Beach International Airport|
DDC|Dodge City|37.763|-99.966|0.35|a|AM|US|KDDC|791|2102|2|1|Dodge City Regional Airport|
DRO|Durango|37.152|-107.754|0.35|a|AM|US|KDRO|2038|2804|1|1|Durango La Plata County Airport|
EWN|New Bern|35.073|-77.043|0.35|a|AM|US|KEWN|5|1966|2|1|Coastal Carolina Regional Airport|
FSM|Fort Smith|35.337|-94.367|0.35|a|AM|US|KFSM|143|2840|2|1|Fort Smith Regional Airport|
GFK|Grand Forks|47.949|-97.176|0.5|a|AM|US|KGFK|258|2240|4|1|Grand Forks International Airport|
FCA|Kalispell|48.311|-114.256|0.7|a|AM|US|KGPI|907|2745|2|1|Glacier Park International Airport|
HTS|Huntington|38.367|-82.558|0.35|a|AM|US|KHTS|252|2138|1|1|Tri-State Airport / Milton J. Ferguson Field|
IAG|Niagara Falls|43.107|-78.946|0.35|a|AM|US|KIAG|180|2994|2|1|Niagara Falls International Airport|
LBL|Liberal|37.044|-100.96|0.35|a|AM|US|KLBL|879|2165|2|1|Liberal Mid-America Regional Airport|
MBS|Saginaw|43.533|-84.083|0.35|a|AM|US|KMBS|204|2439|2|1|MBS International Airport|
MLB|Melbourne (Floride)|28.102|-80.641|0.5|a|AM|US|KMLB|10|3103|3|1|Melbourne Orlando International Airport|
MOT|Minot|48.258|-101.279|0.35|a|AM|US|KMOT|523|2346|2|1|Minot International Airport|
RFD|Chicago Rockford|42.195|-89.097|0.5|a|AM|US|KRFD|226|3048|2|1|Chicago Rockford International Airport|
TOL|Toledo|41.587|-83.808|0.35|a|AM|US|KTOL|208|3230|2|1|Eugene F. Kranz Toledo Express Airport|
TVC|Traverse City|44.741|-85.582|0.7|a|AM|US|KTVC|190|2138|2|1|Cherry Capital Airport|
SCE|State College|40.849|-77.849|0.5|a|AM|US|KUNV|378|2042|1|1|State College Regional Airport|
PUF|Pau|43.38|-0.419|0.35|a|EU|FR|LFBP|188|2499|1|1|Pau Pyrénées Airport|
LDE|Tarbes|43.179|-0.006|0.7|a|EU|FR|LFBT|384|3000|1|1|Tarbes-Lourdes-Pyrénées Airport|
ETZ|Metz-Nancy|48.982|6.251|0.5|a|EU|FR|LFJL|265|3050|1|1|Metz-Nancy-Lorraine Airport|
PGF|Perpignan|42.74|2.871|0.7|a|EU|FR|LFMP|44|2499|2|1|Perpignan-Rivesaltes (Llabanère) Airport|
TUF|Tours|47.432|0.728|0.5|a|EU|FR|LFOT|109|2403|1|1|Tours Val de Loire Airport|
VOL|Nea Anchialos|39.22|22.794|0.35|a|EU|GR|LGBL|25|2759|1|1|Nea Anchialos National Airport|
LXS|Limnos Island|39.917|25.236|0.5|a|EU|GR|LGLM|4|3015|1|1|Limnos Airport|
JSH|Sitia|35.216|26.101|0.35|a|EU|GR|LGST|115|2073|1|1|Sitia Airport|
CUF|Cuneo|44.547|7.623|0.35|a|EU|IT|LIMZ|386|2104|1|1|Cuneo International Airport|
EBA|Campo nell'Elba|42.761|10.24|0.35|a|EU|IT|LIRJ|9|949|1|1|Marina di Campo Airport|
KLV|Karlovy Vary|50.203|12.915|0.25|a|EU|CZ|LKKV|606|2150|1|1|Karlovy Vary Airport|
ERZ|Erzurum|39.957|41.17|0.5|a|AS|TR|LTCE|1757|3810|2|1|Erzurum International Airport|
VAN|Van|38.468|43.332|0.5|a|AS|TR|LTCI|1670|2749|1|1|Van Ferit Melen Airport|
MQM|Mardin|37.223|40.632|0.5|a|AS|TR|LTCR|527|2500|1|1|Mardin Airport|
CEN|Ciudad Obregón|27.393|-109.833|0.5|a|AM|MX|MMCN|74|2300|1|1|Ciudad Obregón International Airport|
DGO|Durango (Mexique)|24.125|-104.528|0.5|a|AM|MX|MMDO|1860|2899|1|1|General Guadalupe Victoria International Airport|
LMM|Los Mochis|25.686|-109.081|0.5|a|AM|MX|MMLM|5|2000|1|1|Valle del Fuerte International Airport|
GHB|Governor's Harbour|25.285|-76.331|0.35|a|AM|BS|MYEM|8|2445|1|1|Governor's Harbour Airport|
NUS|Norsup|-16.08|167.401|0.35|h|OC|VU|NVSP|7|905|1|1|Norsup Airport|
TAH|Tanna Island|-19.455|169.224|0.35|h|OC|VU|NVVW|6|1229|1|1|Whitegrass Airport|
DUD|Dunedin|-45.929|170.198|0.5|a|OC|NZ|NZDN|1|1900|1|1|Dunedin International Airport|
PMR|Palmerston North|-40.321|175.617|0.35|a|OC|NZ|NZPM|46|1901|3|1|Palmerston North Airport|
BUZ|Bushehr|28.945|50.835|0.35|a|AS|IR|OIBB|21|4469|2|1|Bushehr Airport|
PGU|Khiyaroo|27.38|52.738|0.35|a|AS|IR|OIBP|8|3997|1|1|Persian Gulf International Airport|
CDB|Cold Bay|55.208|-162.725|0.5|a|AM|US|PACD|29|3102|2|1|Cold Bay Airport|
KKA|Koyuk|64.939|-161.154|0.35|a|AM|US|PAKK|47|915|1|0|Koyuk Alfred Adams Airport|
KSM|St Mary's|62.061|-163.302|0.35|a|AM|US|PASM|95|1827|2|0|St Mary's Airport|
KNH|Kinmen|24.428|118.359|0.5|a|AS|TW|RCBS|28|3000|1|1|Kinmen Airport|
KUH|Kushiro|43.041|144.193|0.5|a|AS|JP|RJCK|100|2499|1|1|Kushiro Airport|
MMY|Miyakojima|24.783|125.295|0.5|a|AS|JP|ROMY|46|1999|1|1|Miyako Airport|
TAC|Tacloban City|11.228|125.028|0.5|h|AS|PH|RPVA|3|2137|1|1|Daniel Z. Romualdez Airport|
USH|Ushuaia|-54.843|-68.296|0.5|a|AM|AR|SAWH|31|2799|1|1|Ushuaia - Malvinas Argentinas International Airport|
XAP|Chapecó|-27.134|-52.657|0.5|h|AM|BR|SBCH|657|2060|1|1|Serafin Enoss Bertaso Airport|
JDO|Juazeiro do Norte|-7.219|-39.269|0.5|h|AM|BR|SBJU|409|1940|1|1|Orlando Bezerra de Menezes Airport|
JOI|Joinville|-26.225|-48.797|0.35|h|AM|BR|SBJV|5|1640|1|1|Lauro Carneiro de Loyola Airport|
PFB|Passo Fundo|-28.244|-52.328|0.35|a|AM|BR|SBPF|725|1680|1|1|Lauro Kurtz Airport|
PNZ|Petrolina|-9.362|-40.569|0.5|h|AM|BR|SBPL|385|2759|1|1|Senador Nilo Coelho Airport|
TFF|Tefé|-3.383|-64.724|0.35|h|AM|BR|SBTF|57|2200|1|1|Tefé Airport|
BGA|Bucaramanga|7.127|-73.185|0.7|h|AM|CO|SKBG|1188|2249|1|1|Palonegro Airport|
NER|Neryungri|56.914|124.914|0.5|a|AS|RU|UELL|857|3599|1|1|Chulman Airport|
PYJ|Poliarny|66.4|112.03|0.5|a|AS|RU|UERP|506|3099|1|1|Polyarny Airport|
BQS|Blagoveschensk|50.427|127.416|0.7|a|AS|RU|UHBB|194|2821|1|1|Ignatyevo Airport|
OVS|Sovetskiy|61.327|63.602|0.35|a|AS|RU|USHS|107|2499|1|1|Sovetskiy Airport|
NOJ|Noyabrsk|63.183|75.27|0.7|a|AS|RU|USRO|136|2499|1|1|Noyabrsk Airport|
KSQ|Karshi|38.802|65.773|0.5|a|AS|UZ|UZSK|375|2830|1|1|Karshi Airport|
IXU|Aurangabad|19.863|75.396|0.5|h|AS|IN|VAAU|582|2838|1|1|Aurangabad Airport|
DED|Dehradun|30.189|78.177|0.7|a|AS|IN|VIDN|558|2133|1|1|Dehradun Jolly Grant Airport|
DLI|Da Lat|11.751|108.367|0.5|h|AS|VN|VVDL|962|3250|1|1|Lien Khuong Airport|
BKS|Bengkulu|-3.864|102.339|0.35|h|AS|ID|WIGG|15|2238|1|1|Fatmawati Soekarno Airport|
AOR|Alor Satar|6.19|100.398|0.35|h|AS|MY|WMKA|5|2744|1|1|Sultan Abdul Halim Airport|
KUA|Kuantan|3.775|103.209|0.35|h|AS|MY|WMKD|18|2804|1|1|Kuantan Airport|
BNK|Ballina|-28.833|153.561|0.35|a|OC|AU|YBNA|2|1900|1|1|Ballina Byron Gateway Airport|
ROK|Rockhampton|-23.38|150.475|0.5|h|OC|AU|YBRK|10|2627|2|1|Rockhampton Airport|
CNJ|Cloncurry|-20.669|140.504|0.35|h|OC|AU|YCCY|188|2000|2|1|Cloncurry Airport|
GOV|Gove|-12.269|136.818|0.35|h|OC|AU|YPGV|59|2207|1|1|Gove Airport|
KGI|Broadwood|-30.792|121.465|0.35|a|OC|AU|YPKG|367|2000|2|1|Kalgoorlie Boulder Airport|
RLK|Bayannur|40.926|107.741|0.5|a|AS|CN|ZBYZ|1036|2599|1|1|Bayannur Tianjitai Airport|
MXZ|Meizhou|24.263|116.098|0.5|a|AS|CN|ZGMX|95|2399|1|1|Meizhou Meixian Changgangji International Airport|
LZY|Nyingchi|29.303|94.335|0.7|a|AS|CN|ZUNZ|2949|3000|1|0|Nyingchi Mainling Airport|
TCZ|Tengchong|24.938|98.486|0.7|a|AS|CN|ZPTC|1905|2350|1|0|Tengchong Tuofeng Airport|
TEN|Tongren|27.883|109.309|0.7|a|AS|CN|ZUTR|0|2749|1|1|Tongren Fenghuang Airport|
XIC|Xichang|27.989|102.184|0.7|a|AS|CN|ZUXC|1558|3599|1|1|Xichang Qingshan Airport|
NBS|Changbaishan|42.067|127.602|0.5|a|AS|CN|ZYBS|876|2599|1|0|Changbaishan Airport|
DDG|Dandong|40.025|124.287|0.5|a|AS|CN|ZYDD|9|2599|1|1|Dandong Langtou International Airport|
DQA|Daqing|46.751|125.139|0.7|a|AS|CN|ZYDQ|151|2599|1|1|Daqing Sartu Airport|
JNZ|Jinzhou|40.936|121.277|0.5|a|AS|CN|ZYJZ|0|2499|1|0|Jinzhou Bay Airport|
GZO|Gizo|-8.098|156.864|0.5|h|OC|SB|AGGN|4|875|1|0|Nusatupe Airport|
UNG|Kiunga|-6.126|141.282|0.35|h|OC|PG|AYKI|27|1125|1|0|Kiunga Airport|
YFO|Flin Flon|54.678|-101.682|0.35|a|AM|CA|CYFO|304|1525|1|1|Flin Flon Airport|
YHK|Gjoa Haven|68.636|-95.85|0.35|a|AM|CA|CYHK|46|1341|1|0|Gjoa Haven Airport|
YTL|Big Trout Lake|53.818|-89.897|0.5|a|AM|CA|CYTL|222|1188|1|0|Big Trout Lake Airport|
FRO|Florø|61.584|5.025|0.35|a|EU|NO|ENFL|11|1263|1|1|Florø Airport|
MJF|Mosjøen|65.784|13.215|0.35|a|EU|NO|ENMS|72|918|1|1|Mosjøen Airport, Kjærstad|
MQN|Mo i Rana|66.364|14.301|0.35|a|EU|NO|ENRA|70|840|1|1|Mo i Rana Airport, Røssvoll|
SSJ|Sandnessjøen|65.957|12.469|0.35|a|EU|NO|ENST|17|1407|1|1|Sandnessjøen Airport, Stokka|
HLN|Helena|46.607|-111.983|0.35|a|AM|US|KHLN|1182|2743|4|1|Helena Regional Airport|
XQP|Quepos|9.443|-84.13|0.35|h|AM|CR|MRQP|26|1100|1|1|Quepos Managua Airport|
RFP|Raiatea|-16.723|-151.466|0.5|h|OC|PF|NTTR|1|1399|1|1|Raiatea Airport|
BTT|Bettles|66.914|-151.529|0.25|a|AM|US|PABT|197|1581|2|0|Bettles Airport|
WAA|Wales|65.623|-168.095|0.35|a|AM|US|PAIW|7|1216|1|0|Wales Airport|
KWN|Quinhagak|59.755|-161.845|0.25|a|AM|US|PAQH|13|1219|1|0|Quinhagak Airport|
RBY|Ruby|64.727|-155.47|0.35|a|AM|US|PARY|201|1219|1|0|Ruby Airport|
TAL|Tanana|65.174|-152.109|0.25|a|AM|US|PATA|72|1341|1|0|Ralph M Calhoun Memorial Airport|
ELI|Elim|64.615|-162.272|0.35|a|AM|US|PFEL|49|1036|1|0|Elim Airport|
ARI|Arica|-18.348|-70.339|0.35|h|AM|CL|SCAR|51|2799|1|1|Chacalluta International Airport|
THL|Tachileik|20.484|99.935|0.5|h|AS|MM|VYTL|390|2134|1|1|Tachileik Airport|
MUA|Munda|-8.328|157.263|0.5|h|OC|SB|AGGM|3|1399|1|1|Munda Airport|
BUA|Buka Island|-5.422|154.673|0.35|h|OC|PG|AYBK|3|1562|1|1|Buka Airport|
DAU|Daru|-9.087|143.208|0.35|h|OC|PG|AYDU|6|1399|1|1|Daru Airport|
KVG|Kavieng|-2.579|150.808|0.35|h|OC|PG|AYKV|2|1704|1|1|Kavieng Airport|
LNV|Londolovit|-3.044|152.629|0.25|h|OC|PG|AYKY|51|1199|1|0|Londolovit Airport|
TBG|Tabubil|-5.28|141.228|0.35|h|OC|PG|AYTB|479|1289|1|0|Tabubil Airport|
YSO|Postville|54.91|-59.785|0.35|a|AM|CA|CCD4|59|762|1|0|Postville Airport|
XBE|Bearskin Lake|53.966|-91.027|0.5|a|AM|CA|CNE3|244|1066|1|0|Bearskin Lake Airport|
YNP|Natuashish|55.914|-61.184|0.35|a|AM|CA|CNH2|9|0|0|0|Natuashish Airport|
YKU|Chisasibi|53.806|-78.917|0.5|a|AM|CA|CSU2|13|1155|1|0|Chisasibi Airport|
YAM|Sault Ste Marie|46.483|-84.508|0.5|a|AM|CA|CYAM|192|1828|2|1|Sault Ste Marie Airport|
YBG|Saguenay|48.33|-70.992|0.35|a|AM|CA|CYBG|159|3048|2|1|Saguenay-Bagotville Airport|
YCY|Clyde River|70.486|-68.517|0.35|a|AM|CA|CYCY|27|1066|1|0|Clyde River Airport|
YDP|Nain|56.551|-61.682|0.35|a|AM|CA|CYDP|7|609|1|0|Nain Airport|
YFC|Fredericton|45.869|-66.53|0.5|a|AM|CA|CYFC|21|2439|2|1|Fredericton International Airport|
YMN|Makkovik|55.077|-59.188|0.35|a|AM|CA|CYFT|71|762|1|0|Makkovik Airport|
YHO|Hopedale|55.449|-60.228|0.35|a|AM|CA|CYHO|12|762|1|0|Hopedale Airport|
YHR|Chevery|50.468|-59.638|0.5|a|AM|CA|CYHR|12|1371|1|1|Chevery Airport|
YHU|Montréal Saint-Hubert|45.518|-73.417|0.7|a|AM|CA|CYHU|27|2389|3|1|Montréal / Saint-Hubert Metropolitan Airport|
YIF|St-Augustin|51.212|-58.658|0.5|a|AM|CA|CYIF|6|1399|1|1|St Augustin Airport|
YPX|Puvirnituq|60.051|-77.287|0.5|a|AM|CA|CYPX|23|1919|1|0|Puvirnituq Airport|
YQU|Grande Prairie|55.18|-118.885|0.35|a|AM|CA|CYQU|669|2591|2|1|Grande Prairie Airport|
YQZ|Quesnel|53.026|-122.51|0.35|a|AM|CA|CYQZ|545|1676|1|1|Quesnel Airport|
YSM|Fort Smith (Canada)|60.02|-111.962|0.35|a|AM|CA|CYSM|205|1828|2|1|Fort Smith Airport|
YUT|Naujaat|66.521|-86.225|0.35|a|AM|CA|CYUT|24|1036|1|0|Naujaat Airport|
YUX|Sanirajak|68.776|-81.243|0.35|a|AM|CA|CYUX|9|1648|1|0|Hall Beach Airport|
YXC|Cranbrook|49.611|-115.782|0.35|a|AM|CA|CYXC|939|1828|1|1|Cranbrook/Canadian Rockies International Airport|
YXP|Pangnirtung|66.145|-65.714|0.35|a|AM|CA|CYXP|23|890|1|0|Pangnirtung Airport|
YYD|Smithers|54.825|-127.183|0.35|a|AM|CA|CYYD|522|1524|1|1|Smithers Airport|
YYG|Charlottetown|46.289|-63.125|0.5|a|AM|CA|CYYG|49|2134|2|1|Charlottetown Airport|
YYH|Taloyoak|69.547|-93.577|0.35|a|AM|CA|CYYH|28|1225|1|0|Taloyoak Airport|
MSA|Muskrat Dam|53.441|-91.763|0.35|a|AM|CA|CZMD|278|1066|1|0|Muskrat Dam Airport|
GHA|Ghardaïa|32.384|3.794|0.5|a|AF|DZ|DAUG|461|3100|2|1|Noumérat - Moufdi Zakaria Airport|
LBC|Lübeck|53.805|10.719|0.35|a|EU|DE|EDHL|16|2101|1|1|Lübeck Blankensee Airport|
MHQ|Mariehamn|60.122|19.898|0.35|a|EU|FI|EFMA|5|1902|1|1|Mariehamn Airport|
BJF|Båtsfjord|70.6|29.693|0.35|a|EU|NO|ENBS|149|1000|1|1|Båtsfjord Airport|
BVG|Berlevåg|70.872|29.034|0.35|a|EU|NO|ENBV|13|1027|1|1|Berlevåg Airport|
HOV|Ørsta|62.18|6.074|0.35|a|EU|NO|ENOV|74|1069|1|1|Ørsta-Volda Airport, Hovden|
SOG|Sogndal|61.156|7.138|0.35|a|EU|NO|ENSG|498|960|1|1|Sogndal Airport, Haukåsen|
KRF|Kramfors|63.049|17.769|0.35|a|EU|SE|ESNK|10|2001|1|1|Kramfors-Sollefteå Höga Kusten Airport|
LYC|Lycksele|64.548|18.716|0.35|a|EU|SE|ESNL|215|2000|1|1|Lycksele Airport|
VHM|Vilhelmina|64.579|16.834|0.35|a|EU|SE|ESNV|347|1502|1|1|Vilhelmina South Lapland Airport|
WMN|Maroantsetra|-15.438|49.689|0.35|h|AF|MG|FMNR|3|1299|1|1|Maroantsetra Airport|
VNX|Vilanculo|-22.018|35.313|0.35|h|AF|MZ|FQVL|14|1470|2|1|Vilankulo Airport|
GLK|Galcaio|6.781|47.455|0.35|h|AF|SO|HCMR|297|3005|2|1|Galcaio Airport|
LAU|Lamu|-2.252|40.913|0.35|h|AF|KE|HKLU|6|1999|2|1|Manda Airport|
NYK|Nanyuki|-0.062|37.041|0.35|h|AF|KE|HKNL|1905|1188|1|1|Nanyuki Civil Airport|
ABY|Albany Southwest Georgia|31.533|-84.196|0.35|a|AM|US|KABY|60|2011|2|1|Southwest Georgia Regional Airport|
ART|Watertown|43.992|-76.022|0.35|a|AM|US|KART|99|2133|2|1|Watertown International Airport|
BKG|Branson|36.532|-93.201|0.25|a|AM|US|KBBG|397|2176|1|1|Branson Airport|
BGM|Binghamton|42.209|-75.98|0.35|a|AM|US|KBGM|499|2226|2|1|Greater Binghamton/Edwin A Link field|
CMI|Champaign|40.04|-88.276|0.35|a|AM|US|KCMI|230|2469|3|1|University of Illinois Willard Airport|
COU|Columbia (Missouri)|38.818|-92.22|0.5|a|AM|US|KCOU|271|2255|2|1|Columbia Regional Airport|
DLH|Duluth|46.842|-92.199|0.35|a|AM|US|KDLH|435|3228|2|1|Duluth International Airport|
ERI|Erie|42.083|-80.174|0.35|a|AM|US|KERI|223|2566|2|1|Erie International Tom Ridge Field|
GRI|Grand Island|40.967|-98.31|0.35|a|AM|US|KGRI|563|2134|2|1|Central Nebraska Regional Airport|
HHH|Hilton Head Island|32.224|-80.698|0.5|a|AM|US|KHXD|6|1524|1|1|Hilton Head Airport|
IDA|Idaho Falls|43.515|-112.071|0.5|a|AM|US|KIDA|1446|2743|2|1|Idaho Falls Regional Airport|
ITH|Ithaca|42.491|-76.458|0.35|a|AM|US|KITH|335|2126|2|1|Ithaca Tompkins Regional Airport|
LRD|Laredo|27.544|-99.462|0.35|a|AM|US|KLRD|155|2664|3|1|Laredo International Airport|
LWS|Lewiston|46.375|-117.015|0.35|a|AM|US|KLWS|440|1984|2|1|Lewiston Nez Perce County Airport|
MHK|Manhattan|39.141|-96.671|0.35|a|AM|US|KMHK|322|2255|2|1|Manhattan Regional Airport|
MVY|Martha's Vineyard|41.393|-70.614|0.7|a|AM|US|KMVY|20|1677|2|1|Martha's Vineyard Airport|
RST|Rochester (Minnesota)|43.908|-92.5|0.35|a|AM|US|KRST|401|2753|2|1|Rochester International Airport|
SBP|San Luis Obispo|35.237|-120.642|0.5|a|AM|US|KSBP|65|1859|2|1|San Luis County Regional Airport|
SBY|Salisbury|38.34|-75.51|0.35|a|AM|US|KSBY|16|2316|2|1|Salisbury Ocean City Wicomico Regional Airport|
OSI|Osijek|45.462|18.811|0.5|a|EU|HR|LDOS|88|2499|1|1|Osijek Airport|
RDZ|Rodez|44.408|2.483|0.5|a|EU|FR|LFCR|582|2040|1|1|Rodez–Aveyron Airport|
CFR|Caen|49.177|-0.455|0.5|a|EU|FR|LFRK|78|1899|2|1|Caen Carpiquet airport|
FNI|Nîmes|43.757|4.416|0.5|a|EU|FR|LFTW|94|2439|1|1|Nîmes-Arles-Camargue Airport|
KIT|Kithira Island|36.274|23.017|0.35|a|EU|GR|LGKC|319|1461|1|1|Kithira Airport|
KSJ|Kasos Island|35.421|26.91|0.35|a|EU|GR|LGKS|11|981|1|1|Kasos Airport|
JTY|Astypalaia Island|36.58|26.376|0.35|a|EU|GR|LGPL|50|989|1|1|Astypalaia Airport|
PMF|Parma|44.826|10.297|0.5|a|EU|IT|LIMP|49|2122|1|1|Parma Airport|
FLW|Santa Cruz das Flores|39.455|-31.131|0.35|a|EU|PT|LPFL|34|1399|1|1|Flores Airport|
PIX|Pico Island|38.554|-28.441|0.35|a|EU|PT|LPPI|33|1744|1|1|Pico Airport|
VAS|Sivas|39.814|36.904|0.35|a|AS|TR|LTAR|1597|3810|1|1|Sivas Nuri Demirağ Airport|
MLX|Malatya|38.435|38.091|0.5|a|AS|TR|LTAT|862|3349|1|1|Malatya Erhaç Airport|
GDT|Grand Turk|21.445|-71.142|0.5|h|AM|TC|MBGT|4|1939|1|1|JAGS McCartney International Airport|
MXL|Mexicali|32.631|-115.243|0.5|a|AM|MX|MMML|23|2599|1|1|General Rodolfo Sánchez Taboada International Airport|
PJM|Puerto Jimenez|8.533|-83.3|0.35|h|AM|CR|MRPJ|2|825|1|0|Puerto Jimenez Airport|
NHV|Nuku Hiva|-8.796|-140.229|0.5|h|OC|PF|NTMD|67|1700|1|1|Nuku Hiva Airport|
AUQ|Hiva Oa Island|-9.766|-139.01|0.35|h|OC|PF|NTMN|451|1214|1|1|Hiva Oa-Atuona Airport|
HUH|Fare|-16.687|-151.022|0.5|h|OC|PF|NTTH|2|1499|1|1|Huahine-Fare Airport|
HLZ|Hamilton (Nouvelle-Zélande)|-37.867|175.332|0.5|a|OC|NZ|NZHN|52|2058|4|1|Hamilton International Airport|
NSN|Nelson|-41.297|173.224|0.5|a|OC|NZ|NZNS|5|1347|4|1|Nelson Airport|
BKC|Buckland|65.982|-161.149|0.35|a|AM|US|PABL|9|975|1|0|Buckland Airport|
DRG|Deering|66.069|-162.767|0.35|a|AM|US|PADE|6|1011|2|0|Deering Airport|
ABL|Ambler|67.106|-157.855|0.35|a|AM|US|PAFM|102|1219|2|0|Ambler Airport|
GLV|Golovin|64.55|-163.007|0.35|a|AM|US|PAGL|18|1219|1|0|Golovin Airport|
GAM|Gambell|63.768|-171.733|0.35|a|AM|US|PAGM|8|1371|1|1|Gambell Airport|
HSL|Huslia|65.698|-156.351|0.35|a|AM|US|PAHL|67|1219|1|0|Huslia Airport|
IAN|Kiana|66.976|-160.439|0.35|a|AM|US|PAIK|51|1219|1|0|Bob Baker Memorial Airport|
KLG|Kalskag|61.536|-160.341|0.35|a|AM|US|PALG|17|974|1|0|Kalskag Airport|
SMK|St Michael|63.49|-162.11|0.35|a|AM|US|PAMK|30|1219|1|0|St Michael Airport|
PHO|Point Hope|68.349|-166.799|0.35|a|AM|US|PAPO|4|1219|1|1|Point Hope Airport|
RSH|Russian Mission|61.775|-161.319|0.35|a|AM|US|PARS|16|1097|2|0|Russian Mission Airport|
SVA|Savoonga|63.686|-170.493|0.35|a|AM|US|PASA|16|1341|1|0|Savoonga Airport|
WMO|White Mountain|64.689|-163.413|0.35|a|AM|US|PAWM|81|914|1|0|White Mountain Airport|
KTS|Brevig Mission|65.332|-166.468|0.35|a|AM|US|PFKT|12|911|2|0|Brevig Mission Airport|
ORV|Noorvik|66.818|-161.019|0.35|a|AM|US|PFNO|17|1219|1|0|Robert (Bob) Curtis Memorial Airport|
ITO|Hilo|19.721|-155.045|0.35|h|OC|US|PHTO|12|2987|2|1|Hilo International Airport|
FUJ|Goto|32.666|128.833|0.35|a|AS|JP|RJFE|83|1999|1|1|Fukue Airport|
FKS|Fukushima|37.227|140.431|0.35|a|AS|JP|RJSF|372|2499|1|1|Fukushima Airport|
HNA|Hanamaki|39.429|141.135|0.5|a|AS|JP|RJSI|91|2499|1|1|Iwate Hanamaki Airport|
KWJ|Gwangju|35.123|126.805|0.5|a|AS|KR|RKJJ|12|2834|2|1|Gwangju Airport|
BXU|Butuan|8.951|125.479|0.35|h|AS|PH|RPME|43|2096|1|1|Bancasi Airport|
DPL|Dipolog|8.602|123.342|0.35|h|AS|PH|RPMG|4|1912|1|1|Dipolog Airport|
OZC|Ozamiz|8.179|123.842|0.35|h|AS|PH|RPMO|23|1743|1|1|Labo Airport|
DGT|Dumaguete City|9.334|123.302|0.35|h|AS|PH|RPVD|5|1895|1|1|Sibulan Airport|
MPH|Boracay Caticlan|11.925|121.954|0.5|h|AS|PH|RPVE|2|1799|1|1|Godofredo P. Ramos Airport|
IGR|Puerto Iguazu|-25.737|-54.473|0.5|h|AM|AR|SARI|279|3300|1|1|Cataratas Del Iguazú International Airport|
FTE|El Calafate|-50.28|-72.053|0.5|a|AM|AR|SAWC|204|2549|1|1|El Calafate - Commander Armando Tola International Airport|
BHI|Bahía Blanca|-38.725|-62.169|0.35|a|AM|AR|SAZB|75|2410|3|1|Comandante Espora Airport|
CKS|Parauapebas|-6.118|-50.003|0.35|h|AM|BR|SBCJ|629|2000|1|1|Carajás Airport|
RIA|Santa Maria (Brésil)|-29.711|-53.688|0.35|a|AM|BR|SBSM|87|2694|2|1|Santa Maria Airport|
UBA|Uberaba|-19.765|-47.965|0.35|h|AM|BR|SBUR|809|1759|1|1|Mário de Almeida Franco Airport|
CPO|Copiapo|-27.261|-70.779|0.35|h|AM|CL|SCAT|204|2200|1|1|Desierto de Atacama Airport|
BBA|Balmaceda|-45.916|-71.689|0.5|a|AM|CL|SCBA|525|2500|1|1|Balmaceda Airport|
SCY|San Cristóbal (Galápagos)|-0.91|-89.617|0.35|h|AM|EC|SEST|19|1894|1|1|San Cristóbal Airport|
PUU|Puerto Asís|0.505|-76.501|0.5|h|AM|CO|SKAS|248|1624|1|1|Tres De Mayo Airport|
CUC|Cúcuta|7.928|-72.511|0.5|h|AM|CO|SKCC|334|2346|2|1|Camilo Daza International Airport|
APO|Carepa|7.812|-76.716|0.35|h|AM|CO|SKLC|14|2180|1|1|Antonio Roldán Betancur Airport|
SMR|Santa Marta|11.12|-74.231|0.7|h|AM|CO|SKSM|7|1699|1|1|Simón Bolívar International Airport|
LSP|Paraguaná|11.781|-70.151|0.35|h|AM|VE|SVJC|23|2799|1|1|Josefa Camejo International Airport|
MUN|Maturín|9.749|-63.153|0.5|h|AM|VE|SVMT|68|2100|1|1|José Tadeo Monagas International Airport|
STD|Santo Domingo|7.565|-72.035|0.5|h|AM|VE|SVSO|330|3044|1|1|Mayor Buenaventura Vivas International Airport|
AUX|Araguaína|-7.228|-48.241|0.35|h|AM|BR|SWGN|235|1804|1|1|Araguaína Airport|
SFG|Grand Case|18.1|-63.047|0.35|h|AM|MF|TFFG|2|1199|1|1|Grand Case-l'Espérance Airport|
BQN|Aguadilla|18.495|-67.129|0.5|h|AM|PR|TJBQ|72|3566|1|1|Rafael Hernández International Airport|
VIJ|Virgin Gorda|18.447|-64.428|0.35|h|AM|VG|TUPW|3|944|1|0|Virgin Gorda Airport|
BTK|Bratsk|56.37|101.702|0.35|a|AS|RU|UIBB|491|3160|1|1|Bratsk Airport|
NNM|Naryan Mar|67.64|53.122|0.7|a|EU|RU|ULAM|11|2499|1|1|Naryan Mar Airport|
STW|Stavropol|45.109|42.113|0.35|a|EU|RU|URMT|453|2599|1|1|Stavropol Shpakovskoye Airport|
NYA|Nyagan|62.11|65.615|0.5|a|EU|RU|USHN|110|2531|1|1|Nyagan Airport|
EYK|Beloyarskiy|63.687|66.699|0.5|a|EU|RU|USHQ|25|2142|1|1|Beloyarskiy Airport|
IJK|Izhevsk|56.835|53.462|0.5|a|AS|RU|USII|162|2499|1|1|Izhevsk Airport|
UCT|Ukhta|63.567|53.805|0.35|a|AS|RU|UUYH|147|2649|1|1|Ukhta Airport|
UUA|Bugulma|54.641|52.8|0.5|a|AS|RU|UWKB|302|1999|1|1|Bugulma Airport|
URT|Surat Thani|9.133|99.136|0.5|h|AS|TH|VTSB|6|3000|1|1|Surat Thani Airport|
MYT|Myitkyina|25.384|97.352|0.5|a|AS|MM|VYMK|145|1859|1|1|Myitkyina Airport|
BIK|Biak|-1.19|136.108|0.35|h|AS|ID|WABB|14|3570|1|1|Frans Kaisiepo Airport|
TIM|Timika|-4.53|136.887|0.7|h|AS|ID|WAYY|31|2389|1|1|Mozes Kilangin Airport|
GTO|Gorontalo|0.637|122.85|0.35|h|AS|ID|WAMG|32|2499|1|1|Jalaluddin Airport|
ENE|Ende|-8.849|121.661|0.35|h|AS|ID|WATE|15|1658|1|1|H. Hasan Aroeboesman (Ende) Airport|
LBJ|Labuan Bajo|-8.481|119.888|0.7|h|AS|ID|WATO|20|2249|1|1|Komodo Airport|
KDI|Kendari|-4.082|122.418|0.5|h|AS|ID|WAWW|164|2100|1|1|Haluoleo Airport|
LBU|Labuan|5.302|115.248|0.35|h|AS|MY|WBKL|31|2745|1|1|Labuan Airport|
TJQ|Tanjung Pandan|-2.744|107.755|0.35|h|AS|ID|WIKT|50|2499|1|1|H A S Hanandjoeddin International Airport|
AYQ|Uluru|-25.186|130.977|0.5|h|OC|AU|YAYE|496|2599|1|1|Ayers Rock Connellan Airport|
CTL|Charleville|-26.413|146.262|0.35|h|OC|AU|YBCV|306|1524|2|1|Charleville Airport|
BHQ|Broken Hill|-32.001|141.472|0.35|a|OC|AU|YBHI|292|2514|2|1|Broken Hill Airport|
CFS|Coffs Harbour|-30.321|153.116|0.5|a|OC|AU|YCFS|5|2079|2|1|Coffs Harbour Airport|
GLT|Gladstone|-23.87|151.225|0.35|h|OC|AU|YGLA|20|1634|1|1|Gladstone Airport|
GTE|Groote Eylandt|-13.972|136.459|0.35|h|OC|AU|YGTE|16|1901|1|1|Groote Eylandt Airport|
ABX|East Albury|-36.067|146.959|0.35|a|OC|AU|YMAY|164|1900|1|1|Albury Airport|
ENH|Enshi|30.32|109.485|0.9|a|AS|CN|ZHES|489|2100|1|1|Enshi Xujiaping Airport|
COQ|Choibalsan|48.135|114.647|0.35|a|AS|MN|ZMCD|749|2599|1|1|Choibalsan Airport|
AVA|Anshun|26.261|105.873|0.5|a|AS|CN|ZUAS|1467|2799|1|0|Anshun Huangguoshu Airport|
DCY|Daocheng|29.316|100.06|0.35|a|AS|CN|ZUDC|4411|4200|1|1|Daocheng Yading Airport|
PZI|Panzhihua|26.54|101.799|0.5|a|AS|CN|ZUZH|494|2799|1|1|Panzhihua Bao'anying Airport|
YIN|Ili|43.956|81.33|2|a|AS|CN|ZWYN|0|2399|1|0|Ili Yining International Airport|
JGD|Jiagedaqi|50.371|124.118|0.5|a|AS|CN|ZYJD|367|2300|1|1|Daxing'anling Elunchun Airport|
YPH|Inukjuak|58.472|-78.077|0.35|a|AM|CA|CYPH|25|1066|1|0|Inukjuak Airport|
YPM|Pikangikum|51.82|-93.973|0.35|a|AM|CA|CYPM|340|1066|1|0|Pikangikum Airport|
YVB|Bonaventure|48.071|-65.46|0.35|a|AM|CA|CYVB|37|1824|1|1|Bonaventure Airport|
ANX|Andenes|69.295|16.139|0.5|a|EU|NO|ENAN|13|2467|2|1|Andøya Airport, Andenes|
SKN|Stokmarknes|68.579|15.033|0.35|a|EU|NO|ENSK|3|923|1|1|Stokmarknes Airport, Skagen|
MRE|Serena|-1.405|35.008|0.5|h|AF|KE|HKMS|1585|1051|1|0|Mara Serena Lodge Airstrip|
VLL|Valladolid|41.706|-4.852|0.5|a|EU|ES|LEVD|846|3000|2|1|Valladolid Airport|
JIK|Ikaria Island|37.683|26.347|0.35|a|EU|GR|LGIK|24|1387|1|1|Ikaria Airport|
TGM|Târgu Mureș|46.468|24.413|0.7|a|EU|RO|LRTM|294|2000|1|1|Târgu Mureş Transilvania International Airport|
GLF|Golfito|8.654|-83.182|0.35|h|AM|CR|MRGF|15|1399|1|1|Golfito Airport|
MOZ|Moorea-Maiao|-17.49|-149.762|0.5|h|OC|PF|NTTM|3|1229|1|1|Moorea Temae Airport|
CCV|Craig Cove|-16.265|167.924|0.35|h|OC|VU|NVSF|21|815|1|1|Craig Cove Airport|
EMK|Emmonak|62.786|-164.491|0.35|a|AM|US|PAEM|4|1402|1|0|Emmonak Airport|
KWK|Kwigillingok|59.876|-163.169|0.35|a|AM|US|PAGG|5|559|1|0|Kwigillingok Airport|
SGY|Skagway|59.46|-135.317|0.35|a|AM|US|PAGY|13|1082|1|1|Skagway Airport|
HNS|Haines|59.244|-135.524|0.35|a|AM|US|PAHN|5|1219|1|1|Haines Airport|
AKP|Anaktuvuk Pass|68.134|-151.743|0.35|a|AM|US|PAKP|641|1463|1|0|Anaktuvuk Pass Airport|
KOT|Kotlik|63.031|-163.533|0.35|a|AM|US|PFKO|5|1341|1|0|Kotlik Airport|
MKK|Molokai|21.153|-157.096|0.35|h|OC|US|PHMK|138|1369|2|1|Molokai Airport|
LNY|Lanai City|20.786|-156.951|0.35|h|OC|US|PHNY|399|1524|1|1|Lanai Airport|
CAW|Campos dos Goytacazes|-21.698|-41.302|0.25|h|AM|BR|SBCP|18|1544|1|1|Bartolomeu Lisandro Airport|
ATM|Altamira|-3.253|-52.254|0.35|h|AM|BR|SBHT|112|2003|1|1|Altamira Interstate Airport|
PET|Pelotas|-31.717|-52.328|0.35|a|AM|BR|SBPK|18|1979|1|1|João Simões Lopes Neto International Airport|
FKQ|Fakfak|-2.921|132.267|0.35|h|AS|ID|WASF|141|1040|1|1|Fakfak Airport|
LRE|Longreach|-23.432|144.277|0.35|h|OC|AU|YLRE|191|1936|1|1|Longreach Airport|
IRA|Kirakira|-10.45|161.898|0.35|h|OC|SB|AGGK|16|1334|1|0|Ngorangora Airport|
INU|Nauru|-0.548|166.92|0.5|h|OC|NR|ANYN|7|2150|1|1|Nauru International Airport|
MXH|Moro|-6.363|143.238|0.35|h|OC|PG|AYMR|835|1759|1|0|Moro Airport|
TIZ|Tari|-5.845|142.948|0.35|h|OC|PG|AYTA|1676|1584|1|0|Tari Airport|
VAI|Vanimo|-2.693|141.303|0.35|h|OC|PG|AYVN|3|1760|1|1|Vanimo Airport|
JEG|Aasiaat|68.722|-52.785|0.5|a|AM|GL|BGAA|23|798|1|0|Aasiaat Airport|
NAQ|Qaanaaq|77.489|-69.389|0.35|a|AM|GL|BGQQ|16|1010|1|0|Qaanaaq Airport|
JHS|Sisimiut|66.951|-53.729|0.5|a|AM|GL|BGSS|10|798|1|1|Sisimiut Airport|
CZH|Corozal (Belize)|18.382|-88.412|0.35|h|AM|BZ|MZCZ|12|669|1|1|Corozal Airport|
INB|Independence|16.535|-88.442|0.25|h|AM|BZ|MZSV|5|0|0|0|Independence Airport|
ZEL|Bella Bella|52.185|-128.157|0.35|a|AM|CA|CBBC|43|1127|1|1|Bella Bella (Campbell Island) Airport|
ZAT|Zhaotong|27.206|103.692|0.5|a|AS|CN|ZPZT|0|0|0|0|Zhaotong Zhaoyang Airport|
YKG|Kangirsuk|60.027|-69.999|0.35|a|AM|CA|CYAS|123|1073|1|0|Kangirsuk Airport|
YAY|St. Anthony|51.392|-56.083|0.35|a|AM|CA|CYAY|33|1219|1|1|St. Anthony Airport|
YBX|Blanc-Sablon|51.444|-57.185|0.5|a|AM|CA|CYBX|37|1371|1|1|Lourdes-de-Blanc-Sablon Airport|
YFH|Fort Hope|51.562|-87.908|0.35|a|AM|CA|CYFH|274|1066|1|0|Fort Hope Airport|
YGL|La Grande Rivière|53.625|-77.704|0.35|a|AM|CA|CYGL|195|1981|1|1|La Grande Rivière Airport|
YGR|Les Îles-de-la-Madeleine|47.425|-61.779|0.5|a|AM|CA|CYGR|11|1371|2|1|Îles-de-la-Madeleine Airport|
YGV|Havre-Saint-Pierre|50.282|-63.611|0.35|a|AM|CA|CYGV|38|1371|1|1|Havre-Saint-Pierre Airport|
YHI|Ulukhaktok|70.763|-117.806|0.35|a|AM|CA|CYHI|36|1310|1|0|Ulukhaktok Holman Airport|
YHY|Hay River|60.84|-115.783|0.35|a|AM|CA|CYHY|165|1828|2|1|Hay River / Merlyn Carter Airport|
YIO|Pond Inlet|72.689|-77.969|0.35|a|AM|CA|CYIO|55|1219|1|0|Pond Inlet Airport|
YKF|Waterloo (Canada)|43.461|-80.379|0.35|a|AM|CA|CYKF|321|2134|2|1|Region of Waterloo International Airport|
YPJ|Aupaluk|59.297|-69.6|0.35|a|AM|CA|CYLA|36|1073|1|0|Aupaluk Airport|
YMO|Moosonee|51.291|-80.608|0.35|a|AM|CA|CYMO|9|1219|2|1|Moosonee Airport|
YMT|Chibougamau|49.772|-74.528|0.35|a|AM|CA|CYMT|387|1979|1|1|Chapais Airport|
YUD|Umiujaq|56.536|-76.518|0.35|a|AM|CA|CYMU|76|1066|1|0|Umiujaq Airport|
YQK|Kenora|49.788|-94.363|0.25|a|AM|CA|CYQK|406|1767|1|1|Kenora Airport|
YQX|Gander|48.936|-54.568|0.5|a|AM|CA|CYQX|151|3108|2|1|Gander International Airport|
YSJ|Saint John|45.316|-65.89|0.5|a|AM|CA|CYSJ|109|2133|2|1|Saint John Airport|
YSK|Sanikiluaq|56.537|-79.25|0.35|a|AM|CA|CYSK|32|1158|1|0|Sanikiluaq Airport|
YTE|Kinngait|64.23|-76.527|0.35|a|AM|CA|CYTE|50|1219|1|0|Cape Dorset Airport|
YYE|Fort Nelson|58.836|-122.597|0.35|a|AM|CA|CYYE|382|1950|2|1|Fort Nelson Airport|
ZSJ|Sandy Lake|53.064|-93.344|0.35|a|AM|CA|CZSJ|290|1066|1|0|Sandy Lake Airport|
TOE|Tozeur|33.94|8.111|0.35|a|AF|TN|DTTZ|87|3225|1|1|Tozeur Nefta International Airport|
KOK|Kokkola|63.721|23.143|0.35|a|EU|FI|EFKK|26|2499|2|1|Kokkola-Pietarsaari Airport|
POR|Pori|61.462|21.8|0.25|a|EU|FI|EFPO|13|2350|2|1|Pori Airport|
NRL|North Ronaldsay|59.368|-2.434|0.25|a|EU|GB|EGEN|12|526|3|0|North Ronaldsay Airport|
PPW|Papa Westray|59.351|-2.9|0.25|a|EU|GB|EGEP|28|526|3|0|Papa Westray Airport|
ISC|St. Mary's|49.913|-6.292|0.35|a|EU|GB|EGHE|35|694|2|1|St. Mary's Airport|
MME|Teesside|54.509|-1.429|0.5|a|EU|GB|EGNV|37|2290|1|1|Teesside International Airport|
LKN|Leknes|68.152|13.609|0.5|a|EU|NO|ENLK|24|878|1|1|Leknes Airport|
OSY|Namsos|64.472|11.579|0.35|a|EU|NO|ENNM|2|837|1|1|Namsos Airport|
RVK|Rørvik|64.838|11.146|0.35|a|EU|NO|ENRM|4|879|1|1|Rørvik Airport, Ryum|
LYR|Longyearbyen|78.246|15.466|0.35|a|EU|NO|ENSB|27|2318|1|1|Svalbard Airport, Longyear|
SVJ|Svolvær|68.243|14.669|0.35|a|EU|NO|ENSH|8|946|1|1|Svolvær Airport, Helle|
SRP|Stord|59.792|5.341|0.35|a|EU|NO|ENSO|49|1199|1|1|Stord Airport, Sørstokken|
VAW|Vardø|70.355|31.045|0.35|a|EU|NO|ENSS|13|1129|1|1|Vardø Airport, Svartnes|
BZG|Bydgoszcz|53.097|17.978|0.5|a|EU|PL|EPBY|72|2499|1|1|Ignacy Jan Paderewski Bydgoszcz Airport|
RNB|Ronneby|56.267|15.265|0.35|a|EU|SE|ESDF|58|2331|1|1|Ronneby Airport|
KLR|Kalmar|56.686|16.288|0.35|a|EU|SE|ESMQ|5|2050|2|1|Kalmar Airport|
SFT|Skellefteå|64.625|21.077|0.35|a|EU|SE|ESNS|48|2520|1|1|Skellefteå Airport|
OSD|Östersund|63.194|14.504|0.35|a|EU|SE|ESNZ|376|2499|1|1|Åre Östersund Airport|
AGH|Ängelholm|56.296|12.847|0.35|a|EU|SE|ESTA|21|1944|1|1|Ängelholm-Helsingborg Airport|
SMS|Sainte-Marie (Madagascar)|-17.094|49.816|0.35|h|AF|MG|FMMS|2|1051|1|1|Sainte Marie Airport|
SVB|Sambava|-14.279|50.175|0.35|h|AF|MG|FMNS|6|1395|1|1|Sambava Airport|
TLE|Toliara|-23.383|43.728|0.35|h|AF|MG|FMST|9|2000|2|1|Toliara Airport|
NOV|Huambo|-12.809|15.761|0.35|h|AF|AO|FNHU|1703|2659|2|1|Albano Machado Airport|
SPP|Menongue|-14.658|17.72|0.35|h|AF|AO|FNME|1362|3500|1|1|Menongue Airport|
SZA|Soyo|-6.141|12.372|0.35|h|AF|AO|FNSO|5|1799|1|1|Soyo Airport|
SDD|Lubango|-14.925|13.577|0.35|h|AF|AO|FNUB|1761|3150|1|1|Lubango Mukanka International Airport|
INH|Inhambane|-23.876|35.409|0.35|h|AF|MZ|FQIN|9|1499|2|1|Inhambane Airport|
UEL|Quelimane|-17.855|36.869|0.35|h|AF|MZ|FQQL|11|1799|1|1|Quelimane Airport|
ERS|Windhoek Eros|-22.605|17.079|0.35|h|AF|NA|FYWE|1699|2249|2|1|Eros Airport|
KGA|Kananga|-5.9|22.469|0.35|h|AF|CD|FZUA|652|2200|1|1|Kananga Airport|
VDE|El Hierro Island|27.815|-17.887|0.35|a|AF|ES|GCHI|31|1249|1|1|El Hierro Airport|
ESU|Essaouira|31.397|-9.682|0.7|a|AF|MA|GMMI|117|2606|1|1|Essaouira-Mogador Airport|
OUZ|Zouérate|22.757|-12.482|0.35|h|AF|MR|GQPZ|341|2499|1|1|Tazadit Airport|
MQX|Mekele|13.467|39.534|0.35|h|AF|ET|HAMK|2254|3599|1|1|Mekele Alula Aba Nega Airport|
AKF|Kufra|24.179|23.314|0.35|a|AF|LY|HLKF|417|3659|2|1|Kufra Airport|
ACV|Arcata|40.978|-124.109|0.5|a|AM|US|KACV|67|1842|2|1|California Redwood Coast-Humboldt County Airport|
AIA|Alliance|42.053|-102.804|0.35|a|AM|US|KAIA|1198|2805|3|1|Alliance Municipal Airport|
ATY|Watertown (Dakota du Sud)|44.914|-97.155|0.35|a|AM|US|KATY|533|2102|2|1|Watertown Regional Airport|
BQK|Brunswick|31.259|-81.466|0.35|a|AM|US|KBQK|8|2438|1|1|Brunswick Golden Isles Airport|
BRO|Brownsville|25.907|-97.425|0.35|a|AM|US|KBRO|7|2255|2|1|Brownsville South Padre Island International Airport|
CDR|Chadron|42.838|-103.095|0.35|a|AM|US|KCDR|1005|1828|2|1|Chadron Municipal Airport|
CLL|College Station|30.589|-96.364|0.35|a|AM|US|KCLL|98|2133|2|1|Easterwood Field|
CPR|Casper|42.907|-106.462|0.35|a|AM|US|KCPR|1631|3098|2|1|Casper-Natrona County International Airport|
CSG|Columbus (Géorgie)|32.516|-84.94|0.35|a|AM|US|KCSG|121|2132|2|1|Columbus Airport|
DHN|Dothan|31.321|-85.45|0.35|a|AM|US|KDHN|122|2590|2|1|Dothan Regional Airport|
GCC|Gillette|44.349|-105.539|0.35|a|AM|US|KGCC|1330|2286|2|1|Northeast Wyoming Regional Airport|
GTR|Columbus Golden Triangle|33.45|-88.591|0.35|a|AM|US|KGTR|80|2439|1|1|Golden Triangle Regional Airport|
KGX|Grayling|62.895|-160.066|0.35|a|AM|US|PAGX|30|1219|1|0|Grayling Airport|
LBE|Latrobe|40.276|-79.405|0.25|a|AM|US|KLBE|365|2506|1|1|Arnold Palmer Regional Airport|
LCH|Lake Charles|30.126|-93.223|0.35|a|AM|US|KLCH|5|1981|2|1|Lake Charles Regional Airport|
LNK|Lincoln|40.845|-96.762|0.5|a|AM|US|KLNK|372|3932|3|1|Lincoln Airport|
LSE|La Crosse|43.879|-91.257|0.35|a|AM|US|KLSE|200|2664|3|1|La Crosse Regional Airport|
LUK|Cincinnati Lunken|39.102|-84.419|0.25|a|AM|US|KLUK|147|1859|3|1|Cincinnati Municipal Airport Lunken Field|
YUM|Yuma|32.651|-114.609|0.35|a|AM|US|KNYL|65|4053|3|1|Yuma International Airport / Marine Corps Air Station Yuma|
PVU|Provo|40.219|-111.722|0.7|a|AM|US|KPVU|1371|2622|2|1|Provo Municipal Airport|
RKS|Rock Springs|41.594|-109.065|0.35|a|AM|US|KRKS|2062|3048|2|1|Southwest Wyoming Regional Airport|
MQT|Marquette|46.351|-87.396|0.35|a|AM|US|KSAW|372|2765|1|1|Marquette Sawyer Regional Airport|
TYR|Tyler|32.354|-95.402|0.35|a|AM|US|KTYR|166|2540|3|1|Tyler Pounds Regional Airport|
VLD|Valdosta|30.782|-83.277|0.35|a|AM|US|KVLD|62|2439|2|1|Valdosta Regional Airport|
EAS|Saint-Sébastien|43.356|-1.791|0.7|a|EU|ES|LESO|5|1754|1|1|San Sebastián Airport|
DCM|Castres|43.556|2.289|0.35|a|EU|FR|LFCK|240|1825|1|1|Castres Mazamet Airport|
DLE|Dole|47.039|5.428|0.5|a|EU|FR|LFGJ|197|2230|1|1|Dole Tavaux Airport|
TLN|Hyères|43.097|6.146|0.5|a|EU|FR|LFTH|2|2119|2|1|Toulon-Hyères Airport|
FSP|Saint-Pierre|46.763|-56.175|0.35|a|AM|PM|LFVP|8|1800|1|1|Saint-Pierre Pointe-Blanche Airport|
AXD|Alexandroupolis|40.856|25.956|0.35|a|EU|GR|LGAL|7|2581|1|1|Alexandroupoli Democritus Airport|
GPA|Patras|38.151|21.426|0.7|a|EU|GR|LGRX|14|3351|1|1|Patras Araxos Agamemnon Airport|
SKU|Skiros Island|38.968|24.487|0.35|a|EU|GR|LGSY|13|3001|1|1|Skiros Airport|
LMP|Lampedusa|35.498|12.618|0.7|a|EU|IT|LICD|21|1800|1|1|Lampedusa Airport|
PNL|Pantelleria|36.817|11.969|0.5|a|EU|IT|LICG|191|1734|2|1|Pantelleria Airport|
SMA|Santa Maria (Açores)|36.971|-25.171|0.35|a|EU|PT|LPAZ|94|3048|1|1|Santa Maria Airport|
PXO|Porto Santo|33.073|-16.35|0.5|a|EU|PT|LPPS|104|3005|1|1|Porto Santo Airport|
ERC|Erzincan|39.71|39.527|0.35|a|AS|TR|LTCD|1153|3000|1|1|Erzincan Airport|
KSY|Kars|40.562|43.115|0.5|a|AS|TR|LTCF|1795|3500|1|1|Kars Airport|
BAL|Batman|37.929|41.117|0.5|a|AS|TR|LTCJ|555|3048|1|1|Batman Airport|
MSR|Muş|38.748|41.661|0.5|a|AS|TR|LTCK|1267|3550|1|1|Muş Airport|
KCM|Kahramanmaraş|37.539|36.954|0.35|a|AS|TR|LTCN|525|2300|1|1|Kahramanmaraş Airport|
JBQ|La Isabela|18.573|-69.986|0.5|h|AM|DO|MDJB|30|1649|1|1|La Isabela International Airport|
FRS|San Benito|16.914|-89.866|0.35|h|AM|GT|MGMM|130|2999|1|1|Mundo Maya International Airport|
CME|Ciudad del Carmen|18.652|-91.799|0.35|h|AM|MX|MMCE|3|2200|1|1|Ciudad del Carmen International Airport|
TPQ|Tepic|21.42|-104.842|0.5|h|AM|MX|MMEP|920|3100|1|1|Amado Nervo National Airport|
CLQ|Colima|19.277|-103.577|0.35|h|AM|MX|MMIA|752|2300|1|1|Licenciado Miguel de la Madrid International Airport|
PXM|Puerto Escondido|15.877|-97.089|0.7|h|AM|MX|MMPS|90|2300|1|1|Puerto Escondido International Airport|
FON|La Fortuna|10.469|-84.579|0.35|h|AM|CR|MRAN|104|800|1|1|La Fortuna Arenal Airport|
ATC|Arthur's Town|24.629|-75.674|0.35|a|AM|BS|MYCA|5|2138|2|1|Arthur's Town Airport|
TBI|Cat Island|24.315|-75.452|0.35|a|AM|BS|MYCB|2|1517|1|1|New Bight Airport|
TVU|Matei|-16.691|-179.877|0.35|h|OC|FJ|NFNM|18|985|1|0|Matei Airport|
SVU|Savusavu|-16.803|179.341|0.35|h|OC|FJ|NFNS|5|863|1|0|Savusavu Airport|
XMH|Manihi|-14.435|-146.068|0.35|h|OC|PF|NTGI|4|929|1|1|Manihi Airport|
UAP|Ua Pou|-9.347|-140.08|0.35|h|OC|PF|NTMP|5|829|1|1|Ua Pou Airport|
UAH|Ua Huka|-8.936|-139.554|0.35|h|OC|PF|NTMU|49|754|1|1|Ua Huka Airport|
MAU|Maupiti|-16.427|-152.244|0.35|h|OC|PF|NTTP|5|955|1|1|Maupiti Airport|
SLH|Sola|-13.852|167.537|0.35|h|OC|VU|NVSC|2|829|1|0|Sola Airport|
LNE|Lonorore|-15.866|168.172|0.35|h|OC|VU|NVSO|13|662|1|0|Lonorore Airport|
LIF|Lifou|-20.775|167.239|0.35|h|OC|NC|NWWL|28|1100|1|1|Lifou Airport|
NPL|New Plymouth|-39.009|174.179|0.35|a|OC|NZ|NZNP|30|1310|3|1|New Plymouth Airport|
NPE|Napier|-39.466|176.87|0.35|a|OC|NZ|NZNR|2|1749|2|1|Hawke's Bay Airport|
ROT|Rotorua|-38.109|176.317|0.35|a|OC|NZ|NZRO|285|1621|3|1|Rotorua Regional Airport|
TRG|Tauranga|-37.672|176.196|0.35|a|OC|NZ|NZTG|4|1825|5|1|Tauranga Airport|
BHE|Blenheim|-41.518|173.87|0.35|a|OC|NZ|NZWB|33|1424|3|1|Woodbourne Airport|
ABT|Al-Baha|20.299|41.636|0.5|h|AS|SA|OEBA|1672|3350|1|1|King Saud Bin Abdulaziz (Al Baha) Airport|
BHH|Bisha|19.984|42.621|0.35|h|AS|SA|OEBH|1185|3050|1|1|Bisha Airport|
EAM|Najran|17.611|44.419|0.5|h|AS|SA|OENG|1214|3050|1|1|Najran Domestic Airport|
LFM|Lamerd|27.373|53.189|0.25|a|AS|IR|OISR|408|3054|1|1|Lamerd Airport|
ADU|Ardabil|38.326|48.424|0.35|a|AS|IR|OITL|1315|3298|1|1|Ardabil Airport|
OMH|Urmia|37.668|45.069|0.35|a|AS|IR|OITR|1324|3248|1|1|Urmia Airport|
RYK|Rahim Yar Khan|28.384|70.28|0.35|a|AS|PK|OPRK|83|2999|1|1|Shaikh Zaid Airport|
CYF|Chefornak|60.137|-164.279|0.25|a|AM|US|PACK|15|984|1|0|Chefornak Airport|
CDV|Cordova|60.492|-145.478|0.35|a|AM|US|PACV|16|2286|2|1|Merle K (Mudhole) Smith Airport|
DLG|Dillingham|59.045|-158.505|0.5|a|AM|US|PADL|25|1950|1|1|Dillingham Airport|
DUT|Dutch Harbor|53.899|-166.545|0.5|a|AM|US|PADU|7|1371|1|1|Tom Madsen (Dutch Harbor) Airport|
KKH|Kongiganak|59.961|-162.881|0.25|a|AM|US|PADY|9|731|1|0|Kongiganak Airport|
EEK|Eek|60.213|-162.044|0.25|a|AM|US|PAEE|4|988|1|0|Eek Airport|
ENA|Kenai|60.571|-151.245|0.35|a|AM|US|PAEN|30|2394|3|1|Kenai Municipal Airport|
SHG|Shungnak|66.888|-157.162|0.35|a|AM|US|PAGH|60|1219|1|0|Shungnak Airport|
GST|Gustavus|58.425|-135.707|0.35|a|AM|US|PAGS|11|2048|2|1|Gustavus Airport|
HCR|Holy Cross|62.188|-159.775|0.35|a|AM|US|PAHC|21|1219|1|0|Holy Cross Airport|
KPN|Kipnuk|59.932|-164.028|0.25|a|AM|US|PAKI|3|975|1|0|Kipnuk Airport|
KAL|Kaltag|64.319|-158.742|0.25|a|AM|US|PAKV|55|1214|1|0|Kaltag Airport|
KLW|Klawock|55.579|-133.076|0.35|a|AM|US|PAKW|24|1524|1|1|Klawock Airport|
NUL|Nulato|64.729|-158.074|0.35|a|AM|US|PANU|122|1222|1|0|Nulato Airport|
ANV|Anvik|62.647|-160.191|0.35|a|AM|US|PANV|89|1219|1|0|Anvik Airport|
OBU|Kobuk|66.912|-156.897|0.35|a|AM|US|PAOB|42|1225|1|0|Kobuk Airport|
HNH|Hoonah|58.096|-135.41|0.35|a|AM|US|PAOH|6|1026|1|1|Hoonah Airport|
OOK|Toksook Bay|60.541|-165.087|0.35|a|AM|US|PAOO|18|975|1|0|Toksook Bay Airport|
STG|St George (Alaska)|56.577|-169.664|0.35|a|AM|US|PAPB|38|1518|1|0|St George Airport|
SHH|Shishmaref|66.25|-166.089|0.35|a|AM|US|PASH|4|1523|1|1|Shishmaref Airport|
SIT|Sitka|57.047|-135.362|0.5|a|AM|US|PASI|6|2194|1|1|Sitka Rocky Gutierrez Airport|
SNP|St Paul Island|57.166|-170.223|0.35|a|AM|US|PASN|19|1981|1|1|St Paul Island Airport|
TLA|Teller|65.24|-166.339|0.35|a|AM|US|PATE|90|909|1|0|Teller Airport|
KVL|Kivalina|67.735|-164.56|0.35|a|AM|US|PAVL|4|914|1|0|Kivalina Airport|
AKI|Akiak|60.903|-161.231|0.25|a|AM|US|PFAK|9|975|1|0|Akiak Airport|
KWT|Kwethluk|60.79|-161.444|0.25|a|AM|US|PFKW|8|975|1|0|Kwethluk Airport|
KWA|Kwajalein|8.72|167.732|0.35|h|OC|MH|PKWA|3|2032|1|1|Bucholz Army Air Field|
PNI|Pohnpei Island|6.985|158.21|0.35|h|OC|FM|PTPN|3|2011|1|1|Pohnpei International Airport|
OBO|Obihiro|42.733|143.217|0.5|a|AS|JP|RJCB|154|2499|1|1|Tokachi-Obihiro Airport|
UBJ|Ube|33.93|131.279|0.35|a|AS|JP|RJDC|7|2499|1|1|Yamaguchi Ube Airport|
TSJ|Tsushima|34.285|129.331|0.35|a|AS|JP|RJDT|65|1900|1|1|Tsushima Airport|
GAJ|Yamagata|38.412|140.371|0.35|a|AS|JP|RJSC|108|1999|1|1|Yamagata Airport|
RSU|Yeosu|34.842|127.617|0.5|a|AS|KR|RKJY|16|2100|1|1|Yeosu Airport|
HIN|Sacheon|35.089|128.072|0.35|a|AS|KR|RKPS|8|2743|2|1|Sacheon Airport / Sacheon Air Base|
USN|Ulsan|35.593|129.352|0.35|a|AS|KR|RKPU|14|1999|1|1|Ulsan Airport|
KPO|Pohang|35.988|129.42|0.35|a|AS|KR|RKTH|21|2133|1|1|Pohang Airport (G-815/K-3)|
CBO|Cotabato|7.165|124.21|0.35|h|AS|PH|RPMC|58|1900|1|1|Cotabato (Awang) Airport|
SUG|Surigao City|9.756|125.481|0.35|h|AS|PH|RPMS|6|1707|1|1|Surigao Airport|
TUG|Tuguegarao City|17.643|121.733|0.35|h|AS|PH|RPUT|21|1967|1|1|Tuguegarao Airport|
RXS|Roxas City|11.598|122.752|0.35|h|AS|PH|RPVR|3|1890|1|1|Roxas Airport|
USU|Coron|12.122|120.101|0.5|h|AS|PH|RPVV|45|1005|1|0|Francisco B. Reyes (Busuanga) Airport|
EQS|Esquel|-42.908|-71.14|0.35|a|AM|AR|SAVE|799|2399|2|1|Esquel Brigadier Antonio Parodi International Airport|
MDQ|Mar del Plata|-37.934|-57.573|0.5|a|AM|AR|SAZM|22|2200|1|1|Ástor Piazzola International Airport|
JTC|Bauru|-22.161|-49.07|0.35|h|AM|BR|SBAE|598|2009|1|1|Bauru/Arealva–Moussa Nakhal Tobias State Airport|
BVB|Boa Vista (Brésil)|2.846|-60.691|0.5|h|AM|BR|SBBV|84|2699|1|1|Atlas Brasil Cantanhede International Airport|
CAC|Cascavel|-25.0|-53.501|0.35|h|AM|BR|SBCA|756|1770|1|1|Coronel Adalberto Mendes da Silva Airport|
CFB|Cabo Frio|-22.921|-42.072|0.35|h|AM|BR|SBCB|7|2549|1|1|Cabo Frio Airport|
CXJ|Caxias do Sul|-29.197|-51.188|0.35|a|AM|BR|SBCX|753|1669|1|1|Hugo Cantergiani Regional Airport|
DOU|Dourados|-22.203|-54.928|0.35|h|AM|BR|SBDO|458|1950|1|1|Dourados Airport|
FEN|Fernando de Noronha|-3.855|-32.423|0.35|h|AM|BR|SBFN|59|1844|1|1|Fernando de Noronha Airport|
IPN|Ipatinga|-19.471|-42.488|0.35|h|AM|BR|SBIP|240|2004|1|1|Usiminas Airport|
MOC|Montes Claros|-16.707|-43.819|0.35|h|AM|BR|SBMK|668|2100|1|1|Mário Ribeiro Airport|
MCP|Macapá|0.051|-51.072|0.5|h|AM|BR|SBMQ|17|2100|1|1|Macapá - Alberto Alcolumbre International Airport|
OPS|Sinop (Brésil)|-11.885|-55.586|0.5|h|AM|BR|SBSI|374|1630|1|1|Presidente João Batista Figueiredo Airport|
SJK|São José Dos Campos|-23.229|-45.861|0.35|h|AM|BR|SBSJ|646|2676|1|1|Professor Urbano Ernesto Stumpf Airport|
OCC|Coca|-0.457|-76.99|0.35|h|AM|EC|SECO|254|2060|1|1|Francisco de Orellana Airport|
CUE|Cuenca|-2.889|-78.984|0.35|h|AM|EC|SECU|2532|1900|1|1|Mariscal Lamar Airport|
IBE|Ibagué|4.422|-75.133|0.35|h|AM|CO|SKIB|914|1799|1|1|Perales Airport|
MTR|Montería|8.824|-75.826|0.5|h|AM|CO|SKMR|12|2297|1|1|Los Garzones Airport|
MVP|Mitú|1.254|-70.234|0.35|h|AM|CO|SKMU|207|1794|1|1|Fabio Alberto Leon Bentley Airport|
PCR|Puerto Carreño|6.185|-67.493|0.35|h|AM|CO|SKPC|54|1800|1|1|German Olano Airport|
PDA|Puerto Inírida|3.854|-67.906|0.35|h|AM|CO|SKPD|140|1801|1|1|Obando Cesar Gaviria Trujillo Airport|
PSO|Pasto|1.397|-77.291|0.5|h|AM|CO|SKPS|1814|2311|1|1|Antonio Nariño Airport|
PEM|Puerto Maldonado|-12.614|-69.229|0.35|h|AM|PE|SPTU|201|3499|1|1|Padre Aldamiz International Airport|
PDP|Punta del Este|-34.855|-55.094|0.5|a|AM|UY|SULS|29|2132|2|1|Capitan Corbeta CA Curbelo International Airport|
VIG|El Vigía|8.624|-71.673|0.5|h|AM|VE|SVVG|76|3244|1|1|Juan Pablo Pérez Alfonso Airport|
TLT|Tuluksak|61.087|-160.923|0.35|a|AM|US|TLT|9|1005|1|0|Tuluksak Airport|
PQS|Pilot Station|61.962|-162.942|0.35|a|AM|US|US-8450|144|0|0|0|Pilot Station Airport|
URJ|Uray|60.103|64.827|0.35|a|AS|RU|USHU|58|2200|1|1|Uray Airport|
KVX|Kirov|58.504|49.348|0.5|a|EU|RU|USKK|146|2203|2|1|Pobedilovo Airport|
AZN|Andijan|40.728|72.294|0.5|a|AS|UZ|UZFA|462|3297|1|1|Andijan International Airport|
JLR|Jabalpur|23.178|80.052|0.5|h|AS|IN|VAJB|495|2749|1|1|Jabalpur Airport|
CXB|Cox's Bazar|21.458|91.963|0.5|h|AS|BD|VGCB|4|2069|1|1|Cox's Bazar Airport|
JSR|Jashore|23.184|89.161|0.35|h|AS|BD|VGJR|6|2438|1|1|Jessore Airport|
RJA|Rajahmundry|17.106|81.813|0.5|h|AS|IN|VORY|46|3165|1|1|Rajahmundry Airport|
PHS|Phitsanulok|16.783|100.279|0.35|h|AS|TH|VTPP|47|3000|1|1|Phitsanulok Airport|
UBP|Ubon Ratchathani|15.251|104.87|0.5|h|AS|TH|VTUU|124|3001|1|1|Ubon Ratchathani Airport|
UIH|Quy Nohn|13.955|109.042|0.35|h|AS|VN|VVPC|24|3051|1|1|Phu Cat Airport|
PXU|Pleiku|14.005|108.017|0.35|h|AS|VN|VVPK|742|2399|1|1|Pleiku Airport|
AKY|Sittwe|20.133|92.871|0.35|h|AS|MM|VYSW|8|1829|1|1|Sittwe Airport|
BMU|Bima|-8.537|118.685|0.35|h|AS|ID|WADB|1|1647|1|1|Sultan Muhammad Salahuddin Airport|
TMC|Sumba Tambolaka|-9.409|119.243|0.5|h|AS|ID|WATK|49|1799|1|1|Tambolaka Airport|
PKY|Palangkaraya|-2.227|113.943|0.5|h|AS|ID|WAGG|25|2499|1|1|Tjilik Riwut Airport|
MKQ|Merauke|-8.524|140.42|0.5|h|AS|ID|WAKK|3|1850|1|1|Mopah International Airport|
LUV|Langgur|-5.76|132.759|0.35|h|AS|ID|WAPF|24|2350|1|1|Karel Sadsuitubun Airport|
BEJ|Tanjung Redeb - Borneo Island|2.148|117.431|0.5|h|AS|ID|WAQT|18|1409|1|1|Kalimarau Airport|
MLG|Malang|-7.929|112.714|0.35|h|AS|ID|WARA|526|2499|2|1|Abdul Rachman Saleh Airport|
LWY|Lawas|4.849|115.408|0.35|h|AS|MY|WBGW|2|686|1|0|Lawas Airport|
TNJ|Tanjung Pinang-Bintan Island|0.924|104.533|0.35|h|AS|ID|WIDN|16|2249|1|1|Raja Haji Fisabilillah International Airport|
ALH|Albany (Australie)|-34.943|117.809|0.35|a|OC|AU|YABA|71|1800|2|1|Albany Airport|
BQB|Busselton|-33.687|115.4|0.35|a|OC|AU|YBLN|17|2460|1|1|Busselton Margaret River Regional Airport|
PPP|Proserpine|-20.494|148.554|0.5|h|OC|AU|YBPN|25|2072|1|1|Proserpine Whitsunday Coast Airport|
DMD|Doomadgee|-17.94|138.822|0.35|h|OC|AU|YDMG|47|1655|1|1|Doomadgee Airport|
GET|Geraldton|-28.796|114.707|0.35|a|OC|AU|YGEL|37|2389|3|1|Geraldton Airport|
LDH|Lord Howe Island|-31.538|159.075|0.35|a|OC|AU|YLHI|2|885|1|0|Lord Howe Island Airport|
MIM|Merimbula|-36.909|149.901|0.35|a|OC|AU|YMER|2|1602|1|1|Merimbula Airport|
MNG|Maningrida|-12.056|134.234|0.35|h|OC|AU|YMGD|37|1530|1|1|Maningrida Airport|
MOV|Moranbah|-22.058|148.077|0.35|h|OC|AU|YMRB|235|1524|1|1|Moranbah Airport|
ONG|Mornington Island|-16.663|139.178|0.35|h|OC|AU|YMTI|10|1520|1|0|Mornington Island Airport|
PBO|Paraburdoo|-23.171|117.745|0.35|h|OC|AU|YPBO|429|2132|1|1|Paraburdoo Airport|
LEA|Exmouth|-22.235|114.09|0.35|h|OC|AU|YPLM|6|3047|1|1|Learmonth Airport|
RMA|Roma|-26.545|148.775|0.35|h|OC|AU|YROM|315|1503|2|1|Roma Airport|
DBO|Dubbo|-32.217|148.575|0.5|a|OC|AU|YSDU|285|1708|2|1|Dubbo City Regional Airport|
WGA|Wagga Wagga|-35.163|147.468|0.35|a|OC|AU|YSWG|221|1769|2|1|Wagga Wagga Airport|
BWT|Burnie|-40.997|145.726|0.35|a|OC|AU|YWYY|19|1649|2|1|Wynyard Airport|
KKI|Akiachak|60.914|-161.493|0.25|a|AM|US|PFZK|7|1005|2|0|Akiachak Airport|
AEB|Baise|23.721|106.96|0.35|h|AS|CN|ZGBS|149|2499|1|1|Baise (Bose) Bama Airport|
HJJ|Huaihua|27.443|109.705|0.5|a|AS|CN|ZGCJ|269|2200|1|0|Huaihua Zhijiang Airport|
LLF|Yongzhou|26.339|111.61|0.5|a|AS|CN|ZGLG|104|2599|1|0|Yongzhou Lingling Airport|
WUZ|Wuzhou|23.403|111.093|0.35|h|AS|CN|ZGWZ|109|2499|1|1|Wuzhou Xijiang Airport|
YZY|Zhangye|38.802|100.675|0.5|a|AS|CN|ZLZY|1609|3000|1|0|Zhangye Ganzhou Airport|
SYM|Pu'er|22.793|100.959|0.5|h|AS|CN|ZPSM|0|2470|1|0|Pu'er Simao Airport|
BPX|Bangda|30.554|97.108|0.5|a|AS|CN|ZUBD|4334|4500|1|1|Qamdo Bangda Airport|
HZH|Liping|26.322|109.15|0.25|a|AS|CN|ZUNP|494|2200|1|0|Liping Airport|
AOG|Anshan|41.105|122.854|0.35|a|AS|CN|ZYAS|0|2599|1|0|Anshan Teng'ao Airport / Anshan Air Base|
CHG|Shuangta|41.538|120.435|0.35|a|AS|CN|ZYCY|173|2000|1|0|Chaoyang Airport|
HEK|Heihe|50.172|127.309|0.5|a|AS|CN|ZYHE|319|2499|1|1|Heihe Aihui Airport|
OHE|Mohe|52.917|122.423|0.5|a|AS|CN|ZYMH|560|2200|1|1|Mohe Gulian Airport|
TNK|Tununak|60.57|-165.247|0.35|a|AM|US|4KA|4|1005|2|0|Tununak Airport|
PND|Punta Gorda (Belize)|16.102|-88.808|0.35|h|AM|BZ|MZPG|2|722|1|1|Punta Gorda Airport|
YAX|Angling Lake|53.849|-89.579|0.35|a|AM|CA|CKB6|217|1097|1|0|Wapekeka Airport|
WNN|Wunnumin Lake|52.894|-89.289|0.35|a|AM|CA|CKL3|250|1066|1|0|Wunnumin Lake Airport|
YAG|Fort Frances|48.656|-93.443|0.25|a|AM|CA|CYAG|343|1371|2|1|Fort Frances Municipal Airport|
YER|Fort Severn|56.019|-87.676|0.35|a|AM|CA|CYER|15|1066|1|0|Fort Severn Airport|
ZRJ|Round Lake|52.944|-91.313|0.35|a|AM|CA|CZRJ|297|1066|1|0|Round Lake (Weagamow Lake) Airport|
INZ|In Salah|27.251|2.512|0.5|a|AF|DZ|DAUI|273|3000|1|1|In Salah Airport|
JYV|Jyväskylän Maalaiskunta|62.4|25.678|0.35|a|EU|FI|EFJY|140|2600|1|1|Jyväskylä Airport|
KEM|Kemi|65.779|24.582|0.35|a|EU|FI|EFKE|19|2503|1|1|Kemi-Tornio Airport|
NDY|Sanday|59.25|-2.577|0.25|a|EU|GB|EGES|21|466|3|0|Sanday Airport|
FDE|Førde|61.391|5.757|0.35|a|EU|NO|ENBL|319|940|1|1|Førde Airport, Bringeland|
HVG|Honningsvåg|71.01|25.984|0.35|a|EU|NO|ENHV|13|879|1|1|Honningsvåg Airport, Valan|
SOJ|Sørkjosen|69.787|20.959|0.35|a|EU|NO|ENSR|5|918|1|1|Sørkjosen Airport|
CAB|Cabinda|-5.598|12.188|0.35|h|AF|AO|FNCA|20|2499|1|1|Cabinda Airport|
MDK|Mbandaka|0.023|18.289|0.35|h|AF|CD|FZEA|317|2201|1|1|Mbandaka Airport|
CKB|Clarksburg|39.297|-80.228|0.35|a|AM|US|KCKB|371|2377|1|1|North Central West Virginia Airport|
ELD|El Dorado|33.221|-92.813|0.35|a|AM|US|KELD|84|2011|1|1|South Arkansas Regional Airport at Goodwin Field|
EWB|New Bedford|41.676|-70.957|0.35|a|AM|US|KEWB|24|1645|2|1|New Bedford Regional Airport|
HYA|Hyannis|41.669|-70.28|0.5|a|AM|US|KHYA|16|1653|2|1|Cape Cod Gateway Airport|
SPI|Springfield (Illinois)|39.844|-89.678|0.35|a|AM|US|KSPI|182|2438|3|1|Abraham Lincoln Capital Airport|
BOC|Isla Colón|9.341|-82.251|0.35|h|AM|PA|MPBO|3|1499|1|1|Bocas del Toro "Isla Colón" International Airport|
CYO|Cayo Largo del Sur|21.617|-81.546|0.25|h|AM|CU|MUCL|3|3008|1|1|Vilo Acuña International Airport|
CYB|Cayman Brac|19.687|-79.883|0.35|h|AM|KY|MWCB|2|1828|1|1|Charles Kirkconnell International Airport|
AIT|Aitutaki|-18.837|-159.761|0.35|h|OC|CK|NCAI|4|1804|1|1|Aitutaki Airport|
RUR|Rurutu|-22.434|-151.361|0.35|h|OC|PF|NTAR|5|1449|1|1|Rurutu Airport|
TUB|Tubuai|-23.365|-149.524|0.35|h|OC|PF|NTAT|2|1499|1|1|Tubuai Airport|
TIH|Tikehau|-15.12|-148.231|0.35|h|OC|PF|NTGC|2|1199|1|1|Tikehau Airport|
AHE|Ahe Atoll|-14.428|-146.257|0.35|h|OC|PF|NTHE|3|1239|1|1|Ahe Airport|
TKX|Takaroa|-14.456|-145.025|0.35|h|OC|PF|NTKR|4|1052|1|1|Takaroa Airport|
DEA|Dera Ghazi Khan|29.961|70.486|0.25|a|AS|PK|OPDG|150|1980|1|1|Dera Ghazi Khan Airport|
NME|Nightmute|60.469|-164.704|0.35|a|AM|US|PAGT|1|975|1|0|Nightmute Airport|
WTK|Noatak|67.561|-162.98|0.35|a|AM|US|PAWN|27|1216|1|0|Noatak Airport|
AET|Allakaket|66.552|-152.622|0.35|a|AM|US|PFAL|134|1219|1|0|Allakaket Airport|
CIJ|Cobija|-11.039|-68.783|0.35|h|AM|BO|SLCO|271|2000|1|1|Capitán Aníbal Arab Airport|
KNG|Kaimana|-3.645|133.695|0.35|h|AS|ID|WASK|6|1599|1|1|Utarom Airport|
MOF|Maumere|-8.64|122.238|0.35|h|AS|ID|WATC|35|1822|1|1|Frans Xavier Seda Airport|
EPR|Esperance|-33.684|121.823|0.35|a|OC|AU|YESP|143|1499|2|1|Esperance Airport|
NLK|Île Norfolk|-29.042|167.939|0.35|a|OC|NF|YSNF|113|1950|2|1|Norfolk Island International Airport|
NUP|Nunapitchuk|60.906|-162.44|0.25|a|AM|US|PPIT|4|914|2|0|Nunapitchuk Airport|
ATT|Atmautluak|60.867|-162.273|0.35|a|AM|US|4A2|5|914|1|0|Atmautluak Airport|
KOZ|Ouzinkie|57.942|-152.464|0.35|a|AM|US|4K5|17|1005|1|0|Ouzinkie Airport|
WTL|Tuntutuliak|60.351|-162.654|0.35|a|AM|US|A61|5|915|1|0|Tuntutuliak Airport|
BNY|Anua|-11.302|159.798|0.35|h|OC|SB|AGGB|18|666|1|0|Bellona/Anua Airport|
RNL|Rennell Island|-11.55|160.063|0.35|h|OC|SB|AGGR|168|672|1|0|Rennell/Tingoa Airport|
NNB|Santa Ana Island|-10.848|162.454|0.35|h|OC|SB|AGGT|1|809|1|0|Santa Ana Airport|
VAO|Suavanao|-7.586|158.731|0.35|h|OC|SB|AGGV|6|850|1|0|Suavanao Airport|
KGE|Kagau Island|-7.33|157.585|0.35|h|OC|SB|AGKG|9|740|1|0|Kaghau Airport|
RBV|Ramata|-8.168|157.643|0.35|h|OC|SB|AGRM|0|762|1|0|Ramata Airport|
MIS|Misima Island|-10.689|152.838|0.25|h|OC|PG|AYMS|8|1199|1|0|Misima Island Airport|
CNP|Neerlerit Inaat|70.743|-22.65|0.35|a|AM|GL|BGCO|14|1000|1|0|Neerlerit Inaat Airport|
JSU|Maniitsoq|65.412|-52.939|0.35|a|AM|GL|BGMQ|28|798|1|1|Maniitsoq Airport|
JFR|Paamiut|62.015|-49.671|0.35|a|AM|GL|BGPT|37|798|1|1|Paamiut Airport|
JQA|Uummannaq|70.734|-52.696|0.35|a|AM|GL|BGUQ|88|900|1|0|Qaarsut Airport|
ORZ|Orange Walk|18.047|-88.584|0.25|h|AM|BZ|MZTH|21|0|0|0|H.E Alfredo Martinez (Tower Hill) Airstrip|
YRG|Rigolet|54.18|-58.458|0.35|a|AM|CA|CCZ2|55|762|1|0|Rigolet Airport|
YNO|North Spirit Lake|52.49|-92.971|0.35|a|AM|CA|CKQ3|330|1066|1|0|North Spirit Lake Airport|
KIF|Kingfisher Lake|53.013|-89.855|0.35|a|AM|CA|CNM5|264|1072|1|0|Kingfisher Lake Airport|
LCR|La Chorrera|-1.456|-72.801|0.35|h|AM|CO|CO-LCR|172|0|0|0|Virgilio Barco Vargas (La Chorrera) Airport|
ZTB|Tête-à-la-Baleine|50.674|-59.384|0.35|a|AM|CA|CTB6|33|499|1|0|Tête-à-la-Baleine Airport|
ZLT|La Tabatière|50.831|-58.976|0.35|a|AM|CA|CTU5|31|0|0|0|La Tabatière Airport|
YAB|Arctic Bay|73.006|-85.046|0.35|a|AM|CA|CYAB|22|1199|1|0|Arctic Bay Airport|
YAC|Cat Lake|51.727|-91.824|0.35|a|AM|CA|CYAC|410|1188|1|0|Cat Lake Airport|
XKS|Kasabonika|53.525|-88.643|0.5|a|AM|CA|CYAQ|205|1066|1|0|Kasabonika Airport|
YAT|Attawapiskat|52.928|-82.432|0.35|a|AM|CA|CYAT|9|1066|1|0|Attawapiskat Airport|
YCD|Nanaimo|49.055|-123.87|0.5|a|AM|CA|CYCD|28|2012|1|1|Nanaimo Airport|
YCG|Castlegar|49.296|-117.632|0.35|a|AM|CA|CYCG|495|1615|1|1|Castlegar/West Kootenay Regional Airport|
YFA|Fort Albany|52.203|-81.695|0.35|a|AM|CA|CYFA|15|1097|1|0|Fort Albany Airport|
YFS|Fort Simpson|61.76|-121.237|0.35|a|AM|CA|CYFS|169|1828|1|1|Fort Simpson Airport|
YGH|Fort Good Hope|66.241|-128.648|0.35|a|AM|CA|CYGH|82|1351|1|0|Fort Good Hope Airport|
YGP|Gaspé|48.775|-64.482|0.35|a|AM|CA|CYGP|34|1672|1|1|Michel-Pouliot Gaspé Airport|
YGX|Gillam|56.357|-94.712|0.35|a|AM|CA|CYGX|145|1524|1|0|Gillam Airport|
YQC|Quaqtaq|61.046|-69.618|0.35|a|AM|CA|CYHA|31|1072|1|0|Quaqtaq Airport|
YNS|Nemiscau|51.691|-76.136|0.35|a|AM|CA|CYHH|244|1524|1|0|Nemiscau Airport|
YHP|Poplar Hill|52.113|-94.256|0.35|a|AM|CA|CYHP|334|1066|1|0|Poplar Hill Airport|
YIK|Ivujivik|62.417|-77.925|0.35|a|AM|CA|CYIK|38|1073|1|0|Ivujivik Airport|
YWB|Kangiqsujuaq|61.589|-71.929|0.35|a|AM|CA|CYKG|153|1070|1|0|Kangiqsujuaq (Wakeham Bay) Airport|
AKV|Akulivik|60.819|-78.149|0.35|a|AM|CA|CYKO|23|1069|1|0|Akulivik Airport|
YLH|Lansdowne House|52.196|-87.934|0.35|a|AM|CA|CYLH|254|1066|1|0|Lansdowne House Airport|
YNC|Wemindji|53.011|-78.831|0.35|a|AM|CA|CYNC|20|1070|1|0|Wemindji Airport|
YOJ|High Level|58.621|-117.165|0.35|a|AM|CA|CYOJ|338|1524|1|1|High Level Airport|
YPN|Port-Menier|49.836|-64.289|0.35|a|AM|CA|CYPN|51|1489|1|1|Port-Menier Airport|
YPR|Prince Rupert|54.286|-130.445|0.35|a|AM|CA|CYPR|35|1828|1|1|Prince Rupert Airport|
YPY|Fort Chipewyan|58.767|-111.117|0.35|a|AM|CA|CYPY|232|1524|1|1|Fort Chipewyan Airport|
YQY|Sydney (Canada)|46.161|-60.05|0.35|a|AM|CA|CYQY|62|2154|2|1|Sydney / J.A. Douglas McCurdy Airport|
YRB|Resolute Bay|74.717|-94.969|0.35|a|AM|CA|CYRB|66|1981|1|0|Resolute Bay Airport|
YSY|Sachs Harbour|71.994|-125.243|0.25|a|AM|CA|CYSY|86|1219|1|0|Sachs Harbour (David Nasogaluak Jr. Saaryuaq) Airport|
YTQ|Tasiujaq|58.668|-69.956|0.35|a|AM|CA|CYTQ|37|1072|1|0|Tasiujaq Airport|
YVM|Qikiqtarjuaq|67.547|-64.031|0.35|a|AM|CA|CYVM|6|1158|1|0|Qikiqtarjuaq Airport|
YWJ|Déline|65.211|-123.436|0.35|a|AM|CA|CYWJ|214|1198|1|0|Déline Airport|
YWP|Webequie|52.959|-87.375|0.35|a|AM|CA|CYWP|209|1066|1|0|Webequie Airport|
YXX|Abbotsford|49.025|-122.361|0.5|a|AM|CA|CYXX|59|2926|2|1|Abbotsford International Airport|
YYB|North Bay|46.364|-79.423|0.35|a|AM|CA|CYYB|370|3048|3|1|North Bay Jack Garland Airport|
YZG|Salluit|62.179|-75.667|0.35|a|AM|CA|CYZG|226|1073|1|0|Salluit Airport|
YZT|Port Hardy|50.681|-127.367|0.35|a|AM|CA|CYZT|22|1524|3|1|Port Hardy Airport|
ZEM|Eastmain River|52.226|-78.522|0.35|a|AM|CA|CZEM|7|1070|1|0|Eastmain River Airport|
ZFN|Tulita|64.909|-125.57|0.35|a|AM|CA|CZFN|101|1199|1|0|Tulita Airport|
ZKE|Kashechewan|52.283|-81.678|0.35|a|AM|CA|CZKE|11|1189|1|0|Kashechewan Airport|
ZPB|Sachigo Lake|53.891|-92.196|0.35|a|AM|CA|CZPB|267|1066|1|0|Sachigo Lake Airport|
ZUM|Churchill Falls|53.562|-64.106|0.35|a|AM|CA|CZUM|440|1676|1|1|Churchill Falls Airport|
ELG|El Menia|30.581|2.862|0.35|a|AF|DZ|DAUE|398|3000|2|1|El Golea Airport|
IAM|In Aménas|28.052|9.643|0.35|a|AF|DZ|DAUZ|563|3000|2|1|Zarzaitine - In Aménas Airport|
TKD|Sekondi-Takoradi|4.896|-1.775|0.35|h|AF|GH|DGTK|6|1751|1|1|Takoradi Airport|
BNI|Benin|6.317|5.6|0.5|h|AF|NG|DNBE|79|2398|1|1|Benin Airport|
CBQ|Calabar|4.976|8.347|0.35|h|AF|NG|DNCA|64|2450|1|1|Margaret Ekpo International Airport|
QOW|Owerri|5.427|7.206|0.5|h|AF|NG|DNIM|114|2699|1|1|Sam Mbakwe International Cargo Airport|
QRW|Warri|5.598|5.819|0.5|h|AF|NG|DNSU|74|2093|1|1|Warri Airport|
ANR|Antwerp|51.191|4.463|0.5|a|EU|BE|EBAW|12|1509|1|1|Antwerp International Airport (Deurne)|
TAY|Tartu|58.307|26.686|0.35|a|EU|EE|EETU|67|1799|1|1|Tartu Airport|
KAJ|Kajaani|64.285|27.692|0.35|a|EU|FI|EFKI|147|2499|1|1|Kajaani Airport|
SVL|Savonlinna|61.943|28.945|0.35|a|EU|FI|EFSA|95|2300|1|1|Savonlinna Airport|
SOY|Stronsay|59.155|-2.641|0.25|a|EU|GB|EGER|12|514|2|0|Stronsay Airport|
WRY|Westray|59.35|-2.95|0.25|a|EU|GB|EGEW|9|15|4|1|Westray Airport|
ACI|Aurigny|49.706|-2.215|0.35|a|EU|GG|EGJA|88|876|3|1|Alderney Airport|
WIC|Wick|58.459|-3.093|0.35|a|EU|GB|EGPC|38|1830|1|1|Wick John O'Groats Airport|
BEB|Benbecula|57.481|-7.363|0.35|a|EU|GB|EGPL|6|1837|2|1|Benbecula Airport|
CFN|Donegal|55.044|-8.341|0.35|a|EU|IE|EIDL|9|1495|1|1|Donegal Airport|
EBJ|Esbjerg|55.526|8.553|0.35|a|EU|DK|EKEB|30|2599|1|1|Esbjerg Airport|
HAA|Hasvik|70.487|22.14|0.35|a|EU|NO|ENHK|6|968|1|1|Hasvik Airport|
LKL|Lakselv|70.069|24.973|0.35|a|EU|NO|ENNA|8|2788|1|1|Lakselv Airport, Banak|
RET|Røst|67.526|12.102|0.35|a|EU|NO|ENRS|2|1032|1|1|Røst Airport|
SDN|Sandane|61.83|6.106|0.35|a|EU|NO|ENSD|60|969|1|1|Sandane Airport, Anda|
JKG|Jönköping|57.758|14.069|0.25|a|EU|SE|ESGJ|226|2203|2|1|Jönköping Airport|
MXX|Mora|60.958|14.511|0.25|a|EU|SE|ESKM|193|1813|1|1|Mora Airport|
EVG|Sveg|62.048|14.423|0.25|a|EU|SE|ESND|359|1700|1|1|Sveg Airport|
AJR|Arvidsjaur|65.59|19.282|0.35|a|EU|SE|ESNX|379|2499|1|1|Arvidsjaur Airport|
ORB|Örebro|59.224|15.038|0.25|a|EU|SE|ESOE|57|3269|1|1|Örebro Airport|
HFS|Hagfors|60.02|13.579|0.25|a|EU|SE|ESOH|144|1509|1|1|Hagfors Airport|
KSD|Karlstad|59.445|13.337|0.25|a|EU|SE|ESOK|107|2516|2|1|Karlstad Airport|
BLE|Borlange|60.422|15.515|0.25|a|EU|SE|ESSD|153|2310|2|1|Dala Airport|
NRK|Norrköping|58.586|16.251|0.25|a|EU|SE|ESSP|10|2203|2|1|Norrköping Airport|
TYF|Torsby|60.158|12.991|0.25|a|EU|SE|ESST|120|1590|1|1|Torsby Airport|
PJA|Pajala|67.245|23.075|0.25|a|EU|SE|ESUP|165|2301|1|1|Pajala Airport|
HMV|Hemavan|65.806|15.083|0.35|a|EU|SE|ESUT|458|1601|1|1|Hemavan Airport|
HDS|Hoedspruit|-24.362|31.053|0.5|h|AF|ZA|FAHS|549|3991|2|1|Eastgate Airport / Air Force Base Hoedspruit|
UTN|Upington|-28.4|21.264|0.35|a|AF|ZA|FAUP|848|4899|3|1|Upington Airport|
SLI|Solwesi|-12.174|26.365|0.35|h|AF|ZM|FLSW|1387|2699|1|1|Solwesi Airport|
MOQ|Morondava|-20.285|44.318|0.35|h|AF|MG|FMMV|9|1499|2|1|Morondava Airport|
FTU|Tôlanaro|-25.038|46.956|0.35|h|AF|MG|FMSD|9|1609|1|1|Tôlanaro Airport|
CBT|Catumbela|-12.479|13.487|0.35|h|AF|AO|FNCT|7|3699|1|1|Catumbela Airport|
MEG|Malanje|-9.525|16.312|0.25|h|AF|AO|FNMA|1179|2219|1|1|Malanje Airport|
VXC|Lichinga|-13.274|35.266|0.35|h|AF|MZ|FQLC|1373|2529|1|1|Lichinga Airport|
MPA|Katima Mulilo|-17.634|24.177|0.35|h|AF|NA|FYKM|958|2292|1|1|Katima Mulilo Airport|
NDU|Rundu|-17.956|19.719|0.25|h|AF|NA|FYRU|1106|3354|1|1|Rundu Airport|
BUX|Bunia|1.566|30.221|0.25|h|AF|CD|FZKA|1233|2499|1|1|Bunia Airport|
KND|Kindu|-2.919|25.915|0.35|h|AF|CD|FZOA|497|2200|1|1|Kindu Airport|
MJM|Mbuji Mayi|-6.121|23.569|0.5|h|AF|CD|FZWA|677|1998|1|1|Mbuji Mayi Airport|
MLW|Monrovia Spriggs Payne|6.289|-10.759|0.25|h|AF|LR|GLMR|8|1828|1|1|Spriggs Payne Airport|
SNE|Preguiça|16.589|-24.284|0.35|h|AF|CV|GVSN|204|1399|1|1|Preguiça Airport|
AXU|Axum|14.147|38.773|0.35|h|AF|ET|HAAX|2121|2399|1|1|Axum Airport|
GDQ|Gondar|12.52|37.434|0.35|h|AF|ET|HAGN|1966|2765|1|1|Gondar Airport|
SZE|Semera|11.787|40.992|0.35|h|AF|ET|HASM|424|2499|1|1|Semera Airport|
ELF|El Fasher|13.615|25.325|0.25|h|AF|SD|HSFS|729|2969|2|1|El Fasher Airport|
UYL|Nyala|12.053|24.956|0.25|h|AF|SD|HSNN|642|3011|1|1|Nyala Airport|
ABI|Abilene|32.411|-99.682|0.35|a|AM|US|KABI|546|2196|3|1|Abilene Regional Airport|
ACT|Waco|31.611|-97.23|0.35|a|AM|US|KACT|157|2166|2|1|Waco Regional Airport|
ALO|Waterloo|42.557|-92.4|0.35|a|AM|US|KALO|266|2560|2|1|Waterloo Regional Airport|
AOO|Altoona|40.296|-78.32|0.35|a|AM|US|KAOO|458|1665|2|1|Altoona Blair County Airport|
APN|Alpena|45.078|-83.56|0.35|a|AM|US|KAPN|210|2743|2|1|Alpena County Regional Airport|
ASE|Aspen|39.223|-106.869|0.7|a|AM|US|KASE|2384|2440|1|1|Aspen-Pitkin County Airport (Sardy Field)|
BFD|Bradford|41.803|-78.64|0.35|a|AM|US|KBFD|653|1922|2|1|Bradford Regional Airport|
BFI|Seattle King|47.527|-122.3|0.35|a|AM|US|KBFI|6|3050|2|1|King County International Airport - Boeing Field|
BPT|Beaumont|29.951|-94.021|0.35|a|AM|US|KBPT|5|2057|2|1|Jack Brooks Regional Airport|
BRD|Brainerd|46.403|-94.13|0.35|a|AM|US|KBRD|376|2164|3|1|Brainerd Lakes Regional Airport|
BRL|Burlington Southeast Iowa|40.783|-91.126|0.35|a|AM|US|KBRL|213|1859|2|1|Southeast Iowa Regional Airport|
CEC|Crescent City|41.779|-124.236|0.35|a|AM|US|KCEC|19|1524|2|1|Jack Mc Namara Field Airport|
COD|Cody|44.52|-109.024|0.35|a|AM|US|KCOD|1555|2520|1|1|Yellowstone Regional Airport|
DBQ|Dubuque|42.402|-90.71|0.25|a|AM|US|KDBQ|328|1981|2|1|Dubuque Regional Airport|
DEC|Decatur|39.835|-88.866|0.35|a|AM|US|KDEC|208|2589|3|1|Decatur Airport|
DIK|Dickinson|46.798|-102.802|0.35|a|AM|US|KDIK|790|2225|2|1|Dickinson Theodore Roosevelt Regional Airport|
DUJ|Dubois|41.178|-78.899|0.35|a|AM|US|KDUJ|554|1677|1|1|DuBois Regional Airport|
FLG|Flagstaff|35.14|-111.67|0.35|a|AM|US|KFLG|2138|2682|1|1|Flagstaff Pulliam Airport|
FLO|Florence (Caroline du Sud)|34.185|-79.724|0.35|a|AM|US|KFLO|45|1981|2|1|Florence Regional Airport|
GCK|Garden City|37.928|-100.724|0.35|a|AM|US|KGCK|881|2224|2|1|Garden City Regional Airport|
GGG|Longview|32.384|-94.712|0.35|a|AM|US|KGGG|111|3048|2|1|East Texas Regional Airport|
HGR|Hagerstown|39.709|-77.728|0.35|a|AM|US|KHGR|214|2133|2|1|Hagerstown Regional Richard A Henson Field|
HOT|Hot Springs|34.479|-93.096|0.35|a|AM|US|KHOT|165|2010|2|1|Memorial Field Airport|
HRO|Harrison|36.262|-93.155|0.35|a|AM|US|KHRO|416|1877|1|1|Boone County Airport|
HVN|New Haven|41.263|-72.888|1|a|AM|US|KHVN|4|1706|1|1|Tweed New Haven Airport|
IMT|Kingsford|45.819|-88.115|0.35|a|AM|US|KIMT|360|1981|2|1|Ford Airport|
INL|International Falls|48.566|-93.403|0.35|a|AM|US|KINL|361|2255|2|1|Falls International Airport|
IPL|Imperial|32.835|-115.574|0.35|a|AM|US|KIPL|-16|1617|2|1|Imperial County Airport|
IPT|Williamsport|41.242|-76.922|0.35|a|AM|US|KIPT|161|2080|2|1|Williamsport Regional Airport|
JAC|Jackson Hole|43.607|-110.738|0.7|a|AM|US|KJAC|1966|1920|1|1|Jackson Hole Airport|
JLN|Joplin|37.152|-94.498|0.35|a|AM|US|KJLN|299|1981|2|1|Joplin Regional Airport|
JST|Johnstown|40.316|-78.834|0.35|a|AM|US|KJST|696|2134|2|1|John Murtha Johnstown Cambria County Airport|
LAW|Lawton|34.568|-98.417|0.35|a|AM|US|KLAW|338|2620|1|1|Lawton Fort Sill Regional Airport|
LCK|Columbus Rickenbacker|39.814|-82.928|0.5|a|AM|US|KLCK|227|3688|2|1|Rickenbacker International Airport|
LEB|Lebanon|43.626|-72.304|0.35|a|AM|US|KLEB|184|1675|2|1|Lebanon Municipal Airport|
LWB|Lewisburg|37.858|-80.4|0.35|a|AM|US|KLWB|702|2134|1|1|Greenbrier Valley Airport|
LYH|Lynchburg|37.327|-79.2|0.35|a|AM|US|KLYH|286|2164|2|1|Lynchburg Regional Airport - Preston Glenn Field|
MCN|Macon|32.693|-83.649|0.35|a|AM|US|KMCN|108|2164|2|1|Middle Georgia Regional Airport|
MGW|Morgantown|39.643|-79.918|0.35|a|AM|US|KMGW|380|1584|1|1|Morgantown Municipal Airport Walter L. (Bill) Hart Field|
MKL|Jackson McKellar-Sipes|35.6|-88.916|0.35|a|AM|US|KMKL|132|1830|2|1|McKellar-Sipes Regional Airport|
MMH|Mammoth Lakes|37.625|-118.843|0.35|a|AM|US|KMMH|2175|2133|1|1|Mammoth Yosemite Airport|
ORH|Worcester|42.267|-71.876|0.5|a|AM|US|KORH|308|2133|2|1|Worcester Regional Airport|
OTH|North Bend|43.417|-124.246|0.35|a|AM|US|KOTH|5|1822|2|1|Southwest Oregon Regional Airport|
OWB|Owensboro|37.74|-87.167|0.35|a|AM|US|KOWB|124|2438|2|1|Owensboro Daviess County Airport|
PGV|Pitt-Greenville|35.636|-77.384|0.35|a|AM|US|KPGV|8|2186|2|1|Pitt-Greenville Airport|
PQI|Presque Isle|46.689|-68.045|0.35|a|AM|US|KPQI|163|2268|2|1|Presque Isle International Airport|
PUW|Pullman|46.742|-117.112|0.35|a|AM|US|KPUW|779|2164|1|1|Pullman-Moscow Regional Airport|
RHI|Rhinelander|45.631|-89.467|0.35|a|AM|US|KRHI|495|2072|2|1|Rhinelander Oneida County Airport|
ROW|Roswell|33.302|-104.531|0.35|a|AM|US|KROW|1119|3962|2|1|Roswell Air Center Airport|
SGU|St George|37.036|-113.51|0.5|a|AM|US|KSGU|896|2834|1|1|St George Regional Airport|
SJT|San Angelo|31.358|-100.496|0.35|a|AM|US|KSJT|585|2454|3|1|San Angelo Regional Mathis Field|
SMX|Santa Maria (Californie)|34.899|-120.457|0.35|a|AM|US|KSMX|80|2439|2|1|Santa Maria Public Airport Captain G Allan Hancock Field|
SPS|Wichita Falls|33.989|-98.492|0.35|a|AM|US|KSPS|311|3992|4|1|Wichita Falls Municipal Airport / Sheppard Air Force Base|
STC|Saint Cloud|45.547|-94.06|0.35|a|AM|US|KSTC|314|2286|2|1|Saint Cloud Regional Airport|
SUX|Sioux City|42.398|-96.382|0.35|a|AM|US|KSUX|335|2743|2|1|Sioux Gateway Airport / Brigadier General Bud Day Field|
TUP|Tupelo|34.268|-88.77|0.35|a|AM|US|KTUP|105|2179|1|1|Tupelo Regional Airport|
TXK|Texarkana|33.454|-93.991|0.35|a|AM|US|KTXK|119|2012|2|1|Texarkana Regional Airport (Webb Field)|
BJZ|Badajoz|38.891|-6.821|0.5|a|EU|ES|LEBZ|186|2849|1|1|Badajoz Airport|
AVN|Avignon|43.907|4.902|0.25|a|EU|FR|LFMV|38|1880|2|1|Avignon Caumont airport|
XCR|Chalons en Champagne|48.773|4.206|0.35|a|EU|FR|LFOK|179|3859|1|1|Chalons Vatry airport|
DOL|Deauville|49.365|0.154|0.5|a|EU|FR|LFRG|146|2549|1|1|Deauville Normandie airport|
IOA|Ioannina|39.696|20.823|0.35|a|EU|GR|LGIO|475|2399|1|1|Ioannina King Pyrrhus National Airport|
KZS|Kastelorizo Island|36.142|29.576|0.35|a|AS|GR|LGKJ|149|797|1|1|Kastelorizo Airport|
MLO|Milos Island|36.697|24.477|0.35|a|EU|GR|LGML|3|1075|1|1|Milos Airport|
JNX|Naxos|37.081|25.368|0.5|a|EU|GR|LGNX|3|900|1|0|Naxos Island National Airport|
PAS|Paros|37.02|25.113|0.35|a|EU|GR|LGPA|40|1399|1|1|Paros National Airport|
JSI|Skiathos|39.177|23.504|1|a|EU|GR|LGSK|16|1627|1|1|Skiathos Island National Airport|
JSY|Syros Island|37.423|24.951|0.35|a|EU|GR|LGSO|72|1079|1|1|Syros Airport|
BZO|Bolzano|46.459|11.326|0.9|a|EU|IT|LIPB|240|1739|2|1|Bolzano Airport|
HFA|Haifa|32.81|35.044|0.5|a|AS|IL|LLHA|9|1317|1|1|Uri Michaeli Haifa International Airport|
CVU|Corvo|39.672|-31.114|0.35|a|EU|PT|LPCR|19|800|1|1|Corvo Airport|
SJZ|São Jorge|38.666|-28.176|0.35|a|EU|PT|LPSJ|95|1412|1|1|São Jorge Airport|
BAY|Baia Mare|47.658|23.464|0.35|a|EU|RO|LRBM|184|2150|1|1|Maramureș International Airport|
SUJ|Satu Mare|47.703|22.886|0.35|a|EU|RO|LRSM|123|2499|1|1|Satu Mare International Airport|
LUG|Lugano|46.004|8.911|0.25|a|EU|CH|LSZA|279|1414|1|1|Lugano Airport|
ACH|St. Gallen|47.485|9.561|0.35|a|EU|CH|LSZR|398|1455|2|1|Sankt Gallen Altenrhein Airport|
MZH|Amasya|40.829|35.522|0.35|a|AS|TR|LTAP|536|2926|1|1|Amasya Merzifon Airport|
ONQ|Zonguldak|41.506|32.089|0.35|a|AS|TR|LTAS|13|2130|1|1|Zonguldak Çaycuma Airport|
DNZ|Denizli|37.786|29.701|0.35|a|AS|TR|LTAY|852|2999|1|1|Çardak Airport|
AJI|Ağrı|39.656|43.026|0.5|a|AS|TR|LTCO|1665|3000|1|1|Ağrı Airport|
ADF|Adıyaman|37.731|38.469|0.35|a|AS|TR|LTCP|675|2485|1|1|Adıyaman Airport|
IGD|Iğdır|39.977|43.877|0.35|a|AS|TR|LTCT|945|3000|1|1|Iğdır Airport|
BGG|Bingöl|38.86|40.594|0.35|a|AS|TR|LTCU|1069|2300|1|1|Bingöl Airport|
XSC|South Caicos|21.516|-71.529|0.5|h|AM|TC|MBSC|2|1830|1|1|South Caicos Airport|
PEU|Puerto Lempira|15.262|-83.781|0.35|h|AM|HN|MHPL|10|0|0|0|Puerto Lempira Airport|
CPE|Campeche|19.816|-90.5|0.35|h|AM|MX|MMCP|10|2499|1|1|Ingeniero Alberto Acuña Ongay International Airport|
CVM|Ciudad Victoria|23.703|-98.956|0.35|h|AM|MX|MMCV|232|2200|1|1|General Pedro Jose Mendez International Airport|
SLW|Saltillo|25.538|-100.928|0.35|a|AM|MX|MMIO|1456|2897|1|1|Plan de Guadalupe International Airport|
MAM|Matamoros|25.77|-97.525|0.35|a|AM|MX|MMMA|8|2300|1|1|General Servando Canales International Airport|
MTT|Minatitlán|18.103|-94.581|0.35|h|AM|MX|MMMT|11|2100|1|1|Minatitlán/Coatzacoalcos International Airport|
PDS|Piedras Negras|28.628|-100.535|0.35|a|AM|MX|MMPG|275|2028|1|1|Piedras Negras International Airport|
UPN|Uruapan|19.397|-102.039|0.35|h|AM|MX|MMPN|1603|2399|1|1|Uruapan - Licenciado y General Ignacio Lopez Rayon International Airport|
TAP|Tapachula|14.795|-92.37|0.5|h|AM|MX|MMTP|30|2000|1|1|Tapachula International Airport|
DAV|David|8.389|-82.436|0.35|h|AM|PA|MPDA|27|2599|1|1|Enrique Malek International Airport|
AXP|Spring Point|22.442|-73.971|0.35|h|AM|BS|MYAP|3|1524|1|1|Spring Point Airport|
TCB|Treasure Cay|26.745|-77.391|0.25|a|AM|BS|MYAT|2|2133|1|1|Treasure Cay Airport|
BIM|South Bimini|25.7|-79.265|0.35|a|AM|BS|MYBS|3|1648|1|1|South Bimini Airport|
CRI|Colonel Hill|22.746|-74.182|0.35|h|AM|BS|MYCI|2|1237|1|1|Colonel Hill Airport|
RSD|Rock Sound|24.892|-76.178|0.35|a|AM|BS|MYER|3|2198|1|1|Rock Sound International Airport|
IGA|Matthew Town|20.975|-73.667|0.35|h|AM|BS|MYIG|2|2139|2|1|Inagua Airport|
LGI|Deadman's Cay|23.179|-75.094|0.35|h|AM|BS|MYLD|3|1219|1|1|Deadman's Cay Airport|
SML|Stella Maris|23.583|-75.269|0.35|h|AM|BS|MYLS|3|1224|1|1|Stella Maris Airport|
MYG|Mayaguana|22.379|-73.013|0.35|h|AM|BS|MYMM|3|2224|1|1|Mayaguana Airport|
KDV|Vunisea|-19.058|178.157|0.35|h|OC|FJ|NFKD|2|0|0|0|Vunisea Airport|
LBS|Labasa|-16.467|179.34|0.35|h|OC|FJ|NFNL|13|1068|1|1|Labasa Airport|
RMT|Rimatara Island|-22.637|-152.806|0.35|h|OC|PF|NTAM|18|1391|1|0|Rimatara Airport|
RVV|Raivavae|-23.885|-147.662|0.35|h|OC|PF|NTAV|2|1399|1|1|Raivavae Airport|
FAV|Fakarava|-16.055|-145.658|0.5|h|OC|PF|NTGF|5|1400|1|1|Fakarava Airport|
MVT|Mataiva|-14.873|-148.714|0.35|h|OC|PF|NTGV|3|1199|1|1|Mataiva Airport|
LOD|Longana|-15.307|167.967|0.35|h|OC|VU|NVSG|51|879|1|0|Longana Airport|
PBJ|Paama Island|-16.432|168.236|0.25|h|OC|VU|NVSI|21|599|1|0|Tavie Airport|
LPM|Lamap|-16.461|167.829|0.35|h|OC|VU|NVSL|2|0|0|0|Lamap Airport|
LNB|Lamen Bay|-16.584|168.159|0.35|h|OC|VU|NVSM|2|850|1|0|Lamen Bay Airport|
FTA|Futuna (Vanuatu)|-19.516|170.232|0.35|h|OC|VU|NVVF|29|700|1|0|Futuna Airport|
TGJ|Tiga|-21.096|167.804|0.25|h|OC|NC|NWWA|39|0|0|0|Tiga Airport|
KOC|Koumac|-20.546|164.256|0.25|h|OC|NC|NWWK|13|1102|1|1|Koumac Airport|
UVE|Ouvéa|-20.641|166.573|0.35|h|OC|NC|NWWV|7|1100|1|1|Ouvéa Airport|
TUO|Taupo|-38.74|176.084|0.35|a|OC|NZ|NZAP|407|1385|2|1|Taupo Airport|
GIS|Gisborne|-38.663|177.978|0.35|a|OC|NZ|NZGS|5|1310|4|1|Gisborne Airport|
IVC|Invercargill|-46.412|168.313|0.35|a|OC|NZ|NZNV|2|2210|4|1|Invercargill Airport|
WRE|Whangarei|-35.769|174.364|0.35|a|OC|NZ|NZWR|41|1096|2|1|Whangarei Airport|
DWD|Dawadmi|24.45|44.121|0.35|a|AS|SA|OEDM|922|3049|1|1|Dawadmi Domestic Airport|
URY|Gurayat|31.412|37.279|0.35|a|AS|SA|OEGT|510|3050|1|1|Gurayat Domestic Airport|
RAE|Arar|30.907|41.138|0.35|a|AS|SA|OERR|553|3050|1|1|Arar Domestic Airport|
SHW|Sharurah|17.467|47.121|0.35|h|AS|SA|OESH|720|3649|1|1|Sharurah Domestic Airport|
WAE|Wadi Al Dawasir|20.504|45.2|0.35|h|AS|SA|OEWD|628|3050|1|1|Wadi Al Dawasir Domestic Airport|
MRX|Mahshahr|30.556|49.152|0.25|a|AS|IR|OIAM|2|2704|1|1|Mahshahr Airport|
BDH|Bandar Lengeh|26.532|54.825|0.25|a|AS|IR|OIBL|20|2500|1|1|Bandar Lengeh International Airport|
NSH|Nowshahr|36.664|51.463|0.35|a|AS|IR|OINN|-19|2035|1|1|Nowshahr Airport|
RZR|Ramsar|36.907|50.687|0.35|a|AS|IR|OINR|-21|2270|2|1|Ramsar Airport|
CJL|Chitral|35.886|71.8|0.25|a|AS|PK|OPCH|1500|1749|1|1|Chitral Airport|
PZH|Fort Sandeman|31.358|69.464|0.25|a|AS|PK|OPZB|1441|1829|1|1|Zhob Airport|
SCT|Socotra|12.632|53.906|0.35|h|AS|YE|OYSQ|45|3300|1|1|Socotra Airport|
BTI|Barter Island|70.134|-143.582|0.35|a|AM|US|PABA|1|1371|1|0|Barter Island Long Range Radar Station Airport|
CIK|Chalkyitsik|66.645|-143.74|0.25|a|AM|US|PACI|166|1219|1|0|Chalkyitsik Airport|
MLL|Marshall|61.864|-162.026|0.35|a|AM|US|PADM|31|975|1|0|Marshall Don Hunter Sr Airport|
WWT|Mertarvik|60.81|-164.5|0.25|a|AM|US|PAEW|105|1005|1|0|Mertarvik Airport|
HOM|Homer|59.644|-151.479|0.35|a|AM|US|PAHO|26|2042|1|1|Homer Airport|
HPB|Hooper Bay|61.524|-166.147|0.35|a|AM|US|PAHP|4|1005|1|1|Hooper Bay Airport|
HUS|Hughes|66.041|-154.263|0.25|a|AM|US|PAHU|91|1030|1|0|Hughes Airport|
MOU|Mountain Village|62.095|-163.682|0.35|a|AM|US|PAMO|103|1067|1|0|Mountain Village Airport|
PSG|Petersburg|56.802|-132.945|0.35|a|AM|US|PAPG|34|1950|1|1|Petersburg James A Johnson Airport|
NUI|Nuiqsut|70.21|-151.006|0.25|a|AM|US|PAQT|12|1323|1|0|Nuiqsut Airport|
SDP|Sand Point|55.314|-160.522|0.35|a|AM|US|PASD|6|1588|1|1|Sand Point Airport|
WLK|Selawik|66.6|-159.986|0.35|a|AM|US|PASK|5|915|2|0|Selawik Airport|
SLQ|Sleetmute|61.7|-157.166|0.35|a|AM|US|PASL|58|944|1|0|Sleetmute Airport|
ATK|Atqasuk|70.467|-157.436|0.25|a|AM|US|PATQ|29|1331|1|0|Atqasuk Edward Burnell Sr Memorial Airport|
AUK|Alakanuk|62.683|-164.722|0.25|a|AM|US|PAUK|3|1219|1|0|Alakanuk Airport|
VAK|Chevak|61.541|-165.601|0.35|a|AM|US|PAVA|23|981|1|0|Chevak Airport|
VDZ|Valdez|61.133|-146.247|0.25|a|AM|US|PAVD|37|1981|1|1|Valdez Pioneer Field|
VEE|Venetie|67.009|-146.366|0.35|a|AM|US|PAVE|175|1219|1|0|Venetie Airport|
WBQ|Beaver|66.362|-147.407|0.25|a|AM|US|PAWB|109|1199|1|0|Beaver Airport|
WRG|Wrangell|56.484|-132.37|0.35|a|AM|US|PAWG|15|1828|1|1|Wrangell Airport|
AIN|Wainwright|70.638|-159.995|0.25|a|AM|US|PAWI|12|1369|1|0|Wainwright Airport|
YAK|Yakutat|59.509|-139.66|0.35|a|AM|US|PAYA|10|2356|2|1|Yakutat Airport|
KUK|Kasigluk|60.873|-162.525|0.25|a|AM|US|PFKA|15|914|1|0|Kasigluk Airport|
KYU|Koyukuk|64.876|-157.727|0.25|a|AM|US|PFKU|45|1219|1|0|Koyukuk Airport|
JHM|Kapalua|20.963|-156.673|0.35|h|OC|US|PHJH|78|914|1|1|Kapalua Airport|
PIZ|Point Lay|69.733|-163.005|0.25|a|AM|US|PPIZ|7|1371|1|0|Point Lay LRRS Airport|
MMJ|Matsumoto|36.167|137.923|0.35|a|AS|JP|RJAF|665|1999|1|1|Shinshu-Matsumoto Airport|
SHB|Nakashibetsu|43.577|144.96|0.35|a|AS|JP|RJCN|71|1999|1|1|Nakashibetsu Airport|
WKJ|Wakkanai|45.404|141.801|0.35|a|AS|JP|RJCW|9|2200|1|1|Wakkanai Airport|
IKI|Iki|33.749|129.785|0.35|a|AS|JP|RJDB|12|1320|1|1|Iki Airport|
ASJ|Amami|28.431|129.713|0.5|a|AS|JP|RJKA|8|1999|1|1|Amami Airport|
MSJ|Misawa|40.703|141.368|0.35|a|AS|JP|RJSM|36|3048|1|1|Misawa Airport / Misawa Air Base|
KUV|Gunsan|35.904|126.616|0.35|a|AS|KR|RKJK|9|2743|1|1|Gunsan Airport / Gunsan Air Base|
PAG|Pagadian|7.826|123.46|0.35|h|AS|PH|RPMP|2|2003|1|1|Pagadian Airport|
WNP|Naga|13.585|123.27|0.35|h|AS|PH|RPUN|43|1401|1|1|Naga Airport|
BSO|Basco|20.451|121.98|0.35|h|AS|PH|RPUO|89|1249|1|1|Basco Airport|
CRM|Catarman|12.502|124.635|0.35|h|AS|PH|RPVF|2|1349|1|1|Catarman National Airport|
PRA|Parana|-31.795|-60.48|0.35|a|AM|AR|SAAP|74|2100|1|1|General Urquiza Airport|
SFN|Santa Fe (Argentine)|-31.712|-60.812|0.35|a|AM|AR|SAAV|17|2325|1|1|Sauce Viejo Airport|
AFA|San Rafael|-34.588|-68.404|0.35|a|AM|AR|SAMR|753|2110|1|1|Suboficial Ay Santiago Germano Airport|
UAQ|San Juan (Argentine)|-31.572|-68.418|0.35|a|AM|AR|SANU|597|2460|1|1|Domingo Faustino Sarmiento Airport|
RGA|Rio Grande|-53.778|-67.749|0.35|a|AM|AR|SAWE|20|2000|1|1|Gobernador Ramón Trejo Noel International Airport|
ARU|Araçatuba|-21.141|-50.425|0.35|h|AM|BR|SBAU|414|2119|1|1|Araçatuba Airport|
CLV|Caldas Novas|-17.725|-48.606|0.35|h|AM|BR|SBCN|703|2100|1|1|Nelson Ribeiro Guimarães Airport|
PPB|Presidente Prudente|-22.175|-51.425|0.35|h|AM|BR|SBDN|450|2110|1|1|Presidente Prudente Airport|
ITB|Itaituba|-4.242|-56.001|0.35|h|AM|BR|SBIH|34|1699|1|1|Itaituba Airport|
JPR|Ji-Paraná|-10.871|-61.847|0.35|h|AM|BR|SBJI|182|1800|1|1|Ji-Paraná Airport|
CPV|Campina Grande|-7.27|-35.896|0.35|h|AM|BR|SBKG|502|1565|1|1|Presidente João Suassuna Airport|
MII|Marília|-22.197|-49.926|0.35|h|AM|BR|SBML|650|1499|1|1|Frank Miloye Milenkowichi–Marília State Airport|
GEL|Santo Ângelo|-28.283|-54.17|0.35|a|AM|BR|SBNM|322|1624|1|1|Santo Ângelo Airport|
PHB|Parnaíba|-2.894|-41.732|0.35|h|AM|BR|SBPB|7|2100|1|1|Parnaíba - Prefeito Doutor João Silva Filho International Airport|
IZA|Juiz de Fora|-21.513|-43.173|0.35|h|AM|BR|SBZM|411|2524|2|1|Presidente Itamar Franco Airport|
ZAL|Valdivia|-39.65|-73.086|0.35|a|AM|CL|SCVD|18|2093|1|1|Pichoy Airport|
GPS|Galápagos Baltra|-0.454|-90.266|0.5|h|AM|EC|SEGS|63|2400|1|1|Seymour Galapagos Ecological Airport|
LTX|Latacunga|-0.907|-78.616|0.25|h|AM|EC|SELT|2806|3693|1|1|Cotopaxi International Airport|
LOH|Loja|-3.996|-79.372|0.35|h|AM|EC|SECA|1236|2049|1|1|Ciudad de Catamayo Airport|
AXM|Armenia|4.453|-75.766|0.5|h|AM|CO|SKAR|1216|2147|1|1|El Eden Airport|
BUN|Buenaventura|3.82|-76.99|0.35|h|AM|CO|SKBU|15|1202|1|1|Gerardo Tobar López Airport|
CZU|Corozal (Colombie)|9.333|-75.286|0.35|h|AM|CO|SKCZ|161|1502|1|1|Las Brujas Airport|
FLA|Florencia|1.589|-75.564|0.35|h|AM|CO|SKFL|245|1499|1|1|Gustavo Artunduaga Paredes Airport|
GPI|Guapi|2.57|-77.898|0.35|h|AM|CO|SKGP|50|1297|1|1|Guapi Airport|
NVA|Neiva|2.95|-75.294|0.35|h|AM|CO|SKNV|446|1792|1|1|Benito Salas Airport|
RVE|Saravena|6.952|-71.857|0.35|h|AM|CO|SKSA|207|1199|1|1|Los Colonizadores Airport|
SJE|San José Del Guaviare|2.58|-72.639|0.35|h|AM|CO|SKSJ|184|1492|1|1|Jorge E. Gonzalez Torres Airport|
SVI|San Vicente Del Caguán|2.152|-74.766|0.35|h|AM|CO|SKSV|280|1499|1|1|Eduardo Falla Solano Airport|
TME|Tame|6.451|-71.76|0.35|h|AM|CO|SKTM|320|1999|1|1|Gustavo Vargas Airport|
AUC|Arauca|7.069|-70.737|0.5|h|AM|CO|SKUC|128|2100|1|1|Santiago Perez Airport|
VUP|Valledupar|10.435|-73.249|0.35|h|AM|CO|SKVP|147|2100|1|1|Alfonso López Pumarejo Airport|
EYP|Yopal|5.319|-72.384|0.35|h|AM|CO|SKYP|313|2574|1|1|El Alcaravan - Yopal Airport|
RBQ|Rurrenabaque|-14.428|-67.497|0.35|h|AM|BO|SLRQ|206|1499|2|1|Rurrenabaque Airport|
AYP|Ayacucho|-13.155|-74.204|0.35|h|AM|PE|SPHO|2718|2799|1|1|Air Force Colonel Alfredo Mendivil Duarte Airport|
CJA|Cajamarca|-7.139|-78.489|0.35|h|AM|PE|SPJR|2676|2499|1|1|Mayor General FAP Armando Revoredo Iglesias Airport|
HUU|Huánuco|-9.879|-76.205|0.35|h|AM|PE|SPNC|1850|2499|1|1|Alferez Fap David Figueroa Fernandini Airport|
TCQ|Tacna|-18.053|-70.276|0.35|h|AM|PE|SPTN|469|2499|1|1|Coronel FAP Carlos Ciriani Santa Rosa International Airport|
PIU|Piura|-5.206|-80.616|0.35|h|AM|PE|SPUR|37|2499|1|1|PAF Captain Guillermo Concha Iberico International Airport|
BNS|Barinas|8.615|-70.214|0.35|h|AM|VE|SVBI|187|1999|2|1|Barinas Airport|
SVS|Stevens Village|66.017|-149.057|0.25|a|AM|US|SVS|100|1219|1|0|Stevens Village Airport|
VLV|Valera|9.34|-70.584|0.35|h|AM|VE|SVVL|628|2069|1|1|Dr. Antonio Nicolás Briceño Airport|
SXP|Nunam Iqua|62.521|-164.848|0.25|a|AM|US|SXP|4|4572|3|0|Nunam Iqua Airport|
PSE|Ponce|18.008|-66.563|0.35|h|AM|PR|TJPS|9|2439|1|1|Mercedita International Airport|
LLK|Lankaran|38.758|48.807|0.25|a|AS|AZ|UBBL|9|3303|1|1|Lankaran International Airport|
MQJ|Khonuu|66.451|143.262|0.35|a|AS|RU|UEMA|200|1800|1|0|Moma Airport|
CKH|Chokurdah|70.623|147.902|0.35|a|AS|RU|UESO|46|1899|1|1|Chokurdakh Airport|
CYX|Cherskiy|68.741|161.338|0.35|a|AS|RU|UESS|6|1699|1|1|Cherskiy Airport|
IKS|Tiksi|71.698|128.903|0.35|a|AS|RU|UEST|8|3000|1|1|Tiksi Airport|
DYR|Anadyr|64.735|177.741|0.5|a|AS|RU|UHMA|59|3500|1|1|Ugolny Yuri Ryktheu Airport|
ODO|Bodaybo|57.866|114.243|0.35|a|AS|RU|UIKB|280|1656|1|0|Bodaybo Airport|
UKX|Ust-Kut|56.857|105.73|0.35|a|AS|RU|UITT|667|1999|1|1|Ust-Kut Airport|
NOZ|Novokuznetsk|53.811|86.877|0.5|a|AS|RU|UNWW|312|2678|1|1|Spichenkovo Airport|
KRO|Kurgan|55.475|65.416|0.5|a|AS|RU|USUU|73|2599|1|1|Kurgan Airport|
TMJ|Termez|37.287|67.312|0.5|a|AS|UZ|UZST|313|3000|1|1|Termez Airport|
USK|Usinsk|66.005|57.367|0.5|a|AS|RU|UUYS|80|2499|1|1|Usinsk Airport|
VKT|Vorkuta|67.489|63.993|0.35|a|AS|RU|UUYW|184|2200|1|1|Vorkuta Airport|
CSY|Cheboksary|56.09|47.347|0.5|a|EU|RU|UWKS|170|2511|2|1|Cheboksary Airport|
ULV|Ulyanovsk|54.27|48.226|0.5|a|EU|RU|UWLL|137|3820|1|1|Ulyanovsk Baratayevka Airport|
DIU|Diu|20.714|70.922|0.5|h|AS|IN|VADU|9|1822|2|1|Diu Airport|
BHJ|Bhuj|23.288|69.67|0.35|h|AS|IN|VABJ|82|2500|1|1|Bhuj Airport|
BHU|Bhavnagar|21.752|72.185|0.35|h|AS|IN|VABV|13|1920|1|1|Bhavnagar Airport|
HBX|Hubballi|15.361|75.082|0.5|h|AS|IN|VOHB|662|1669|1|1|Hubballi Airport|
PBD|Porbandar|21.65|69.656|0.35|h|AS|IN|VAPR|7|1371|1|1|Porbandar Airport|
KCT|Galle|5.994|80.32|0.25|h|AS|LK|VCCK|3|957|1|1|Koggala Airport|
GOP|Gorakhpur|26.74|83.45|0.5|a|AS|IN|VEGK|79|2743|1|1|Gorakhpur Airport|
DMU|Dimapur|25.884|93.771|0.35|a|AS|IN|VEMR|148|2289|1|1|Dimapur Airport|
AGR|Agra|27.158|77.961|0.35|a|AS|IN|VIAG|168|2743|2|1|Agra Airport / Agra Air Force Station|
IXD|Allahabad|25.44|81.734|0.5|a|AS|IN|VEAB|98|2560|2|1|Prayagraj Airport|
DHM|Kangra|32.165|76.263|0.5|a|AS|IN|VIGG|770|1408|1|1|Kangra Airport|
DRV|Baa Atoll|5.156|73.13|0.35|h|AS|MV|VRMD|2|1189|1|1|Dharavandhoo Airport|
KDO|Kadhdhoo|1.859|73.522|0.35|h|AS|MV|VRMK|1|1220|1|1|Kadhdhoo Airport|
GKK|Huvadhu Atoll|0.732|73.434|0.5|h|AS|MV|VRMO|9|1799|1|0|Kooddoo Airport|
KDM|Huvadhu Atoll Kaadedhdhoo|0.488|72.997|0.5|h|AS|MV|VRMT|1|1220|1|1|Kaadedhdhoo Airport|
NNT|Nan|18.808|100.783|0.35|h|AS|TH|VTCN|209|2000|1|1|Nan Airport|
NST|Nakhon Si Thammarat|8.54|99.945|0.35|h|AS|TH|VTSF|4|2100|1|1|Nakhon Si Thammarat Airport|
TST|Trang|7.509|99.617|0.35|h|AS|TH|VTST|20|2100|1|1|Trang Airport|
KKC|Khon Kaen|16.467|102.784|0.5|h|AS|TH|VTUK|204|3050|1|1|Khon Kaen Airport|
KOP|Nakhon Phanom|17.384|104.643|0.35|h|AS|TH|VTUW|179|2500|1|1|Nakhon Phanom Airport|
VCL|Chu Lai|15.403|108.706|0.35|h|AS|VN|VVCA|3|3050|1|1|Chu Lai Airport|
VCS|Con Dao|8.732|106.633|0.35|h|AS|VN|VVCS|6|1830|1|1|Con Dao Airport|
VDH|Dong Hoi|17.515|106.591|0.5|h|AS|VN|VVDH|18|2399|1|1|Dong Hoi Airport|
TBB|Tuy Hoa|13.05|109.334|0.35|h|AS|VN|VVTH|6|2901|1|1|Dong Tac Airport|
TVY|Dawei|14.104|98.204|0.5|h|AS|MM|VYDW|26|3661|1|1|Dawei Airport|
MGZ|Myeik|12.44|98.621|0.35|h|AS|MM|VYME|23|2680|1|1|Myeik Airport|
SNW|Thandwe|18.461|94.3|0.25|h|AS|MM|VYTD|6|1677|1|1|Thandwe Airport|
RCE|Roche Harbor|48.612|-123.139|0.25|a|AM|US|WA09|30|1310|2|1|Roche Harbor Airport|
KBU|Stagen|-3.295|116.164|0.35|h|AS|ID|WAOK|1|1649|1|1|Gusti Syamsir Alam Airport|
LGL|Long Datih|3.421|115.154|0.35|h|AS|MY|WBGF|427|0|0|0|Long Lellang Airport|
ODN|Long Seridan|3.976|115.067|0.35|h|AS|MY|WBGI|185|0|0|0|Long Seridan Airport|
MKM|Mukah|2.882|112.043|0.35|h|AS|MY|WBGK|6|1499|1|1|Mukah Airport|
BBN|Bario|3.735|115.479|0.5|h|AS|MY|WBGZ|1021|669|1|0|Bario Airport|
KUD|Kudat|6.924|116.837|0.25|h|AS|MY|WBKT|3|0|0|0|Kudat Airport|
KTG|Ketapang|-1.817|109.963|0.35|h|AS|ID|WIOK|14|1397|1|1|Rahadi Osman Airport|
ARM|Armidale|-30.528|151.617|0.35|a|OC|AU|YARM|1084|1737|2|1|Armidale Airport|
AUU|Aurukun|-13.354|141.72|0.35|h|OC|AU|YAUR|9|1261|1|0|Aurukun Airport|
BVI|Birdsville|-25.897|139.348|0.35|h|OC|AU|YBDV|48|1731|2|1|Birdsville Airport|
BEU|Bedourie|-24.346|139.46|0.35|h|OC|AU|YBIE|91|1499|1|1|Bedourie Airport|
BUC|Burketown|-17.749|139.534|0.35|h|OC|AU|YBKT|6|1371|2|1|Burketown Airport|
BQL|Boulia|-22.913|139.9|0.35|h|OC|AU|YBOU|165|1274|1|1|Boulia Airport|
BHS|Bathurst|-33.407|149.651|0.25|a|OC|AU|YBTH|742|1705|2|1|Bathurst Airport|
BDB|Bundaberg|-24.905|152.323|0.35|h|OC|AU|YBUD|33|2000|2|1|Bundaberg Airport|
WEI|Weipa|-12.677|141.923|0.35|h|OC|AU|YBWP|19|1645|1|1|Weipa Airport|
CMA|Cunnamulla|-28.03|145.622|0.35|a|OC|AU|YCMU|192|1733|2|1|Cunnamulla Airport|
EMD|Emerald|-23.567|148.179|0.35|h|OC|AU|YEML|190|1900|2|1|Emerald Airport|
GFF|Griffith|-34.251|146.067|0.35|a|OC|AU|YGTH|134|1502|2|1|Griffith Airport|
HVB|Hervey Bay|-25.32|152.881|0.35|h|OC|AU|YHBA|18|1999|1|1|Hervey Bay Airport|
JCK|Julia Creek|-20.668|141.723|0.35|h|OC|AU|YJLC|123|1402|1|1|Julia Creek Airport|
KNS|King Island|-39.877|143.878|0.35|a|OC|AU|YKII|40|1584|3|1|King Island Airport|
KWM|Kowanyama|-15.485|141.753|0.35|h|OC|AU|YKOW|11|1380|1|1|Kowanyama Airport|
IRG|Lockhart River|-12.787|143.305|0.5|h|OC|AU|YLHR|23|1499|1|1|Lockhart River Airport|
MYA|Moruya|-35.898|150.144|0.35|a|OC|AU|YMRY|4|1523|2|1|Moruya Airport|
MGB|Mount Gambier|-37.744|140.781|0.35|a|OC|AU|YMTG|0|1644|3|1|Mount Gambier Airport|
NRA|Narrandera|-34.702|146.512|0.35|a|OC|AU|YNAR|144|1616|2|1|Narrandera Airport|
NTN|Normanton|-17.684|141.07|0.35|h|OC|AU|YNTN|22|1676|1|1|Normanton Airport|
ZNE|Newman|-23.418|119.803|0.35|h|OC|AU|YNWN|525|2072|1|1|Newman Airport|
PKE|Parkes|-33.131|148.239|0.35|a|OC|AU|YPKS|326|1684|2|1|Parkes Airport|
PLO|Port Lincoln|-34.605|135.88|0.35|a|OC|AU|YPLC|11|1499|3|1|Port Lincoln Airport|
EDR|Pormpuraaw|-14.896|141.609|0.35|h|OC|AU|YPMP|3|1360|1|1|Pormpuraaw Airport|
XCH|Île Christmas|-10.45|105.691|0.35|h|AS|CX|YPXM|279|2103|1|1|Christmas Island International Airport|
ULP|Quilpie|-26.609|144.254|0.35|h|OC|AU|YQLP|200|1492|2|0|Quilpie Airport|
SGO|St George (Australie)|-28.05|148.595|0.35|a|OC|AU|YSGE|200|1520|1|1|St George Airport|
WNR|Windorah|-25.411|142.668|0.35|h|OC|AU|YWDH|138|1374|1|1|Windorah Airport|
WIN|Winton|-22.364|143.086|0.35|h|OC|AU|YWTN|194|1402|2|1|Winton Airport|
ERL|Erenhot|43.424|112.091|0.5|a|AS|CN|ZBER|1006|2799|1|1|Erenhot Saiwusu International Airport|
ZQZ|Zhangjiakou|40.739|114.933|0.5|a|AS|CN|ZBZJ|715|2499|1|1|Zhangjiakou Ningyuan Airport|
FUO|Foshan|23.082|113.071|0.7|h|AS|CN|ZGFS|2|2799|1|0|Foshan Shadi Airport|
GOQ|Golmud|36.401|94.786|0.5|a|AS|CN|ZLGM|2845|4799|1|1|Golmud Airport|
GXH|Gannan|34.819|102.622|0.5|a|AS|CN|ZLXH|3203|3200|1|0|Gannan Xiahe Airport|
YUS|Yushu|32.836|97.036|0.35|a|AS|CN|ZLYS|3906|3799|1|1|Yushu Batang Airport|
ZHY|Zhongwei|37.573|105.154|0.5|a|AS|CN|ZLZW|1246|2799|1|1|Zhongwei Shapotou Airport|
BYN|Bayankhongor|46.163|100.704|0.35|a|AS|MN|ZMBH|1855|2799|1|1|Bayankhongor Airport|
MXV|Mörön|49.664|100.1|0.35|a|AS|MN|ZMMN|1302|2399|1|1|Mörön Airport|
BSD|Baoshan Yunrui|25.053|99.168|0.5|a|AS|CN|ZPBS|1662|2399|1|0|Baoshan Yunrui Airport|
LNJ|Lincang|23.738|100.025|0.35|h|AS|CN|ZPLC|1899|2399|1|0|Lincang Boshang Airport|
WNH|Wenshan|23.558|104.326|0.5|h|AS|CN|ZPWS|1590|2399|1|0|Wenshan Puzhehei Airport|
NGQ|Ngari|32.098|80.054|0.5|a|AS|CN|ZUAL|4274|4500|1|1|Ngari Gunsa Airport|
AAT|Altay|47.75|88.086|1|a|AS|CN|ZWAT|750|2200|1|1|Altay Xuedu Airport|
KCA|Kuqa|41.678|82.873|0.7|a|AS|CN|ZWKC|1074|2599|1|1|Kuqa Qiuci Airport|
KRY|Karamay|45.467|84.953|0.7|a|AS|CN|ZWKM|0|2599|1|0|Karamay Airport|
NLT|Xinyuan|43.432|83.379|0.25|a|AS|CN|ZWNL|930|2300|1|1|Xinyuan Nalati Airport|
TCG|Tacheng|46.673|83.341|0.7|a|AS|CN|ZWTC|0|2379|1|0|Tacheng Qianquan Airport|
LDS|Yichun Lindu|47.752|129.019|0.5|a|AS|CN|ZYLD|241|2300|1|0|Yichun Lindu Airport|
CHY|Choiseul Bay|-6.712|156.396|0.35|h|OC|SB|AGGC|0|659|1|0|Choiseul Bay Airport|
FRE|Fera Island|-8.107|159.577|0.35|h|OC|SB|AGGF|3|565|1|0|Fera/Maringe Airport|
TFI|Tufi|-9.076|149.32|0.25|h|OC|PG|AYTU|26|879|1|0|Tufi Airport|
CKD|Crooked Creek|61.87|-158.138|0.35|a|AM|US|PACJ|54|1005|1|0|Crooked Creek Airport|
QBC|Bella Coola|52.388|-126.596|0.35|a|AM|CA|CYBD|36|1280|1|1|Bella Coola Airport|
YVZ|Deer Lake|52.656|-94.061|0.35|a|AM|CA|CYVZ|333|1066|1|0|Deer Lake Airport|
ZBF|Bathurst (Canada)|47.63|-65.739|0.35|a|AM|CA|CZBF|59|1710|1|1|Bathurst Airport|
EOI|Eday|59.191|-2.772|0.25|a|EU|GB|EGED|3|577|2|0|Eday Airport|
ZIG|Ziguinchor|12.556|-16.283|0.25|h|AF|SN|GOGG|23|1545|1|1|Ziguinchor Airport|
AMH|Arba Minch|6.039|37.59|0.35|h|AF|ET|HAAM|1189|2795|1|1|Arba Minch Airport|
BJR|Bahir Dar|11.608|37.322|0.35|h|AF|ET|HABD|1822|2999|1|1|Bahir Dar Airport|
GMB|Gambela|8.129|34.563|0.35|h|AF|ET|HAGM|492|2513|1|1|Gambela Airport|
JIM|Jimma|7.666|36.817|0.35|h|AF|ET|HAJM|1676|3119|1|1|Jimma Airport|
ASO|Asosa|10.019|34.586|0.35|h|AF|ET|HASO|1554|2504|1|1|Asosa Airport|
ASV|Amboseli|-2.645|37.253|0.5|h|AF|KE|HKAM|1145|1000|1|1|Amboseli Airport|
BKW|Beaver Raleigh|37.787|-81.124|0.35|a|AM|US|KBKW|763|2057|2|1|Raleigh County Memorial Airport|
SHD|Shenandoah Valley|38.264|-78.896|0.35|a|AM|US|KSHD|366|1829|1|1|Shenandoah Valley Regional Airport|
PNA|Pamplona|42.77|-1.646|0.5|a|EU|ES|LEPP|458|2207|2|1|Pamplona Airport|
AIU|Atiu Island|-19.968|-158.119|0.25|h|OC|CK|NCAT|11|1203|1|0|Enua Airport|
HOI|Hao|-18.075|-140.946|0.35|h|OC|PF|NTTO|3|3379|1|1|Hao Airport|
BMY|Waala|-19.721|163.661|0.25|h|OC|NC|NWWC|93|600|1|1|Île Art - Waala Airport|
OLH|Old Harbor|57.218|-153.27|0.35|a|AM|US|OLH|17|838|1|0|Old Harbor Airport|
ORI|Port Lions|57.885|-152.848|0.35|a|AM|US|ORI|16|670|1|0|Port Lions Airport|
AAY|Al Ghaydah|16.193|52.174|0.35|h|AS|YE|OYGD|41|2699|1|1|Al Ghaydah International Airport|
SCM|Scammon Bay|61.845|-165.575|0.35|a|AM|US|PACM|4|914|1|0|Scammon Bay Airport|
LUQ|San Luis|-33.273|-66.356|0.35|a|AM|AR|SAOU|710|2949|1|1|Brigadier Mayor D Cesar Raul Ojeda Airport|
SAB|Saba|17.645|-63.221|0.35|h|AM|BQ|TNCS|18|399|1|1|Juancho E. Yrausquin Airport|
SPD|Saidpur|25.759|88.909|0.5|a|AS|BD|VGSD|38|1828|1|1|Saidpur Airport|
BKQ|Blackall|-24.432|145.43|0.35|h|OC|AU|YBCK|283|1687|2|1|Blackall Airport|
CUQ|Coen|-13.761|143.113|0.35|h|OC|AU|YCOE|162|1251|1|1|Coen Airport|
FLS|Whitemark|-40.092|147.993|0.35|a|OC|AU|YFLI|3|1719|2|0|Flinders Island Airport|
MNT|Minto|65.148|-149.369|0.25|a|AM|US|51Z|140|609|1|0|Minto Al Wright Airport|
CHU|Chuathbaluk|61.579|-159.216|0.35|a|AM|US|PACH|74|1036|1|0|Chuathbaluk Airport|
KCQ|Chignik Lake|56.255|-158.775|0.25|a|AM|US|A79|15|853|1|0|Chignik Lake Airport|
SCZ|Santa Cruz (Îles Salomon)|-10.72|165.795|0.35|h|OC|SB|AGGL|5|914|1|0|Santa Cruz/Graciosa Bay/Luova Airport|
RUS|Marau|-9.862|160.825|0.25|h|OC|SB|AGGU|1|609|1|0|Marau Airport|
CMU|Kundiawa|-6.024|144.971|0.25|h|OC|PG|AYCH|1516|1014|1|1|Chimbu Airport|
LSA|Losuia|-8.506|151.081|0.25|h|OC|PG|AYKA|8|1630|1|0|Losuia Airport|
MDU|Mendi|-6.148|143.657|0.35|h|OC|PG|AYMN|1731|1344|1|1|Mendi Airport|
WBM|Wapenamanda|-5.635|143.892|0.35|h|OC|PG|AYWD|1795|1539|1|1|Wapenamanda Airport|
EGS|Egilsstaðir|65.283|-14.401|0.35|a|EU|IS|BIEG|23|1850|1|1|Egilsstaðir Airport|
IFJ|Ísafjörður|66.058|-23.135|0.35|a|EU|IS|BIIS|2|1399|1|1|Ísafjörður Airport|
YZZ|Trail|49.056|-117.609|0.35|a|AM|CA|CAD4|435|1219|1|1|Trail Regional Airport|
YAA|Anahim Lake|52.452|-125.304|0.35|a|AM|CA|CAJ4|1108|1197|1|1|Anahim Lake Airport|
YLE|Whatì|63.132|-117.246|0.25|a|AM|CA|CEM3|269|0|0|0|Whatì Airport|
SUR|Summer Beaver|52.709|-88.542|0.35|a|AM|CA|CJV7|254|1066|1|0|Summer Beaver Airport|
CKX|Chicken|64.066|-141.951|0.35|a|AM|US|CKX|500|762|1|0|Chicken Airport|
KEW|Keewaywin|52.991|-92.836|0.35|a|AM|CA|CPV8|301|1066|1|0|Keewaywin Airport|
YBR|Brandon|49.91|-99.952|0.35|a|AM|CA|CYBR|409|1981|2|1|Brandon Municipal Airport|
YGZ|Grise Fiord|76.426|-82.909|0.25|a|AM|CA|CYGZ|45|0|0|0|Grise Fiord Airport|
YOG|Ogoki Post|51.659|-85.902|0.25|a|AM|CA|CYKP|181|1066|1|0|Ogoki Post Airport|
YLC|Kimmirut|62.848|-69.878|0.25|a|AM|CA|CYLC|53|0|0|0|Kimmirut Airport|
YSG|Lutselk'e|62.418|-110.683|0.35|a|AM|CA|CYLK|182|913|1|0|Lutselk'e Airport|
YLL|Lloydminster|53.309|-110.073|0.25|a|AM|CA|CYLL|668|1699|2|1|Lloydminster Airport|
XGR|Kangiqsualujjuaq|58.711|-65.993|0.35|a|AM|CA|CYLU|66|1073|1|0|Kangiqsualujjuaq (Georges River) Airport|
YPC|Paulatuk|69.361|-124.075|0.25|a|AM|CA|CYPC|5|1219|1|0|Paulatuk (Nora Aliqatchialuk Ruben) Airport|
YPL|Pickle Lake|51.446|-90.214|0.35|a|AM|CA|CYPL|386|1499|1|1|Pickle Lake Airport|
YPO|Peawanuck|54.988|-85.443|0.35|a|AM|CA|CYPO|53|1072|1|0|Peawanuck Airport|
YPW|Powell River|49.834|-124.5|0.35|a|AM|CA|CYPW|130|1105|1|1|Powell River Airport|
YQL|Lethbridge|49.63|-112.8|0.25|a|AM|CA|CYQL|929|1981|2|1|Lethbridge County Airport|
YRA|Gamètì|64.116|-117.31|0.35|a|AM|CA|CYRA|220|0|0|0|Rae Lakes Airport|
YFJ|Wekweètì|64.191|-114.077|0.35|a|AM|CA|CYWE|368|0|0|0|Wekweètì Airport|
YXH|Medicine Hat|50.019|-110.721|0.25|a|AM|CA|CYXH|717|1524|2|1|Medicine Hat Regional Airport|
YYF|Penticton|49.463|-119.602|0.35|a|AM|CA|CYYF|344|1828|1|1|Penticton Regional Airport|
YZP|Sandspit|53.254|-131.814|0.35|a|AM|CA|CYZP|6|1560|1|1|Sandspit Airport|
ZFM|Fort Mcpherson|67.407|-134.86|0.25|a|AM|CA|CZFM|35|1066|1|0|Fort Mcpherson Airport|
ZMT|Masset|54.028|-132.125|0.35|a|AM|CA|CZMT|8|1524|1|1|Masset Airport|
MZW|Mecheria|33.536|-0.242|0.35|a|AF|DZ|DAAY|1175|3590|2|1|Mecheria Airport|
TEE|Tébessi|35.432|8.121|0.35|a|AF|DZ|DABS|811|3000|2|1|Cheikh Larbi Tébessi Airport|
CBH|Béchar|31.646|-2.27|0.5|a|AF|DZ|DAOR|811|3732|2|1|Béchar Boudghene Ben Ali Lotfi Airport|
EBH|El Bayadh|33.722|1.093|0.35|a|AF|DZ|DAOY|1369|3000|1|1|El Bayadh Airport|
BMW|Bordj Badji Mokhtar|21.378|0.927|0.5|h|AF|DZ|DATM|397|3000|1|1|Bordj Badji Mokhtar Airport|
TGR|Touggourt|33.068|6.089|0.35|a|AF|DZ|DAUK|85|3000|1|1|Touggourt Sidi Madhi Airport|
ELU|Guemar|33.511|6.777|0.7|a|AF|DZ|DAUO|62|3000|2|1|Guemar Airport - مطار قمار بالوادي|
NYI|Sunyani|7.362|-2.329|0.25|h|AF|GH|DGSN|309|1400|1|1|Sunyani Airport|
QUO|Uyo|4.872|8.093|0.35|h|AF|NG|DNAI|52|3599|1|0|Akwa Ibom International Airport|
GMO|Gombe|10.299|10.9|0.35|h|AF|NG|DNGO|485|3300|1|1|Gombe Lawanti International Airport|
IBA|Ibadan|7.362|3.978|0.35|h|AF|NG|DNIB|221|2400|1|1|Ibadan Airport|
JOS|Jos|9.64|8.869|0.35|h|AF|NG|DNJO|1290|3000|1|1|Yakubu Gowon Airport|
YOL|Yola|9.258|12.43|0.35|h|AF|NG|DNYO|183|2999|1|1|Yola Airport|
MHG|Mannheim|49.473|8.514|0.25|a|EU|DE|EDFM|94|1065|3|1|Mannheim-City Airport|
URE|Kuressaare|58.23|22.51|0.35|a|EU|EE|EEKE|4|1999|2|1|Kuressaare Airport|
JOE|Joensuu|62.659|29.619|0.35|a|EU|FI|EFJO|121|2499|1|1|Joensuu Airport|
KAO|Kuusamo|65.988|29.239|0.7|a|EU|FI|EFKS|264|2499|1|1|Kuusamo Airport|
CAL|Campbeltown|55.437|-5.686|0.35|a|EU|GB|EGEC|13|1412|1|1|Campbeltown Airport|
LEQ|Land's End|50.103|-5.671|0.35|a|EU|GB|EGHC|121|783|4|1|Land's End Airport|
ILY|Isle of Islay|55.683|-6.258|0.35|a|EU|GB|EGPI|17|1537|2|1|Islay Airport|
DND|Dundee|56.452|-3.026|0.35|a|EU|GB|EGPN|5|1399|1|1|Dundee Airport|
BRR|Barra|57.023|-7.443|0.35|a|EU|GB|EGPR|2|846|3|0|Barra Airport|
TRE|Tiree|56.499|-6.869|0.35|a|EU|GB|EGPU|12|1402|3|1|Tiree Airport|
MPN|Mount Pleasant|-51.823|-58.446|0.35|a|AM|FK|EGYP|74|2589|2|1|Mount Pleasant Airport / RAF Mount Pleasant|
KRP|Karup|56.297|9.104|0.35|a|EU|DK|EKKA|52|2991|5|1|Midtjyllands Airport / Air Base Karup|
RNN|Rønne|55.063|14.76|0.35|a|EU|DK|EKRN|16|2001|1|1|Bornholm Airport|
SGD|Sønderborg|54.964|9.792|0.35|a|EU|DK|EKSB|7|1796|1|1|Sønderborg Airport|
BDU|Bardufoss|69.056|18.54|0.35|a|EU|NO|ENDU|77|2442|1|1|Bardufoss Airport|
OLA|Ørland|63.699|9.604|0.35|a|EU|NO|ENOL|9|3278|1|1|Ørland Airport|
RRS|Røros|62.578|11.342|0.35|a|EU|NO|ENRO|626|1719|1|1|Røros Airport|
THN|Trollhättan|58.318|12.345|0.35|a|EU|SE|ESGT|42|1709|1|1|Trollhättan-Vänersborg Airport|
OER|Örnsköldsvik|63.408|18.99|0.25|a|EU|SE|ESNO|108|2013|1|1|Örnsköldsvik Airport|
SHC|Shire Inda Selassie|14.076|38.274|0.35|h|AF|ET|HASR|1892|0|0|0|Shire Inda Selassie Airport|
MGH|Margate|-30.857|30.343|0.35|a|AF|ZA|FAMG|151|1370|1|1|Margate Airport|
PHW|Phalaborwa|-23.937|31.155|0.25|h|AF|ZA|FAPH|436|1368|1|1|Hendrik Van Eck Airport|
PZB|Pietermaritzburg|-29.649|30.399|0.35|a|AF|ZA|FAPM|739|1537|1|1|Pietermaritzburg Airport|
RCB|Richards Bay|-28.741|32.092|0.35|a|AF|ZA|FARB|33|1299|1|1|Richards Bay Airport|
UTT|Mthatha|-31.546|28.673|0.35|a|AF|ZA|FAUT|732|2599|2|1|K. D. Matanzima Airport|
RRG|Rodrigues|-19.758|63.361|0.35|h|AF|MU|FIMR|29|1287|1|1|Sir Charles Gaetan Duval Airport|
MVR|Maroua|10.451|14.257|0.25|h|AF|CM|FKKL|424|2100|1|1|Salak Airport|
NGE|N'Gaoundéré|7.357|13.559|0.25|h|AF|CM|FKKN|1114|2699|1|1|N'Gaoundéré Airport|
KAA|Kasama|-10.21|31.123|0.35|h|AF|ZM|FLKS|1384|1873|1|0|Kasama Airport|
SSY|Mbanza Congo|-6.27|14.247|0.25|h|AF|AO|FNBC|567|1799|1|1|Mbanza Congo Airport|
MSZ|Moçâmedes|-15.261|12.147|0.35|h|AF|AO|FNMO|64|2499|1|1|Welwitschia Mirabilis International Airport|
VPY|Chimoio|-19.151|33.429|0.35|h|AF|MZ|FQCH|697|2399|1|1|Chimoio Airport|
PRI|Praslin Island|-4.319|55.692|0.35|h|AF|SC|FSPP|3|1316|1|1|Praslin Island Airport|
LUD|Luderitz|-26.687|15.243|0.25|h|AF|NA|FYLZ|139|1830|2|1|Luderitz Airport|
OND|Ondangwa|-17.878|15.953|0.35|h|AF|NA|FYOA|1097|2987|2|1|Ondangwa Airport|
OMD|Oranjemund|-28.585|16.446|0.25|a|AF|NA|FYOG|4|1600|1|1|Oranjemund Airport|
GMA|Gemena|3.235|19.771|0.35|h|AF|CD|FZFK|420|1996|1|1|Gemena Airport|
BNB|Boende|-0.287|20.884|0.25|h|AF|CD|FZGN|356|0|0|0|Boende Airport|
IRP|Isiro|2.828|27.588|0.35|h|AF|CD|FZJH|743|2499|1|1|Matari Airport|
GMZ|La Gomera|28.03|-17.215|0.35|a|AF|ES|GCGM|218|1499|1|1|La Gomera Airport|
TTA|Tan Tan|28.448|-11.162|0.35|a|AF|MA|GMAT|199|2000|1|1|Tan Tan Airport|
AHU|Al Hoceima|35.177|-3.84|0.5|a|AF|MA|GMTA|29|3203|1|1|Cherif Al Idrissi Airport|
GNU|Goodnews|59.118|-161.575|0.25|a|AM|US|GNU|5|864|1|0|Goodnews Airport|
CSK|Cap Skirring|12.395|-16.748|0.35|h|AF|SN|GOGS|16|2003|1|1|Cap Skirring Airport|
MMO|Vila do Maio|15.156|-23.214|0.35|h|AF|CV|GVMA|11|1199|1|1|Maio Airport|
SFL|São Filipe|14.885|-24.48|0.35|h|AF|CV|GVSF|188|1199|1|0|São Filipe Airport|
GDE|Gode|5.935|43.579|0.35|h|AF|ET|HAGO|254|2287|1|1|Gode Airport|
ABS|Abu Simbel|22.376|31.612|0.35|h|AF|EG|HEBL|187|3000|1|1|Abu Simbel Airport|
LTD|Ghadames|30.145|9.702|0.25|a|AF|LY|HLTD|342|3599|2|1|Ghadames Airport|
KME|Kamembe|-2.462|28.908|0.35|h|AF|RW|HRZA|1583|1499|1|1|Kamembe Airport|
ARK|Arusha|-3.368|36.633|0.7|h|AF|TZ|HTAR|1387|1638|1|1|Arusha Airport|
BKZ|Bukoba|-1.332|31.821|0.35|h|AF|TZ|HTBU|1153|1382|1|1|Bukoba Airport|
MBI|Mbeya|-8.92|33.274|0.35|h|AF|TZ|HTGW|1345|3329|1|1|Songwe Airport|
MYW|Mtwara|-10.336|40.182|0.35|h|AF|TZ|HTMT|113|2258|2|1|Mtwara Airport|
RUA|Arua|3.049|30.912|0.35|h|AF|UG|HUAR|1204|1706|1|1|Arua Airport|
BLD|Boulder City|35.947|-114.859|0.35|a|AM|US|KBVU|671|1555|2|1|Boulder City Municipal Airport|
ABR|Aberdeen (Dakota du Sud)|45.449|-98.422|0.35|a|AM|US|KABR|397|2103|2|1|Aberdeen Regional Airport|
ALW|Walla Walla|46.095|-118.288|0.35|a|AM|US|KALW|364|1989|1|1|Walla Walla Regional Airport|
APF|Naples (Floride)|26.153|-81.775|0.35|a|AM|US|KAPF|2|2011|3|1|Naples Municipal Airport|
AUG|Augusta State|44.321|-69.797|0.35|a|AM|US|KAUG|107|1524|2|1|Augusta State Airport|
BFF|Scottsbluff|41.874|-103.596|0.35|a|AM|US|KBFF|1209|2523|2|1|Western Neb. Rgnl/William B. Heilig Airport|
BHB|Bar Harbor|44.45|-68.362|0.35|a|AM|US|KBHB|25|1584|2|1|Hancock County-Bar Harbor Airport|
BLV|Belleville|38.545|-89.835|0.5|a|AM|US|KBLV|140|3048|2|1|Scott AFB/Midamerica Airport|
BTM|Butte|45.955|-112.497|0.35|a|AM|US|KBTM|1692|2743|2|1|Bert Mooney Airport|
CDC|Cedar City|37.701|-113.099|0.35|a|AM|US|KCDC|1714|2637|2|1|Cedar City Regional Airport|
CEZ|Cortez|37.303|-108.628|0.35|a|AM|US|KCEZ|1804|2196|1|1|Cortez Municipal Airport|
CGI|Cape Girardeau|37.225|-89.571|0.35|a|AM|US|KCGI|104|1981|2|1|Cape Girardeau Regional Airport|
CIU|Sault Ste. Marie (Michigan)|46.242|-84.462|0.35|a|AM|US|KCIU|244|2195|2|1|Chippewa County International Airport|
CMX|Houghton|47.168|-88.489|0.35|a|AM|US|KCMX|334|1981|2|1|Houghton County Memorial Airport|
CNM|Carlsbad|32.338|-104.263|0.35|a|AM|US|KCNM|1004|2393|4|1|Cavern City Air Terminal|
CNY|Moab|38.755|-109.755|0.35|a|AM|US|KCNY|1389|2243|2|1|Canyonlands Regional Airport|
CLD|Carlsbad McClellan-Palomar|33.128|-117.28|0.35|a|AM|US|KCRQ|101|1492|1|1|McClellan-Palomar Airport|
EAR|Kearney|40.727|-99.007|0.35|a|AM|US|KEAR|650|2162|2|1|Kearney Regional Airport|
EAT|Wenatchee|47.399|-120.207|0.35|a|AM|US|KEAT|381|2133|1|1|Pangborn Memorial Airport|
EAU|Eau Claire|44.866|-91.484|0.35|a|AM|US|KEAU|278|2469|2|1|Chippewa Valley Regional Airport|
EGE|Eagle|39.643|-106.918|0.7|a|AM|US|KEGE|1996|2743|1|1|Eagle County Regional Airport|
EKO|Elko|40.825|-115.792|0.35|a|AM|US|KEKO|1567|2198|2|1|Elko Regional Airport|
ESC|Escanaba|45.723|-87.089|0.35|a|AM|US|KESC|186|1980|2|1|Delta County Airport|
FRD|Friday Harbor|48.524|-123.025|0.35|a|AM|US|KFHR|34|1036|1|1|Friday Harbor Airport|
GCN|Grand Canyon - Tusayan|35.952|-112.147|0.35|a|AM|US|KGCN|2014|2742|1|1|Grand Canyon National Park Airport|
GDV|Glendive|47.138|-104.807|0.35|a|AM|US|KGDV|749|1738|2|1|Dawson Community Airport|
GGW|Glasgow (Montana)|48.213|-106.615|0.35|a|AM|US|KGGW|700|1524|2|1|Glasgow Valley County Airport Wokal Field|
GLH|Greenville Mid Delta|33.483|-90.986|0.35|a|AM|US|KGLH|40|2438|2|1|Mid Delta Regional Airport|
GUC|Gunnison|38.535|-106.935|0.35|a|AM|US|KGUC|2341|2865|2|1|Gunnison Crested Butte Regional Airport|
HDN|Hayden|40.481|-107.218|0.7|a|AM|US|KHDN|2014|3048|1|1|Yampa Valley Airport|
HIB|Hibbing|47.385|-92.837|0.35|a|AM|US|KHIB|413|2059|2|1|Range Regional Airport|
HOB|Hobbs|32.688|-103.217|0.35|a|AM|US|KHOB|1116|2438|3|1|Lea County Regional Airport|
HVR|Havre|48.541|-109.763|0.35|a|AM|US|KHVR|790|1586|2|1|Havre City County Airport|
IRK|Kirksville|40.093|-92.545|0.35|a|AM|US|KIRK|294|1830|2|1|Kirksville Regional Airport|
JBR|Jonesboro|35.832|-90.646|0.35|a|AM|US|KJBR|80|1889|2|1|Jonesboro Municipal Airport|
LAR|Laramie|41.312|-105.675|0.35|a|AM|US|KLAR|2220|2591|2|1|Laramie Regional Airport|
LBF|North Platte|41.126|-100.684|0.35|a|AM|US|KLBF|846|2438|2|1|North Platte Regional Airport Lee Bird Field|
LNS|Lancaster|40.122|-76.296|0.35|a|AM|US|KLNS|123|2113|2|1|Lancaster Airport|
MBL|Manistee|44.273|-86.246|0.35|a|AM|US|KMBL|189|1676|2|1|Manistee County Blacker Airport|
MCE|Merced|37.285|-120.514|0.35|a|AM|US|KMCE|47|1802|1|1|Merced Regional Macready Field|
MCK|McCook|40.208|-100.593|0.35|a|AM|US|KMCK|787|1965|3|1|McCook Ben Nelson Regional Airport|
MEI|Meridian|32.333|-88.752|0.35|a|AM|US|KMEI|91|3048|2|1|Key Field / Meridian Regional Airport|
MKG|Muskegon|43.169|-86.238|0.35|a|AM|US|KMKG|192|1981|2|1|Muskegon County Airport|
MSL|Muscle Shoals|34.745|-87.613|0.35|a|AM|US|KMSL|168|2040|2|1|Northwest Alabama Regional Airport|
MSS|Massena|44.936|-74.844|0.35|a|AM|US|KMSS|66|1707|2|1|Massena International Airport Richards Field|
MTJ|Montrose|38.51|-107.894|0.7|a|AM|US|KMTJ|1755|3048|2|1|Montrose Regional Airport|
MWA|Marion|37.751|-89.017|0.35|a|AM|US|KMWA|144|2442|2|1|Veterans Airport of Southern Illinois|
OGD|Ogden|41.196|-112.012|0.35|a|AM|US|KOGD|1363|2471|2|1|Ogden Hinckley Airport|
OGS|Ogdensburg|44.682|-75.466|0.35|a|AM|US|KOGS|91|1950|1|1|Ogdensburg International Airport|
OLF|Wolf Point|48.095|-105.575|0.35|a|AM|US|KOLF|605|1551|1|1|L M Clayton Airport|
ESD|Eastsound|48.708|-122.91|0.35|a|AM|US|KORS|9|884|1|1|Orcas Island Airport|
PAH|Paducah|37.061|-88.774|0.35|a|AM|US|KPAH|125|1980|2|1|Barkley Regional Airport|
PDT|Pendleton|45.695|-118.841|0.35|a|AM|US|KPDT|456|1920|2|1|Eastern Oregon Regional Airport at Pendleton|
PIB|Hattiesburg-Laurel|31.467|-89.337|0.35|a|AM|US|KPIB|91|1982|1|1|Hattiesburg Laurel Regional Airport|
PIH|Pocatello|42.91|-112.596|0.35|a|AM|US|KPIH|1357|2761|2|1|Pocatello Regional Airport|
PKB|Parkersburg|39.345|-81.439|0.35|a|AM|US|KPKB|262|2206|2|1|Mid Ohio Valley Regional Airport|
PLN|Pellston|45.571|-84.797|0.35|a|AM|US|KPLN|220|1985|2|1|Pellston Regional Airport of Emmet County Airport|
PRC|Prescott|34.654|-112.42|0.35|a|AM|US|KPRC|1538|2322|3|1|Prescott Regional Airport - Ernest A. Love Field|
PSM|Portsmouth|43.078|-70.823|0.5|a|AM|US|KPSM|30|3450|1|1|Portsmouth International Airport at Pease|
PUB|Pueblo|38.289|-104.497|0.35|a|AM|US|KPUB|1440|3199|3|1|Pueblo Memorial Airport|
RDD|Redding|40.509|-122.293|0.35|a|AM|US|KRDD|154|2134|2|1|Redding Municipal Airport|
RIW|Riverton|43.064|-108.46|0.35|a|AM|US|KRIW|1684|2500|2|1|Central Wyoming Regional Airport|
RKD|Rockland|44.06|-69.099|0.35|a|AM|US|KRKD|17|1649|2|1|Knox County Regional Airport|
RUT|Rutland|43.529|-72.95|0.35|a|AM|US|KRUT|240|1616|2|1|Rutland - Southern Vermont Regional Airport|
SCK|Stockton|37.893|-121.238|0.35|a|AM|US|KSCK|10|3122|2|1|Stockton Metropolitan Airport|
SDY|Sidney|47.705|-104.194|0.35|a|AM|US|KSDY|605|1738|2|1|Sidney - Richland Regional Airport|
UST|St Augustine|29.959|-81.34|0.25|a|AM|US|KSGJ|3|2438|6|1|Northeast Florida Regional Airport|
SHR|Sheridan|44.769|-106.98|0.35|a|AM|US|KSHR|1226|2530|2|1|Sheridan County Airport|
SLK|Saranac Lake|44.387|-74.205|0.35|a|AM|US|KSLK|507|2003|2|1|Adirondack Regional Airport|
SLN|Salina|38.791|-97.652|0.35|a|AM|US|KSLN|393|3749|4|1|Salina Municipal Airport|
SVC|Silver City|32.637|-108.155|0.35|a|AM|US|KSVC|1660|2073|4|1|Grant County Airport|
TBN|Fort Leonard Wood|37.742|-92.141|0.35|a|AM|US|KTBN|353|1840|1|1|Waynesville-St. Robert Regional Airport-Forney Field|
TEB|Teterboro|40.85|-74.061|0.35|a|AM|US|KTEB|3|2132|2|1|Teterboro Airport|
TVF|Thief River Falls|48.066|-96.185|0.35|a|AM|US|KTVF|341|1982|2|1|Thief River Falls Regional Airport|
TWF|Twin Falls|42.482|-114.488|0.35|a|AM|US|KTWF|1266|2652|2|1|Joslin Field Magic Valley Regional Airport|
UIN|Quincy|39.943|-91.195|0.35|a|AM|US|KUIN|234|2163|3|1|Quincy Regional Airport Baldwin Field|
VCT|Victoria (Texas)|28.853|-96.919|0.35|a|AM|US|KVCT|35|2777|2|1|Victoria Regional Airport|
VEL|Vernal|40.436|-109.512|0.35|a|AM|US|KVEL|1609|2133|1|1|Vernal Regional Airport|
YKM|Yakima|46.568|-120.544|0.35|a|AM|US|KYKM|335|2317|2|1|Yakima Air Terminal McAllister Field|
BWK|Brač|43.284|16.678|0.35|a|EU|HR|LDSB|541|1759|1|1|Brač Airport|
ILD|Lleida|41.728|0.535|0.35|a|EU|ES|LEDA|351|2496|1|0|Lleida-Alguaire Airport|
LEN|León (Espagne)|42.591|-5.653|0.35|a|EU|ES|LELN|916|3000|1|1|León Airport|
RJL|Logroño|42.461|-2.322|0.35|a|EU|ES|LERJ|354|2200|1|1|Logroño-Agoncillo Airport|
SLM|Salamanca|40.952|-5.502|0.35|a|EU|ES|LESA|791|2513|2|1|Salamanca Airport|
LPY|Le Puy-en-Velay|45.081|3.763|0.35|a|EU|FR|LFHP|832|1392|2|1|Le Puy-Loudes Airfield|
AUR|Aurillac|44.891|2.422|0.35|a|EU|FR|LFLW|639|1699|1|1|Aurillac airport|
KSO|Kastoria|40.446|21.282|0.35|a|EU|GR|LGKA|661|2698|1|1|Kastoria National Airport Aristotle|
BRQ|Brno|49.151|16.694|0.7|a|EU|CZ|LKTB|237|2649|2|1|Brno-Tuřany Airport|
GRW|Santa Cruz da Graciosa|39.092|-28.03|0.35|a|EU|PT|LPGR|26|1380|1|1|Graciosa Airport|
ARW|Arad|46.176|21.264|0.35|a|EU|RO|LRAR|107|2000|1|1|Arad International Airport|
KFS|Kastamonu|41.314|33.796|0.35|a|AS|TR|LTAL|1073|2250|1|1|Kastamonu Airport|
CKZ|Çanakkale|40.138|26.427|0.35|a|AS|TR|LTBH|7|2350|1|1|Çanakkale Airport|
TEQ|Çorlu|41.138|27.919|0.35|a|EU|TR|LTBU|175|3000|1|1|Tekirdağ Çorlu Airport|
KZR|Zafer|39.111|30.13|0.35|a|AS|TR|LTBZ|1014|3000|1|1|Zafer Airport|
NOP|Sinop (Turquie)|42.018|35.072|0.35|a|AS|TR|LTCM|6|1975|1|1|Sinop Airport|
ISE|Isparta|37.855|30.368|0.35|a|AS|TR|LTFC|864|3000|1|1|Süleyman Demirel International Airport|
SLX|Salt Cay|21.333|-71.2|0.35|h|AM|TC|MBSY|1|0|0|0|Salt Cay Airport|
GJA|Guanaja|16.445|-85.907|0.35|h|AM|HN|MHNJ|15|1216|1|1|La Laguna Airport|
CTM|Chetumal|18.505|-88.328|0.5|h|AM|MX|MMCM|12|2207|1|1|Chetumal International Airport|
NLD|Nuevo Laredo|27.444|-99.571|0.35|a|AM|MX|MMNL|148|2000|1|1|Quetzalcóatl International Airport|
CHX|Changuinola|9.459|-82.515|0.35|h|AM|PA|MPCH|6|1100|1|1|Changuinola Captain Manuel Niño International Airport|
NOB|Nicoya|9.976|-85.653|0.35|h|AM|CR|MRNS|10|1000|1|1|Nosara Airport|
SYQ|San José Pavas|9.957|-84.14|0.25|h|AM|CR|MRPV|1002|1566|1|1|Tobías Bolaños International Airport|
LBP|Long Banga|3.202|115.402|0.35|h|AS|MY|MY-LBP|229|0|0|0|Long Banga Airport|
MUK|Mauke Island|-20.136|-157.345|0.25|h|OC|CK|NCMK|8|1499|1|0|Mauke Airport|
MOI|Mitiaro Island|-19.843|-157.703|0.25|h|OC|CK|NCMR|8|0|0|0|Mitiaro Island Airport|
ICI|Cicia|-17.743|-179.342|0.35|h|OC|FJ|NFCI|4|0|0|0|Cicia Airport|
LKB|Lakeba Island|-18.199|-178.817|0.35|h|OC|FJ|NFNK|85|0|0|0|Lakeba Island Airport|
RTA|Rotuma|-12.483|177.071|0.35|h|OC|FJ|NFNR|7|1464|1|0|Rotuma Airport|
VBV|Vanua Balavu|-17.269|-178.976|0.35|h|OC|FJ|NFVB|23|0|0|0|Vanua Balavu Airport|
FUN|Funafuti|-8.524|179.197|0.35|h|OC|TV|NGFU|3|1536|1|1|Funafuti International Airport|
FUT|Futuna (Wallis-et-Futuna)|-14.312|-178.066|0.35|h|OC|WF|NLWF|6|1100|1|0|Pointe Vele Airport|
GMR|Totegegie|-23.08|-134.89|0.35|h|OC|PF|NTGJ|2|2000|1|1|Totegegie Airport|
KKR|Kaukura|-15.663|-146.885|0.35|h|OC|PF|NTGK|3|1079|1|1|Kaukura Airport|
MKP|Makemo|-16.584|-143.658|0.5|h|OC|PF|NTGM|1|1499|1|1|Makemo Airport|
TKP|Takapoto|-14.71|-145.246|0.35|h|OC|PF|NTGT|4|919|1|1|Takapoto Airport|
AXR|Arutua|-15.248|-146.617|0.35|h|OC|PF|NTGU|3|1300|1|1|Arutua Airport|
KHZ|Kauehi|-15.781|-145.128|0.35|h|OC|PF|NTKA|4|0|0|0|Kauehi Airport|
SSR|Pentecost Island|-15.471|168.152|0.35|h|OC|VU|NVSH|150|600|1|0|Sara Airport|
TGH|Tongoa Island|-16.891|168.551|0.25|h|OC|VU|NVST|135|709|1|0|Tongoa Airport|
VLS|Epi Island|-16.796|168.177|0.25|h|OC|VU|NVSV|3|800|1|0|Valesdir Airport|
WLH|Walaha|-15.412|167.691|0.35|h|OC|VU|NVSW|46|725|1|0|Walaha Airport|
KNQ|Koné|-21.054|164.839|0.25|h|OC|NC|NWWD|7|1000|1|1|Koné Airport|
ILP|Île des Pins|-22.589|167.456|0.35|h|OC|NC|NWWE|96|1099|1|1|Île des Pins Airport|
MEE|Maré|-21.482|168.038|0.35|h|OC|NC|NWWR|43|1000|1|1|Maré Airport|
TOU|Touho|-20.79|165.26|0.25|h|OC|NC|NWWU|3|1100|1|1|Touho Airport|
HKK|Hokitika|-42.714|170.985|0.35|a|OC|NZ|NZHK|45|1313|2|1|Hokitika Airfield|
KKE|Kerikeri|-35.259|173.913|0.35|a|OC|NZ|NZKK|150|1189|3|1|Kerikeri Airport|
KAT|Kaitaia|-35.07|173.287|0.25|a|OC|NZ|NZKT|82|1402|2|1|Kaitaia Airport|
TIU|Timaru|-44.303|171.225|0.35|a|OC|NZ|NZTU|27|1280|3|1|Timaru Airport|
WHK|Whakatāne|-37.922|176.917|0.35|a|OC|NZ|NZWK|6|1280|1|1|Whakatāne Airport|
WSZ|Westport|-41.737|171.579|0.25|a|OC|NZ|NZWS|4|1280|1|1|Westport Airport|
WAG|Wanganui|-39.963|175.024|0.35|a|OC|NZ|NZWU|8|1378|6|1|Wanganui Airport|
RAH|Rafha|29.626|43.491|0.35|a|AS|SA|OERF|449|2997|1|1|Rafha Domestic Airport|
TUI|Turaif|31.692|38.732|0.35|a|AS|SA|OETR|854|3000|1|1|Turaif Domestic Airport|
EJH|Al Wajh|26.199|36.476|0.35|a|AS|SA|OEWJ|20|3050|1|1|Al Wajh Domestic Airport|
DEF|Dezful|32.434|48.398|0.25|a|AS|IR|OIAD|144|3852|2|1|Dezful Airport|
GCH|Gachsaran|30.334|50.834|0.35|a|AS|IR|OIAH|736|1850|1|1|Gachsaran Airport|
KHD|Khoram Abad|33.435|48.283|0.35|a|AS|IR|OICK|1153|3199|1|1|Khoram Abad Airport|
SDG|Sanandaj|35.246|47.009|0.35|a|AS|IR|OICS|1378|2639|1|1|Sanandaj Airport|
HDM|Hamadan|34.866|48.561|0.25|a|AS|IR|OIHH|1754|3234|1|1|Hamadan Airport|
BXR|Bam|29.084|58.45|0.25|a|AS|IR|OIKM|985|3385|1|1|Bam Airport|
BJB|Bojnord|37.493|57.308|0.35|a|AS|IR|OIMN|1066|3225|1|1|Bojnord Airport|
AFZ|Sabzevar|36.168|57.595|0.25|a|AS|IR|OIMS|917|3178|1|1|Sabzevar National Airport|
PFQ|Parsabad|39.604|47.882|0.35|a|AS|IR|OITP|77|2595|1|1|Parsabad-Moghan Airport|
ZDY|Delma Island|24.51|52.335|0.25|a|AS|AE|OMDL|9|2499|1|1|Delma Airport|
KHS|Khasab|26.171|56.241|0.35|a|AS|OM|OOKB|30|2499|1|1|Khasab Airport|
DBA|Dalbandin|28.878|64.4|0.25|a|AS|PK|OPDB|853|0|0|0|Dalbandin Airport|
GIL|Gilgit|35.919|74.334|0.35|a|AS|PK|OPGT|1462|1645|2|1|Gilgit Airport|
BFQ|Puerto Piña|7.587|-78.18|0.25|h|AM|PA|MPPI|4|0|0|0|Bahia Piña Airport|
OTD|Contadora Island|8.629|-79.035|0.25|h|AM|PA|MPRA|13|700|1|0|Raul Arias Espinoza Airport|
AKB|Atka|52.22|-174.206|0.35|a|AM|US|PAAK|17|1371|1|1|Atka Airport|
CEM|Central|65.574|-144.781|0.25|a|AM|US|PACE|286|847|1|0|Central Airport|
IRC|Circle|65.828|-144.076|0.25|a|AM|US|PACR|187|907|1|0|Circle City (New) Airport|
ADK|Adak|51.884|-176.643|0.35|a|AM|US|PADK|5|2374|1|1|Adak Airport|
NIB|Nikolai|63.018|-154.36|0.25|a|AM|US|PAFS|134|1220|1|0|Nikolai Airport|
IGG|Igiugig|59.324|-155.902|0.25|a|AM|US|PAIG|27|914|1|0|Igiugig Airport|
EGX|Egegik|58.184|-157.375|0.35|a|AM|US|PAII|28|1706|2|0|Egegik Airport|
ILI|Iliamna|59.754|-154.911|0.35|a|AM|US|PAIL|59|1550|4|1|Iliamna Airport|
KCG|Chignik|56.312|-158.373|0.25|a|AM|US|PAJC|5|792|1|0|Chignik Airport|
KFP|False Pass|54.848|-163.407|0.35|a|AM|US|PAKF|6|655|1|0|False Pass Airport|
AKK|Akhiok|56.939|-154.183|0.35|a|AM|US|PAKH|13|950|1|0|Akhiok Airport|
IKO|Nikolski|52.942|-168.849|0.35|a|AM|US|PAKO|23|1070|1|0|Nikolski Air Station|
KLN|Larsen Bay|57.535|-153.976|0.35|a|AM|US|PALB|27|819|1|0|Larsen Bay Airport|
LUR|Cape Lisburne|68.875|-166.11|0.35|a|AM|US|PALU|5|1463|1|0|Cape Lisburne LRRS Airport|
LMA|Minchumina|63.886|-152.302|0.25|a|AM|US|PAMH|207|1275|1|0|Minchumina Airport|
MLY|Manley Hot Springs|64.992|-150.644|0.25|a|AM|US|PAML|82|1036|1|0|Manley Hot Springs Airport|
MYU|Mekoryuk|60.372|-166.27|0.35|a|AM|US|PAMY|15|935|1|0|Mekoryuk Airport|
WNA|Napakiak|60.69|-161.979|0.25|a|AM|US|PANA|5|989|1|0|Napakiak Airport|
NLG|Nelson Lagoon|56.008|-161.16|0.35|a|AM|US|PAOU|4|1220|1|0|Nelson Lagoon Airport|
KPV|Perryville|55.907|-159.161|0.25|a|AM|US|PAPE|9|1005|1|0|Perryville Airport|
PTH|Port Heiden|56.958|-158.63|0.25|a|AM|US|PAPH|29|1524|2|0|Port Heiden Airport|
PKA|Napaskiak|60.703|-161.778|0.25|a|AM|US|PAPK|7|914|1|0|Napaskiak Airport|
PTU|Platinum|59.018|-161.828|0.25|a|AM|US|PAPM|5|1524|1|0|Platinum Airport|
PIP|Pilot Point|57.58|-157.572|0.25|a|AM|US|PAPN|17|999|1|0|Pilot Point Airport|
ARC|Arctic Village|68.115|-145.579|0.35|a|AM|US|PARC|638|1371|1|0|Arctic Village Airport|
TNC|Tin City|65.563|-167.922|0.35|a|AM|US|PATC|83|1433|1|0|Tin City Long Range Radar Station Airport|
TOG|Togiak Village|59.053|-160.397|0.25|a|AM|US|PATG|6|1341|2|0|Togiak Airport|
KQA|Akutan|54.145|-165.604|0.35|a|AM|US|PAUT|41|1371|1|1|Akutan Airport|
KVC|King Cove|55.116|-162.266|0.35|a|AM|US|PAVC|47|1066|1|0|King Cove Airport|
TKJ|Tok|63.329|-142.954|0.35|a|AM|US|PFTO|500|764|1|1|Tok Junction Airport|
WSN|South Naknek|58.702|-157.005|0.35|a|AM|US|PFWS|49|1010|2|0|South Naknek Number 2 Airport|
HNM|Hana|20.796|-156.014|0.35|h|OC|US|PHHN|24|1099|1|1|Hana Airport|
MUE|Kamuela|20.001|-155.668|0.35|h|OC|US|PHMU|814|1584|1|1|Waimea Kohala Airport|
TTT|Taitung City|22.755|121.102|0.35|h|AS|TW|RCFN|44|2438|1|1|Taitung Airport|
RDV|Red Devil|61.788|-157.35|0.35|a|AM|US|RDV|53|1469|1|0|Red Devil Airport|
SHM|Shirahama|33.662|135.364|0.35|a|AS|JP|RJBD|91|1999|1|1|Nanki Shirahama Airport|
MBE|Monbetsu|44.304|143.404|0.35|a|AS|JP|RJEB|24|2000|1|1|Monbetsu Airport|
NTQ|Noto|37.293|136.962|0.35|a|AS|JP|RJNW|219|2000|1|1|Noto Satoyama Airport|
IZO|Izumo|35.414|132.89|0.5|a|AS|JP|RJOC|5|2000|1|1|Izumo Enmusubi Airport|
IWK|Iwakuni|34.146|132.247|0.35|a|AS|JP|RJOI|2|2438|2|1|Iwakuni Kintaikyo Airport|
TTJ|Tottori|35.53|134.165|0.35|a|AS|JP|RJOR|20|2000|1|1|Tottori Sand Dunes Conan Airport|
IWJ|Iwami|34.676|131.79|0.35|a|AS|JP|RJOW|56|2000|1|1|Iwami Airport|
ONJ|Odate-Noshiro|40.192|140.371|0.35|a|AS|JP|RJSR|89|2000|1|1|Odate Noshiro Airport|
SYO|Shonai|38.812|139.787|0.35|a|AS|JP|RJSY|26|1999|1|1|Shonai Airport|
HAC|Hachijojima|33.115|139.786|0.35|a|AS|JP|RJTH|92|2000|1|1|Hachijojima Airport|
OIM|Izu Oshima|34.782|139.36|0.25|a|AS|JP|RJTO|40|1799|1|1|Oshima Airport|
WJU|Wonju|37.437|127.96|0.35|a|AS|KR|RKNW|100|2743|1|1|Wonju Airport / Hoengseong Air Base (K-38/K-46)|
RMP|Rampart|65.508|-150.141|0.25|a|AM|US|PFMP|92|1072|1|0|Rampart Airport|
UEO|Kumejima|26.363|126.714|0.35|a|AS|JP|ROKJ|7|2000|1|1|Kumejima Airport|
CGM|Camiguin|9.254|124.709|0.35|h|AS|PH|RPMH|16|1202|1|1|Camiguin Airport|
JOL|Jolo|6.054|121.011|0.25|h|AS|PH|RPMJ|36|1263|1|1|Jolo Airport|
IAO|Siargao|9.859|126.014|0.5|h|AS|PH|RPNS|3|1270|1|1|Siargao Airport|
SJI|San Jose (Philippines)|12.361|121.047|0.35|h|AS|PH|RPUH|4|1836|1|1|San Jose Airport|
VRC|Virac|13.576|124.206|0.35|h|AS|PH|RPUV|37|1559|1|1|Virac Airport|
CYZ|Cauayan City|16.93|121.753|0.35|h|AS|PH|RPUY|61|2100|1|1|Cauayan Airport|
CYP|Calbayog City|12.073|124.545|0.35|h|AS|PH|RPVC|4|1476|1|1|Calbayog Airport|
MBT|Masbate|12.37|123.63|0.35|h|AS|PH|RPVJ|15|1279|1|1|Moises R. Espinosa Airport|
KVK|Apatity|67.463|33.585|0.35|a|EU|RU|RU-10046|157|2499|1|1|Kirovsk-Apatity Airport|
LPS|Lopez|48.484|-122.938|0.35|a|AM|US|S31|64|885|1|1|Lopez Island Airport|
CTC|Catamarca|-28.593|-65.751|0.35|a|AM|AR|SANC|464|2799|1|1|Coronel Felipe Varela International Airport|
SDE|Santiago del Estero|-27.766|-64.31|0.35|h|AM|AR|SANE|200|2421|1|1|Vicecomodoro Angel D. La Paz Aragonés Airport|
IRJ|La Rioja|-29.382|-66.796|0.35|a|AM|AR|SANL|438|2859|1|1|Capitan V A Almonacid Airport|
RHD|Termas de Río Hondo|-27.497|-64.936|0.35|h|AM|AR|SANR|285|2509|1|1|Termas de Río Hondo international Airport|
FMA|Formosa|-26.213|-58.228|0.35|h|AM|AR|SARF|59|1799|1|1|Formosa National Airport|
PSS|Posadas|-27.386|-55.971|0.35|h|AM|AR|SARP|131|2251|1|1|Libertador Gral D Jose De San Martin Airport|
VDM|Viedma|-40.869|-63.0|0.35|a|AM|AR|SAVV|6|2549|2|1|Gobernador Castello Airport|
PMY|Puerto Madryn|-42.759|-65.103|0.35|a|AM|AR|SAVY|130|2499|1|1|El Tehuelche Airport|
RSA|Santa Rosa (Argentine)|-36.588|-64.276|0.35|a|AM|AR|SAZR|192|2300|1|1|Santa Rosa Airport|
CPC|Chapelco|-40.075|-71.137|0.35|a|AM|AR|SAZY|783|2500|1|1|Aviador C. Campos Airport|
AQA|Araraquara|-21.812|-48.133|0.35|h|AM|BR|SBAQ|711|1800|1|1|Araraquara Airport|
AFL|Alta Floresta|-9.866|-56.106|0.35|h|AM|BR|SBAT|289|2499|1|1|Piloto Osvaldo Marques Dias Airport|
AAX|Araxá|-19.563|-46.96|0.35|h|AM|BR|SBAX|999|1900|1|1|Romeu Zema Airport|
CMG|Corumbá|-19.012|-57.673|0.35|h|AM|BR|SBCR|141|1499|1|1|Corumbá International Airport|
CZS|Cruzeiro Do Sul|-7.6|-72.77|0.35|h|AM|BR|SBCZ|194|2399|1|1|Cruzeiro do Sul Airport|
BYO|Bonito|-21.247|-56.452|0.35|h|AM|BR|SBDB|360|2000|1|1|Bonito Airport|
GVR|Governador Valadares|-18.896|-41.983|0.35|h|AM|BR|SBGV|171|1701|1|1|Coronel Altino Machado Airport|
LEC|Lençóis|-12.482|-41.277|0.35|h|AM|BR|SBLE|511|2082|1|1|Coronel Horácio de Mattos Airport|
ROO|Rondonópolis|-16.584|-54.725|0.35|h|AM|BR|SBRD|447|1850|1|1|Maestro Marinho Franco Airport|
TMT|Oriximiná|-1.49|-56.397|0.35|h|AM|BR|SBTB|51|1599|1|1|Trombetas Airport|
TBT|Tabatinga|-4.256|-69.936|0.35|h|AM|BR|SBTT|80|2150|1|1|Tabatinga International Airport|
TUR|Tucuruí|-3.786|-49.72|0.35|h|AM|BR|SBTU|253|2000|1|1|Tucuruí Airport|
SJL|São Gabriel da Cachoeira|-0.148|-66.986|0.35|h|AM|BR|SBUA|76|2599|1|1|São Gabriel da Cachoeira Airport|
PAV|Paulo Afonso|-9.401|-38.251|0.25|h|AM|BR|SBUF|269|1800|1|1|Paulo Afonso Airport|
URG|Uruguaiana|-29.782|-57.038|0.35|a|AM|BR|SBUG|78|1499|2|1|Rubem Berta Airport|
BVH|Vilhena|-12.694|-60.098|0.35|h|AM|BR|SBVH|615|2599|1|1|Brigadeiro Camarão Airport|
ZOS|Osorno|-40.611|-73.061|0.35|a|AM|CL|SCJO|57|1950|1|1|Cañal Bajo Carlos Hott Siebert Airport|
MHC|Chiloé|-42.34|-73.716|0.35|a|AM|CL|SCPQ|161|2000|1|1|Mocopulli Airport|
XMS|Macas|-2.299|-78.121|0.25|h|AM|EC|SEMC|1052|2499|1|1|Coronel E Carvajal Airport|
MEC|Manta|-0.946|-80.679|0.35|h|AM|EC|SEMT|15|2859|1|1|Eloy Alfaro International Airport|
ETR|Santa Rosa|-3.442|-79.997|0.35|h|AM|EC|SERO|6|2628|1|1|Santa Rosa - Artillery Colonel Victor Larrea International Airport|
BSC|Bahía Solano|6.203|-77.395|0.35|h|AM|CO|SKBS|24|1210|1|1|José Celestino Mutis Airport|
TCO|Tumaco|1.814|-78.749|0.35|h|AM|CO|SKCO|2|1599|1|1|La Florida Airport|
EJA|Barrancabermeja|7.024|-73.807|0.35|h|AM|CO|SKEJ|126|1799|1|1|Yariguíes Airport|
IPI|Ipiales|0.862|-77.672|0.35|h|AM|CO|SKIP|2976|2499|1|1|San Luis Airport|
LQM|Puerto Leguízamo|-0.182|-74.771|0.35|h|AM|CO|SKLG|175|1199|1|1|Caucaya Airport|
LPD|La Pedrera|-1.325|-69.581|0.35|h|AM|CO|SKLP|180|1719|1|0|La Pedrera Airport|
MZL|Manizales|5.03|-75.465|0.35|h|AM|CO|SKMZ|2094|1473|1|1|La Nubia Airport|
LMC|La Macarena|2.176|-73.787|0.35|h|AM|CO|SKNA|241|0|0|0|La Macarena Airport|
NQU|Nuquí|5.71|-77.262|0.5|h|AM|CO|SKNQ|4|1199|1|1|Reyes Murillo Airport|
PPN|Popayán|2.454|-76.609|0.35|h|AM|CO|SKPP|1733|1909|1|1|Guillermo León Valencia Airport|
PVA|Providencia|13.357|-81.358|0.35|h|AM|CO|SKPV|3|1167|1|1|El Embrujo Airport|
TCD|Tarapacá|-2.896|-69.75|0.35|h|AM|CO|SKRA|77|1075|1|1|Tarapacá Airport|
RCH|Riohacha|11.526|-72.926|0.35|h|AM|CO|SKRH|13|1649|1|1|Almirante Padilla Airport|
GYA|Guayaramerín|-10.889|-65.381|0.35|h|AM|BO|SLGM|139|1757|1|1|Guayaramerín Airport|
RIB|Riberalta|-11.009|-66.075|0.35|h|AM|BO|SLRI|141|1800|1|0|Capitán Av. Selin Zeitun Lopez Airport|
ANS|Andahuaylas|-13.706|-73.35|0.25|h|AM|PE|SPHY|3444|2499|1|1|Andahuaylas Airport|
JAU|Jauja|-11.783|-75.473|0.35|h|AM|PE|SPJJ|3363|2810|1|1|Francisco Carle Airport|
TBP|Tumbes|-3.552|-80.381|0.35|h|AM|PE|SPME|35|2499|1|1|Captain Pedro Canga Rodríguez International Airport|
SRV|Stony River|61.79|-156.589|0.35|a|AM|US|SRV|70|792|1|0|Stony River 2 Airport|
OAL|Cacoal|-11.496|-61.451|0.35|h|AM|BR|SSKW|237|2101|1|1|Cacoal Airport|
SRA|Santa Rosa (Brésil)|-27.907|-54.521|0.25|h|AM|BR|SSZR|309|1199|1|1|Luis Alberto Lehr Airport|
CAJ|Canaima|6.232|-62.855|0.35|h|AM|VE|SVCN|442|2154|1|1|Canaima Airport|
CZE|Coro|11.415|-69.681|0.25|h|AM|VE|SVCR|16|2060|1|1|José Leonardo Chirinos Airport|
CUM|Cumaná|10.45|-64.13|0.35|h|AM|VE|SVCU|4|3100|1|1|Antonio José de Sucre Airport|
SVZ|San Antonio del Tachira|7.841|-72.44|0.5|h|AM|VE|SVSA|400|1869|1|1|Juan Vicente Gómez International Airport|
SNV|Santa Elena de Uairén|4.555|-61.145|0.25|h|AM|VE|SVSE|896|1659|1|1|Santa Elena de Uairén Airport|
SOM|El Tigre|8.945|-64.151|0.25|h|AM|VE|SVST|262|1919|1|1|San Tomé Airport|
BAZ|Barcelos|-0.981|-62.919|0.35|h|AM|BR|SWBC|34|1199|1|1|Barcelos Airport|
IRZ|Santa Isabel do Rio Negro|-0.379|-64.993|0.25|h|AM|BR|SWTP|43|1199|1|0|Tapuruquara Airport|
OGL|Ogle|6.806|-58.108|0.5|h|AM|GY|SYEC|3|1280|1|1|Eugene F. Correia International Airport|
TCT|Takotna|62.993|-156.029|0.25|a|AM|US|PPCT|251|1005|1|0|Takotna Airport|
CPX|Culebra|18.313|-65.304|0.35|h|AM|PR|TJCP|15|791|1|1|Benjamin Rivera Noriega Airport|
MAZ|Mayaguez|18.256|-67.148|0.35|h|AM|PR|TJMZ|9|1523|1|1|Eugenio Maria De Hostos Airport|
EUX|Saint-Eustache|17.497|-62.979|0.35|h|AM|BQ|TNCE|39|1299|1|1|F. D. Roosevelt Airport|
SZI|Zaysan|47.487|84.888|0.25|a|AS|KZ|UASZ|572|1505|1|1|Zaysan Airport|
GBB|Gabala|40.809|47.725|0.25|a|AS|AZ|UBBQ|285|3479|1|1|Gabala International Airport|
SUK|Batagay-Alyta|67.792|130.394|0.35|a|AS|RU|UEBS|514|0|0|0|Sakkyryr Airport|
PWE|Pevek|69.783|170.597|0.35|a|AS|RU|UHMP|3|2499|1|1|Pevek Airport|
EKS|Shakhtyorsk|49.19|142.083|0.35|a|AS|RU|UHSK|15|1599|1|0|Shakhtyorsk Airport|
DEE|Yuzhno-Kurilsk|43.961|145.685|0.35|a|AS|RU|UHSM|178|0|0|0|Yuzhno-Kurilsk Mendeleyevo Airport|
NGK|Nogliki|51.784|143.142|0.35|a|AS|RU|UHSN|33|1749|1|1|Nogliki Airport|
CSH|Solovetsky Islands|65.03|35.731|0.25|a|EU|RU|ULAS|18|1499|1|1|Solovki Airport|
PES|Petrozavodsk|61.885|34.155|0.5|a|EU|RU|ULPB|46|2499|1|1|Petrozavodsk Airport|
VUS|Velikiy Ustyug|60.788|46.26|0.35|a|EU|RU|ULWU|101|1545|1|1|Velikiy Ustyug Airport|
KYZ|Kyzyl|51.669|94.401|0.5|a|AS|RU|UNKY|647|2699|1|1|Kyzyl Airport|
IAA|Igarka|67.437|86.622|0.35|a|AS|RU|UOII|25|2499|1|1|Igarka Airport|
THX|Turukhansk|65.797|87.935|0.35|a|AS|RU|UOTT|39|1799|1|1|Turukhansk Airport|
GDZ|Gelendzhik|44.582|38.012|0.5|a|EU|RU|URKG|30|3100|1|1|Gelendzhik Airport|
OGZ|Beslan|43.205|44.607|0.5|a|EU|RU|URMO|510|3000|1|1|Vladikavkaz Beslan International Airport|
ESL|Elista|46.374|44.331|0.35|a|EU|RU|URWI|153|3200|2|1|Elista Airport|
KGP|Kogalym|62.19|74.534|0.35|a|AS|RU|USRK|67|2506|1|1|Kogalym International Airport|
OSW|Orsk|51.072|58.596|0.35|a|AS|RU|UWOR|277|2899|4|1|Orsk Airport|
PEZ|Penza|53.111|45.021|0.35|a|AS|RU|UWPP|187|2790|1|1|Penza Airport|
IXG|Belgaum|15.859|74.618|0.5|h|AS|IN|VOBM|758|2300|1|1|Belagavi Airport|
JGA|Jamnagar|22.465|70.013|0.5|h|AS|IN|VAJM|21|2512|2|1|Jamnagar Airport|
HJR|Khajuraho|24.817|79.919|0.35|a|AS|IN|VEKO|222|2273|1|1|Khajuraho Airport|
BTC|Batticaloa|7.705|81.677|0.25|h|AS|LK|VCCB|6|1559|1|1|Batticaloa International Airport|
TRR|Trincomalee|8.539|81.181|0.25|h|AS|LK|VCCT|2|2392|1|1|China Bay Airport|
SHL|Shillong|25.704|91.979|0.35|a|AS|IN|VEBI|887|1828|1|1|Shillong Airport|
BZL|Barisal|22.801|90.301|0.35|h|AS|BD|VGBR|7|1827|1|1|Barisal Airport|
RJH|Rajshahi|24.437|88.617|0.35|a|AS|BD|VGRJ|20|1828|1|1|Shah Makhdum Airport|
KUU|Kullu-Manali|31.877|77.154|0.35|a|AS|IN|VIBR|1089|1124|1|1|Kullu Manali Airport|
KNU|Kanpur|26.404|80.41|0.35|a|AS|IN|VECX|125|2743|1|1|Kanpur Airport|
GWL|Gwalior|26.293|78.228|0.35|a|AS|IN|VIGR|188|2743|1|1|Gwalior Airport|
LXG|Luang Namtha|20.967|101.4|0.35|h|AS|LA|VLLN|600|1599|1|1|Luang Namtha Airport|
ODY|Oudomsay|20.683|101.994|0.25|h|AS|LA|VLOS|550|0|0|0|Oudomsay Airport|
XKH|Xieng Khouang|19.45|103.158|0.35|h|AS|LA|VLXK|1050|2607|1|1|Xieng Khouang Airport|
BHR|Bharatpur|27.678|84.429|0.35|a|AS|NP|VNBP|183|1157|1|1|Bharatpur Airport|
BDP|Bhadrapur|26.571|88.08|0.35|a|AS|NP|VNCG|91|1208|1|1|Bhadrapur Airport|
JKR|Janakpur|26.709|85.922|0.35|a|AS|NP|VNJP|78|1005|1|1|Janakpur Airport|
KEP|Nepalgunj|28.104|81.667|0.35|a|AS|NP|VNNG|165|1504|1|1|Nepalgunj Airport|
PKR|Pokhara (ancien)|28.201|83.981|0.25|a|AS|NP|VNPK|827|1438|1|1|Pokhara Domestic Airport|
TMI|Tumling Tar|27.315|87.193|0.35|a|AS|NP|VNTR|518|1219|1|0|Tumling Tar Airport|
BIR|Biratnagar|26.482|87.264|0.35|a|AS|NP|VNVT|72|1504|1|1|Biratnagar Airport|
AGX|Agatti|10.824|72.176|0.5|h|AS|IN|VOAT|4|1290|1|1|Agatti Airport|
MYQ|Mysore|12.23|76.654|0.35|h|AS|IN|VOMY|716|1740|1|1|Mysore Airport|
TCR|Tuticorin|8.724|78.026|0.35|h|AS|IN|VOTK|39|1351|1|1|Tuticorin Airport|
TDX|Trat|12.275|102.319|0.35|h|AS|TH|VTBO|32|1798|1|1|Trat Airport|
HGN|Mae Hong Son|19.301|97.976|0.25|h|AS|TH|VTCH|283|2000|1|1|Mae Hong Son Airport|
LPT|Lampang|18.271|99.504|0.35|h|AS|TH|VTCL|247|1970|1|1|Lampang Airport|
MAQ|Mae Sot|16.7|98.545|0.35|h|AS|TH|VTPM|210|1499|1|1|Mae Sot Airport|
THS|Sukhothai|17.238|99.818|0.35|h|AS|TH|VTPO|55|2100|1|1|Sukhothai Airport|
NAW|Narathiwat|6.52|101.743|0.35|h|AS|TH|VTSC|5|2499|1|1|Narathiwat Airport|
CJM|Chumphon|10.711|99.362|0.35|h|AS|TH|VTSE|5|2100|1|1|Chumphon Airport|
UNN|Ranong|9.778|98.586|0.35|h|AS|TH|VTSR|17|2000|1|1|Ranong Airport|
SNO|Sakon Nakhon|17.195|104.119|0.35|h|AS|TH|VTUI|161|2599|1|1|Sakon Nakhon Airport|
LOE|Loei|17.439|101.722|0.35|h|AS|TH|VTUL|262|2100|1|1|Loei Airport|
BFV|Buriram|15.229|103.253|0.35|h|AS|TH|VTUO|180|2100|1|1|Buri Ram Airport|
ROI|Roi Et|16.117|103.774|0.35|h|AS|TH|VTUV|137|2100|1|1|Roi Et Airport|
CAH|Ca Mau City|9.178|105.178|0.35|h|AS|VN|VVCM|2|1499|1|1|Cà Mau Airport|
DIN|Dien Bien Phu|21.397|103.008|0.35|h|AS|VN|VVDB|491|2399|1|1|Dien Bien Phu Airport|
VKG|Rach Gia|9.958|105.132|0.35|h|AS|VN|VVRG|2|1499|1|1|Rach Gia Airport|
THD|Thanh Hóa|19.902|105.468|0.35|h|AS|VN|VVTX|18|3200|1|1|Tho Xuan Airport|
KET|Kengtung|21.302|99.636|0.5|h|AS|MM|VYKG|853|2382|1|1|Kengtung Airport|
KYP|Kyaukpyu|19.426|93.535|0.35|h|AS|MM|VYKP|6|1402|1|1|Kyaukpyu Airport|
KAW|Kawthoung|10.049|98.538|0.35|h|AS|MM|VYKT|55|1828|1|1|Kawthoung Airport|
PBU|Putao|27.33|97.426|0.35|a|AS|MM|VYPT|457|2134|1|1|Putao Airport|
WGP|Waingapu-Sumba Island|-9.669|120.302|0.35|h|AS|ID|WATU|10|1650|1|1|Umbu Mehang Kunda Airport|
OKL|Oksibil|-4.907|140.628|0.35|h|AS|ID|WAJO|1315|869|1|0|Oksibil Airport|
NAH|Tabukan Utara|3.685|125.527|0.25|h|AS|ID|WAMH|5|1096|1|1|Naha Airport|
WMX|Wamena|-4.097|138.952|0.35|h|AS|ID|WAVV|1657|2174|1|1|Wamena Airport|
LMN|Limbang|4.808|115.01|0.35|h|AS|MY|WBGJ|4|1500|1|1|Limbang Airport|
BKM|Bakalalan|3.974|115.618|0.35|h|AS|MY|WBGQ|884|0|0|0|Bakalalan Airport|
LDU|Lahad Datu|5.032|118.324|0.35|h|AS|MY|WBKD|14|1370|1|1|Lahad Datu Airport|
NTX|Ranai-Natuna Besar Island|3.909|108.388|0.35|h|AS|ID|WIDO|2|2563|1|1|Ranai Airport|
SXK|Saumlaki-Yamdena Island|-7.848|131.337|0.35|h|AS|ID|WAPS|136|2000|1|1|Mathilda Batlayeri Airport|
BCI|Barcaldine|-23.566|145.302|0.35|h|OC|AU|YBAR|268|1704|2|1|Barcaldine Airport|
CPD|Coober Pedy|-29.038|134.722|0.35|a|OC|AU|YCBP|226|1427|2|0|Coober Pedy Airport|
CED|Ceduna|-32.131|133.71|0.35|a|OC|AU|YCDU|23|1740|2|1|Ceduna Airport|
DPO|Devonport|-41.17|146.43|0.35|a|OC|AU|YDPO|10|1837|2|1|Devonport Airport|
ELC|Elcho Island|-12.019|135.571|0.35|h|OC|AU|YELD|31|1439|1|1|Elcho Island Airport|
HID|Horn|-10.586|142.293|0.5|h|OC|AU|YHID|13|1388|2|1|Horn Island Airport|
KGC|Kingscote|-35.714|137.521|0.35|a|OC|AU|YKSC|7|1402|3|1|Kingscote Airport|
LSY|Lismore|-28.831|153.258|0.25|a|OC|AU|YLIS|11|1647|1|1|Lismore Airport|
MEB|Essendon Fields|-37.728|144.902|0.35|a|OC|AU|YMEN|86|1920|2|1|Melbourne Essendon Airport|
MGT|Milingimbi Island|-12.094|134.894|0.35|h|OC|AU|YMGB|16|1410|1|0|Milingimbi Airport|
MCV|McArthur River Mine|-16.442|136.084|0.35|h|OC|AU|YMHU|40|1502|1|1|McArthur River Mine Airport|
MRZ|Moree|-29.499|149.845|0.35|a|OC|AU|YMOR|214|1613|2|1|Moree Airport|
ABM|Bamaga|-10.946|142.455|0.35|h|OC|AU|YNPE|10|1837|1|1|Northern Peninsula Airport|
OLP|Olympic Dam|-30.484|136.877|0.35|a|OC|AU|YOLD|105|1859|1|1|Olympic Dam Airport|
PUG|Port Augusta|-32.507|137.717|0.25|a|OC|AU|YPAG|17|1649|1|1|Port Augusta Airport|
RCM|Richmond (Australie)|-20.702|143.115|0.35|h|OC|AU|YRMD|206|1524|1|1|Richmond Airport|
TMW|Tamworth|-31.078|150.845|0.35|a|OC|AU|YSTW|407|2200|4|1|Tamworth Airport|
XTG|Thargomindah|-27.986|143.812|0.35|h|OC|AU|YTGM|132|1463|2|1|Thargomindah Airport|
WYA|Whyalla|-33.059|137.514|0.35|a|OC|AU|YWHA|12|1685|2|1|Whyalla Airport|
KBC|Birch Creek|66.274|-145.824|0.25|a|AM|US|Z91|137|1219|1|0|Birch Creek Airport|
YIE|Arxan|47.311|119.912|0.5|a|AS|CN|ZBES|892|2399|1|0|Arxan Yi'ershi Airport|
LTI|Altai|46.376|96.221|0.35|a|AS|MN|ZMAT|2213|2289|1|0|Altai Airport|
ULZ|Uliastai|47.709|96.526|0.35|a|AS|MN|ZMDN|1768|0|0|0|Donoi Airport|
HVD|Khovd|47.954|91.628|0.35|a|AS|MN|ZMKD|1493|2850|1|1|Khovd Airport|
ULO|Ulaangom|50.067|91.938|0.35|a|AS|MN|ZMUG|1730|2686|1|1|Ulaangom Airport|
ULG|Ölgii|48.993|89.923|0.35|a|AS|MN|ZMUL|1747|2399|1|0|Ölgii Mongolei International Airport|
LCX|Longyan|25.676|116.746|0.35|a|AS|CN|ZSLO|373|2399|1|0|Liancheng Guanzhishan Airport|
KGT|Kangding|30.142|101.739|0.35|a|AS|CN|ZUKD|4280|3999|1|1|Kangding Airport|
LLB|Libo|25.453|107.962|0.5|a|AS|CN|ZULB|0|2300|1|1|Libo Airport|
BPL|Bole|44.895|82.3|0.7|a|AS|CN|ZWBL|382|2599|1|0|Bole Alashankou Airport|
FMI|Kalemie|-5.876|29.25|0.35|h|AF|CD|FZRF|783|1749|1|1|Kalemie Airport|
KZI|Kozani|40.286|21.841|0.35|a|EU|GR|LGKZ|628|1822|1|1|Kozani National Airport Filippos|
UII|Utila Island|16.113|-86.88|0.25|h|AM|HN|MHUT|9|0|0|0|Utila Airport|
IUE|Alofi|-19.08|-169.923|0.35|h|OC|NU|NIUE|64|2334|1|1|Niue International Airport|
KYK|Karluk|57.566|-154.454|0.35|a|AM|US|PAKY|42|609|1|0|Karluk Airport|
TUA|Tulcán|0.81|-77.708|0.25|h|AM|EC|SETU|2941|2460|1|1|Lieutenant Colonel Luis A. Mantilla International Airport|
BVS|Breves|-1.637|-50.444|0.35|h|AM|BR|SNVS|30|1599|1|1|Breves Airport|
PTJ|Portland (Australie)|-38.318|141.471|0.25|a|OC|AU|YPOD|81|1616|2|1|Portland Airport|
DLZ|Dalanzadgad|43.609|104.368|0.35|a|AS|MN|ZMDZ|1459|2299|1|1|Dalanzadgad Airport|
UTK|Utirik Island|11.222|169.851|0.25|h|OC|MH|03N|1|731|1|0|Utirik Airport|
BYW|Blakely Island|48.579|-122.824|0.25|a|AM|US|38WA|20|670|1|1|Blakely Island Airport|
PDB|Pedro Bay|59.797|-154.13|0.35|a|AM|US|4K0|14|915|1|0|Pedro Bay Airport|
WKK|Aleknagik|59.283|-158.618|0.25|a|AM|US|5A8|20|618|1|0|Aleknagik / New Airport|
CWS|Center Island|48.49|-122.832|0.25|a|AM|US|78WA|35|487|1|0|Center Island Airport|
TEK|Tatitlek|60.871|-146.69|0.25|a|AM|US|PAKA|19|2438|2|0|Tatitlek Airport|
SSW|Stuart Island|48.673|-123.175|0.25|a|AM|US|7WA5|3|609|1|0|Stuart Island Airpark|
WDN|Eastsound Waldron|48.711|-123.018|0.25|a|AM|US|90WA|43|822|1|0|Waldron Airstrip|
TWA|Twin Hills|59.075|-160.275|0.25|a|AM|US|A63|25|914|1|0|Twin Hills Airport|
BBQ|Codrington|17.621|-61.798|0.25|h|AM|AG|TAPB|9|1859|1|1|Burton-Nibbs International Airport|
AKS|Auki|-8.703|160.682|0.35|h|OC|SB|AGGA|2|944|1|0|Gwaunaru'u Airport|
BAS|Ballalae|-6.991|155.887|0.35|h|OC|SB|AGGE|2|1649|1|0|Ballalae Airport|
MNY|Stirling Island|-7.417|155.565|0.25|h|OC|SB|AGGO|11|1000|1|0|Mono Airport|
XYA|Yandina|-9.093|159.218|0.25|h|OC|SB|AGGY|18|0|0|0|Yandina Airport|
MHM|Manaoba|-8.325|160.801|0.25|h|OC|SB|AGOB|4|0|0|0|Manaoba Airport|
GTA|Gatokae|-8.738|158.203|0.25|h|OC|SB|AGOK|21|590|1|0|Gatokae Aerodrome|
GYZ|Cosmo Newbery|-28.035|123.815|0.25|a|OC|AU|YGRM|470|2100|1|1|Gruyere Airport|
AXF|Bayanhot|38.748|105.584|0.35|a|AS|CN|ZBAL|1390|2399|1|1|Alxa Left Banner Bayanhot Airport|
VMU|Baimuru|-7.497|144.822|0.25|h|OC|PG|AYBA|8|900|1|0|Baimuru Airport|
OPU|Balimo|-8.05|142.933|0.25|h|OC|PG|AYBM|16|0|0|0|Balimo Airport|
BOT|Bosset|-7.237|141.106|0.25|h|OC|PG|AYET|24|700|1|0|Bosset Airport|
GMI|Gasmata Island|-6.271|150.331|0.25|h|OC|PG|AYGT|7|0|0|0|Gasmata Island Airport|
KIE|Kieta|-6.306|155.728|0.35|h|OC|PG|AYIQ|6|1645|1|1|Aropa Airport|
KRI|Kikori|-7.424|144.25|0.25|h|OC|PG|AYKK|15|0|0|0|Kikori Airport|
KMA|Kerema|-7.964|145.771|0.25|h|OC|PG|AYKM|3|927|1|1|Kerema Airport|
OBX|Obo|-7.591|141.324|0.25|h|OC|PG|AYOB|9|600|1|0|Obo Airport|
TDS|Sasereme|-7.622|142.868|0.25|h|OC|PG|AYSS|37|900|1|0|Sasereme Airport|
TPI|Tapini|-8.357|146.989|0.25|h|OC|PG|AYTI|945|0|0|0|Tapini Airport|
GRY|Grímsey|66.546|-18.017|0.35|a|EU|IS|BIGR|20|1036|1|1|Grímsey Airport|
HFN|Höfn|64.296|-15.227|0.35|a|EU|IS|BIHN|7|1499|1|1|Hornafjörður Airport|
THO|Þórshöfn|66.218|-15.335|0.35|a|EU|IS|BITN|20|1199|1|1|Þórshöfn Airport|
VPN|Vopnafjörður|65.721|-14.851|0.35|a|EU|IS|BIVO|5|885|1|1|Vopnafjörður Airport|
CJZ|Cajazeiras|-6.883|-38.616|0.35|h|AM|BR|SJZA|335|1599|1|1|Pedro Vieira Moreira Airport|
BGK|Big Creek|16.519|-88.408|0.25|h|AM|BZ|MZBG|7|0|0|0|Big Creek Airport|
CYC|Caye Chapel|17.684|-88.045|0.25|h|AM|BZ|MZCP|1|0|0|0|Caye Chapel Airport|
XQU|Qualicum Beach|49.337|-124.393|0.25|a|AM|CA|CAT4|58|1086|1|1|Qualicum Beach Airport|
YMP|Port McNeill|50.573|-127.028|0.25|a|AM|CA|CAT5|69|731|2|1|Port McNeill Airport|
YWM|Williams Harbour|52.567|-55.785|0.25|a|AM|CA|CCA6|21|670|1|0|Williams Harbour Airport|
YBI|Black Tickle|53.47|-55.788|0.25|a|AM|CA|CCE4|17|762|1|0|Black Tickle Airport|
YHG|Charlottetown|52.766|-56.112|0.25|a|AM|CA|CCH4|64|762|1|0|Charlottetown Airport|
YFX|St. Lewis|52.373|-55.674|0.25|a|AM|CA|CCK4|23|670|1|0|St. Lewis (Fox Harbour) Airport|
YHA|Port Hope Simpson|52.528|-56.286|0.25|a|AM|CA|CCP4|106|762|1|0|Port Hope Simpson Airport|
BZX|Bazhong|31.738|106.645|0.7|a|AS|CN|ZUBZ|550|2599|1|1|Bazhong Enyang Airport|
HSC|Shaoguan|24.979|113.421|0.5|a|AS|CN|ZGSG|85|2799|1|0|Shaoguan Danxia Airport|
JNH|Jiaxing|30.698|120.663|0.7|a|AS|CN|ZSJX|5|3400|1|0|Jiaxing Nanhu Airport|
DDR|Shigatse Tingri|28.605|86.798|0.35|a|AS|CN|ZUDR|4300|4500|1|1|Shigatse Tingri Airport|
HQL|Tashikuergan|37.661|75.289|0.35|a|AS|CN|ZWTK|3200|3799|1|0|Tashikuergan Hongqilafu Airport|
LSG|Leshan|29.439|103.749|0.25|a|AS|CN|CN-0249|362|0|0|0|Leshan Airport|
ZFL|Zhaosu|43.088|81.223|0.5|a|AS|CN|ZWZS|0|2799|1|0|Zhaosu Tianma Airport|
HJB|Hejing|42.976|83.996|0.25|a|AS|CN|ZWHJ|2505|0|0|0|Hejing Bayinbuluke Airport|
JBK|Qitai|44.166|89.55|0.5|a|AS|CN|ZWQT|0|0|0|0|Qitai Jiangbulake Airport|
ZZH|Zaozhuang|34.907|117.408|0.25|a|AS|CN|ZSZF|192|2599|1|1|Zaozhuang Yiyun Airport|
BFY|Bengbu|33.166|117.058|0.25|a|AS|CN|ZSBA|0|2599|1|1|Bengbu Tenghu Airport|
YAL|Alert Bay|50.582|-126.916|0.25|a|AM|CA|CYAL|73|883|1|1|Alert Bay Airport|
YAZ|Tofino|49.08|-125.776|0.35|a|AM|CA|CYAZ|24|1524|3|1|Tofino / Long Beach Airport|
YBB|Kugaaruk|68.536|-89.806|0.35|a|AM|CA|CYBB|17|1524|1|0|Kugaaruk Airport|
YBE|Uranium City|59.561|-108.481|0.35|a|AM|CA|CYBE|318|1199|1|1|Uranium City Airport|
YBY|Bonnyville|54.304|-110.744|0.25|a|AM|CA|CYBF|560|1351|1|1|Bonnyville Airport|
XTL|Tadoule Lake|58.706|-98.511|0.25|a|AM|CA|CYBQ|281|975|1|0|Tadoule Lake Airport|
YBT|Brochet|57.889|-101.679|0.25|a|AM|CA|CYBT|346|1066|1|0|Brochet Airport|
YBV|Berens River|52.359|-97.018|0.25|a|AM|CA|CYBV|222|883|1|0|Berens River Airport|
YRF|Cartwright|53.683|-57.042|0.25|a|AM|CA|CYCA|12|762|1|0|Cartwright Airport|
YCR|Cross Lake|54.61|-97.762|0.25|a|AM|CA|CYCR|216|1216|1|0|Cross Lake (Charlie Sinclair Memorial) Airport|
YDA|Dawson City|64.043|-139.128|0.35|a|AM|CA|CYDA|370|1524|1|1|Dawson City Airport|
YDL|Dease Lake|58.422|-130.032|0.25|a|AM|CA|CYDL|792|1828|1|1|Dease Lake Airport|
YDN|Dauphin|51.101|-100.052|0.25|a|AM|CA|CYDN|304|1524|3|1|Dauphin Barker Airport|
YGO|Gods Lake Narrows|54.558|-94.49|0.25|a|AM|CA|CYGO|188|1161|1|0|Gods Lake Narrows Airport|
YIV|Island Lake|53.857|-94.654|0.25|a|AM|CA|CYIV|235|1219|1|0|Island Lake Airport|
LAK|Aklavik|68.223|-135.006|0.35|a|AM|CA|CYKD|7|915|1|0|Aklavik/Freddie Carmichael Airport|
YLK|Barrie|44.485|-79.555|0.25|a|AM|CA|CYLS|296|1829|1|1|Barrie-Lake Simcoe Regional Airport|
YMH|Mary's Harbour|52.303|-55.847|0.25|a|AM|CA|CYMH|12|762|1|0|Mary's Harbour Airport|
YMX|Montréal Mirabel|45.68|-74.039|0.25|a|AM|CA|CYMX|82|3657|2|1|Montreal Mirabel International Airport|
YND|Gatineau|45.522|-75.564|0.35|a|AM|CA|CYND|64|1828|1|1|Ottawa / Gatineau Airport|
YNE|Norway House|53.958|-97.844|0.25|a|AM|CA|CYNE|224|1189|1|0|Norway House Airport|
YNL|Points North Landing|58.277|-104.082|0.35|a|AM|CA|CYNL|489|1828|1|0|Points North Landing Airport|
YOC|Old Crow|67.571|-139.839|0.35|a|AM|CA|CYOC|251|1493|1|0|Old Crow Airport|
YOH|Oxford House|54.933|-95.279|0.25|a|AM|CA|CYOH|202|1166|1|0|Oxford House Airport|
YPA|Prince Albert|53.214|-105.673|0.5|a|AM|CA|CYPA|428|1524|2|1|Prince Albert Glass Field|
YPE|Peace River|56.227|-117.447|0.25|a|AM|CA|CYPE|571|1524|1|1|Peace River Airport|
YPQ|Peterborough|44.232|-78.362|0.25|a|AM|CA|CYPQ|191|2135|2|1|Peterborough Regional Airport|
YPZ|Burns Lake|54.376|-125.951|0.25|a|AM|CA|CYPZ|714|1524|1|1|Burns Lake Airport|
YQA|Muskoka|44.975|-79.307|0.25|a|AM|CA|CYQA|282|1828|1|1|Muskoka Airport|
YQH|Watson Lake|60.117|-128.822|0.25|a|AM|CA|CYQH|687|1677|1|1|Watson Lake Airport|
YQN|Nakina|50.183|-86.696|0.25|a|AM|CA|CYQN|322|1066|1|1|Nakina Airport|
YRJ|Roberval|48.52|-72.266|0.25|a|AM|CA|CYRJ|179|1524|1|1|Roberval Airport|
YRS|Red Sucker Lake|54.167|-93.557|0.25|a|AM|CA|CYRS|222|1083|1|0|Red Sucker Lake Airport|
YSF|Stony Rapids|59.25|-105.841|0.35|a|AM|CA|CYSF|245|1539|1|0|Stony Rapids Airport|
YCM|Niagara-on-the-Lake|43.192|-79.172|0.25|a|AM|CA|CYSN|98|1524|3|1|Niagara District Airport|
YST|St. Theresa Point|53.845|-94.852|0.25|a|AM|CA|CYST|236|1036|1|0|St. Theresa Point Airport|
YVC|La Ronge|55.151|-105.262|0.35|a|AM|CA|CYVC|379|1524|2|1|La Ronge Airport|
YCK|Colville Lake|67.02|-126.128|0.35|a|AM|CA|CYVL|265|0|0|0|Tommy Kochon Airport|
YVV|Wiarton|44.746|-81.107|0.25|a|AM|CA|CYVV|222|1530|2|1|Wiarton Airport|
YYL|Lynn Lake|56.864|-101.076|0.25|a|AM|CA|CYYL|357|1524|2|1|Lynn Lake Airport|
YZU|Whitecourt|54.144|-115.787|0.25|a|AM|CA|CYZU|782|1767|1|1|Whitecourt Airport|
ILF|Ilford|56.052|-95.619|0.25|a|AM|CA|CZBD|196|914|1|0|Ilford Airport|
ZFD|Fond-du-Lac|59.334|-107.182|0.35|a|AM|CA|CZFD|248|1158|1|0|Fond-du-Lac Airport|
XPK|Pukatawagan|55.749|-101.266|0.25|a|AM|CA|CZFG|292|914|1|0|Pukatawagan Airport|
ZGI|Gods River|54.84|-94.079|0.25|a|AM|CA|CZGI|191|1078|1|0|Gods River Airport|
XSI|South Indian Lake|56.793|-98.907|0.25|a|AM|CA|CZSN|290|1069|1|0|South Indian Lake Airport|
YDV|Bloodvein River|51.785|-96.692|0.25|a|AM|CA|CZTA|220|914|1|0|Bloodvein River Airport|
ZTM|Shamattawa|55.864|-92.081|0.25|a|AM|CA|CZTM|88|1221|1|0|Shamattawa Airport|
XLB|Lac Brochet|58.614|-101.469|0.25|a|AM|CA|CZWH|369|1066|1|0|Lac Brochet Airport|
ZWL|Wollaston Lake|58.107|-103.172|0.35|a|AM|CA|CZWL|415|1156|1|1|Wollaston Lake Airport|
VVZ|Illizi|26.723|8.623|0.5|a|AF|DZ|DAAP|542|3000|1|1|Illizi Takhamalt Airport|
TIN|Tindouf|27.7|-8.167|0.5|a|AF|DZ|DAOF|443|2999|2|1|Tindouf Airport|
LOO|Laghouat|33.764|2.928|0.35|a|AF|DZ|DAUL|765|3805|2|1|Laghouat - Molay Ahmed Medeghri Airport|
TMX|Timimoun|29.237|0.276|0.5|a|AF|DZ|DAUT|313|3000|1|1|Timimoun Airport|
DEX|Dekai|-4.856|139.482|0.35|h|AS|ID|WAVD|60|1950|1|1|Nop Goliat Dekai Airport|
BYK|Bouaké|7.739|-5.074|0.35|h|AF|CI|DIBK|375|3300|1|1|Bouaké Airport|
HGO|Korhogo|9.387|-5.557|0.35|h|AF|CI|DIKO|370|2100|1|1|Korhogo Airport|
SPY|San Pedro (Côte d’Ivoire)|4.747|-6.661|0.35|h|AF|CI|DISP|8|1900|1|1|San Pedro Airport|
DLR|Dalnerechensk|45.88|133.738|0.25|a|AS|RU|DLR|83|0|0|0|Dalnerechensk Airport|
DKA|Katsina|13.008|7.66|0.35|h|AF|NG|DNKT|506|3460|1|1|Umaru Musa Yar'adua Airport|
AKR|Akure|7.247|5.301|0.35|h|AF|NG|DNAK|335|2802|1|1|Akure Airport|
MDI|Makurdi|7.704|8.614|0.25|h|AF|NG|DNMK|113|2996|1|1|Makurdi Airport|
DPT|Deputatskiy|69.393|139.89|0.35|a|AS|RU|DPT|290|0|0|0|Deputatskiy Airport|
ZND|Zinder|13.779|8.984|0.35|h|AF|NE|DRZR|462|1825|1|1|Zinder Airport|
TBJ|Tabarka|36.98|8.877|0.25|a|AF|TN|DTKA|70|2869|1|1|Tabarka-Aïn Draham International Airport|
EME|Emden|53.391|7.228|0.25|a|EU|DE|EDWE|1|1299|1|1|Emden Airport|
AGE|Wangerooge|53.783|7.92|0.25|a|EU|DE|EDWG|2|850|2|1|Wangerooge Airport|
JUI|Juist|53.681|7.056|0.25|a|EU|DE|EDWJ|2|699|3|1|Juist Airport|
BMK|Borkum|53.596|6.709|0.25|a|EU|DE|EDWR|1|1000|3|1|Borkum Airport|
NOD|Norddeich|53.633|7.19|0.25|a|EU|DE|EDWS|1|719|1|1|Norden-Norddeich Airport|
NRD|Norderney|53.707|7.23|0.25|a|EU|DE|EDWY|2|1000|1|1|Norderney Airport|
BMR|Baltrum|53.725|7.373|0.25|a|EU|DE|EDWZ|2|359|1|1|Baltrum Airport|
HEI|Büsum|54.153|8.902|0.25|a|EU|DE|EDXB|2|719|1|1|Heide-Büsum Airport|
HGL|Helgoland|54.185|7.916|0.25|a|EU|DE|EDXH|2|479|3|1|Helgoland-Düne Airport|
KDL|Kärdla|58.991|22.831|0.35|a|EU|EE|EEKA|5|1520|1|1|Kärdla Airport|
EPU|Pärnu|58.419|24.473|0.25|a|EU|EE|EEPU|14|1969|1|1|Pärnu Airport|
ENF|Enontekio|68.363|23.424|0.25|a|EU|FI|EFET|306|2001|1|1|Enontekio Airport|
FIE|Fair Isle|59.535|-1.629|0.35|a|EU|GB|EGEF|68|536|1|0|Fair Isle Airport|
COL|Coll Island|56.602|-6.618|0.35|a|EU|GB|EGEL|6|499|1|1|Coll Airport|
OBN|Oban|56.464|-5.4|0.35|a|EU|GB|EGEO|6|1264|1|1|Oban Airport|
LWK|Lerwick / Tingwall|60.192|-1.244|0.35|a|EU|GB|EGET|13|1763|1|1|Lerwick / Tingwall Airport|
CSA|Colonsay|56.057|-6.243|0.35|a|EU|GB|EGEY|13|500|1|1|Colonsay Airstrip|
NNR|Connemara|53.23|-9.468|0.25|a|EU|IE|EICA|21|599|1|0|Connemara Regional Airport|
IOR|Inis Mór|53.107|-9.654|0.25|a|EU|IE|EIIM|7|158|1|0|Inishmore Aerodrome|
INQ|Inis Oírr|53.065|-9.511|0.25|a|EU|IE|EIIR|12|519|1|0|Inisheer Aerodrome|
IIA|Inis Meáin|53.093|-9.568|0.25|a|EU|IE|EIMN|5|545|2|1|Inishmaan Aerodrome|
EJT|Enejit Island|6.04|171.985|0.25|h|OC|MH|EJT|9|0|0|0|Enejit Airport|
BYR|Læsø|57.277|11.0|0.35|a|EU|DK|EKLS|8|928|1|1|Læsø Airport|
RKE|Roskilde|55.586|12.131|0.35|a|EU|DK|EKRK|45|1740|2|1|Copenhagen Roskilde Airport|
RDO|Radom|51.389|21.215|0.35|a|EU|PL|EPRA|186|2499|1|1|Warsaw Radom Airport|
SZY|Olsztyn-Mazury|53.482|20.938|0.35|a|EU|PL|EPSY|141|2499|1|1|Olsztyn-Mazury Airport|
IEG|Zielona Góra|52.139|15.799|0.35|a|EU|PL|EPZG|59|2499|1|1|Zielona Góra-Babimost Airport|
FCN|Wurster Nordseeküste|53.768|8.659|0.25|a|EU|DE|ETMN|23|2439|1|1|Sea-Airport Cuxhaven/Nordholz / Nordholz Naval Airbase|
MBD|Mafeking|-25.798|25.548|0.25|h|AF|ZA|FAMM|1274|4619|1|1|George Dick Montshioa Airport|
MZQ|Mkuze|-27.626|32.044|0.25|h|AF|ZA|FAMU|122|1850|1|1|Mkuze Airport|
SIS|Sishen|-27.649|22.999|0.35|h|AF|ZA|FASS|1173|1740|1|1|Sishen Airport|
SZK|Skukuza|-24.961|31.589|0.35|h|AF|ZA|FASZ|311|1549|1|1|Skukuza Airport|
SWX|Shakawe|-18.374|21.833|0.25|h|AF|BW|FBSW|1030|1859|1|1|Shakawe Airport|
NBN|San Antonio de Palé|-1.409|5.624|0.35|h|AF|GQ|FGAN|25|1882|1|1|Annobón Airport|
GEM|Mengomeyén|1.676|11.025|0.35|h|AF|GQ|FGMY|660|3000|1|1|President Obiang Nguema International Airport|
ASI|Île de l’Ascension|-7.97|-14.393|0.35|h|AF|SH|FHAW|85|3053|1|1|RAF Ascension Island|
HLE|Sainte-Hélène|-15.959|-5.646|0.35|h|AF|SH|FHSH|310|1950|1|1|Saint Helena International Airport|
AJN|Ouani|-12.131|44.43|0.35|h|AF|KM|FMCV|19|1349|1|1|Ouani Airport|
WTA|Tambohorano|-17.476|43.973|0.25|h|AF|MG|FMMU|7|0|0|0|Tambohorano Airport|
DWB|Soalala|-16.102|45.359|0.25|h|AF|MG|FMNO|43|0|0|0|Soalala Airport|
BPY|Besalampy|-16.745|44.482|0.25|h|AF|MG|FMNQ|38|1233|1|1|Besalampy Airport|
TTS|Tsaratanana|-16.751|47.619|0.25|h|AF|MG|FMNT|327|0|0|0|Tsaratanana Airport|
MNJ|Mananjary|-21.202|48.358|0.25|h|AF|MG|FMSM|6|1499|1|1|Mananjary Airport|
FND|Funadhoo|6.162|73.288|0.35|h|AS|MV|VRCF|0|0|0|0|Funadhoo Airport|
DUE|Chitato|-7.401|20.819|0.35|h|AF|AO|FNDU|747|1971|1|1|Dundo Airport|
GXG|Negage|-7.755|15.288|0.25|h|AF|AO|FNNG|1251|2399|1|1|Negage Airport|
OYE|Oyem|1.543|11.581|0.35|h|AF|GA|FOGO|658|1800|1|1|Oyem Airport|
MKU|Makokou|0.579|12.891|0.35|h|AF|GA|FOOK|526|1795|1|1|Makokou Airport|
MVB|Franceville|-1.656|13.438|0.35|h|AF|GA|FOON|442|3080|1|1|M'Vengue El Hadj Omar Bongo Ondimba International Airport|
PCP|São Tomé & Príncipe|1.661|7.411|0.35|h|AF|ST|FPPR|180|1320|1|1|Principe Airport|
MNC|Nacala|-14.488|40.712|0.35|h|AF|MZ|FQNC|125|3100|1|1|Nacala International Airport|
VJB|Xai-Xai|-24.893|33.753|0.25|h|AF|MZ|FQXA|89|1800|1|1|Xai-Xai Chongoene Airport|
KAB|Kariba|-16.52|28.885|0.25|h|AF|ZW|FVKB|520|1649|1|1|Kariba Airport|
HAL|Halali|-19.029|16.459|0.25|h|AF|NA|FYHI|1109|0|0|0|Halali Airport|
INO|Inongo|-1.947|18.286|0.25|h|AF|CD|FZBA|317|1199|1|0|Inongo Airport|
FDU|Bandundu|-3.311|17.382|0.25|h|AF|CD|FZBO|324|1380|1|1|Bandundu Airport|
KKW|Kikwit|-5.036|18.786|0.25|h|AF|CD|FZCA|479|1570|1|1|Kikwit Airport|
BDT|Gbadolite|4.253|20.975|0.35|h|AF|CD|FZFD|460|3200|1|1|Gbadolite Airport|
KWZ|Kolwezi|-10.766|25.506|0.5|h|AF|CD|FZQM|1526|1749|1|1|Kolwezi Airport|
KMN|Kamina|-8.729|24.991|0.25|h|AF|CD|FZSB|1059|1470|1|0|Kamina City Airport|
PFR|Ilebo|-4.33|20.59|0.25|h|AF|CD|FZVS|442|1254|1|0|Ilebo Airport|
GAX|Gamba|-2.785|10.047|0.35|h|AF|GA|FOGX|9|1800|1|1|Gamba Airport|
GAQ|Gao|16.248|-0.005|0.25|h|AF|ML|GAGO|265|2499|1|1|Gao International Airport|
KYS|Kayes|14.483|-11.399|0.25|h|AF|ML|GAKD|50|2699|1|1|Kayes Dag Dag Airport|
MZI|Mopti|14.513|-4.08|0.25|h|AF|ML|GAMB|276|2542|1|1|Mopti Airport|
FOA|Foula|60.122|-2.053|0.35|a|EU|GB|GB-FOA|46|381|1|0|Foula Airfield|
UAR|Bouarfa|32.514|-1.983|0.25|a|AF|MA|GMFB|1106|3200|1|1|Bouarfa Airport|
ERH|Errachidia|31.948|-4.398|0.35|a|AF|MA|GMFK|1045|3200|1|1|Moulay Ali Cherif Airport|
SMW|Smara|26.732|-11.684|0.35|a|AF|EH|GMMA|107|3000|1|1|Smara Airport|
DSE|Dessie|11.11|39.726|0.35|h|AF|ET|HADC|1865|0|0|0|Kombolcha Airport|
DEM|Dembidollo|8.554|34.858|0.35|h|AF|ET|HADD|1585|1880|1|1|Dembidollo Airport|
DBM|Debre Markos|10.322|37.742|0.35|h|AF|ET|HADM|2480|0|0|0|Debre Markos Airport|
HUE|Akwi|13.83|36.882|0.35|h|AF|ET|HAHU|588|0|0|0|Humera Airport|
BCO|Jinka|5.75|36.56|0.35|h|AF|ET|HABC|1364|2624|1|1|Jinka Airport|
ABK|Kebri Dahar|6.733|44.241|0.25|h|AF|ET|HAKD|549|2499|1|1|Kebri Dahar Airport|
MTF|Mizan Teferi|6.957|35.555|0.35|h|AF|ET|HAMT|1340|0|0|0|Mizan Teferi Airport|
HIL|Shilavo|6.078|44.764|0.25|h|AF|ET|HASL|395|0|0|0|Shilavo Airport|
TIE|Tippi|7.202|35.415|0.25|h|AF|ET|HATP|335|0|0|0|Tippi Airport|
GID|Gitega|-3.417|29.911|0.25|h|AF|BI|HBBE|1750|989|1|0|Gitega Airport|
KRE|Kirundo|-2.545|30.095|0.25|h|AF|BI|HBBO|1375|1000|1|0|Kirundo Airport|
BLW|Beledweyne|4.767|45.239|0.25|h|AF|SO|HCMN|170|2200|1|0|Beledweyne Airport|
GGR|Garowe|8.458|48.568|0.5|h|AF|SO|HCGR|447|2000|1|1|Garowe Airport|
CCE|Le Caire Capital|30.065|31.84|0.25|a|AF|EG|HECP|232|3651|3|1|Capital International Airport|
TCP|Taba|29.594|34.776|0.25|a|AS|EG|HETB|739|3999|1|1|Taba International Airport|
JJM|Meru-Kinna|0.165|38.195|0.25|h|AF|KE|HKMK|680|1000|1|1|Mulika Lodge Airport|
SEB|Sabha|26.992|14.466|0.35|a|AF|LY|HLLS|435|3589|1|1|Sabha Airport|
DOG|Dongola|19.154|30.43|0.35|h|AF|SD|HSDN|235|3000|1|1|Dongola Airport|
KSL|Kassala|15.387|36.329|0.35|h|AF|SD|HSKA|509|2499|1|1|Kassala Airport|
EBD|El-Obeid|13.153|30.233|0.25|h|AF|SD|HSOB|587|3000|1|1|El-Obeid Airport|
MAK|Malakal|9.559|31.652|0.25|h|AF|SS|HSSM|393|2000|1|1|Malakal International Airport|
WUU|Wau|7.726|27.975|0.25|h|AF|SS|HSWW|466|2499|1|1|Wau Airport|
DOD|Dodoma|-6.171|35.756|0.35|h|AF|TZ|HTDO|1120|2042|1|1|Dodoma Airport|
TKQ|Kigoma|-4.886|29.671|0.35|h|AF|TZ|HTKA|823|1766|1|0|Kigoma Airport|
MFA|Mafia|-7.917|39.669|0.35|h|AF|TZ|HTMA|18|1630|1|1|Mafia Airport|
MUZ|Musoma|-1.503|33.802|0.35|h|AF|TZ|HTMU|1160|1599|1|0|Musoma Airport|
SEU|Seronera|-2.458|34.822|0.5|h|AF|TZ|HTSN|1548|2279|1|0|Seronera Airport|
SHY|Shinyanga|-3.609|33.504|0.25|h|AF|TZ|HTSY|1158|2068|1|0|Shinyanga Airport|
TBO|Tabora|-5.076|32.833|0.35|h|AF|TZ|HTTB|1179|1900|2|1|Tabora Airport|
TGT|Tanga|-5.092|39.071|0.35|h|AF|TZ|HTTG|39|1267|1|1|Tanga Airport|
ULU|Gulu|2.806|32.272|0.25|h|AF|UG|HUGU|1070|3143|1|1|Gulu Airport|
SRT|Soroti|1.728|33.623|0.25|h|AF|UG|HUSO|1127|1859|1|1|Soroti Airport|
FSH|Singkil|2.27|97.968|0.25|h|AS|ID|WIMI|5|900|1|1|Syekh Hamzah Fansyuri Airport|
DHX|Kediri|-7.75|111.947|0.35|h|AS|ID|WARD|116|3300|1|1|Dhoho International Airport|
KRC|Sungai Penuh|-2.094|101.47|0.25|h|AS|ID|WIJI|792|1800|1|1|Departi Parbo Airport|
RKI|Sipura Island|-2.1|99.704|0.25|h|AS|ID|WIEB|8|1499|1|1|Mentawai Airport|
UGU|Bilogai|-3.74|137.031|0.25|h|AS|ID|ID-ZGP|2240|600|1|1|Bilorai Airport|
AYJ|Ayodhya|26.748|82.164|0.5|a|AS|IN|VEAY|102|2249|1|1|Maharshi Valmiki International Airport|
AVR|Amravati|20.815|77.718|0.35|h|AS|IN|VAAM|343|1850|1|1|Amravati  Airport|
SDW|Sindhudurg|16.003|73.53|0.35|h|AS|IN|VOSR|62|2499|1|1|Sindhudurg Airport|
HGI|Hollongi|26.967|93.639|0.5|a|AS|IN|VEHO|100|2300|1|1|Itanagar Donyi Polo Hollongi Airport|
AHA|Ambikapur|22.988|83.196|0.35|h|AS|IN|VEAP|588|1919|1|1|Maa Mahamaya Airport|
JGB|Jagdalpur|19.074|82.037|0.35|h|AS|IN|VEJR|555|0|0|0|Jagdalpur Airport|
JIO|Tiakur|-8.141|127.91|0.35|h|AS|ID|WAPM|13|0|0|0|Jos Orno Imsula Airport|
OTS|Anacortes|48.499|-122.663|0.25|a|AM|US|K74S|73|919|1|1|Anacortes Airport|
BED|Bedford|42.47|-71.289|0.35|a|AM|US|KBED|41|2136|2|1|Laurence G Hanscom Field|
BID|Block Island|41.168|-71.579|0.25|a|AM|US|KBID|33|762|1|1|Block Island State Airport|
BIH|Bishop|37.373|-118.364|0.35|a|AM|US|KBIH|1257|2285|3|1|Eastern Sierra Regional Airport|
CCR|Concord|37.99|-122.057|0.25|a|AM|US|KCCR|8|1524|4|1|Buchanan Field|
CVN|Clovis|34.427|-103.079|0.35|a|AM|US|KCVN|1285|2194|3|1|Clovis Municipal Airport|
DOV|Dover|39.13|-75.466|0.25|a|AM|US|KDOV|7|3932|2|1|Dover Civil Air Terminal/Dover Air Force Base|
DSI|Destin|30.4|-86.471|0.25|a|AM|US|KDTS|7|1524|1|1|Destin Executive Airport|
DVL|Devils Lake|48.115|-98.909|0.35|a|AM|US|KDVL|444|1950|2|1|Devils Lake Regional Airport|
KEB|Nanwalek|59.352|-151.925|0.25|a|AM|US|KEB|8|563|1|0|Nanwalek Airport|
FOD|Fort Dodge|42.553|-94.191|0.35|a|AM|US|KFOD|352|1995|2|1|Fort Dodge Regional Airport|
FTW|Fort Worth|32.82|-97.361|0.25|a|AM|US|KFTW|216|2286|2|1|Fort Worth Meacham International Airport|
GUP|Gallup|35.512|-108.788|0.35|a|AM|US|KGUP|1973|2228|1|1|Gallup Municipal Airport|
GYY|Gary|41.617|-87.413|0.25|a|AM|US|KGYY|180|2700|2|1|Gary/Chicago International Airport|
HHR|Hawthorne|33.923|-118.335|0.35|a|AM|US|KHHR|20|1488|1|1|Jack Northrop Field Hawthorne Municipal Airport|
HII|Lake Havasu City|34.571|-114.358|0.25|a|AM|US|KHII|239|2438|1|1|Lake Havasu City Airport|
HYS|Hays|38.845|-99.273|0.35|a|AM|US|KHYS|609|1981|2|1|Hays Regional Airport|
IWD|Ironwood|46.525|-90.132|0.35|a|AM|US|KIWD|375|1981|1|1|Gogebic Iron County Airport|
JMS|Jamestown|46.93|-98.678|0.35|a|AM|US|KJMS|457|1981|2|1|Jamestown Regional Airport|
USA|Concord-Padgett|35.388|-80.709|0.7|a|AM|US|KJQF|215|2256|1|1|Concord-Padgett Regional Airport|
LAF|West Lafayette|40.413|-86.939|0.35|a|AM|US|KLAF|185|2011|2|1|Purdue University Airport|
LAL|Lakeland|27.989|-82.021|0.5|a|AM|US|KLAL|43|2590|3|1|Lakeland Linder International Airport|
LRU|Las Cruces|32.289|-106.922|0.25|a|AM|US|KLRU|1358|2287|3|1|Las Cruces International Airport|
MCW|Mason City|43.16|-93.33|0.35|a|AM|US|KMCW|370|1981|2|1|Mason City Municipal Airport|
MGC|Michigan City|41.703|-86.821|0.25|a|AM|US|KMGC|200|1249|1|1|Michigan City Municipal Airport|
MTP|Montauk|41.077|-71.921|0.25|a|AM|US|KMTP|2|989|1|1|Montauk Airport|
MWL|Mineral Wells|32.782|-98.06|0.25|a|AM|US|KMWL|297|1827|2|1|Mineral Wells Regional Airport|
MYL|McCall|44.889|-116.101|0.25|a|AM|US|KMYL|1531|1859|1|1|McCall Municipal Airport|
OLM|Olympia|46.969|-122.903|0.25|a|AM|US|KOLM|64|1676|2|1|Olympia Regional Airport|
OPF|Miami-Opa Locka Executive|25.907|-80.278|0.25|a|AM|US|KOPF|2|2439|3|1|Miami-Opa Locka Executive Airport|
OCE|Ocean City|38.31|-75.124|0.25|a|AM|US|KOXB|3|1241|2|1|Ocean City Municipal Airport|
PAE|Everett|47.906|-122.282|0.5|a|AM|US|KPAE|185|2746|2|1|Seattle Paine Field International Airport|
PDK|Atlanta DeKalb Peachtree|33.876|-84.302|0.25|a|AM|US|KPDK|306|1829|4|1|DeKalb Peachtree Airport|
TSM|Taos|36.452|-105.677|0.35|a|AM|US|KSKX|2163|2621|2|1|Taos Regional Airport|
SLE|Salem|44.91|-123.003|0.25|a|AM|US|KSLE|65|1771|2|1|Salem-Willamette Valley Airport/McNary Field|
SMN|Salmon|45.122|-113.882|0.25|a|AM|US|KSMN|1232|1679|1|1|Lemhi County Airport|
SQL|San Carlos|37.513|-122.251|0.25|a|AM|US|KSQL|2|798|1|1|San Carlos Airport|
SUN|Sun Valley|43.504|-114.296|0.5|a|AM|US|KSUN|1621|2301|1|1|Friedman Memorial Airport|
SWO|Stillwater|36.162|-97.086|0.35|a|AM|US|KSWO|305|2255|2|1|Stillwater Regional Airport|
TEX|Telluride|37.954|-107.908|0.35|a|AM|US|KTEX|2765|2167|1|1|Telluride Regional Airport|
TIW|Tacoma|47.267|-122.577|0.25|a|AM|US|KTIW|90|1524|1|1|Tacoma Narrows Airport|
TKF|Truckee|39.319|-120.141|0.25|a|AM|US|KTRK|1798|2133|2|1|Truckee Tahoe Airport|
NPT|Newport|41.532|-71.281|0.25|a|AM|US|KUUU|52|914|2|1|Newport State Airport|
VRB|Vero Beach|27.656|-80.418|0.7|a|AM|US|KVRB|7|2229|3|1|Vero Beach Regional Airport|
WST|Westerly|41.35|-71.803|0.25|a|AM|US|KWST|25|1222|2|1|Westerly State Airport|
WYS|West Yellowstone|44.688|-111.118|0.35|a|AM|US|KWYS|2027|2560|1|1|Yellowstone Airport|
XWA|Williston|48.261|-103.751|0.35|a|AM|US|KXWA|714|2286|2|1|Williston Basin International Airport|
BOR|Houayxay|20.324|100.165|0.35|h|AS|LA|VLBK|358|2699|1|1|Bokeo International Airport|
ODB|Cordoue|37.842|-4.849|0.35|a|EU|ES|LEBA|91|2240|1|1|Córdoba Airport|
CDT|Castellón de la Plana|40.214|0.073|0.7|a|EU|ES|LECH|360|2699|1|1|Castellón-Costa Azahar Airport|
LEU|La Seu d'Urgell Pyrenees and Andorra|42.339|1.409|0.35|a|EU|ES|LESU|800|1267|1|1|Pirineus - la Seu d'Urgel Airport|
VIT|Vitoria|42.883|-2.724|0.5|a|EU|ES|LEVT|513|3500|1|1|Vitoria Airport|
OUI|Ouessant|48.463|-5.064|0.25|a|EU|FR|LFEC|43|833|1|1|Ouessant Airport|
CMF|Chambéry|45.638|5.88|0.5|a|EU|FR|LFLB|237|2020|2|1|Chambéry Aix les Bains airport|
NCY|Annecy|45.929|6.099|0.25|a|EU|FR|LFLP|464|1630|2|1|Annecy Meythet airport|
GNB|Grenoble|45.363|5.329|0.9|a|EU|FR|LFLS|397|3050|2|1|Grenoble Alpes Isère Airport|
LTT|Saint-Tropez|43.205|6.482|0.35|a|EU|FR|LFTZ|18|1071|1|1|La Môle Airport|
MQC|Miquelon|47.096|-56.38|0.25|a|AM|PM|LFVM|3|999|1|1|Miquelon Airport|
SOB|Hévíz-Balaton|46.686|17.159|0.25|a|EU|HU|LHSM|124|2499|1|1|Hévíz–Balaton Airport|
CRV|Crotone|38.997|17.08|0.5|a|EU|IT|LIBC|159|2000|1|1|Crotone Sant'Anna Pythagoras Airport|
FOG|Foggia|41.434|15.535|0.5|a|EU|IT|LIBF|81|1734|1|1|Foggia Gino Lisa Airport|
FRL|Forlì|44.195|12.07|0.35|a|EU|IT|LIPK|30|2560|1|1|Forlì-Luigi Ridolfi International Airport|
VBS|Brescia|45.429|10.331|0.25|a|EU|IT|LIPO|108|2990|1|1|Brescia Gabriele d'Annunzio Airport|
QSR|Salerno|40.62|14.911|0.7|a|EU|IT|LIRI|37|1961|1|1|Salerno Costa d'Amalfi Airport|
MBX|Maribor|46.48|15.686|0.25|a|EU|SI|LJMB|267|2499|2|1|Maribor Edvard Rusjan Airport|
BGC|Bragança|41.858|-6.707|0.35|a|EU|PT|LPBG|683|1706|1|1|Bragança Airport|
CAT|Cascais|38.725|-9.355|0.25|a|EU|PT|LPCS|99|1399|1|1|Cascais Airport|
PRM|Portimão|37.149|-8.584|0.25|a|EU|PT|LPPM|2|860|1|1|Portimão Airport|
VRL|Vila Real|41.274|-7.72|0.35|a|EU|PT|LPVR|550|947|1|1|Vila Real Airport|
VSE|Viseu|40.725|-7.889|0.25|a|EU|PT|LPVZ|628|1229|1|1|Aerodromo Goncalves Lobato (Viseu Airport)|
TJK|Tokat|40.325|36.391|0.35|a|AS|TR|LTAW|567|2699|2|1|Tokat Airport|
BZI|Balıkesir|39.619|27.926|0.25|a|AS|TR|LTBF|104|2990|1|1|Balıkesir Airport|
YEI|Yenişehir|40.255|29.563|0.35|a|AS|TR|LTBR|233|2992|2|1|Bursa Yenişehir Airport|
OGU|Ordu|40.967|38.086|0.5|a|AS|TR|LTCB|3|3001|1|1|Ordu–Giresun Airport|
NKT|Şırnak|37.365|42.058|0.35|a|AS|TR|LTCV|621|3000|1|1|Şırnak Şerafettin Elçi Airport|
YKO|Hakkari|37.55|44.238|0.35|a|AS|TR|LTCW|1951|3200|1|1|Hakkari Yüksekova Airport|
SZF|Samsun|41.254|36.568|0.7|a|AS|TR|LTFH|5|3000|1|1|Samsun-Çarşamba Airport|
RZV|Rize|41.18|40.849|0.5|a|AS|TR|LTFO|5|3000|1|1|Rize–Artvin Airport|
OHD|Ohrid|41.18|20.742|0.7|a|EU|MK|LWOH|705|2549|1|1|Ohrid St. Paul the Apostle Airport|
KVO|Kraljevo|43.818|20.587|0.35|a|EU|RS|LYKV|209|2264|1|1|Morava Airport|
LZG|Nanchong Langzhong Gucheng|31.502|106.034|0.5|a|AS|CN|ZULA|440|3599|1|1|Langzhong Gucheng Airport|
SLD|Sliač|48.638|19.134|0.25|a|EU|SK|LZSL|318|2399|1|1|Sliač Airport|
TAT|Poprad|49.071|20.241|0.35|a|EU|SK|LZTT|718|2599|2|1|Poprad-Tatry Airport|
NCA|North Caicos|21.916|-71.943|0.35|h|AM|TC|MBNC|3|1293|1|1|North Caicos Airport|
BRX|Barahona|18.251|-71.12|0.25|h|AM|DO|MDBH|3|3000|1|1|Maria Montez International Airport|
HUG|Huehuetenango|15.317|-91.506|0.25|h|AM|GT|MGHT|1870|0|0|0|Huehuetenango Airport|
PBR|Puerto Barrios|15.731|-88.584|0.35|h|AM|GT|MGPB|10|2706|1|1|Puerto Barrios Airport|
AAZ|Quezaltenango|14.866|-91.502|0.25|h|AM|GT|MGQZ|2371|2103|1|1|Quezaltenango Airport|
RER|Retalhuleu|14.521|-91.697|0.25|h|AM|GT|MGRT|200|1543|1|1|Retalhuleu Airport|
UJE|Ujae Atoll|8.928|165.762|0.25|h|OC|MH|MH-0004|9|0|0|0|Ujae Atoll Airport|
AUL|Aur Atoll|8.145|171.173|0.25|h|OC|MH|MH-AUL|0|0|0|0|Aur Island Airport|
JEJ|Ailinglapalap Atoll|7.565|168.962|0.25|h|OC|MH|MH-JEJ|3|0|0|0|Jeh Airport|
LIK|Likiep Island|9.823|169.308|0.25|h|OC|MH|MH-LIK|0|0|0|0|Likiep Airport|
MJE|Majkin|8.163|168.174|0.25|h|OC|MH|MH-MJE|7|0|0|0|Majkin Airport|
RNP|Rongelap Island|11.157|166.887|0.25|h|OC|MH|MH-RNP|0|0|0|0|Rongelap Island Airport|
UIT|Jabor Jaluit Atoll|5.909|169.637|0.25|h|OC|MH|MH-UIT|1|1524|1|0|Jaluit Airport|
WTE|Wotje|9.458|170.239|0.25|h|OC|MH|MH-WTE|1|1303|1|0|Wotje Airport|
WTO|Wotho Island|10.173|166.003|0.25|h|OC|MH|MH-WTO|0|0|0|0|Wotho Island Airport|
OCJ|Ocho Rios|18.404|-76.97|0.35|h|AM|JM|MKBS|27|1453|1|1|Ian Fleming International Airport|
KTP|Tinson Pen|17.989|-76.824|0.25|h|AM|JM|MKTP|5|1310|1|1|Tinson Pen Airport|
MIJ|Mili Island|6.085|171.731|0.25|h|OC|MH|MLIP|1|868|1|0|Mili Island Airport|
CUA|Comondú|25.054|-111.615|0.25|a|AM|MX|MMDA|65|1599|1|0|Ciudad Constitución National Airport|
GYM|Guaymas|27.969|-110.925|0.25|a|AM|MX|MMGM|18|2350|1|1|General José María Yáñez International Airport|
GUB|San Quintín|28.026|-114.024|0.25|a|AM|MX|MMGR|18|2199|1|1|Guerrero Negro Airport|
IZT|Ixtepec|16.446|-95.094|0.35|h|AM|MX|MMIT|50|2328|1|1|General Antonio Cárdenas Rodríguez National Airport / Ixtepec Air Base|
PPE|Puerto Peñasco|31.352|-113.305|0.25|a|AM|MX|MMPE|22|2499|1|1|Mar de Cortés International Airport|
CSW|Cabo San Lucas|22.949|-109.939|0.5|h|AM|MX|MMSL|140|2132|1|1|Cabo San Lucas International Airport|
BEF|Bluefields|11.991|-83.774|0.35|h|AM|NI|MNBL|6|2019|1|1|Bluefields Airport|
RNI|Corn Island|12.175|-83.059|0.35|h|AM|NI|MNCI|0|1900|1|1|Corn Island Airport|
PUZ|Puerto Cabezas|14.047|-83.387|0.35|h|AM|NI|MNPC|16|2478|1|1|Puerto Cabezas Airport|
MOH|Morowali|-2.201|121.663|0.5|h|AS|ID|WAFO|4|1850|1|1|Maleo Airport|
CTD|Chitré|7.988|-80.41|0.35|h|AM|PA|MPCE|10|1499|1|1|Alonso Valderrama Airport|
ONX|Colón|9.357|-79.867|0.25|h|AM|PA|MPEJ|8|2699|1|1|Enrique Adolfo Jimenez Airport|
BLB|Panamá City|8.915|-79.6|0.5|h|AM|PA|MPPA|16|2590|1|1|Panamá Pacífico International Airport|
PDM|Pedasí|7.535|-80.043|0.25|h|AM|PA|MPPD|45|1000|1|1|Capt. J. Montenegro Airport|
RIH|Río Hato|8.376|-80.128|0.5|h|AM|PA|MPSM|32|2449|1|1|Scarlett Martinez International Airport|
LIO|Limón|9.958|-83.022|0.35|h|AM|CR|MRLM|2|1800|1|1|Limón International Airport|
ILS|San Salvador Ilopango|13.7|-89.12|0.25|h|AM|SV|MSSS|618|2239|1|1|Ilopango International Airport|
CYA|Les Cayes|18.271|-73.788|0.35|h|AM|HT|MTCA|62|981|1|1|Antoine-Simon International Airport|
JEE|Carrefour Sanon|18.663|-74.17|0.25|h|AM|HT|MTJE|45|0|0|0|Jérémie Airport|
BCA|Baracoa|20.365|-74.506|0.25|h|AM|CU|MUBA|8|1850|1|1|Gustavo Rizo Airport|
BYM|Bayamo|20.396|-76.621|0.25|h|AM|CU|MUBY|62|2099|1|1|Carlos Manuel de Cespedes Airport|
CFG|Cienfuegos|22.15|-80.414|0.25|h|AM|CU|MUCF|31|2399|1|1|Jaime Gonzalez Airport|
MZO|Manzanillo (Cuba)|20.289|-77.088|0.25|h|AM|CU|MUMZ|34|2400|1|1|Sierra Maestra International Airport|
GER|Nueva Gerona|21.835|-82.784|0.35|h|AM|CU|MUNG|24|2499|2|1|Rafael Cabrera Airport|
TND|Trinidad (Cuba)|21.788|-79.997|0.25|h|AM|CU|MUTD|38|1801|1|1|Alberto Delgado Airport|
VTU|Las Tunas|20.988|-76.936|0.25|h|AM|CU|MUVT|100|1819|1|1|Hermanos Ameijeiras Airport|
FMT|Faresmaathodaa|0.193|73.197|0.35|h|AS|MV|VRQF|0|0|0|0|Faresmaathoda Airport|
ASD|Andros Town|24.698|-77.796|0.25|a|AM|BS|MYAF|2|1236|1|1|Andros Town Airport|
TZN|Andros|24.159|-77.59|0.35|a|AM|BS|MYAK|5|1621|1|1|Congo Town Airport|
SAQ|Andros Island|25.054|-78.049|0.35|a|AM|BS|MYAN|2|1531|1|1|San Andros Airport|
CCZ|Chub Cay|25.417|-77.881|0.25|a|AM|BS|MYBC|2|1524|1|1|Chub Cay Airport|
MYK|May Creek|61.336|-142.687|0.25|a|AM|US|MYK|503|822|1|0|May Creek Airport|
MHX|Manihiki Island|-10.381|-160.999|0.25|h|OC|CK|NCMH|3|1199|1|0|Manihiki Island Airport|
PTF|Malolo Lailai Island|-17.778|177.197|0.25|h|OC|FJ|NFFO|3|0|0|0|Malolo Lailai Island Airport|
MNF|Mana Island|-17.673|177.099|0.25|h|OC|FJ|NFMA|0|0|0|0|Mana Island Airport|
MFJ|Moala|-18.567|179.951|0.25|h|OC|FJ|NFMO|4|0|0|0|Moala Airport|
LEV|Levuka|-17.711|178.759|0.25|h|OC|FJ|NFNB|3|0|0|0|Levuka Airfield|
NGI|Ngau|-18.116|179.34|0.25|h|OC|FJ|NFNG|15|0|0|0|Ngau Airport|
KXF|Koro Island|-17.346|179.422|0.35|h|OC|FJ|NFNO|109|0|0|0|Koro Island Airport|
YAS|Yasawa Island|-16.759|177.545|0.25|h|OC|FJ|NFSW|9|594|1|0|Yasawa Island Airport|
EUA|Eua Island|-21.378|-174.958|0.35|h|OC|TO|NFTE|99|807|1|1|Kaufana Airport|
HPA|Lifuka|-19.777|-174.341|0.35|h|OC|TO|NFTL|9|1199|1|1|Lifuka Island Airport|
NTT|Niuatoputapu|-15.977|-173.791|0.25|h|OC|TO|NFTP|9|0|0|0|Kuini Lavenia Airport|
PHG|Port Harcourt City|4.846|7.021|0.25|h|AF|NG|DNPM|17|2110|1|1|Port Harcourt City Airport / Port Harcourt Air Force Base|
BBG|Butaritari|3.086|172.811|0.35|h|OC|KI|NGTU|2|0|0|0|Butaritari Airport|
AAK|Buariki|0.185|173.637|0.35|h|OC|KI|NGUK|2|0|0|0|Aranuka Airport|
NLH|Ninglang|27.54|100.759|0.25|a|AS|CN|ZPNL|3293|3400|1|1|Ninglang Luguhu Airport|
OFU|Ofu|-14.184|-169.67|0.35|h|OC|AS|NSAS|3|603|1|1|Ofu Airport|
FTI|Fitiuta Village|-14.216|-169.424|0.35|h|OC|AS|NSFQ|34|972|1|1|Fitiuta Airport|
AAA|Anaa|-17.353|-145.51|0.35|h|OC|PF|NTGA|3|1499|1|1|Anaa Airport|
FGU|Fangatau|-15.82|-140.888|0.35|h|OC|PF|NTGB|3|1199|1|1|Fangatau Airport|
APK|Apataki|-15.575|-146.413|0.35|h|OC|PF|NTGD|2|869|1|0|Apataki Airport|
HHZ|Hikueru|-17.548|-142.612|0.35|h|OC|PF|NTGH|4|0|0|0|Hikueru Airport|
NAU|Napuka Island|-14.177|-141.266|0.35|h|OC|PF|NTGN|2|0|0|0|Napuka Island Airport|
TKV|Tatakoto|-17.355|-138.447|0.35|h|OC|PF|NTGO|4|0|0|0|Tatakoto Airport|
PKP|Puka Puka|-14.81|-138.813|0.35|h|OC|PF|NTGP|2|929|1|1|Puka Puka Airport|
FHZ|Fakahina|-15.992|-140.165|0.35|h|OC|PF|NTKH|1|0|0|0|Fakahina Airport|
NIU|Naiu Atoll|-16.119|-146.369|0.35|h|OC|PF|NTKN|15|0|0|0|Naiu Airport|
RRR|Raroia|-16.05|-142.477|0.35|h|OC|PF|NTKO|5|0|0|0|Raroia Airport|
OLJ|Olpoi|-14.882|166.558|0.25|h|OC|VU|NVSZ|15|719|1|0|North West Santo Airport|
CHT|Îles Chatham|-43.812|-176.465|0.35|a|OC|NZ|NZCI|13|1360|1|1|Inia William Tuuta Memorial Airport|
GBZ|Great Barrier Island|-36.241|175.472|0.25|a|OC|NZ|NZGB|6|929|2|0|Great Barrier Aerodrome|
PCN|Picton|-41.346|173.956|0.35|a|OC|NZ|NZPN|49|839|1|0|Picton Aerodrome|
WKA|Wanaka|-44.722|169.246|0.25|a|OC|NZ|NZWF|348|1199|2|1|Wanaka Airport|
FBD|Fayzabad|37.122|70.52|0.25|a|AS|AF|OAFZ|1180|1843|1|1|Fayzabad Airport|
KHT|Khost|33.285|69.807|0.35|a|AS|AF|OAKS|1281|2663|1|1|Khost International Airport|
KMC|King Khaled Military City|27.901|45.528|0.25|a|AS|SA|OEKK|412|3659|1|1|King Khaled Military City Airport|
AEU|Abu Musa|25.876|55.033|0.25|a|AS|IR|OIBA|7|2985|1|1|Abu Musa Island Airport|
KHK|Khark|29.261|50.322|0.25|a|AS|IR|OIBQ|5|1805|1|1|Khark Airport|
KKS|Kashan|33.895|51.577|0.25|a|AS|IR|OIFK|1056|2695|1|1|Kashan Airport|
SNX|Semnan|35.591|53.495|0.25|a|AS|IR|OIIS|1117|3578|1|1|Semnan Municipal Airport|
RJN|Rafsanjan|30.298|56.049|0.25|a|AS|IR|OIKR|1615|2991|1|1|Rafsanjan Airport|
JSK|Bandar-e-Jask|25.655|57.802|0.35|a|AS|IR|OIZJ|6|0|0|0|Jask Airport|
OHS|Suhar|24.386|56.625|0.35|a|AS|OM|OOSH|6|4015|1|1|Suhar International Airport|
HDD|Hyderabad (Pakistan)|25.318|68.366|0.25|a|AS|PK|OPKD|40|2132|1|1|Hyderabad Airport|
KDD|Khuzdar|27.791|66.647|0.25|a|AS|PK|OPKH|1223|1829|1|0|Khuzdar Airport|
MFG|Muzaffarabad|34.339|73.509|0.25|a|AS|PK|OPMF|820|914|1|1|Muzaffarabad Airport|
WNS|Nawabashah|26.219|68.39|0.25|a|AS|PK|OPNH|29|2742|1|1|Shaheed Benazirabad Airport|
KAC|Qamishli|37.021|41.191|0.25|a|AS|SY|OSKL|451|3614|1|1|Qamishli International Airport|
CYT|Yakataga|60.081|-142.495|0.25|a|AM|US|PACY|4|1325|1|0|Yakataga Airport|
EAA|Eagle|64.778|-141.15|0.35|a|AM|US|PAEG|277|1097|1|0|Eagle Airport|
GKN|Gulkana|62.156|-145.455|0.25|a|AM|US|PAGK|483|1524|1|1|Gulkana Airport|
UTO|Utopia Creek|65.993|-153.704|0.25|a|AM|US|PAIM|388|1249|1|0|Indian Mountain LRRS Airport|
KGK|Koliganek|59.727|-157.259|0.25|a|AM|US|PAJZ|82|1005|1|0|Koliganek Airport|
PTA|Port Alsworth|60.202|-154.326|0.35|a|AM|US|PALJ|85|914|1|0|Port Alsworth Airport|
KMO|Manokotak|58.932|-158.902|0.35|a|AM|US|PAMB|33|1005|1|0|Manokotak Airport|
MRI|Anchorage Merrill Field|61.213|-149.844|0.25|a|AM|US|PAMR|42|1219|3|1|Merrill Field|
KNW|New Stuyahok|59.452|-157.374|0.35|a|AM|US|PANW|111|1000|1|0|New Stuyahok Airport|
ORT|Northway|62.961|-141.929|0.35|a|AM|US|PAOR|523|1554|1|0|Northway Airport|
SOV|Seldovia|59.443|-151.705|0.25|a|AM|US|PASO|9|562|1|0|Seldovia Airport|
NCN|Chenega|60.078|-147.995|0.25|a|AM|US|PFCB|22|914|1|0|Chenega Bay Airport|
CLP|Clarks Point|58.834|-158.529|0.35|a|AM|US|PFCL|24|975|1|0|Clarks Point Airport|
KNK|Kokhanok|59.433|-154.802|0.35|a|AM|US|PFKK|35|1005|1|0|Kokhanok Airport|
LMY|Lake Murray|-7.01|141.494|0.25|h|OC|PG|AYLM|16|0|0|0|Lake Murray Airport|
PGM|Port Graham|59.348|-151.83|0.25|a|AM|US|PGM|28|601|1|0|Port Graham Airport|
TIQ|Tinian Island|14.999|145.619|0.35|h|OC|MP|PGWT|83|2621|1|1|Francisco Manglona Borja / Tinian International Airport|
LUP|Kalaupapa|21.211|-156.974|0.35|h|OC|US|PHLU|7|822|1|1|Kalaupapa Airport|
ENT|Eniwetok Atoll|11.341|162.328|0.25|h|OC|MH|PKMA|4|2346|1|1|Eniwetok Airport|
AWK|Wake Island|19.282|166.637|0.25|h|OC|UM|PWAK|4|3000|1|1|Wake Island Airfield|
KIO|Kili Island|5.644|169.125|0.25|h|OC|MH|Q51|2|1341|1|0|Kili Airport|
LZN|Matsu|26.16|119.958|0.5|a|AS|TW|RCFG|71|1578|1|1|Matsu Nangan Airport|
CYI|Chiayi|23.463|120.391|0.35|h|AS|TW|RCKU|26|3050|2|1|Chiayi Airport|
KYD|Orchid Island|22.027|121.535|0.25|h|AS|TW|RCLY|13|1174|1|1|Lanyu Airport|
MFK|Matsu Beigan|26.224|120.003|0.35|a|AS|TW|RCMT|12|1150|1|1|Matsu Beigan Airport|
RHT|Badanjilin|39.225|101.546|0.25|a|AS|CN|ZBAR|1420|2399|1|0|Alxa Right Banner Badanjilin Airport|
TJH|Tajima|35.513|134.787|0.35|a|AS|JP|RJBT|178|1199|1|1|Konotori Tajima Airport|
OKD|Sapporo Okadama|43.117|141.381|0.7|a|AS|JP|RJCO|8|1499|1|1|Sapporo Okadama Airport|
AXJ|Amakusa|32.482|130.159|0.35|a|AS|JP|RJDA|104|1000|1|1|Amakusa Airport|
OIR|Okushiri Island|42.072|139.433|0.35|a|AS|JP|RJEO|49|1500|1|1|Okushiri Airport|
RIS|Rishiri|45.242|141.186|0.35|a|AS|JP|RJER|34|1800|1|1|Rishiri Airport|
KUM|Yakushima|30.386|130.659|0.35|a|AS|JP|RJFC|38|1499|1|1|Yakushima Airport|
TNE|Tanegashima|30.605|130.991|0.35|a|AS|JP|RJFG|234|2000|1|1|New Tanegashima Airport|
OKE|Okinoerabu|27.432|128.706|0.35|a|AS|JP|RJKB|31|1350|1|1|Okinoerabu Airport|
KKX|Kikai|28.321|129.928|0.35|a|AS|JP|RJKI|6|1312|1|1|Kikai Airport|
TKN|Tokunoshima|27.836|128.881|0.35|a|AS|JP|RJKN|5|1999|1|1|Tokunoshima Airport|
OKI|Îles Oki|36.178|133.324|0.35|a|AS|JP|RJNO|95|2000|1|1|Oki Global Geopark Airport|
SDS|Sado|38.06|138.414|0.25|a|AS|JP|RJSD|27|890|1|1|Sado Airport|
MYE|Miyakejima|34.074|139.56|0.25|a|AS|JP|RJTQ|20|1199|1|1|Miyakejima Airport|
MMD|Minamidaito|25.846|131.263|0.35|a|AS|JP|ROMD|51|1499|1|1|Minamidaito Airport|
AGJ|Aguni|26.593|127.24|0.25|a|AS|JP|RORA|12|800|1|0|Aguni Airport|
KTD|Kitadaitōjima|25.945|131.327|0.35|a|AS|JP|RORK|24|1499|1|1|Kitadaito Airport|
SHI|Miyakojima Shimojishima|24.827|125.145|0.5|a|AS|JP|RORS|16|2999|1|1|Shimojishima Airport|
TRA|Tarama|24.654|124.675|0.35|a|AS|JP|RORT|11|1499|1|1|Tarama Airport|
RNJ|Yoron|27.044|128.402|0.35|a|AS|JP|RORY|16|1199|1|1|Yoron Airport|
OGN|Yonaguni|24.467|122.98|0.35|a|AS|JP|ROYN|21|2000|1|1|Yonaguni Airport|
ENI|El Nido|11.202|119.416|0.5|h|AS|PH|RPEN|0|999|1|1|El Nido Airport|
BSI|Balesin|14.419|122.039|0.25|h|AS|PH|RPLE|8|1527|1|1|Balesin Island Airport|
CYU|Cuyo|10.858|121.069|0.25|h|AS|PH|RPLO|0|0|0|0|Cuyo Airport|
TWT|Tawi-Tawi|5.048|119.743|0.35|h|AS|PH|RPMN|5|1859|1|1|Sanga Sanga Airport|
SWL|San Vicente|10.524|119.273|0.25|h|AS|PH|RPSV|7|1802|1|1|San Vicente Airport|
TBH|Tablas Island|12.311|122.085|0.35|h|AS|PH|RPVU|3|1389|1|1|Tugdan Airport|
TKM|Taksimo|56.362|114.93|0.35|a|AS|RU|RU-0056|498|0|0|0|Taksimo Airport|
MJY|Motygino|58.181|94.745|0.25|a|AS|RU|RU-0470|164|1303|1|1|Motygino Airport|
CNQ|Corrientes|-27.445|-58.762|0.35|h|AM|AR|SARC|62|2100|1|1|Corrientes Airport|
LHS|Las Heras|-46.539|-68.965|0.25|a|AM|AR|SAVH|330|1399|1|1|Las Heras Airport|
OES|San Antonio Oeste|-40.751|-65.034|0.25|a|AM|AR|SAVN|26|1799|1|1|Antoine de Saint Exupéry Airport|
PUD|Puerto Deseado|-47.735|-65.904|0.25|a|AM|AR|SAWD|82|1499|1|1|Puerto Deseado Airport|
PMQ|Perito Moreno|-46.538|-70.979|0.25|a|AM|AR|SAWP|430|1699|3|1|Perito Moreno Jalil Hamer Airport|
GGS|Gobernador Gregores|-48.783|-70.15|0.25|a|AM|AR|SAWR|109|1499|1|0|Gobernador Gregores Airport|
RYO|Rio Turbio|-51.605|-72.22|0.25|a|AM|AR|SAWT|277|1932|1|1|28 de Noviembre Airport|
SST|Santa Teresita|-36.542|-56.722|0.25|a|AM|AR|SAZL|3|1499|1|1|Santa Teresita Airport|
NEC|Necochea|-38.491|-58.816|0.25|a|AM|AR|SAZO|22|1499|3|1|Necochea Airport|
JJG|Jaguaruna|-28.675|-49.06|0.35|a|AM|BR|SBJA|37|2499|1|1|Humberto Ghizzo Bortoluzzi Regional Airport|
JJD|Jericoacoara|-2.906|-40.357|0.35|h|AM|BR|SBJE|27|2200|1|1|Comandante Ariston Pessoa Airport|
JDF|Juiz de Fora Serrinha|-21.791|-43.386|0.25|h|AM|BR|SBJF|911|1534|1|1|Francisco de Assis Airport|
LAJ|Lages|-27.782|-50.282|0.25|h|AM|BR|SBLJ|934|1531|1|1|Lages Airport|
MVF|Mossoró|-5.202|-37.364|0.35|h|AM|BR|SBMS|23|2000|1|1|Dix-Sept Rosado Airport|
MNX|Manicoré|-5.811|-61.278|0.35|h|AM|BR|SBMY|53|1279|1|1|Manicoré Airport|
PGZ|Ponta Grossa|-25.184|-50.144|0.25|h|AM|BR|SBPG|789|1430|1|1|Ponta Grossa Airport - Comandante Antonio Amilton Beraldo|
PTO|Pato Branco|-26.217|-52.694|0.35|h|AM|BR|SBPO|822|1620|1|1|Juvenal Loureiro Cardoso Airport|
PMG|Ponta Porã|-22.55|-55.703|0.35|h|AM|BR|SBPP|657|2000|1|1|Ponta Porã Airport|
SMT|Sorriso|-12.479|-55.672|0.35|h|AM|BR|SBSO|386|1699|1|1|Adolino Bedin Regional Airport|
UNA|Una|-15.354|-38.999|0.35|h|AM|BR|SBTC|7|1900|1|1|Una-Comandatuba Airport|
TOW|Toledo (Brésil)|-24.686|-53.697|0.25|h|AM|BR|SBTD|562|1669|1|1|Toledo - Luiz Dalcanale Filho Municipal Airport|
TJL|Três Lagoas|-20.753|-51.682|0.25|h|AM|BR|SBTG|324|2000|1|1|Plínio Alarcom Airport|
ESR|El Salvador|-26.311|-69.765|0.25|h|AM|CL|SCES|1597|2300|1|1|Ricardo García Posada Airport|
PNT|Puerto Natales|-51.671|-72.529|0.35|a|AM|CL|SCNT|66|1763|1|1|Lieutenant Julio Gallardo Airport|
ZPC|Pucon|-39.293|-71.916|0.25|a|AM|CL|SCPC|260|1699|1|1|Pucón Airport|
SOD|Sorocaba|-23.478|-47.49|0.25|h|AM|BR|SDCO|635|1630|1|1|Sorocaba Airport|
IBB|Puerto Villamil|-0.943|-90.953|0.25|h|AM|EC|SEII|11|1499|1|1|General Villamil Airport|
PSY|Stanley|-51.686|-57.778|0.25|a|AM|FK|SFAL|23|918|2|1|Port Stanley Airport|
TLU|Santiago de Tolú|9.509|-75.585|0.5|h|AM|CO|SKTL|5|1349|1|1|Golfo de Morrosquillo Airport|
CCA|Chimore|-16.977|-65.146|0.25|h|AM|BO|SLHI|267|1463|1|1|Chimore Airport|
PSZ|Puerto Suárez|-18.975|-57.821|0.25|h|AM|BO|SLPS|134|2000|1|1|Capitán Av. Salvador Ogaya G. airport|
DRJ|Drietabbetje|4.111|-54.673|0.25|h|AM|SR|SMDA|72|0|0|0|Drietabbetje Airport|
MOJ|Moengo|5.608|-54.4|0.25|h|AM|SR|SMMO|15|0|0|0|Moengo Airstrip|
AGI|Wageningen|5.841|-56.673|0.25|h|AM|SR|SMWA|2|0|0|0|Wageningen Airstrip|
ORG|Paramaribo Zorg en Hoop|5.811|-55.192|0.25|h|AM|SR|SMZO|3|750|1|1|Zorg en Hoop Airport|
JPE|Paragominas|-3.02|-47.316|0.35|h|AM|BR|SNEB|135|1299|1|1|Nagib Demachki Airport|
GUZ|Guarapari|-20.646|-40.492|0.25|h|AM|BR|SNGA|9|1088|1|1|Guarapari Airport|
SET|Serra Talhada|-8.061|-38.329|0.35|h|AM|BR|SNHS|470|1799|1|1|Santa Magalhães Airport|
CAU|Caruaru|-8.282|-36.014|0.25|h|AM|BR|SNRU|576|1800|1|1|Caruaru Airport|
OPP|Salinópolis|-0.696|-47.336|0.35|h|AM|BR|SNSM|32|1859|1|1|Salinópolis Airport|
VAL|Valença|-13.296|-38.992|0.25|h|AM|BR|SNVB|6|1800|1|1|Valença Airport|
GGF|Almeirim|-1.48|-52.578|0.25|h|AM|BR|SNYA|178|1199|1|0|Almeirim Airport|
PYT|Paracatu|-17.243|-46.883|0.35|h|AM|BR|SNZR|719|1499|1|1|Pedro Rabelo de Souza Airport|
MPY|Maripasoula|3.656|-54.039|0.5|h|AM|GF|SOOA|124|1200|1|1|Maripasoula Airport|
LDX|Saint-Laurent-du-Maroni|5.482|-54.035|0.35|h|AM|GF|SOOM|5|1000|1|1|Saint-Laurent-du-Maroni Airport|
CHM|Chimbote|-9.15|-78.524|0.25|h|AM|PE|SPEO|21|1799|1|1|FAP Lieutenant Jaime Andres de Montreuil Morales Airport|
JAE|Jaén|-5.592|-78.774|0.25|h|AM|PE|SPJE|755|2399|1|1|Shumba Airport|
ILQ|Ilo|-17.695|-71.344|0.25|h|AM|PE|SPLO|22|2499|1|1|General Jorge Fernandez Maldon Airport|
YMS|Yurimaguas|-5.894|-76.118|0.25|h|AM|PE|SPMS|179|1801|1|1|Moises Benzaquen Rengifo Airport|
CHH|Chachapoyas|-6.202|-77.856|0.35|h|AM|PE|SPPY|2540|1979|1|1|Chachapoyas Airport|
TYL|Talara|-4.577|-81.254|0.35|h|AM|PE|SPYL|86|2449|1|1|Captain Victor Montes Arias International Airport|
NZC|Nazca|-14.854|-74.962|0.25|h|AM|PE|SPZA|567|1022|1|1|Maria Reiche Neuman Airport|
EAX|Kwatta|5.864|-55.19|0.35|h|AM|SR|SMEG|15|1199|1|1|Eduard Alexander Gummels Airport|
SRL|Mulegé|27.093|-112.099|0.25|a|AM|MX|SRL|39|0|0|0|Palo Verde Airport|
CEL|Canela|-29.37|-50.832|0.25|a|AM|BR|SSCN|837|1260|1|1|Canela Airport|
FBE|Francisco Beltrão|-26.059|-53.064|0.25|h|AM|BR|SSFB|644|1320|1|1|Paulo Abdala Airport|
GGJ|Guaíra|-24.081|-54.192|0.35|h|AM|BR|SSGY|271|1299|1|1|Guaíra Airport|
UMU|Umuarama|-23.799|-53.314|0.35|h|AM|BR|SSUM|473|1430|1|1|Orlando de Carvalho Airport|
UVI|União da Vitória|-26.233|-51.067|0.35|h|AM|BR|SSUV|752|1000|1|1|José Cleto Airport|
RVY|Rivera|-30.975|-55.476|0.35|a|AM|UY|SURV|217|1830|1|0|Pres. Gral. Óscar D. Gestido Binational Airport|
CUP|Carúpano|10.66|-63.262|0.25|h|AM|VE|SVCP|10|2015|1|1|General Francisco Bermúdez Airport|
ICC|Isla de Coche|10.794|-63.982|0.25|h|AM|VE|SVIE|3|1199|1|1|Andrés Miguel Salazar Marcano Airport|
LRV|Gran Roque Island|11.947|-66.668|0.35|h|AM|VE|SVRS|5|840|1|1|Los Roques Airport|
RBB|Borba|-4.406|-59.602|0.35|h|AM|BR|SWBR|30|1199|1|1|Borba Airport|
CAF|Carauari|-4.871|-66.898|0.25|h|AM|BR|SWCA|108|1665|1|1|Carauari Airport|
LBR|Lábrea|-7.279|-64.77|0.35|h|AM|BR|SWLB|74|1199|1|1|Lábrea Airport|
TGQ|Tangará da Serra|-14.662|-57.444|0.25|h|AM|BR|SWTS|449|1499|1|1|Tangará da Serra Airport|
KAI|Kaieteur Falls|5.177|-59.489|0.25|h|AM|GY|SYKA|463|615|1|1|Kaieteur Airport|
LTM|Lethem|3.373|-59.789|0.35|h|AM|GY|SYLT|107|1824|1|1|Lethem Airport|
DCF|Canefield|15.337|-61.392|0.25|h|AM|DM|TDCF|4|954|1|1|Canefield Airport|
DSD|La Désirade|16.297|-61.084|0.25|h|AM|GP|TFFA|3|605|1|1|La Désirade Airport|
BBR|Basse-Terre|16.014|-61.743|0.25|h|AM|GP|TFFB|18|0|0|0|Basse-Terre Baillif Airport|
SFC|St-François|16.258|-61.263|0.25|h|AM|GP|TFFC|3|0|0|0|St-François Airport|
GBJ|Marie-Galante|15.869|-61.27|0.25|h|AM|GP|TFFM|5|1239|1|1|Marie-Galante Airport|
CRU|Carriacou Island|12.476|-61.473|0.25|h|AM|GD|TGPZ|2|800|1|1|Lauriston Airport|
SIG|San Juan Isla Grande|18.457|-66.098|0.35|h|AM|PR|TJIG|3|1688|1|1|Fernando Luis Ribas Dominicci Airport|
NRR|Ceiba|18.247|-65.64|0.35|h|AM|PR|TJRV|12|3352|1|1|José Aponte de la Torre Airport|
BKN|Balkanabat|39.681|54.206|0.5|a|AS|TM|UTAN|-8|3200|1|1|Balkanabat International Airport|
BQU|Bequia|12.988|-61.262|0.25|h|AM|VC|TVSB|5|1100|1|1|J F Mitchell Airport|
CIW|Canouan|12.699|-61.342|0.25|h|AM|VC|TVSC|3|1798|1|1|Canouan Airport|
MQS|Lovell|12.888|-61.18|0.25|h|AM|VC|TVSM|2|992|1|1|Mustique Airport|
UNI|Union Island|12.6|-61.412|0.25|h|AM|VC|TVSU|5|751|1|1|Union Island International Airport|
TWC|Tumxuk|39.887|79.233|0.7|a|AS|CN|ZWTS|1087|2599|1|1|Tumxuk Tangwangcheng Airport|
BXH|Balkhash|46.894|75.005|0.25|a|AS|KZ|UAAH|441|2501|1|1|Balkhash Airport|
USJ|Usharal|46.191|80.831|0.25|a|AS|KZ|UAAL|393|2300|1|1|Usharal Airport|
TDK|Taldykorgan|45.123|78.443|0.35|a|AS|KZ|UAAT|587|3001|1|1|Taldykorgan Airport|
IKG|Karakol|42.508|78.408|0.35|a|AS|KG|UCFK|1704|2499|1|1|Karakol International Airport|
LHL|Lachin|39.884|46.363|0.25|a|AS|AZ|UBLC|1700|0|0|0|Lachin International Airport|
BQJ|Batagay|67.648|134.695|0.35|a|AS|RU|UEBB|212|0|0|0|Batagay Airport|
UKG|Ust-Kuyga|70.011|135.645|0.35|a|AS|RU|UEBT|100|0|0|0|Ust-Kuyga Airport|
OLZ|Olyokminsk|60.402|120.476|0.35|a|AS|RU|UEMO|200|1299|1|1|Olyokminsk Airport|
USR|Ust-Nera|64.55|143.115|0.35|a|AS|RU|UEMT|550|1530|1|1|Ust-Nera Airport|
UMS|Ust-Maya|60.357|134.437|0.25|a|AS|RU|UEMU|171|0|0|0|Ust-Maya Airport|
VHV|Verkhnevilyuisk|63.458|120.269|0.25|a|AS|RU|UENI|125|1399|1|1|Verkhnevilyuisk Airport|
SUY|Suntar|62.185|117.635|0.35|a|AS|RU|UENS|138|1800|1|1|Suntar Airport|
VYI|Vilyuisk|63.757|121.693|0.25|a|AS|RU|UENW|110|1599|1|1|Vilyuisk Airport|
SYS|Saskylakh|71.928|114.08|0.35|a|AS|RU|UERS|0|0|0|0|Saskylakh Airport|
SEK|Srednekolymsk|67.481|153.736|0.35|a|AS|RU|UESK|18|1800|1|1|Srednekolymsk Airport|
ZKP|Zyryanka|65.749|150.889|0.35|a|AS|RU|UESU|43|0|0|0|Zyryanka Airport|
ZIX|Zhigansk|66.797|123.361|0.35|a|AS|RU|UEVV|89|0|0|0|Zhigansk Airport|
KXO|Kisoro|-1.284|29.72|0.35|h|AF|UG|HUKI|1890|1199|1|1|Kisoro Airport|
KHX|Kihihi|-0.717|29.7|0.35|h|AF|UG|UG-0002|1097|1830|1|0|Savannah Airstrip|
KXK|Komsomolsk-on-Amur|50.409|136.934|0.25|a|AS|RU|UHKK|28|2499|1|1|Komsomolsk-on-Amur Airport|
KPW|Keperveem|67.845|166.14|0.35|a|AS|RU|UHMK|190|3499|1|1|Keperveem Airport|
KVM|Markovo|64.665|170.418|0.25|a|AS|RU|UHMO|23|2399|1|0|Markovo Airport|
BQG|Bogorodskoye|52.381|140.449|0.25|a|AS|RU|UHNB|46|1399|1|1|Bogorodskoye Airport|
NLI|Nikolayevsk-na-Amure Airport|53.155|140.65|0.35|a|AS|RU|UHNN|52|1899|1|1|Nikolayevsk-na-Amure Airport|
OHO|Okhotsk|59.41|143.057|0.25|a|AS|RU|UHOO|14|2000|1|1|Okhotsk Airport|
ITU|Kurilsk|45.256|147.955|0.35|a|AS|RU|UHSI|118|2300|1|1|Iturup Airport|
TLY|Plastun|44.815|136.292|0.35|a|AS|RU|UHWP|20|1599|1|0|Plastun Airport|
NZG|Nizhneangarsk|55.801|109.595|0.35|a|AS|RU|UIUN|471|1599|1|1|Nizhneangarsk International Airport|
LDG|Leshukonskoye|64.896|45.723|0.25|a|EU|RU|ULAL|67|1595|2|1|Leshukonskoye Airport|
AMV|Amderma|69.764|61.557|0.25|a|EU|RU|ULDD|4|0|0|0|Amderma Airport|
KSZ|Kotlas|61.236|46.697|0.35|a|EU|RU|ULKK|56|1449|1|1|Kotlas Airport|
PKV|Pskov|57.781|28.394|0.35|a|EU|RU|ULOO|47|2524|1|1|Princess Olga Pskov International Airport|
GME|Gomel|52.527|31.017|0.35|a|EU|BY|UMGG|144|2568|1|1|Gomel Airport|
MVQ|Mogilev|53.955|30.095|0.35|a|EU|BY|UMOO|194|2567|1|1|Mogilev Airport|
EIE|Yeniseysk|58.474|92.113|0.25|a|AS|RU|UNII|77|2199|1|1|Yeniseysk Airport|
VEO|Severo-Yeniseysk|60.373|93.012|0.35|a|AS|RU|UNIS|520|1499|1|1|Severo-Yeniseysk Airport|
GOY|Tura|64.334|100.433|0.35|a|AS|RU|UNIT|623|1399|1|1|Tura Mountain Airport|
VAQ|Vanavara|60.356|102.31|0.35|a|AS|RU|UNIW|272|1399|1|1|Vanavara Airport|
KCY|Krasnoyarsk|56.178|92.546|0.7|a|AS|RU|UNKM|254|1799|1|1|Krasnoyarsk Cheremshanka Airport|
HTG|Khatanga|71.978|102.491|0.35|a|AS|RU|UOHH|29|2704|1|1|Khatanga Airport|
NAL|Nalchik|43.513|43.637|0.5|a|EU|RU|URMN|445|2200|1|1|Nalchik Airport|
IGT|Sunzha|43.323|45.013|0.35|a|AS|RU|URMS|355|2999|1|1|Magas Airport|
SBT|Sabetta|71.219|72.052|0.25|a|AS|RU|USDA|14|2699|1|1|Sabetta International Airport|
BVJ|Bovanenkovo|70.315|68.334|0.25|a|AS|RU|USDB|7|2651|2|1|Bovanenkovo Airport|
RMZ|Tobolsk|58.06|68.348|0.5|a|AS|RU|USTJ|51|2400|1|1|Tobolsk Remezov Airport|
KRW|Turkmenbaşy|40.063|53.005|0.35|a|AS|TM|UTAK|85|3500|2|1|Turkmenbaşy International Airport|
MYP|Mary|37.624|61.896|0.35|a|AS|TM|UTAM|222|3799|2|1|Mary International Airport|
OQN|Kokand|40.448|70.991|0.35|a|AS|UZ|UZFK|414|0|0|0|Kokand Airport|
OMN|Zomin|40.014|68.411|0.35|a|AS|UZ|UZTZ|536|1199|1|1|Zomin Airport|
KMW|Kostroma|57.797|41.019|0.25|a|EU|RU|UUBA|136|1699|1|1|Kostroma Sokerkino Airport|
IWA|Ivanovo|56.939|40.941|0.35|a|EU|RU|UUBI|125|2499|1|1|Ivanovo South Airport|
PEX|Pechora|65.121|57.131|0.25|a|EU|RU|UUYP|30|1799|1|1|Pechora Airport|
ULY|Cherdakly|54.401|48.803|0.25|a|AS|RU|UWLW|77|4999|1|1|Ulyanovsk Vostochny Airport|
BWO|Balakovo|51.858|47.746|0.25|a|EU|RU|UWSB|29|2350|1|1|Balakovo Airport|
RBZ|Shahrisabz|39.03|66.776|0.35|a|AS|UZ|UZ-0124|591|0|0|0|Shahrisabz Southwest Airport|
UZR|Urzhar|47.092|81.668|0.25|a|AS|KZ|UASU|0|2100|1|0|Urzhar Airport|
REW|Rewa|24.503|81.22|0.5|a|AS|IN|VERW|305|1799|1|1|Rewa Airport, Chorhata, REWA|
GDB|Gondia|21.527|80.29|0.35|h|AS|IN|VAGD|301|2286|1|1|Gondia Airport|
JLG|Jalgaon|20.963|75.627|0.5|h|AS|IN|VAJL|249|1699|1|1|Jalgaon Airport|
IXY|Kandla|23.113|70.1|0.35|h|AS|IN|VAKE|29|1523|1|1|Kandla Airport|
KLH|Kolhapur|16.665|74.289|0.5|h|AS|IN|VAKP|608|1929|1|1|Kolhapur Airport|
IXK|Keshod|21.317|70.27|0.35|h|AS|IN|VAKS|51|1371|1|1|Keshod Airport|
LTU|Latur|18.412|76.465|0.25|h|AS|IN|VALT|651|2300|1|1|Murod Kond Airport|
NDC|Nanded|19.183|77.317|0.5|h|AS|IN|VAND|381|2300|1|1|Nanded Airport|
BBM|Battambang|13.096|103.224|0.25|h|AS|KH|VDBG|18|1600|1|1|Battambang Airport|
PAB|Bilaspur|21.988|82.111|0.35|h|AS|IN|VEBU|274|1534|1|1|Bilaspur Airport|
RDP|Durgapur|23.622|87.243|0.5|h|AS|IN|VEDG|91|2799|1|1|Kazi Nazrul Islam Airport|
DBR|Darbhanga|26.193|85.917|0.5|a|AS|IN|VEDH|48|2743|1|1|Darbhanga Airport|
DGH|Deoghar|24.447|86.705|0.35|a|AS|IN|VEDO|110|730|1|1|Deoghar Airport|
GAY|Gaya|24.744|84.951|0.5|a|AS|IN|VEGY|116|2286|1|1|Gaya Airport|
JRG|Jharsuguda|21.913|84.05|0.5|h|AS|IN|VEJH|229|2390|1|1|Jharsuguda Airport|
JRH|Jorhat|26.73|94.175|0.35|a|AS|IN|VEJT|95|2743|1|1|Jorhat Airport|
IXI|Lilabari|27.296|94.097|0.35|a|AS|IN|VELR|101|2286|1|1|Lilabari North Lakhimpur Airport|
TEZ|Tezpur|26.709|92.785|0.25|a|AS|IN|VETZ|73|2746|1|1|Tezpur Airport|
UKE|Bhawanipatna|20.098|83.183|0.35|h|AS|IN|VEUK|209|914|1|1|Utkela Airport|
AIP|Adampur|31.434|75.759|0.35|a|AS|IN|VIAX|236|2755|1|1|Adampur Airport|
BEK|Bareilly|28.422|79.451|0.35|a|AS|IN|VIBY|177|2743|1|1|Bareilly Air Force Station|
HDO|Delhi Hindon|28.708|77.359|0.5|a|AS|IN|VIDX|213|2743|1|1|Hindon Airport / Hindon Air Force Station|
JSA|Jaisalmer|26.889|70.865|0.35|a|AS|IN|VIJR|229|2743|1|1|Jaisalmer Airport|
KQH|Ajmer|26.591|74.813|0.5|a|AS|IN|VIKG|0|2151|1|1|Kishangarh Airport Ajmer|
MZS|Moradabad|28.817|78.922|0.25|a|AS|IN|VIMB|194|0|0|0|Moradabad Airport|
IXP|Pathankot|32.234|75.634|0.25|a|AS|IN|VIPK|310|2734|1|1|Pathankot Airport|
PGH|Pantnagar|29.033|79.474|0.35|a|AS|IN|VIPT|234|1371|1|1|Pantnagar Airport|
VSV|Shravasti|27.5|82.033|0.25|a|AS|IN|VISV|112|1529|1|1|Shravasti Airport|
DOP|Dolpa|28.986|82.819|0.25|a|AS|NP|VNDP|2499|0|0|0|Dolpa Airport|
SIH|Silgadi Doti|29.262|80.936|0.25|a|AS|NP|VNDT|640|0|0|0|Silgadi Doti Airport|
JUM|Jumla|29.274|82.193|0.25|a|AS|NP|VNJL|2347|659|1|1|Jumla Airport|
JMO|Jomsom|28.78|83.723|0.25|a|AS|NP|VNJS|2736|738|1|1|Jomsom Airport|
LUA|Lukla|27.687|86.729|0.25|a|AS|NP|VNLK|2859|526|1|1|Tenzing-Hillary Airport|
SIF|Simara|27.16|84.98|0.35|a|AS|NP|VNSI|137|1192|1|1|Simara Airport|
SKH|Surkhet|28.586|81.636|0.35|a|AS|NP|VNSK|732|1036|1|0|Surkhet Airport|
IMK|Simikot|29.971|81.819|0.25|a|AS|NP|VNST|2818|0|0|0|Simikot Airport|
TPJ|Taplejung|27.351|87.695|0.25|a|AS|NP|VNTJ|2435|705|1|0|Taplejung Airport|
CDP|Kadapa|14.513|78.769|0.35|h|AS|IN|VOCP|131|2000|1|1|Kadapa Airport|
GBI|Kalaburagi|17.308|76.965|0.35|h|AS|IN|VOGB|479|3175|1|1|Kalaburagi Airport|
KJB|Orvakal|15.716|78.169|0.35|h|AS|IN|VOKU|280|2000|1|1|Kurnool Airport|
PNY|Puducherry|11.968|79.812|0.35|h|AS|IN|VOPC|41|1499|1|1|Pondicherry Airport|
BUT|Bumthang|27.562|90.747|0.35|a|AS|BT|VQBT|2586|1199|1|1|Bathpalathang Airport|
YON|Yongphulla|27.256|91.515|0.35|a|AS|BT|VQTY|2743|1266|1|1|Yongphulla Airport|
HRF|Hoarafushi|6.97|72.896|0.35|h|AS|MV|VRAH|0|0|0|0|Hoarafushi Airport|
HDK|Kulhudhuffushi|6.631|73.068|0.35|h|AS|MV|VRBK|0|0|0|0|Kulhudhuffushi Airport|
NMF|Noonu Atoll|5.817|73.468|0.35|h|AS|MV|VRDA|2|2849|1|1|Maafaru International Airport|
VAM|Maamigili|3.472|72.833|0.35|h|AS|MV|VRMV|2|1799|1|1|Villa International Airport Maamigili|
TMF|Thimarafushi|2.211|73.153|0.35|h|AS|MV|VRNT|2|0|0|0|Thimarafushi Airport|
RUL|Maavaarulu|0.338|73.513|0.35|h|AS|MV|VRQM|9|0|0|0|Maavaarulaa Airport|
PHY|Phetchabun|16.676|101.195|0.25|h|AS|TH|VTPB|137|2100|1|1|Phetchabun Airport|
HHQ|Hua Hin|12.636|99.951|0.35|h|AS|TH|VTPH|19|2100|1|1|Hua Hin Airport|
PXR|Surin|14.868|103.498|0.25|h|AS|TH|VTUJ|146|1540|1|1|Surin Airport|
VDO|Van Don|21.121|107.415|0.35|h|AS|VN|VVVD|7|3599|1|1|Van Don International Airport|
BMO|Banmaw|24.27|97.248|0.25|a|AS|MM|VYBM|113|1677|1|1|Banmaw Airport|
KHM|Kanti|25.988|95.674|0.35|a|AS|MM|VYKI|1829|0|0|0|Kanti Airport|
LIW|Loikaw|19.691|97.215|0.25|h|AS|MM|VYLK|896|1584|1|1|Loikaw Airport|
LSH|Lashio|22.978|97.752|0.25|h|AS|MM|VYLS|747|1610|1|1|Lashio Airport|
MNU|Mawlamyine|16.445|97.661|0.35|h|AS|MM|VYMM|16|1603|1|1|Mawlamyine Airport|
MOG|Mong Hsat|20.517|99.257|0.25|h|AS|MM|VYMS|572|1524|1|1|Mong Hsat Airport|
MWQ|Magway|20.166|94.941|0.35|h|AS|MM|VYMW|85|2599|1|1|Magway Airport|
BSX|Pathein|16.815|94.78|0.25|h|AS|MM|VYPN|6|1341|1|1|Pathein Airport|
SWQ|Sumbawa Besar|-8.489|117.412|0.35|h|AS|ID|WADS|5|1800|1|1|Sultan Muhammad Kaharuddin III Airport|
BWX|Banyuwangi|-8.31|114.34|0.35|h|AS|ID|WADY|34|1399|1|1|Banyuwangi Airport|
TRT|Toraja|-3.184|119.919|0.35|h|AS|ID|WAFB|879|2000|1|1|Toraja Airport|
LLO|Palopo|-3.082|120.245|0.35|h|AS|ID|WAFD|4|1399|1|1|Bua - Palopo Lagaligo Airport|
TLI|Toli Toli-Celebes Island|1.123|120.794|0.35|h|AS|ID|WAFL|5|1399|1|1|Sultan Bantilan Airport|
OJU|Tojo Una-Una|-0.865|121.629|0.25|h|AS|ID|WAFU|15|1850|1|1|Tanjung Api Airport|
HMS|Muara Teweh|-1.026|114.929|0.35|h|AS|ID|WAGB|44|0|0|0|Haji Muhammad Sidik Airport|
KLP|Seruyan|-3.376|112.537|0.25|h|AS|ID|WAGF|4|0|0|0|Seruyan Kuala Pembuang Airport|
CXP|Cilacap|-7.645|109.034|0.25|h|AS|ID|WAHL|21|1399|1|1|Tunggul Wulung Airport|
KWB|Karimunjawa|-5.801|110.478|0.25|h|AS|ID|WAHU|11|1199|1|1|Dewadaru Airport|
BUI|Bokondini|-3.685|138.677|0.25|h|AS|ID|WAVB|1387|852|1|1|Bokondini Airport|
TMH|Tanah Merah|-6.097|140.304|0.35|h|AS|ID|WAKT|17|0|0|0|Tanah Merah Airport|
TJS|Tanjung Selor-Borneo Island|2.838|117.375|0.25|h|AS|ID|WAGD|6|1150|1|1|Tanjung Harapan Airport|
DTD|Datadawai-Borneo Island|0.807|114.529|0.25|h|AS|ID|WALJ|155|750|1|1|Datadawai Airport|
AAP|Samarinda|-0.374|117.25|0.5|h|AS|ID|WALS|25|2250|1|1|Aji Pangeran Tumenggung Pranoto International Airport|
LKM|Lolak|0.889|124.034|0.25|h|AS|ID|WAMI|9|1599|1|1|Bolaang Mongondow Airport|
UOL|Buol|1.102|121.413|0.25|h|AS|ID|WAFY|15|750|1|1|Buol - Pogogul Airport|
BTW|Batu Licin|-3.412|115.995|0.35|h|AS|ID|WAOC|1|1807|1|1|Bersujud Airport|
TJG|Tanta-Tabalong|-2.217|115.436|0.25|h|AS|ID|WAON|60|1402|1|1|Warukin Airport|
SMQ|Sampit|-2.499|112.975|0.35|h|AS|ID|WAGS|15|1847|1|1|Sampit (H.Asan) Airport|
TBM|Tumbang Samba-Borneo Island|-1.469|113.081|0.25|h|AS|ID|WAGT|49|900|1|1|Tumbang Samba Airport|
NAM|Namniwel|-3.143|126.976|0.35|h|AS|ID|WAPN|2|1599|1|1|Namniwel Airport|
LNU|Malinau|3.575|116.62|0.35|h|AS|ID|WAQM|8|0|0|0|Robert Atty Bessing|
JBB|Jember|-8.242|113.693|0.35|h|AS|ID|WARE|86|1705|1|1|Notohadinegoro Airport|
RJM|Waisai|-0.425|130.774|0.25|h|AS|ID|WASN|3|1339|1|1|Marinda Airport|
ABU|Atambua|-9.075|124.903|0.35|h|AS|ID|WATA|313|1199|1|1|AA Bere Tallo (Haliwen) Airport|
RTG|Satar Tacik|-8.596|120.478|0.35|h|AS|ID|WATG|1070|1275|1|1|Frans Sales Lega Airport|
LKA|Tiwatobi|-8.274|123.002|0.35|h|AS|ID|WATL|19|900|1|1|Larantuka Gewayentana Airport|
ARD|Alor|-8.132|124.597|0.35|h|AS|ID|WATM|3|1397|1|1|Alor Island - Mali Airport|
RTI|Ba'a - Rote Island|-10.766|123.076|0.35|h|AS|ID|WATR|143|1649|1|1|David Constantijn Saudale Airport|
WNI|Wangi-wangi Island|-5.292|123.636|0.35|h|AS|ID|WAWD|27|2121|1|1|Matahora Airport|
KSR|Benteng|-6.179|120.437|0.35|h|AS|ID|WAWH|4|0|0|0|Selayar - Haji Aroeppala Airport|
KXB|Kolaka|-4.338|121.524|0.35|h|AS|ID|WAWP|12|1850|1|1|Sangia Nibandera Airport|
TMG|Tomanggong|5.403|118.658|0.25|h|AS|MY|WBKM|8|669|1|0|Tomanggong Airport|
DUM|Dumai|1.609|101.433|0.35|h|AS|ID|WIBD|17|1799|1|1|Pinang Kampai Airport|
KJT|Kertajati|-6.647|108.166|0.35|h|AS|ID|WICA|41|3000|1|0|Kertajati International Airport|
CJN|Cijulang|-7.72|108.489|0.25|h|AS|ID|WICN|5|1386|1|1|Nusawiru Airport|
MPC|Muko Muko|-2.541|101.088|0.25|h|AS|ID|WIPU|7|0|0|0|Muko Muko Airport|
LSW|Lhok Seumawe-Sumatra Island|5.227|96.95|0.35|h|AS|ID|WIMA|27|1850|1|1|Malikus Saleh Airport|
GNS|Gunungsitoli|1.166|97.705|0.35|h|AS|ID|WIMB|6|1354|1|1|Binaka Airport|
DTB|Lac Toba Silangit|2.26|98.992|0.35|h|AS|ID|WIMN|1433|2400|1|1|Silangit Airport|
FLZ|Sibolga|1.557|98.887|0.35|h|AS|ID|WIMS|10|1723|1|1|Dr. Ferdinand Lumban Tobing Airport|
LSR|Kutacane|3.391|97.864|0.25|h|AS|ID|WIMU|128|1633|1|1|Alas Leuser Airport|
NPO|Nanga Pinoh-Borneo Island|-0.349|111.746|0.25|h|AS|ID|WIOG|37|997|1|1|Nanga Pinoh Airport|
PSU|Putussibau-Borneo Island|0.835|112.94|0.35|h|AS|ID|WIOP|91|1004|1|1|Pangsuma Airport|
SQG|Sintang|-0.045|111.458|0.35|h|AS|ID|WIOS|30|0|0|0|Tebelian Airport|
BUU|Muara Bungo|-1.542|102.182|0.35|h|AS|ID|WIJB|59|1350|1|1|Muara Bungo Airport|
PDO|Talang Gudang-Sumatra Island|-3.286|103.88|0.25|h|AS|ID|WIPQ|56|1299|1|1|Pendopo Airport|
MEQ|Kuala Pesisir|4.041|96.253|0.25|h|AS|ID|WITC|3|0|0|0|Cut Nyak Dhien Airport|
LKI|Lubang|2.411|96.328|0.25|h|AS|ID|WIML|6|0|0|0|Lasikin Airport|
TXE|Takengon|4.721|96.852|0.35|h|AS|ID|WITK|1417|1169|1|1|Rembele Airport|
TOD|Tioman Island|2.818|104.16|0.25|h|AS|MY|WMBT|5|992|1|1|Tioman Airport|
MKZ|Malacca|2.266|102.253|0.35|h|AS|MY|WMKM|11|2135|1|1|Malacca International Airport|
PKG|Pangkor Island|4.245|100.553|0.25|h|AS|MY|WMPA|6|732|1|1|Pulau Pangkor Airport|
DTR|Decatur Shores|48.5|-122.814|0.25|a|AM|US|WN07|12|777|1|0|Decatur Shores Airport|
UAI|Suai|-9.302|125.286|0.25|h|AS|TL|WPDB|29|1499|1|1|Commander in Chief of FALINTIL, Kay Rala Xanana Gusmão, International Airport|
BCH|Baucau|-8.486|126.4|0.25|h|AS|TL|WPEC|540|2509|1|1|Baucau Airport|
LBW|Long Bawan|3.9|115.69|0.25|h|AS|ID|WAQJ|774|900|1|1|Yuvai Semaring Airport|
BXT|Bontang-Borneo Island|0.122|117.477|0.25|h|AS|ID|WALC|15|1021|1|1|LNG Badak Airport|
LPU|Long Apung-Borneo Island|1.707|114.97|0.25|h|AS|ID|WAQL|743|798|1|1|Long Apung Airport|
XSP|Seletar|1.416|103.867|0.35|h|AS|SG|WSSL|11|1836|1|1|Seletar Airport|
BDD|Badu Island|-10.15|142.174|0.35|h|OC|AU|YBAU|4|849|1|0|Badu Island Airport|
BXG|Bendigo|-36.739|144.33|0.35|a|OC|AU|YBDG|215|1599|2|1|Bendigo Airport|
BRK|Bourke|-30.039|145.952|0.35|a|OC|AU|YBKE|107|1830|2|1|Bourke Airport|
GIC|Boigu Island|-9.233|142.218|0.35|h|OC|AU|YBOI|7|659|1|0|Boigu Island Airport|
OKY|Oakey Army Aviation Centre|-27.409|151.737|0.25|h|OC|AU|YBOK|407|1648|5|1|Oakey Army Aviation Centre|
CVQ|Carnarvon|-24.884|113.666|0.35|h|OC|AU|YCAR|4|1679|2|1|Carnarvon Airport|
CAZ|Cobar|-31.538|145.794|0.35|a|OC|AU|YCBA|221|1695|2|1|Cobar Airport|
CNC|Coconut Island|-10.05|143.07|0.35|h|OC|AU|YCCT|1|729|1|0|Coconut Island Airport|
CKW|Christmas Creek Mine|-22.354|119.643|0.25|h|OC|AU|YCHK|446|2499|1|1|Christmas Creek Airport|
CTN|Cooktown|-15.444|145.183|0.35|h|OC|AU|YCKN|8|1627|1|1|Cooktown Airport|
CNB|Coonamble|-30.981|148.378|0.25|a|OC|AU|YCNM|184|1527|2|1|Coonamble Airport|
OOM|Cooma|-36.3|148.972|0.25|a|OC|AU|YCOM|941|2119|1|1|Cooma Snowy Mountains Airport|
NLF|Darnley Island|-9.579|143.78|0.35|h|OC|AU|YDNI|0|499|1|0|Darnley Island Airport|
FIZ|Fitzroy Crossing|-18.184|125.56|0.35|h|OC|AU|YFTZ|112|1299|1|1|Fitzroy Crossing Airport|
HOK|Lajamanu|-18.337|130.638|0.25|h|OC|AU|YHOO|98|1559|1|0|Hooker Creek Airport|
MHU|Mount Hotham|-37.048|147.334|0.25|a|OC|AU|YHOT|1298|1451|1|1|Mount Hotham Airport|
HGD|Hughenden|-20.815|144.225|0.35|h|OC|AU|YHUG|318|1644|2|1|Hughenden Airport|
KQR|Karara|-29.217|116.687|0.25|a|OC|AU|YKAR|308|1399|1|1|Karara Airport|
KAX|Kalbarri|-27.693|114.259|0.25|h|OC|AU|YKBR|48|1598|1|1|Kalbarri Airport|
OOD|Gudai Darri Mine|-22.504|119.077|0.25|h|OC|AU|YKDD|449|2199|1|1|Gudai Darri Mine Airport|
KFG|Kalkgurung|-17.432|130.808|0.25|h|OC|AU|YKKG|197|1249|2|1|Kalkgurung Airport|
KRB|Karumba|-17.457|140.83|0.25|h|OC|AU|YKMB|2|1270|1|0|Karumba Airport|
KUG|Kubin Island|-10.226|142.22|0.35|h|OC|AU|YKUB|5|1000|1|0|Kubin Island Airport|
LNO|Leonora|-28.878|121.315|0.35|a|OC|AU|YLEO|371|2018|2|1|Leonora Airport|
LEL|Lake Evella|-12.499|135.806|0.25|h|OC|AU|YLEV|78|1064|1|0|Lake Evella Airport|
LHG|Lightning Ridge|-29.453|147.977|0.35|a|OC|AU|YLRD|165|1406|2|1|Lightning Ridge Airport|
LER|Leinster|-27.843|120.703|0.25|h|OC|AU|YLST|497|1800|1|1|Leinster Airport|
LVO|Laverton|-28.614|122.429|0.35|a|OC|AU|YLTN|466|1800|2|1|Laverton Airport|
UBB|Mabuiag Island|-9.95|142.195|0.35|h|OC|AU|YMAA|0|399|1|0|Mabuiag Island Airport|
MYI|Murray Island|-9.915|144.055|0.35|h|OC|AU|YMAE|91|524|1|0|Murray Island Airport|
MKR|Meekatharra|-26.612|118.548|0.35|h|OC|AU|YMEK|522|2181|2|1|Meekatharra Airport|
MBW|Melbourne Moorabbin|-37.978|145.1|0.25|a|OC|AU|YMMB|15|1335|5|1|Melbourne Moorabbin Airport|
MMG|Mount Magnet|-28.116|117.842|0.35|a|OC|AU|YMOG|413|1800|2|0|Mount Magnet Airport|
NAA|Narrabri|-30.319|149.827|0.35|a|OC|AU|YNBR|240|1769|2|1|Narrabri Airport|
PMK|Palm Island|-18.755|146.581|0.35|h|OC|AU|YPAM|9|1136|1|1|Palm Island Airport|
PXH|Mount Eba|-29.716|135.524|0.25|a|OC|AU|YPMH|227|2200|1|0|Prominent Hill Airport|
RAM|Ramingining|-12.356|134.898|0.25|h|OC|AU|YRNG|63|1470|1|0|Ramingining Airport|
MJK|Shark Bay|-25.897|113.576|0.35|h|OC|AU|YSHK|34|1690|1|1|Shark Bay Airport|
SBR|Saibai Island|-9.378|142.625|0.35|h|OC|AU|YSII|5|639|1|0|Saibai Island Airport|
SNB|Milikapiti|-11.418|130.648|0.25|h|OC|AU|YSNK|53|1442|1|1|Snake Bay Airport|
THG|Biloela|-24.495|150.578|0.25|h|OC|AU|YTNG|196|1521|2|1|Thangool Airport|
TCA|Tennant Creek|-19.634|134.183|0.35|h|OC|AU|YTNK|377|1958|2|1|Tennant Creek Airport|
SYU|Sue Islet|-10.208|142.825|0.35|h|OC|AU|YWBS|1|719|1|0|Warraber Island Airport|
WGE|Walgett|-30.033|148.126|0.35|a|OC|AU|YWLG|134|1626|2|1|Walgett Airport|
WUN|Wiluna|-26.633|120.222|0.35|h|OC|AU|YWLU|503|1811|2|1|Wiluna Airport|
OKR|Yorke Island|-9.753|143.406|0.35|h|OC|AU|YYKI|3|1000|1|0|Yorke Island Airport|
XMY|Yam Island|-9.899|142.774|0.35|h|OC|AU|YYMI|0|709|1|0|Yam Island Airport|
CDE|Chengde|41.123|118.074|0.35|a|AS|CN|ZBCD|0|2799|1|0|Chengde Puning Airport|
BPE|Qinhuangdao|39.666|119.061|0.5|a|AS|CN|ZBDH|14|2599|1|1|Qinhuangdao Beidaihe Airport|
HUO|Holingol|45.487|119.407|0.5|a|AS|CN|ZBHZ|0|2699|1|0|Holingol Huolinhe Airport|
LFQ|Linfen|36.133|111.641|0.7|a|AS|CN|ZBLF|452|2599|1|1|Linfen Yaodu Airport|
LLV|Lüliang|37.683|111.143|0.5|a|AS|CN|ZBLL|0|2599|1|0|Lüliang Dawu Airport|
SZH|Shuozhou|39.273|112.692|0.5|a|AS|CN|ZBSG|0|2599|1|1|Shuozhou Zirun Airport|
UCB|Ulanqab|41.13|113.107|0.5|a|AS|CN|ZBUC|0|3200|1|1|Ulanqab Jining Airport|
WUT|Xinzhou|38.597|112.969|0.7|a|AS|CN|ZBXZ|770|2599|1|0|Xinzhou Wutaishan Airport|
NZL|Zhalantun|47.866|122.769|0.35|a|AS|CN|ZBZL|283|2499|1|0|Zhalantun Genghis Khan Airport|
HCZ|Chenzhou|25.753|112.845|0.5|a|AS|CN|ZGCZ|326|2599|1|0|Chenzhou Beihu Airport|
HCJ|Hechi|24.804|107.711|0.25|a|AS|CN|ZGHC|677|2200|1|1|Hechi Jinchengjiang Airport|
HNY|Hengyang|26.722|112.618|0.7|a|AS|CN|ZGHY|0|2599|1|0|Hengyang Nanyue Airport|
HUZ|Huizhou|23.05|114.6|1|h|AS|CN|ZGHZ|15|2399|1|0|Huizhou Pingtan Airport|
WGN|Shaoyang|26.806|110.641|0.35|a|AS|CN|ZGSY|440|2599|1|0|Shaoyang Wugang Airport|
DXJ|Xiangxi|28.497|109.522|0.5|a|AS|CN|ZGXX|0|2599|1|1|Xiangxi Biancheng Airport|
YLX|Yulin Fumian|22.433|110.12|0.5|h|AS|CN|ZGYL|100|2599|1|1|Yulin Fumian Airport|
YYA|Yueyang|29.312|113.282|0.7|a|AS|CN|ZGYY|70|2599|1|0|Yueyang Sanhe Airport|
SHS|Jingzhou|30.293|112.449|0.9|a|AS|CN|ZHJZ|29|2599|1|1|Jingzhou Shashi Airport|
HQQ|Anyang|35.871|114.462|0.5|a|AS|CN|ZHQQ|0|2599|1|0|Anyang Hongqiqu Airport|
HPG|Shennongjia|31.626|110.34|0.35|a|AS|CN|ZHSN|2550|2799|1|0|Shennongjia Hongping Airport|
WDS|Shiyan|32.593|110.906|1|a|AS|CN|ZHSY|0|2599|1|0|Shiyan Wudangshan Airport|
XAI|Xinyang|32.541|114.079|0.5|a|AS|CN|ZHXY|95|2699|1|1|Xinyang Minggang Airport|
BAR|Qionghai|19.141|110.453|0.7|h|AS|CN|ZJQH|9|3200|1|1|Qionghai Bo'ao Airport|
RGO|Hoemun-ri|41.429|129.648|0.25|a|AS|KP|ZKHM|4|2499|1|1|Orang (Chongjin) Airport|
DSO|Sŏndŏng-ni|39.745|127.474|0.25|a|AS|KP|ZKSD|4|2502|1|1|Sondok Airport|
WOS|Wonsan|39.165|127.488|0.25|a|AS|KP|ZKWS|2|3499|2|1|Wonsan Kalma Airport|
AKA|Ankang|32.757|108.873|0.5|a|AS|CN|ZLAK|369|2599|1|1|Ankang Fuqiang Airport|
HXD|Delingha|37.125|97.269|0.35|a|AS|CN|ZLDL|3000|3000|1|0|Haixi Delingha Airport|
GMQ|Golog|34.418|100.301|0.35|a|AS|CN|ZLGL|3787|3799|1|1|Golog Maqên Airport|
GYU|Guyuan|36.079|106.217|0.5|a|AS|CN|ZLGY|1746|2799|1|0|Guyuan Liupanshan Airport|
HBQ|Haibei|38.008|100.645|0.25|a|AS|CN|ZLHB|3163|3400|1|0|Haibei Qilian Airport|
HTT|Mengnai|38.202|90.838|0.35|a|AS|CN|ZLHX|898|3599|1|0|Huatugou Airport|
HZG|Hanzhong|33.134|107.204|0.7|a|AS|CN|ZLHZ|0|2499|1|0|Hanzhong Chenggu Airport|
LNL|Longnan|33.79|105.79|0.7|a|AS|CN|ZLLN|1130|2799|1|1|Longnan Chengzhou Airport|
THQ|Tianshui|34.56|105.86|0.35|a|AS|CN|ZLTS|1094|2799|1|0|Tianshui Maijishan Airport|
AVK|Arvaikheer|46.25|102.802|0.25|a|AS|MN|ZMAH|1808|2300|1|0|Arvaikheer Airport|
UGA|Bulgan|48.855|103.476|0.25|a|AS|MN|ZMBN|1314|1900|1|0|Bulgan Airport|
MXW|Mandalgobi|45.738|106.269|0.25|a|AS|MN|ZMMG|1387|0|0|0|Mandalgobi Airport|
CWJ|Lincang Cangyuan Washan|23.276|99.373|0.35|h|AS|CN|ZPCW|0|2599|1|1|Cangyuan Washan Airport|
JMJ|Pu'er Lancang Jingmai|22.418|99.784|0.35|h|AS|CN|ZPJM|0|2599|1|0|Lancang Jingmai Airport|
HZA|Heze|35.213|115.737|0.5|a|AS|CN|ZSHZ|46|2599|1|0|Heze Mudan Airport|
RIZ|Rizhao|35.405|119.324|0.5|a|AS|CN|ZSRZ|37|2599|1|0|Rizhao Shanzihe Airport|
SQJ|Sanming|26.426|117.834|0.5|a|AS|CN|ZSSM|253|2599|1|0|Sanming Shaxian Airport|
SQD|Shangrao|28.38|117.964|0.7|a|AS|CN|ZSSR|104|2399|1|1|Shangrao Sanqingshan Airport|
WHA|Wuhu|31.105|118.667|0.7|a|AS|CN|ZSWA|24|2799|1|0|Wuhu Xuanzhou Airport|
WEH|Weihai|37.187|122.229|1|a|AS|CN|ZSWH|44|2599|1|1|Weihai Dashuibo Airport|
DZH|Dazhou Jinya|31.049|107.436|0.9|a|AS|CN|ZUDA|409|2599|1|0|Dazhou Jinya Airport|
GZG|Garzê Garze Gesar|31.758|99.554|0.35|a|AS|CN|ZUGZ|4068|3999|1|0|Garze Gesar Airport|
KJH|Kaili|26.972|107.988|0.35|a|AS|CN|ZUKJ|949|2599|1|0|Kaili Huangping Airport|
WMT|Zunyi Maotai|27.962|106.435|0.7|a|AS|CN|ZUMT|1240|2599|1|0|Zunyi Maotai Airport|
LPF|Liupanshui|26.609|104.979|0.35|a|AS|CN|ZUPS|0|2499|1|0|Liupanshui Yuezhao Airport|
LGZ|Shannan|28.422|92.348|0.35|a|AS|CN|ZUSH|3950|0|0|0|Shannan Longzi Airport|
CQW|Wulong|29.466|107.694|0.25|a|AS|CN|ZUWL|532|2799|1|1|Chongqing Xiannüshan Airport|
WSK|Wushan|31.069|109.709|0.35|a|AS|CN|ZUWS|0|2599|1|0|Chongqing Wushan Airport|
ACF|Aral|40.435|81.262|0.7|a|AS|CN|ZWAL|0|2799|1|1|Aral Tarim Airport|
IQM|Qiemo|38.235|85.465|0.35|a|AS|CN|ZWCM|0|2799|1|0|Qiemo Yudu Airport|
FYN|Fuyun|46.804|89.512|0.35|a|AS|CN|ZWFY|939|2599|1|0|Fuyun Koktokay Airport|
SHF|Shihezi|44.242|85.891|0.7|a|AS|CN|ZWHZ|518|2399|1|0|Shihezi Huayuan Airport|
KJI|Burqin|48.222|86.996|0.35|a|AS|CN|ZWKN|1195|2499|1|1|Burqin Kanas Airport|
RQA|Ruoqiang Town|38.975|88.008|0.5|a|AS|CN|ZWRQ|889|2799|1|0|Ruoqiang Loulan Airport|
QSZ|Shache|38.245|77.056|0.7|a|AS|CN|ZWSC|1290|2999|1|0|Shache Airport|
TLQ|Turpan|43.031|89.099|0.9|a|AS|CN|ZWTL|285|2799|1|0|Turpan Jiaohe Airport|
YTW|Hotan Yutian Wanfang|36.809|81.783|0.5|a|AS|CN|ZWYT|1442|3200|1|0|Yutian Wanfang Airport|
DBC|Baicheng|45.505|123.02|0.35|a|AS|CN|ZYBA|146|2499|1|0|Baicheng Chang'an Airport|
CNI|Changhai|39.266|122.667|0.25|a|AS|CN|ZYCH|24|800|1|1|Changhai Dachangshandao Airport|
DTU|Heihe Wudalianchi Dedu|48.441|126.128|0.35|a|AS|CN|ZYDU|300|2499|1|0|Wudalianchi Dedu Airport|
FYJ|Fuyuan|48.197|134.363|0.35|a|AS|CN|ZYFY|0|2499|1|0|Fuyuan Dongji Airport|
JSJ|Jiansanjiang|47.108|132.658|0.35|a|AS|CN|ZYJS|0|2499|1|1|Jiansanjiang Shidi Airport|
YSQ|Qian Gorlos Mongol Autonomous County|44.931|124.552|0.35|a|AS|CN|ZYSQ|140|2499|1|0|Songyuan Chaganhu Airport|
TNH|Tonghua|42.048|125.734|0.35|a|AS|CN|ZYTN|411|2300|1|0|Tonghua Sanyuanpu Airport|
YKH|Yingkou|40.543|122.359|0.35|a|AS|CN|ZYYK|0|2499|1|0|Yingkou Lanqi Airport|
ECN|Nicosie Ercan|35.153|33.507|0.7|a|AS|CY|LCEN|123|2755|2|1|Ercan International Airport|
RGK|Gorno-Altaysk|51.969|85.837|0.7|a|EU|RU|UNBG|294|2300|1|1|Gorno-Altaysk Airport|
GUF|Gulf Shores|30.291|-87.672|0.5|a|AM|US|KJKA|5|2122|2|1|Jack Edwards National Airport|
TBF|Tabiteuea North|-1.224|174.776|0.5|h|OC|KI|NGTE|2|1025|1|0|Tabiteuea North Airport|
TLK|Talakan Oil Field|59.876|111.044|0.5|a|EU|RU|UECT|405|3099|1|1|Talakan Airport|
UKA|Ukunda|-4.293|39.571|0.5|h|AF|KE|HKUK|30|1173|1|0|Ukunda Airstrip|
ZSA|San Salvador (Bahamas)|24.063|-74.523|0.5|a|AM|BS|MYSM|7|2438|1|1|San Salvador International Airport|
IBR|Ibaraki|36.181|140.414|0.5|a|AS|JP|RJAH|32|2699|2|1|Ibaraki Airport|
MYC|Maracay|10.25|-67.649|0.5|h|AM|VE|SVBS|408|2086|2|1|Escuela Mariscal Sucre Airport|
OAG|Orange|-33.382|149.131|0.5|a|OC|AU|YORG|949|1676|2|1|Orange Airport|
DTX|Dallas McKinney|33.178|-96.591|0.5|a|AM|US|KTKI|178|2134|1|1|McKinney National Airport|
EGM|Sege|-8.579|157.876|0.5|h|OC|SB|AGGS|0|915|1|0|Sege Airport|
HOX|Hommalinn|24.9|94.914|0.5|a|AS|MM|VYHL|163|3648|1|1|Hommalinn Airport|
LKY|Lake Manyara National Park|-3.376|35.818|0.5|h|AF|TZ|HTLM|1265|1220|1|1|Lake Manyara Airport|
SXV|Salem (Inde)|11.783|78.066|0.5|h|AS|IN|VOSM|307|1805|1|1|Salem Airport|
AHJ|Hongyuan|32.532|102.352|0.35|a|AS|CN|ZUHY|3536|3599|1|1|Hongyuan Airport|
CZR|Chara|56.914|118.27|0.35|a|AS|RU|UIAR|671|1799|1|1|Chara Airport|
DEZ|Deir ez-Zor|35.285|40.176|0.35|a|AS|SY|OSDZ|213|3000|1|1|Deir ez-Zor Airport|
PMA|Pemba (Tanzanie)|-5.257|39.811|0.35|h|AF|TZ|HTPE|24|1524|1|1|Pemba Airport|
AEH|Abeche|13.847|20.844|0.35|h|AF|TD|FTTC|545|2799|1|1|Abeche Airport|
AYK|Arkalyk|50.319|66.953|0.35|a|AS|KZ|UAUR|386|2494|1|1|Arkalyk North Airport|
FPR|Fort Pierce|27.495|-80.368|0.35|a|AM|US|KFPR|7|1978|3|1|Treasure Coast International Airport|
GVN|Sovetskaya Gavan|48.925|140.035|0.35|a|AS|RU|UHKM|234|2999|1|1|Sovetskaya Gavan (Maygatka) Airport|
HCQ|Halls Creek|-18.234|127.67|0.35|h|OC|AU|YHLC|410|1474|2|1|Halls Creek Airport|
KMV|Kalemyo|23.189|94.051|0.35|h|AS|MM|VYKL|134|1677|1|1|Kalay Airport|
LLI|Lalibela|11.975|38.98|0.35|h|AF|ET|HALL|1983|2435|1|1|Lalibela Airport|
LUW|Luwok|-1.036|122.774|0.35|h|AS|ID|WAFW|17|1850|1|1|Syukuran Aminuddin Amir Airport|
MUM|Muli|2.911|73.584|0.35|h|AS|MV|MV-0013|0|1199|1|1|Muli Airport|
NMB|Daman|20.434|72.843|0.35|h|AS|IN|VADN|10|1801|2|1|Daman Airport|
PTX|Pitalito|1.858|-76.086|0.35|h|AM|CO|SKPI|1284|1497|1|1|Pitalito Airport|
SUA|Stuart|27.182|-80.221|0.35|a|AM|US|KSUA|5|1776|3|1|Witham Field|
TEI|Tezu|27.941|96.134|0.35|a|AS|IN|VETJ|244|1371|1|0|Tezu Airport|
TID|Tiaret|35.341|1.463|0.35|a|AF|DZ|DAOB|989|3000|1|1|Abdelhafid Boussouf Bou Chekif Airport|
UAS|Samburu|0.534|37.532|0.35|h|AF|KE|HKSB|1004|807|1|0|Samburu Airport|
ACZ|Zabol|31.098|61.544|0.35|a|AS|IR|OIZB|496|3001|1|1|Zabol Airport|
AJY|Agadez|16.966|8.0|0.35|h|AF|NE|DRZA|505|3000|1|1|Mano Dayak International Airport|
AOT|Aoste|45.739|7.368|0.35|a|EU|IT|LIMW|546|1246|1|1|Aosta Corrado Gex Airport|
ARX|Aracati|-4.569|-37.805|0.35|h|AM|BR|SBAC|39|1800|1|1|Aracati Dragão do Mar Regional Airport|
BBL|Ballera|-27.406|141.809|0.35|h|OC|AU|YLLE|117|1800|1|1|Ballera Airport|
BGS|Boguchany|58.381|97.472|0.35|a|AS|RU|UNKB|136|1200|1|1|Boguchany Airport|
BJW|Soa|-8.708|121.058|0.35|h|AS|ID|WATB|1319|1398|1|1|Bajawa Soa (Turelelo) Airport|
BKA|Baykit|61.677|96.355|0.35|a|AS|RU|UNIB|260|1091|1|1|Baykit Airport|
BKB|Bikaner|28.071|73.207|0.35|a|AS|IN|VIBK|229|2731|1|1|Nal Airport|
BNC|Beni|0.575|29.474|0.35|h|AF|CD|FZNP|1072|2011|1|1|Beni Airport|
COG|Condoto|5.072|-76.676|0.35|h|AM|CO|SKCD|65|1213|1|1|Mandinga Airport|
DHI|Dhangarhi|28.755|80.583|0.35|a|AS|NP|VNDH|210|1524|1|0|Dhangarhi Airport|
EWE|Agats|-5.496|138.078|0.35|h|AS|ID|ID-EWE|8|600|1|0|Ewer Asmat Airport|
FAC|Faaite|-16.687|-145.329|0.35|h|OC|PF|NTKF|2|1185|1|1|Faaite Airport|
GHS|Melak-Borneo Island|-0.204|115.76|0.35|h|AS|ID|WALE|101|900|1|1|Melalan Airport|
GLU|Gelephu|26.885|90.464|0.35|a|AS|BT|VQGP|299|1499|1|1|Gelephu Airport|
GNM|Guanambi|-14.208|-42.746|0.35|h|AM|BR|SNGI|553|1699|1|1|Guanambi Airport|
IRI|Nduli|-7.669|35.752|0.35|h|AF|TZ|HTIR|1426|1678|1|1|Iringa Airport|
JEK|Jeki|-15.633|29.604|0.35|h|AF|ZM|FLJK|355|985|1|0|Jeki Airport|
KEA|Kerki|37.822|65.135|0.35|a|AS|TM|UTAE|235|2699|1|1|Kerki Airport|
KLF|Kaluga|54.55|36.367|0.35|a|EU|RU|UUBC|200|2098|1|1|Grabtsevo Airport|
KNY|Kodinsk|58.479|99.094|0.35|a|AS|RU|UNKI|302|1600|1|1|Kodinsk Airport|
KSE|Kasese|0.183|30.1|0.35|h|AF|UG|HUKS|959|1570|1|0|Kasese Airport|
KTR|Tindal|-14.521|132.378|0.35|h|OC|AU|YPTN|135|2744|1|1|Tindal Airport|
LFR|La Fria|8.239|-72.271|0.35|h|AM|VE|SVLF|93|2024|1|1|La Fria Airport|
LOK|Lodwar|3.122|35.609|0.35|h|AF|KE|HKLO|523|1000|2|1|Lodwar Airport|
LYB|Little Cayman|19.66|-80.089|0.35|h|AM|KY|MWCL|1|998|1|0|Edward Bodden Little Cayman Airfield|
MJC|Man|7.272|-7.587|0.35|h|AF|CI|DIMN|332|2050|1|1|Man Airport|
MJU|Mamuju|-2.59|119.025|0.35|h|AS|ID|WAFJ|15|1950|1|1|Tampa Padang Airport|
MQQ|Moundou|8.629|16.074|0.35|h|AF|TD|FTTD|429|1800|1|1|Moundou Airport|
NEU|Sam Neua|20.418|104.067|0.35|h|AS|LA|VLSN|1000|1132|1|1|Sam Neua Airport|
OCV|Ocaña|8.315|-73.358|0.35|h|AM|CO|SKOC|1173|1199|1|1|Aguas Claras Airport|
OHH|Okha|53.516|142.881|0.35|a|AS|RU|UHSH|37|1603|1|1|Okha Airport|
OIA|Ourilândia do Norte|-6.763|-51.05|0.35|h|AM|BR|SDOW|229|1199|1|1|Ourilândia do Norte Airport|
PPQ|Paraparaumu|-40.905|174.989|0.35|a|OC|NZ|NZPP|7|1349|4|1|Paraparaumu Airport|
PYB|Jeypore|18.88|82.552|0.35|h|AS|IN|VEJP|595|1199|1|1|Jeypore Airport|
RLO|Merlo|-32.385|-65.187|0.35|a|AM|AR|SAOS|616|2549|1|1|Valle Del Conlara International Airport|
RYL|Lower Zambezi River|-15.725|29.304|0.35|h|AF|ZM|FLRZ|379|1698|1|0|Royal Zambezi Lodge Airstrip|
SAR|Sparta|38.149|-89.699|0.35|a|AM|US|KSAR|164|1219|2|1|Sparta Community Airport - Hunter Field|
SLV|Shimla|31.082|77.068|0.35|a|AS|IN|VISM|1546|1229|1|1|Shimla Airport|
SVP|Kuito|-12.405|16.947|0.35|h|AF|AO|FNKU|1712|2499|1|1|Kuito Airport|
SXZ|Siirt|37.979|41.84|0.35|a|AS|TR|LTCL|610|1799|1|1|Siirt Airport|
TBW|Tambov|52.806|41.483|0.35|a|EU|RU|UUOT|126|2099|1|1|Donskoye Airport|
THU|Pituffik|76.531|-68.701|0.35|a|AM|GL|BGTL|77|3047|1|1|Pituffik Space Base|
YHS|Sechelt|49.461|-123.719|0.35|a|AM|CA|CAP3|104|989|1|1|Sechelt-Gibsons Airport|
ZGU|Gaua Island|-14.218|167.587|0.35|h|OC|VU|NVSQ|30|854|1|0|Gaua Island Airport|
AIR|Aripuanã|-10.187|-59.457|0.35|h|AM|BR|SSOU|230|1399|1|0|Aripuanã Airport|
AJK|Araak|34.138|49.847|0.35|a|AS|IR|OIHR|1658|2990|1|1|Arak Airport|
APJ|Burang Town|30.398|81.133|0.35|a|AS|CN|ZUPL|4250|4572|1|1|Ali Pulan Airport|
ATA|Huaraz|-9.347|-77.598|0.35|h|AM|PE|SPHZ|2773|3050|1|1|Comandante FAP German Arias Graziani Airport|
AUY|Anatom Island|-20.249|169.771|0.35|h|OC|VU|NVVA|2|609|1|0|Aneityum Airport|
BAT|Barretos|-20.585|-48.594|0.35|h|AM|BR|SBBT|580|1800|1|1|Chafei Amsei Airport|
BJI|Bemidji|47.509|-94.934|0.35|a|AM|US|KBJI|424|2134|2|1|Bemidji Regional Airport|
BPA|Borongan City|11.674|125.479|0.35|h|AS|PH|RPVW|2|1199|1|1|Borongan Airport|
BPG|Barra do Garças|-15.861|-52.389|0.35|h|AM|BR|SBBW|350|1598|1|1|Barra do Garças Airport|
BQW|Balgo|-20.148|127.974|0.35|h|OC|AU|YBGO|439|1609|2|0|Balgo Hill Airport|
BUP|Bhatinda Air Force Station|30.27|74.756|0.35|a|AS|IN|VIBT|202|2804|1|1|Bhatinda Air Force Station|
BUW|Bau Bau|-5.486|122.57|0.35|h|AS|ID|WAWB|50|1799|1|1|Betoambari Airport|
CAQ|Caucasia|7.968|-75.198|0.35|h|AM|CO|SKCU|53|1156|1|1|Juan H White Airport|
CBL|Ciudad Bolivar|8.122|-63.537|0.35|h|AM|VE|SVCB|60|1684|1|1|General Tomas de Heres Airport|
CIZ|Coari|-4.134|-63.133|0.35|h|AM|BR|SWKO|46|1599|1|1|Danilson Municipal Airport|
CQD|Shahrekord|32.297|50.842|0.35|a|AS|IR|OIFS|2049|3297|1|1|Shahrekord Airport|
CZN|Chisana|62.071|-142.048|0.35|a|AM|US|CZN|1011|914|1|0|Chisana Airport|
DDD|Kudahuvadhoo|2.666|72.887|0.35|h|AS|MV|VRMU|2|1858|1|1|Dhaalu Atoll Airport|
DIQ|Divinópolis|-20.181|-44.871|0.35|h|AM|BR|SNDV|799|1539|1|1|Brigadeiro Antônio Cabral Airport|
DKS|Dikson|73.518|80.38|0.35|a|AS|RU|UODD|14|1499|1|1|Dikson Airport|
DOB|Dobo-Warmar Island|-5.774|134.209|0.35|h|AS|ID|WAPD|19|800|1|1|Rar Gwamar Airport|
DRB|Derby|-17.372|123.662|0.35|h|OC|AU|YDBY|7|1736|2|1|Derby Airport|
DRK|Puntarenas|8.719|-83.642|0.35|h|AM|CR|MRDK|4|750|1|1|Drake Bay Airport|
DTI|Diamantina|-18.232|-43.65|0.35|h|AM|BR|SNDT|1355|1609|1|1|Juscelino Kubitschek Airport|
EBG|El Bagre|7.596|-74.809|0.35|h|AM|CO|SKEB|55|1313|1|1|El Bagre Airport|
EBU|Saint-Étienne|45.541|4.296|0.35|a|EU|FR|LFMH|404|2300|1|1|Saint-Étienne-Bouthéon Airport|
EEA|Correia Pinto|-27.634|-50.358|0.35|h|AM|BR|SNCP|880|1801|1|1|Planalto Serrano Regional Airport|
EMN|Néma|16.622|-7.317|0.35|h|AF|MR|GQNI|227|2100|1|1|Néma Airport|
FGI|Apia Fagalii|-13.849|-171.74|0.35|h|OC|WS|NSFI|40|669|1|1|Fagali'i Airport|
FMN|Farmington|36.741|-108.23|0.35|a|AM|US|KFMN|1678|2043|2|1|Four Corners Regional Airport|
FRC|Franca|-20.592|-47.383|0.35|h|AM|BR|SIMK|1003|2000|1|1|Tenente Lund Pressoto Airport|
GAO|Guantánamo|20.085|-75.158|0.35|h|AM|CU|MUGT|17|2446|1|1|Mariana Grajales Airport|
GCW|Grand Canyon West|35.986|-113.817|0.35|a|AM|US|K1G4|1471|1524|1|1|Grand Canyon West Airport|
GHC|Bullocks Harbour|25.738|-77.84|0.35|a|AM|BS|MYBG|5|1382|1|1|Great Harbour Cay Airport|
GOR|Gore|8.161|35.553|0.35|h|AF|ET|HAGR|2006|1188|2|0|Gore Airport|
HAY|Aguachica|8.247|-73.581|0.35|h|AM|CO|SKAG|166|1199|1|1|Hacaritama Airport|
HEZ|Natchez|31.615|-91.297|0.35|a|AM|US|KHEZ|83|1981|2|1|Natchez–Adams County Airport / Hardy-Anders Field|
IAL|Salinas (Californie)|-16.208|-42.322|0.35|h|AM|BR|SNSS|763|1480|1|1|Salinas Municipal Airport|
IIL|Ilam|33.587|46.405|0.35|a|AS|IR|OICI|1342|2798|1|1|Ilam Airport|
INF|In Guezzam|19.561|5.749|0.35|h|AF|DZ|DATG|400|2200|1|1|In Guezzam Airport|
IVR|Inverell|-29.888|151.144|0.35|a|OC|AU|YIVL|813|2114|2|1|Inverell Airport|
IXT|Pasighat|28.065|95.337|0.35|a|AS|IN|VEPG|145|1005|1|0|Pasighat Airport|
IXX|Bidar|17.908|77.487|0.35|h|AS|IN|VOBR|664|2119|2|1|Bidar Airport / Bidar Air Force Station|
JAW|Araripina|-7.586|-40.535|0.35|h|AM|BR|SNAB|740|1245|1|1|Araripina Airport|
JDR|São João Del Rei|-21.086|-44.225|0.35|h|AM|BR|SNJR|950|1399|1|1|Prefeito Octávio de Almeida Neves Airport|
JMA|Manhuaçu|-20.26|-42.184|0.35|h|AM|BR|SNJM|830|1170|1|1|Aeroporto Elias Breder Airport|
JPO|Patos|-7.039|-37.252|0.35|h|AM|BR|SNTS|265|1599|1|1|Aeroporto Brigadeiro Firmino Ayres|
JWN|Zanjan|36.774|48.359|0.35|a|AS|IR|OITZ|1640|2999|1|1|Zanjan Airport|
KEI|Kepi|-6.543|139.332|0.35|h|AS|ID|WAKP|20|611|1|1|Kepi Airport|
KTL|Kitale|0.972|34.959|0.35|h|AF|KE|HKKT|1850|1449|1|1|Kitale Airport|
KVR|Kavalerovo|44.273|135.029|0.35|a|AS|RU|UHWK|223|1299|1|1|Kavalerovo Airport|
LAH|Labuha-Halmahera Island|-0.634|127.505|0.35|h|AS|ID|WAEL|15|1310|1|1|Oesman Sadik Airport|
LHN|Linhares|-19.355|-40.071|0.35|h|AM|BR|SNLN|42|1859|1|1|Linhares Municipal Airport|
LLJ|Lubuk Linggau|-3.288|102.914|0.35|h|AS|ID|WIPB|113|1349|1|1|Silampari Airport|
LLM|Lomlom|-10.297|166.327|0.35|h|OC|SB|AGLM|17|1059|1|0|Lomlom Airport|
LRT|Lorient|47.761|-3.44|0.35|a|EU|FR|LFRH|49|2403|2|1|Lorient South Brittany (Bretagne Sud) Airport|
LUO|Luena|-11.768|19.898|0.35|h|AF|AO|FNUE|1329|2400|1|1|Luena Airport|
LWE|Lewoleba|-8.362|123.439|0.35|h|AS|ID|WATW|8|900|1|1|Wonopito Airport|
LZR|Lizard Island|-14.673|145.455|0.35|h|OC|AU|YLZI|21|925|1|1|Lizard Island Airport|
MBZ|Maués|-3.372|-57.725|0.35|h|AM|BR|SWMW|21|1199|1|1|Maués Airport|
MEA|Macaé|-22.343|-41.766|0.35|h|AM|BR|SBME|2|1199|1|1|Macaé Benedito Lacerda Airport|
MEU|Monte Dourado|-0.89|-52.602|0.35|h|AM|BR|SBMD|206|1800|1|1|Monte Dourado - Serra do Areão Airport|
MFQ|Maradi|13.502|7.127|0.35|h|AF|NE|DRRM|378|1850|1|1|Maradi Airport|
MNB|Muanda|-5.931|12.351|0.35|h|AF|CD|FZAG|27|1482|1|1|Muanda Airport|
MOO|Moomba|-28.099|140.197|0.35|a|OC|AU|YOOM|44|1717|1|1|Moomba Airport|
MSH|Masirah|20.675|58.89|0.35|h|AS|OM|OOMA|20|3049|2|1|RAFO Masirah|
MTB|Montelíbano|7.972|-75.433|0.35|h|AM|CO|SKML|49|1085|1|1|Montelibano Airport|
MTV|Ablow|-13.666|167.712|0.35|h|OC|VU|NVSA|19|900|1|0|Mota Lava Airport|
MWF|Maewo Island|-14.997|168.081|0.35|h|OC|VU|NVSN|155|850|1|0|Maewo-Naone Airport|
MXQ|Morro de São Paulo|-13.389|-38.91|0.35|h|AM|BR|SNCL|1|804|1|1|Lorenzo Airport|
MZA|Mazamari|-11.325|-74.536|0.35|h|AM|PE|SPMF|685|1760|1|1|Mayor PNP Nancy Flores Paucar Airport|
NNL|Nondalton|59.98|-154.839|0.35|a|AM|US|PANO|96|853|1|0|Nondalton Airport|
NRE|Namrole|-3.855|126.701|0.35|h|AS|ID|WAPG|9|900|1|1|Namrole Airport|
NYW|Monywar|22.222|95.093|0.35|h|AS|MM|VYMY|91|2599|1|1|Monywar Airport|
ONK|Olenyok|68.515|112.48|0.35|a|AS|RU|UERO|258|2399|1|0|Olenyok Airport|
ONS|Onslow|-21.67|115.115|0.35|h|OC|AU|YOLW|2|1599|1|1|Onslow Airport|
OTI|Gotalalamo-Morotai Island|2.046|128.325|0.35|h|AS|ID|WAEW|15|2401|1|1|Pitu Airport|
OWD|Norwood|42.19|-71.173|0.35|a|AM|US|KOWD|15|1221|2|1|Norwood Memorial Airport|
PAF|Pakuba|2.327|31.498|0.35|h|AF|UG|HUPA|721|1759|1|0|Pakuba Airport|
PIN|Parintins|-2.674|-56.778|0.35|h|AM|BR|SWPI|27|1800|1|1|Parintins Airport|
POJ|Patos de Minas|-18.673|-46.491|0.35|h|AM|BR|SNPD|852|1699|1|1|Patos de Minas Airport|
PQM|Palenque|17.533|-92.015|0.35|h|AM|MX|MMPQ|61|2499|1|1|Palenque International Airport|
PRS|Parasi|-9.642|161.425|0.35|h|OC|SB|AGGP|0|657|1|0|Parasi Airport|
PSJ|Poso-Celebes Island|-1.414|120.659|0.35|h|AS|ID|WAFP|53|1112|1|1|Kasiguncu Airport|
PVC|Provincetown|42.072|-70.221|0.35|a|AM|US|KPVC|3|1067|1|1|Provincetown Municipal Airport|
PYH|Puerto Ayacucho|5.62|-67.606|0.35|h|AM|VE|SVPA|75|2521|1|1|Cacique Aramare Airport|
QGP|Garanhuns|-8.834|-36.472|0.35|h|AM|BR|SNGN|772|1253|1|1|Garanhuns Airport|
RAQ|Raha|-4.763|122.566|0.35|h|AS|ID|WAWR|40|1599|1|0|Sugimanuru Airport|
RCU|Rio Cuarto|-33.085|-64.261|0.35|a|AM|AR|SAOC|421|2264|2|1|Area De Material Airport|
REA|Reao|-18.467|-136.439|0.35|h|OC|PF|NTGE|4|916|1|1|Reao Airport|
RGT|Rengat-Sumatra Island|-0.353|102.335|0.35|h|AS|ID|WIBJ|19|1299|1|1|Japura Airport|
RKA|Aratika Nord|-15.486|-145.465|0.35|h|OC|PF|NTKK|3|1264|1|1|Aratika Nord Airport|
RNA|Arona|-9.861|161.98|0.35|h|OC|SB|AGAR|12|860|1|0|Ulawa Airport|
RRK|Rourkela|22.257|84.815|0.35|h|AS|IN|VERK|201|1824|1|1|Rourkela Airport|
RUI|Ruidoso|33.463|-105.535|0.35|a|AM|US|KSRR|2077|2474|2|1|Sierra Blanca Regional Airport|
SES|Svetlogorsk|66.84|88.403|0.35|a|AS|RU|UOIG|120|1599|1|1|Svetlogorsk Airport|
SFF|Spokane Felts Field|47.683|-117.322|0.35|a|AM|US|KSFF|595|1371|3|1|Felts Field|
SIR|Sion|46.219|7.327|0.35|a|EU|CH|LSGS|482|2000|2|1|Sion Airport|
SNR|Saint-Nazaire|47.311|-2.153|0.35|a|EU|FR|LFRZ|4|2399|1|1|Saint-Nazaire-Montoir Airport|
SRX|Sirt|31.059|16.597|0.35|a|AF|LY|HLGD|81|3598|2|1|Sirt International Airport / Ghardabiya Airbase|
SSE|Solapur|17.628|75.935|0.35|h|AS|IN|VASL|483|2008|1|1|Solapur Airport|
STY|Salto|-31.438|-57.985|0.35|a|AM|UY|SUSO|57|1588|2|1|Nueva Hesperides International Airport|
SWT|Strezhevoy|60.709|77.66|0.35|a|AS|RU|UNSS|50|2000|1|1|Strezhevoy Airport|
SWV|Evensk|61.922|159.229|0.35|a|AS|RU|UHMW|10|1599|1|0|Severo-Evensk Airport|
SYJ|Sirjan|29.551|55.673|0.35|a|AS|IR|OIKY|1782|3766|1|1|Sirjan Airport|
TCX|Tabas|33.668|56.893|0.35|a|AS|IR|OIMT|705|3040|1|1|Tabas Airport|
TEC|Telêmaco Borba|-24.318|-50.652|0.35|h|AM|BR|SBTL|796|1800|1|1|Telêmaco Borba Airport|
TFL|Teófilo Otoni|-17.892|-41.514|0.35|h|AM|BR|SNTO|480|1189|1|1|Juscelino Kubitscheck Airport|
TGC|Belawai|2.178|111.202|0.35|h|AS|MY|WBTM|5|1497|1|1|Tanjung Manis Airport|
TGI|Tingo Maria|-9.29|-76.005|0.35|h|AM|PE|SPGM|654|2100|1|0|Tingo Maria Airport|
TNO|Tamarindo|10.314|-85.815|0.35|h|AM|CR|MRTM|12|800|1|0|Tamarindo Airport|
TOH|Torres|-13.328|166.638|0.35|h|OC|VU|NVSD|23|850|1|0|Torres Airstrip|
UBU|Kalumburu|-14.288|126.633|0.35|h|OC|AU|YKAL|9|1041|2|0|Kalumburu Airport|
UIK|Ust-Ilimsk|58.135|102.556|0.35|a|AS|RU|UIBS|408|3000|1|1|Ust-Ilimsk Airport|
UTA|Mutare|-18.997|32.627|0.35|h|AF|ZW|FVMU|1039|950|1|1|Mutare Airport|
VAG|Varginha|-21.591|-45.474|0.35|h|AM|BR|SBVG|922|2100|1|1|Major Brigadeiro Trompowsky Airport|
VDY|Vijayanagar|15.176|76.633|0.35|h|AS|IN|VOJV|509|1538|1|1|Jindal Vijaynagar Airport|
VGZ|Villa Garzón|0.979|-76.606|0.35|h|AM|CO|SKVG|380|1316|1|1|Villa Garzón Airport|
VHC|Saurimo|-9.689|20.432|0.35|h|AF|AO|FNSA|1092|3400|1|1|Saurimo Airport|
WPR|Porvenir|-53.254|-70.319|0.35|a|AM|CL|SCFM|32|2499|2|1|Captain Fuentes Martinez Airport|
WPU|Puerto Williams|-54.931|-67.626|0.35|a|AM|CL|SCGZ|27|1439|1|1|Guardia Marina Zañartu Airport|
WZA|Wa|10.083|-2.508|0.35|h|AF|GH|DGLW|323|2015|1|1|Wa Airport|
ZTA|Tureia|-20.784|-138.568|0.35|h|OC|PF|NTGY|4|1499|1|1|Tureia Airport|
ZVK|Savannakhet|16.557|104.76|0.35|h|AS|LA|VLSK|155|1633|1|1|Savannakhet Airport|`.split('\n').forEach(l=>{const [c,n,a,o,t,s,r,p,i,h,l1,np,rv,nom,w]=l.split('|');VILLES[c]=[n,+a,+o,+t,s,r,p,{icao:i,alt:+h,piste:+l1,np:+np,rev:rv==='1',nom,wiki:w==='='?nom:w}]});
