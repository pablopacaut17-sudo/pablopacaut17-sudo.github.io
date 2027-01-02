# Version 39 : ce qui va mieux, voitures électriques, causes de mort, régions d'Europe, prix des courses, trains, inventeurs, déchets, grande accélération, nuits de vacances
# -> g-europe.dat, g-mieux.dat, i29.dat (thème 29)
import csv,gzip,json,collections as co,os
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
F=lambda v,n=2:None if v in('',None) else round(float(v),n)
CCR=list(csv.DictReader(open('../../raw/country-codes.csv',encoding='utf-8')));I2={r['ISO3166-1-Alpha-2']:r['ISO3166-1-Alpha-3'] for r in CCR if r.get('ISO3166-1-Alpha-2')};I2.update({'EL':'GRC','UK':'GBR','XK':'XKX','NA':'NAM'})
NM={r['CLDR display name']:r['ISO3166-1-Alpha-3'] for r in CCR};NM.update({'Turkey':'TUR','Türkiye':'TUR','United Kingdom':'GBR','Czechia':'CZE','Russia':'RUS','Bosnia and Herzegovina':'BIH','North Macedonia':'MKD'})
nm=lambda n:NM.get(n)
# --- mieux
SM=[[int(r['year']),int(r['cases'])] for r in rd('smallpox-cases/data/world.csv')]
GW=[[int(r['year']),int(r['cases'])] for r in rd('guinea-worm/data/world.csv') if int(r['year'])>=1989]
NT=[[int(r['year']),F(r['people_millions'],0),F(r['share_pct'],1)] for r in rd('drinking-water-and-sanitation/data/no-toilet-people.csv') if r['place']=='World']
GC=co.OrderedDict()
for r in rd('genome-sequencing-costs/data/sequencing_costs.csv'):GC[int(r['Date'][:4])]=round(float(r['Cost per Genome']))
CP=[[int(r['year']),float(r['computer_price_index'])] for r in rd('computer-prices/data/computer-prices.csv') if r['computer_price_index']]
AC=co.defaultdict(list)
KA=['population','real-gdp','fdi','urban-population','primary-energy','fertilizer','large-dams','water-use','paper-production','transportation','telecommunications','international-tourism','co2','ch4','marine-fish','tropical-forest']
for r in rd('great-acceleration/data/observations.csv'):
    if r['region']=='world' and r['indicator_id'] in KA and int(float(r['year']))<=2013:AC[r['indicator_id']].append([int(float(r['year'])),float('%.4g'%float(r['value']))])
AC={k:[a for j,a in enumerate(v) if len(v)<80 or j%3==0 or a is v[-1]] for k,v in AC.items()}
S2=co.defaultdict(dict)
for r in rd('sulphur-dioxide-emissions-by-country/data/by-country.csv'):
    if r['iso3'] in('CHN','USA','IND','FRA','DEU') and int(r['year'])>=1950:S2[r['iso3']][int(r['year'])]=F(float(r['so2_kt'])/1000,2)
mieux={'sm':SM,'gw':GW,'nt':NT,'gc':list(map(list,GC.items())),'cp':CP,'ac':AC,'s2':{i:sorted(map(list,d.items())) for i,d in S2.items()}}
# --- europe
EV={};RP={}
for r in rd('eu-alternative-fuel-vehicles/data/alternative-fuel-fleet.csv'):
    if r['fuel']=='Battery electric':EV.setdefault('EU' if r['country']=='EU27' else nm(r['country']),{})[int(r['year'])]=int(r['vehicles'])
for r in rd('eu-alternative-fuel-vehicles/data/recharging-points.csv'):
    if r['total_points']:RP.setdefault('EU' if r['country']=='EU27' else nm(r['country']),{})[int(r['year'])]=int(r['total_points'])
print('ev',None in EV,[r['country'] for r in rd('eu-alternative-fuel-vehicles/data/recharging-points.csv') if r['country']!='EU27' and not nm(r['country'])][:5])
NE=co.defaultdict(dict)
for r in rd('norway-electric-cars/data/cars-by-fuel.csv'):NE[int(r['year'])][r['fuel']]=F(r['share_percent'],1)
carsn={i:None for i in C}
for r in rd('europe-cars-per-person/data/countries.csv'):
    if r['iso3'] in C and r['cars'] and int(r['year'])>=2023:carsn[r['iso3']]=int(r['cars'])
