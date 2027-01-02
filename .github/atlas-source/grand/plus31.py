# Version 31 : relief, patrimoine, fêtes, monnaies (Factbook), séismes, tsunamis, cyclones, pôles, coups d'État, asile, logement, abonnés, tensions, espèces -> g-terre.dat, g-etats.dat, i23.dat, i24.dat
import csv,gzip,json,re,subprocess,collections as co,html
from fbk import F,t
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
src=open('plus26.py').read();i=src.index("cc=list(");j=src.index("num=lambda");exec(src[i:j])
i=src.index("EN={}");j=src.index("\n",src.index("EN.update({'US'"));exec(src[i:j])
EN.update({'Republic of Vietnam':'VNM','Yemen Arab Republic; N. Yemen':'YEM',"Yemen People's Republic; S. Yemen":'YEM','Swaziland':'SWZ','Ivory Coast':'CIV','Democratic Republic of the Congo':'COD','Congo':'COG','Sao Tome and Principe':'STP','Palestine*':'PSE','São Tomé and Príncipe':'STP','Myanmar/Burma':'MMR','Gambia, The':'GMB','Naoero':'NRU','Federated States of Micronesia':'FSM','Türkiye':'TUR','Czechia':'CZE','Hong Kong SAR':'HKG','South Korea':'KOR','Kosovo*':'XKX','USA':'USA','Chinese Taipei':'TWN','Korea':'KOR','Vietnam':'VNM','Russia':'RUS','Laos':'LAO','Syria':'SYR','Iran':'IRN','Venezuela':'VEN','Bolivia':'BOL','Tanzania':'TZA','United States':'USA'})
fl=lambda s:float(s) if s not in('',None) else None
main={i:L[0][1] for i,L in X.items()};main['PSE']=[x for k,x in X['PSE'] if k=='we'][0]
cl=lambda s:html.unescape(re.sub(r'<[^>]+>','',s or '')).strip()
# --- relief
HAUT={};ALT={};TR={'AFG':'Noshak','CHN':'Everest','NPL':'Everest','PAK':'K2','IND':'Kangchenjunga','BTN':'Gangkhar Puensum','TJK':'Pic Ismail Samani','KGZ':'Pic Pobedy','KAZ':'Khan Tengri','ARG':'Aconcagua','CHL':'Ojos del Salado','PER':'Huascarán','USA':'Denali (mont McKinley)','TZA':'Kilimandjaro','FRA':'Mont Blanc','ITA':'Mont Blanc de Courmayeur','RUS':'Elbrouz','CHE':'Pointe Dufour (mont Rose)','TUR':'Mont Ararat','IRN':'Damavand','MEX':'Pic d\'Orizaba','CAN':'Mont Logan','ECU':'Chimborazo','BOL':'Sajama','COL':'Pic Cristóbal Colón','KEN':'Mont Kenya','UGA':'Pic Marguerite','COD':'Pic Marguerite','MMR':'Gamlang Razi','GEO':'Chkhara','IDN':'Puncak Jaya','JPN':'Mont Fuji','ESP':'Teide (Canaries)','MAR':'Toubkal','DEU':'Zugspitze','GRC':'Mont Olympe','AUS':'Mont Kosciuszko','NZL':'Aoraki (mont Cook)','GBR':'Ben Nevis','VEN':'Pic Bolívar','ETH':'Ras Dashen','AUT':'Grossglockner','PRT':'Pico (Açores)','ISL':'Hvannadalshnúkur','SAU':'Monts Sarawat','CYP':'Mont Olympe','PNG':'Mont Wilhelm','RWA':'Karisimbi','CMR':'Mont Cameroun','MYS':'Kinabalu'}
for i,x in main.items():
    e=cl(t(x,'Geography','Elevation','highest point'));m=re.search(r'(?<![\d,])(\d{1,2},\d{3}|\d{1,3})(?: ?m\b|$)',e)
    if m and i!='MSR' and i!='SHN':
        n=e[:m.start()];n=re.sub(r'\s*\(.*','',n).split(';')[0].strip(' ,');HAUT[i]=[TR.get(i) or ('' if re.search(r'unnamed|km |m [NSEW]|hole|golf|Point on|Location|location|sea level',n) else n),int(m[1].replace(',',''))]
    m=re.search(r'^(-?[\d,]+) ?m',cl(t(x,'Geography','Elevation','mean elevation')))
    if m:ALT[i]=int(m[1].replace(',',''))