carsn={i:v for i,v in carsn.items() if v}
MC={};KM=['all_causes','heart_and_circulatory','cancer','breathing_and_lung','dementia_and_alzheimers','digestive','accidents_and_violence','unknown_or_unclear']
MH={}
for r in rd('europe-causes-of-death/data/main-causes.csv'):
    i='EU' if r['country_code'].startswith('EU') else I2.get(r['country_code'])
    if i and r['all_causes']:
        v=[F(r[k],0) for k in KM];MC[i]=[int(r['year'])]+v
        if i in('EU','FRA'):MH.setdefault(i,[]).append([int(r['year'])]+v)
RG=co.defaultdict(dict)
for r in rd('eu-regional-gdp/data/eu-regional-gdp.csv'):
    if r['level']=='nuts2' and r['gdp_per_person_pps_eu_pct'] and int(r['year'])>=2022:RG[r['geo']]=[r['name'],nm(r['country']),int(r['year']),int(float(r['gdp_per_person_eur'])),int(float(r['gdp_per_person_pps_eu_pct'])),None]
for r in rd('eu-regional-life-expectancy/data/eu-regional-life-expectancy.csv'):
    if r['level']=='nuts2' and r['geo'] in RG and r['life_expectancy'] and int(r['year'])>=2023:RG[r['geo']][5]=F(r['life_expectancy'],1)
RGL=[v for v in RG.values() if v[1] in C]
FD=['all_food','bread_and_bakery','pasta','fresh_meat','fresh_fish','whole_milk','cheese','eggs','butter','vegetable_oils','fruit_and_nuts','vegetables','potatoes','sugar','chocolate','coffee']
FP={};FS=co.defaultdict(list)
for r in rd('europe-food-prices/data/monthly.csv'):
    i='EU' if r['country_code'].startswith('EU') else I2.get(r['country_code'])
    if i:
        FP[i]=[r['month'][:7]]+[F(r[k],1) for k in FD]
        if i in('EU','FRA','DEU','ESP','ITA','BEL','POL'):FS[i].append([r['month'][:7],F(r['all_food'],1)])
TN=co.defaultdict(list)
for r in rd('europe-tourism-nights/data/monthly.csv'):
    i='EU' if r['country_code'].startswith('EU') else I2.get(r['country_code'])
    if i and '2025-01'<=r['month'][:7]<='2025-12' and r['all_nights']:TN[i].append([int(r['month'][5:7]),round(float(r['all_nights'])/1e6,2),round(float(r['foreign_guests'] or 0)/1e6,2)])
TN={i:v for i,v in TN.items() if len(v)==12}
europe={'ev':EV,'rp':RP,'ne':[[y,d.get('Electric'),d.get('Petrol'),d.get('Diesel')] for y,d in sorted(NE.items())],'cn':carsn,'mc':MC,'mh':MH,'rg':RGL,'fp':FP,'fs':FS,'tn':TN}
# --- indicateurs
def H(f,k,i='iso3',n=2,ok=lambda r:True,m=1):
    h={}
    for r in rd(f):
        c=r[i];c=c if len(c)==3 else I2.get(c)
        if (c in C or c=='WLD') and r[k] and ok(r):h.setdefault(c,{})[int(r['year'])]=round(float(r[k])*m,n)
    return h
pat=H('patent-applications-by-country/data/by-country.csv','resident_applications_per_million','country_code',1)
for r in rd('patent-applications-by-country/data/by-region.csv'):
    if r['region_code']=='WLD' and r['resident_applications_per_million']:pat.setdefault('WLD',{})[int(r['year'])]=F(r['resident_applications_per_million'],1)
sp=H('science-papers-by-country/data/by-country.csv','papers_per_million','country_code',1)
for r in rd('science-papers-by-country/data/by-region.csv'):
    if r['region_code']=='WLD' and r['papers_per_million']:sp.setdefault('WLD',{})[int(r['year'])]=F(r['papers_per_million'],1)
gh={}
for r in rd('github-developers-by-country/data/github-developers.csv'):
    c=I2.get(r['iso2'])
    if c in C:gh.setdefault(c,{})[int(r['quarter'][:4])]=int(r['developers'])
bed=H('europe-hospital-beds/data/curative-beds.csv','beds_per_1000',n=2)
L=[('q:brevhab','Brevets demandés chez soi, par million d\'habitants','',pat),('q:scihab','Articles scientifiques par million d\'habitants','',sp),('q:github','Comptes de développeurs sur GitHub','comptes',gh),
('q:train','Voyages en train par habitant (Europe)','km par an',H('europe-rail-travel/data/rail-travel.csv','km_per_resident','country_code',0)),
('q:ordure','Déchets ménagers par habitant (Europe)','kg par an',H('municipal-waste-europe/data/municipal-waste-europe.csv','generated_kg','geo',0,lambda r:len(r['geo'])==2)),
('q:recycl','Déchets ménagers recyclés (Europe)','%',H('municipal-waste-europe/data/municipal-waste-europe.csv','recycling_rate_pct','geo',1,lambda r:len(r['geo'])==2)),
('q:coeur','Morts par maladie du cœur (Europe)','pour 100 000 habitants',H('europe-causes-of-death/data/main-causes.csv','heart_and_circulatory','country_code',0,lambda r:len(r['country_code'])==2 and r['country_code']!='EU')),
('q:cancer','Morts par cancer (Europe)','pour 100 000 habitants',H('europe-causes-of-death/data/main-causes.csv','cancer','country_code',0,lambda r:len(r['country_code'])==2 and r['country_code']!='EU')),
('q:lits','Lits d\'hôpital pour malades et blessés (Europe)','pour 1 000 habitants',bed),
('q:soufre','Dioxyde de soufre rejeté dans l\'air','milliers de t',H('sulphur-dioxide-emissions-by-country/data/by-country.csv','so2_kt',n=1,ok=lambda r:int(r['year'])>=1900)),
('q:elecveh','Voitures électriques pour 1 000 habitants (Europe)','',{})]
pop=H('europe-rail-travel/data/rail-travel.csv','population','country_code',0)
for i,d in EV.items():
    if i in pop:
        p=pop[i][max(pop[i])];L[-1][3][i]={y:round(v/p*1000,1) for y,v in d.items()}
T=[];dat={};n=0
for c,nom,u,h in L:
    h={i:{y:v for y,v in d.items() if v is not None} for i,d in h.items()};h={i:d for i,d in h.items() if d};nb=sum(map(len,h.values()));n+=nb
    T.append([c,nom,u,nb,len([i for i in h if i in C]),min(min(d) for d in h.values()),max(max(d) for d in h.values())]);dat[c]={i:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] for i,d in h.items()};print(T[-1])
b9=gzip.compress(json.dumps(dat,separators=(',',':')).replace('null','').encode(),9,mtime=0)
Z=lambda o:gzip.compress(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0)
cnt=lambda o:sum(map(cnt,o.values())) if isinstance(o,dict) else sum(map(cnt,o)) if isinstance(o,(list,tuple)) else isinstance(o,(int,float))
fs=[['g-europe.dat',Z(europe)],['g-mieux.dat',Z(mieux)],['i29.dat',b9]]
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'))
for a,_ in fs:assert not os.path.exists(OUT+a) or 'v39' in J['d'],a
J['th']=J['th'][:29]+[['Sciences, trains, déchets, santé en Europe',T]];nt=cnt(europe)+cnt(mieux);old=J['d'].get('v39',0)+J['d'].get('i29',0);J['d']['ind']+=n-J['d'].get('i29',0);J['d'].update({'v39':nt,'i29':n});J['n']+=nt+n-old
J['f']=[f for f in J['f'] if f[0] not in dict(fs)]+[[a,len(x)] for a,x in fs]
for a,x in fs:open(OUT+a,'wb').write(x)
open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(nt,n,[(a,len(x)) for a,x in fs],J['n'])
for o in(mieux,europe):
    for q,v in o.items():print(q,len(v),str(v)[:260],'...',str(v)[-120:])