txt=json.dumps([x.get('Geography',{}) for x in F.values()],ensure_ascii=False)
RIV=[('Nil',6650,'UGA SSD SDN EGY'),('Amazone',6400,'PER COL BRA'),('Yangzi',6300,'CHN'),('Ienisseï-Angara',5539,'RUS'),('Fleuve Jaune',5464,'CHN'),('Ob-Irtych',5410,'CHN KAZ RUS'),('Paraná-Río de la Plata',4880,'BRA PRY ARG URY'),('Congo',4700,'ZMB COD COG AGO'),('Amour',4444,'CHN RUS'),('Léna',4400,'RUS'),('Mékong',4350,'CHN MMR LAO THA KHM VNM'),('Mackenzie',4241,'CAN'),('Niger',4200,'GIN MLI NER BEN NGA'),('Brahmapoutre',3969,'CHN IND BGD'),('Missouri',3768,'USA'),('Tocantins',3650,'BRA'),('Volga',3645,'RUS'),('Indus',3610,'CHN IND PAK'),('Euphrate',3596,'TUR SYR IRQ'),('Mississippi',3544,'USA'),('Yukon',3185,'CAN USA'),('São Francisco',3180,'BRA'),('Syr-Daria',3078,'KGZ TJK UZB KAZ'),('Salouen',3060,'CHN MMR THA'),('Saint-Laurent',3058,'CAN USA'),('Rio Grande',3057,'USA MEX'),('Danube',2888,'DEU AUT SVK HUN HRV SRB ROU BGR MDA UKR'),('Irrawaddy',2809,'CHN MMR'),('Zambèze',2740,'ZMB AGO NAM BWA ZWE MOZ'),('Gange',2704,'IND BGD'),('Rhin',1233,'CHE DEU FRA NLD'),('Loire',1012,'FRA')]
for n,k,c in RIV:assert f'{k:,} km' in txt,n
LAC=[('Mer Caspienne',374000,'RUS KAZ TKM IRN AZE'),('Lac Supérieur',82102,'CAN USA'),('Lac Victoria',62940,'TZA UGA KEN'),('Lac Huron',59569,'CAN USA'),('Lac Michigan',57750,'USA'),('Lac Tanganyika',32000,'BDI COD TZA ZMB'),('Lac Baïkal',31500,'RUS'),('Grand lac de l\'Ours',31328,'CAN'),('Grand lac des Esclaves',28568,'CAN'),('Lac Érié',25666,'CAN USA'),('Lac Winnipeg',24387,'CAN'),('Lac Malawi',22490,'MWI MOZ TZA'),('Lac Balkhach',22000,'KAZ'),('Lac Ontario',19010,'CAN USA'),('Lac Ladoga',18130,'RUS'),('Lac de Maracaibo',13010,'VEN'),('Lac Titicaca',8030,'PER BOL'),('Léman',580,'FRA CHE')]
assert 28754+53348==82102 and 35972+23597==59569 and 12776+12890==25666 and 9790+9220==19010
for n,k,c in LAC:assert k in(82102,59569,25666,19010) or f'{k:,}' in txt,n
for k in('us','ca'):print({a:cl(b.get('text'))[:420] for a,b in F[k]['Geography']['Major lakes (area sq km)'].items() if isinstance(b,dict)})
# --- UNESCO
UN={}
for i,x in main.items():
    s=cl(t(x,'Government','National heritage','total World Heritage Sites'));m=re.match(r'(\d+) ?\(?(.*)',s.split(';')[0])
    if m and int(m[1]):
        f=lambda w:int((re.search(r'(\d+) '+w,m[2]) or [0,0])[1]);v=[int(m[1]),f('cultural'),f('natural'),f('mixed')]
        w=[k for k in('cultural','natural','mixed') if k in m[2]]
        if len(w)==1 and sum(v[1:])!=v[0]:v[1:]=[v[0] if k==w[0] else 0 for k in('cultural','natural','mixed')]
        if i=='CMR':v[1:]=[1,2,0]
        if sum(v[1:])!=v[0]:print('unesco',i,s[:80]);v[1:]=[0,0,0]
        UN[i]=v
# --- fêtes nationales, monnaies, indicatifs
MO='January February March April May June July August September October November December'.split();TY=[('Independence','indépendance'),('Republic Day','république'),('Liberation','libération'),('Constitution','constitution'),('Revolution|Triumph','révolution'),('Unification|Unity|Union Day','unification'),('irthday of|King\'s Day','anniversaire du souverain'),('Victory','victoire'),('Statehood','naissance de l\'État'),('Founding|Foundation','fondation de l\'État'),('Flag Day','drapeau')]
FE={};
for i,x in main.items():
    s=cl(t(x,'Government','National holiday'))
    if i=='AFG' or not s:continue
    s1=re.split(r';| and ',s)[0] if i not in('ARE','TZA','MUS','ROU','ABW') else s;m=re.search(r'(\d{1,2})(?:-\d+)? ('+'|'.join(MO)+')',s1);q=None
    if not m:
        m2=re.search('('+'|'.join(MO)+r') (\d{1,2})\b',s1);q=m2 and (int(m2[2]),MO.index(m2[1])+1)
    else:q=(int(m[1]),MO.index(m[2])+1)
    if not q:print('fete?',i,s[:90]);continue
    y=re.search(r'\((?:A\.D\. )?(\d{3,4})',s1[s1.find(m[2] if m else m2[1]):]);a=s1[:(m or m2).start()];FE[i]=[q[0],q[1],int(y[1]) if y else 0,next((f for w,f in TY if re.search(w,a)),'')]
MN={}
for r in cc:
    i=r['ISO3166-1-Alpha-3']
    if i in C:MN[i]=[r['ISO4217-currency_alphabetic_code'],re.sub(r'\.0$','',r['Dial']),r['TLD']]
PR={'BTN':'BTN','SLV':'USD','HTI':'HTG','LSO':'LSL','NAM':'NAD','PAN':'PAB','PSE':'ILS','VEN':'VES'}
for i,v in PR.items():MN[i][0]=v
MN['XKX']=['EUR','383',''];MN['HRV'][0]='EUR'
if 'BGR' in MN:MN['BGR'][0]='EUR'
print({i:v for i,v in MN.items() if not v[0] or not v[1] or len(v[0])>3})
# --- séismes
Q=[r for r in rd('earthquakes/data/earthquakes.csv')];NQ={'1960-05-22':'Valdivia, Chili','1964-03-28':'Alaska','2004-12-26':'Sumatra, Indonésie','2011-03-11':'Tohoku, Japon','1952-11-04':'Kamtchatka, Russie','1906-01-31':'Équateur et Colombie','2010-02-27':'Maule, Chili','2025-07-29':'Kamtchatka, Russie','1965-02-04':'Îles Aléoutiennes, Alaska','1946-04-01':'Île Unimak, Alaska','1950-08-15':'Assam et Tibet','1957-03-09':'Atka, Alaska','2005-03-28':'Nias, Indonésie','2012-04-11':'Large de Sumatra','1922-11-11':'Atacama, Chili','1938-02-01':'Mer de Banda, Indonésie'}
q7=sorted([r for r in Q if float(r['magnitude'])>=7.5],key=lambda r:r['date']);top=sorted([r for r in Q if float(r['magnitude'])>=8.5],key=lambda r:(-float(r['magnitude']),r['date']))
xy=json.loads(subprocess.run(['node','--input-type=module','-e',"import{geoNaturalEarth1}from'd3-geo';import fs from'fs';const t=fs.readFileSync('../../app/reseau.js','utf8'),R=JSON.parse(t.slice(t.indexOf('=')+1).trim().replace(/;$/,''));const p=geoNaturalEarth1().rotate([-11,0]).scale(R.k).translate(R.t);console.log(JSON.stringify(JSON.parse(fs.readFileSync(0,'utf8')).map(a=>p(a).map(v=>+v.toFixed(1)))))"],input=json.dumps([[float(r['longitude']),float(r['latitude'])] for r in q7]),capture_output=True,text=True,check=True).stdout)
SE={'p':[[*xy[k],float(r['magnitude']),r['date']] for k,r in enumerate(q7)],'t':[[r['date'],float(r['magnitude']),NQ.get(r['date'],r['place'])] for r in top],'y':[[int(r['year']),int(r['magnitude_6_plus']),int(r['magnitude_7_plus']),int(r['magnitude_8_plus'])] for r in rd('earthquakes/data/earthquakes-per-year.csv')],'f':Q[-1]['date']}
NT={2439:'Océan Indien',5413:'Tohoku',1829:'Kamtchatka',2086:'Golfe de Moro',5689:'Sulawesi',1661:'Sanriku',1902:'Sud du Chili',1349:'Sumatra',1373:'Messine',5569:'Barrage du Vajont',1765:'République dominicaine',2281:'Papouasie-Nouvelle-Guinée',1770:'Nankai',2115:'Lembata',1756:'Tonankai'}
TS=[[NT[int(r['id'])],int(r['year']),EN[r['country']],int(r['deaths'])] for r in rd('tsunamis/data/deadliest-since-1900.csv') if int(r['id']) in NT]
BA={'WP':'Pacifique nord-ouest','EP':'Pacifique nord-est','NA':'Atlantique nord','SI':'Océan Indien sud','SP':'Pacifique sud','NI':'Océan Indien nord','SA':'Atlantique sud'}
cy=rd('tropical-cyclones/data/storms-per-season.csv');CY={'y':[[int(r['season']),int(r['storms']),int(r['hurricanes']),int(r['category_4_5'])] for r in cy if r['basin']=='GLOBAL'],'b':[[BA[b],sum(int(r['hurricanes']) for r in cy if r['basin']==b),sum(int(r['category_4_5']) for r in cy if r['basin']==b)] for b in BA if any(r['basin']==b for r in cy)]}
# --- pôles
ic=rd('sea-ice-extent/data/annual-extremes.csv');IC={h[0]:[[int(r['year']),fl(r['min_extent_mkm2']),fl(r['max_extent_mkm2'])] for r in ic if r['hemisphere']==h] for h in('north','south')}
OZ=[[int(r['year']),fl(r['mean_area_mkm2'])] for r in rd('antarctic-ozone-hole/data/ozone-hole.csv')]
GR=[[int(r['year']),fl(r['change_gt'])] for r in rd('greenland-ice-loss/data/greenland-ice-loss.csv') if int(r['year'])>=1985];GL=[[int(r['year']),fl(r['cumulative_balance_m_we'])] for r in rd('glacier-mass-balance/data/reference-glaciers-annual.csv')]
k=[(-float(r['year'])/1000,float(r['co2_ppm'])) for r in rd('co2-ice-cores/data/co2-ice-core.csv')];g=co.defaultdict(list)
for a,v in k:g[round(a/2)*2].append(v)
CO=[[-a,round(sum(v)/len(v),1)] for a,v in sorted(g.items(),reverse=True) if a>0];ml=rd('co2-ice-cores/data/co2-mauna-loa-annual.csv')[-1];CM=[round(max(v for a,v in k if a>0.3),1),round(min(v for a,v in k),1),[int(ml['year']),float(ml['co2_ppm'])]]
# --- espèces menacées
GE={'Amphibians':'Amphibiens (grenouilles, salamandres)','Corals and anemones':'Coraux et anémones','Conifers':'Conifères (pins, sapins)','Sharks and rays':'Requins et raies','Mammals':'Mammifères','Reptiles':'Reptiles','Ray-finned fish':'Poissons osseux','Birds':'Oiseaux'}
ES=[[GE[r['species_group']],int(r['species_assessed']),int(r['species_threatened'])] for r in rd('threatened-species/data/threatened-by-group.csv')]
T1={'haut':HAUT,'riv':[[n,k,c.split()] for n,k,c in RIV],'lac':[[n,k,c.split()] for n,k,c in LAC],'un':UN,'se':SE,'ts':TS,'cy':CY,'ice':IC,'oz':OZ,'gr':GR,'gl':GL,'co':CO,'cm':CM,'es':ES}
# --- coups d'État
cp=rd('coups/data/coups.csv');CC=co.defaultdict(list)
for r in cp:CC[EN[r['country']]].append([r['date'],1 if r['outcome']=='successful' else 0])
CA=[[int(r['year']),int(r['successful']),int(r['failed'])] for r in rd('coups/data/annual.csv')]
# --- asile, nationalités
AY=co.defaultdict(lambda:co.Counter());AC=co.defaultdict(lambda:co.Counter());mm=co.defaultdict(set);ign=set()
for r in rd('eu-asylum-applications/data/monthly-by-country.csv'):
    i=EN.get(r['country']);y=int(r['month'][:4])
    if r['geo'].startswith('EU') or not r['first_time_applicants']:continue
    if not i:ign.add(r['country']);continue
    AY[i][y]+=int(r['first_time_applicants']);mm[i,y].add(r['month'])
AS={i:{y:v for y,v in d.items() if len(mm[i,y])==12} for i,d in AY.items()};AS={i:d for i,d in AS.items() if d}
for r in rd('eu-asylum-applications/data/monthly-by-citizenship.csv'):
    i=EN.get(r['citizenship']);y=int(r['month'][:4])
    if not i or i not in C:ign.add(r['citizenship']);continue
    AC[i][y]+=int(r['first_time_applicants'] or 0)
fin=max(r['month'] for r in rd('eu-asylum-applications/data/monthly-by-citizenship.csv'));print('asile ignorés',ign,fin)
AC={i:[[y,v] for y,v in sorted(d.items()) if y<2026] for i,d in AC.items() if sum(v for y,v in d.items() if y<2026)>=1000}
eu=co.Counter()
for r in rd('eu-asylum-applications/data/monthly-by-citizenship.csv'):eu[int(r['month'][:4])]+=int(r['first_time_applicants'] or 0)
# --- abonnés
SU={};
for f,pre in(('streaming-subscribers/data/streaming-subscribers.csv','netflix-paid-memberships-global disney-plus-total spotify-monthly-active-users spotify-premium-subscribers netflix-paid-memberships-ucan netflix-paid-memberships-emea netflix-paid-memberships-latam netflix-paid-memberships-apac'),('social-platform-users/data/social-platform-users.csv','meta-family-daily-active-people facebook-monthly-active-users snap-daily-active-users pinterest-monthly-active-users reddit-weekly-active-uniques')):
    for r in rd(f):
        if r['series_id'] in pre.split():
            y,m=int(r['period_end'][:4]),int(r['period_end'][5:7]);SU.setdefault(r['series_id'],[]).append([round(y+m/12-1/24,2),float(r['value'])])
for v in SU.values():v.sort()
TE=[[int(r['month'][:4]),int(r['month'][5:]),float(r['index'])] for r in rd('geopolitical-risk-index/data/recent.csv')]
LO={};lg=co.defaultdict(lambda:co.defaultdict(list));il=set()
for r in rd('house-prices-global/data/real_index.csv'):
    i=EN.get(r['country']);
    if not i:il.add(r['country']);continue
    if r['price']:lg[i][int(r['date'][:4])].append(float(r['price']))
LO={i:{y:round(sum(v)/4,1) for y,v in d.items() if len(v)==4 and y>=1970} for i,d in lg.items()};print('logement ignorés',il,len(LO))
T2={'fe':FE,'mn':MN,'cp':CC,'ca':CA,'ac':AC,'ae':[[y,v] for y,v in sorted(eu.items()) if y<2026],'su':SU,'te':TE}
# --- indicateurs
def eur(f,k,ck='country',yk='year',ok=lambda r:True,c=1):
    H={};no=set()
    for r in rd(f):
        i=EN.get(r[ck])
        if not i or i not in C:no.add(r[ck]);continue
        if r.get(k) and ok(r):H.setdefault(i,{})[int(r[yk])]=round(float(r[k])*c,2)
    if no:print(k,sorted(no)[:12])
    return H
fe={i:d for i,d in eur('burned-area-by-country/data/burned-area-by-country.csv','burned_area_ha','country',c=.01).items()}
L1=[('q:haut','Point le plus haut','m',{i:{2026:v[1]} for i,v in HAUT.items()}),('q:altm','Altitude moyenne','m',{i:{2026:v} for i,v in ALT.items()}),('q:unesco','Sites du patrimoine mondial de l\'UNESCO','',{i:{2026:v[0]} for i,v in UN.items()}),('q:feu','Surface brûlée vue par satellite','km²',fe),('q:coups','Coups d\'État et tentatives depuis 1950','',{i:{2026:len(v)} for i,v in CC.items()})]
L2=[('q:asile','Premières demandes d\'asile','',AS),('q:natio','Personnes devenues citoyennes du pays','',eur('eu-citizenship-grants/data/citizenship-grants.csv','grants')),('q:logt','Prix réel des logements (2010 = 100)','',LO),('q:proprio','Habitants propriétaires de leur logement','%',eur('europe-home-ownership/data/home-ownership.csv','owner_percent')),('q:seul','Logements occupés par une personne seule','%',eur('europe-living-alone/data/living-alone.csv','living_alone_percent')),('q:teletr','Travailleurs qui travaillent d\'habitude à la maison','%',eur('europe-work-from-home/data/work-from-home.csv','usually_pct')),('q:marf','Âge moyen au premier mariage : femmes','ans',eur('europe-age-at-first-marriage/data/age-at-first-marriage.csv','women_age_first_marriage')),('q:marh','Âge moyen au premier mariage : hommes','ans',eur('europe-age-at-first-marriage/data/age-at-first-marriage.csv','men_age_first_marriage')),('q:bebe','Âge moyen des mères au premier enfant','ans',eur('europe-age-at-first-marriage/data/age-at-first-marriage.csv','women_age_first_birth')),('q:reth','Âge réel de départ du travail : hommes','ans',eur('effective-retirement-age/data/retirement-age-by-country.csv','exit_age_men')),('q:retf','Âge réel de départ du travail : femmes','ans',eur('effective-retirement-age/data/retirement-age-by-country.csv','exit_age_women')),('q:ecart','Écart de salaire horaire entre hommes et femmes','%',eur('europe-gender-pay-gap/data/gender-pay-gap.csv','gap_pct','area')),('q:ivg','Avortements légaux pour 1 000 femmes de 15 à 49 ans','',eur('europe-abortions/data/abortions.csv','abortions_per_1000_women_15_49')),('q:bio','Terres agricoles en bio','%',eur('europe-organic-farmland/data/organic-farmland.csv','organic_share_percent'))]
pk=lambda o:gzip.compress(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0)
def th(L):
    T=[];dat={};n=0
    for c,nom,u,H in L:
        H={i:d for i,d in H.items() if i in C and d};nb=sum(map(len,H.values()));n+=nb;T.append([c,nom,u,nb,len(H),min(min(d) for d in H.values()),max(max(d) for d in H.values())]);dat[c]={i:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] for i,d in H.items()}
    return T,gzip.compress(json.dumps(dat,separators=(',',':')).replace('null','').encode(),9,mtime=0),n
t1,b1,n1=th(L1);t2,b2,n2=th(L2);A,B=pk(T1),pk(T2)
def nbr(o):return sum(map(nbr,o.values())) if isinstance(o,dict) else sum(map(nbr,o)) if isinstance(o,(list,tuple)) else isinstance(o,(int,float))
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));J['th']=J['th'][:23]+[['Relief, feux, patrimoine',t1],['Vie quotidienne et logement',t2]]
nt=nbr(T1)+nbr(T2);o1,o2=J['d'].get('v31',0),J['d'].get('i23',0);J['d'].update({'v31':nt,'i23':n1+n2});J['d']['ind']+=n1+n2-o2;J['n']+=nt+n1+n2-o1-o2
fs=[['g-terre.dat',A],['g-etats.dat',B],['i23.dat',b1],['i24.dat',b2]];J['f']=[f for f in J['f'] if f[0] not in [a for a,_ in fs]]+[[a,len(b)] for a,b in fs]
for a,b in fs:open(OUT+a,'wb').write(b)
open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(nt,n1,n2,[len(b) for _,b in fs]);print(t1,t2,sep='\n');json.dump([T1,T2],open('/tmp/p31.json','w'),ensure_ascii=False)
