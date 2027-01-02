# Version 41 : Airbnb, géants du numérique, chaînes de magasins, faillites, Europe (logement, études, vols, salaires réels), poisson, fruits, légumes
# -> g-villes.dat, i30.dat (thème 30), i31.dat (thème 31)
import csv,gzip,json,collections as co,os
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
CCR=list(csv.DictReader(open('../../raw/country-codes.csv',encoding='utf-8')));I2={r['ISO3166-1-Alpha-2']:r['ISO3166-1-Alpha-3'] for r in CCR if r.get('ISO3166-1-Alpha-2')};I2.update({'EL':'GRC','UK':'GBR','XK':'XKX','NA':'NAM'})
I3N={r['ISO3166-1-numeric'].zfill(3):r['ISO3166-1-Alpha-3'] for r in CCR if r.get('ISO3166-1-numeric')};I3N.update({'001':'WLD','158':'TWN'})
NM={r['CLDR display name']:r['ISO3166-1-Alpha-3'] for r in CCR};NM.update({'Turkey':'TUR','United Kingdom':'GBR','United States':'USA','Czechia':'CZE','Hong Kong':'HKG','Czech Republic':'CZE','The Netherlands':'NLD','China':'CHN','Taiwan':'TWN'})
def H(f,k,i='country_code',n=2,ok=lambda r:True):
    h={}
    for r in rd(f):
        c=r[i];c=c if len(c)==3 and c.isalpha() else I2.get(c) or I3N.get(c)
        if (c in C or c=='WLD') and r[k] and ok(r):h.setdefault(c,{})[int(r['year'])]=round(float(r[k]),n)
    return h
def Q(f,k,n=2,mode='moy'): # trimestres -> moyenne des années complètes
    a=co.defaultdict(lambda:co.defaultdict(list))
    for r in rd(f):
        c=I2.get(r['country_code'])
        if c in C and r[k]:a[c][int(r['quarter'][:4])].append(float(r[k]))
    return {c:{y:round(sum(v)/4,n) for y,v in d.items() if len(v)==4} for c,d in a.items()}
emp=rd('europe-overqualified-graduates/data/overqualification-rate.csv');print({r['age_group'] for r in emp},{r['sex'] for r in emp})
L=[('q:quitte','Âge moyen du départ de chez ses parents (Europe)','ans',H('age-leaving-parental-home/data/age-leaving-parental-home.csv','average_age','geo',1)),
('q:premier','Âge des mères à leur premier enfant (Europe)','ans',H('mothers-age-first-birth/data/mothers-age-first-birth.csv','mean_age','geo_code',1)),
('q:horsmar','Naissances hors mariage (Europe)','%',H('europe-births-outside-marriage/data/births-outside-marriage.csv','share_percent','iso3',1)),
('q:quitecol','Jeunes qui ont quitté l\'école tôt (Europe)','%',H('early-school-leavers/data/early-school-leavers.csv','early_leavers','geo',1,lambda r:r['aggregate']=='false')),
('q:surdip','Diplômés trop qualifiés pour leur travail (Europe)','%',H('europe-overqualified-graduates/data/overqualification-rate.csv','overqualification_rate_pct','country_code',1,lambda r:r['age_group']=='20-64' and r['sex'] in('all','total','both'))),
('q:salreel','Salaires sans la hausse des prix, 2020 = 100 (Europe)','',Q('europe-wages/data/quarterly.csv','real_wage_index',1)),
('q:postes','Emplois sans candidat trouvé (Europe)','%',Q('europe-job-vacancies/data/quarterly.csv','vacancy_rate',1)),
('q:iaent','Entreprises qui utilisent l\'intelligence artificielle (Europe)','%',H('europe-business-ai-use/data/business-ai-use.csv','percent_using_ai','iso3',1)),
('q:loyercher','Habitants écrasés par le coût du logement (Europe)','%',H('housing-cost-overburden/data/housing-cost-overburden.csv','overburden_rate','geo',1)),
('q:cambri','Cambriolages de logements (Europe)','pour 100 000 habitants',H('europe-burglary-rates/data/rates.csv','home_burglary_rate','iso3',1)),
('q:volfor','Vols avec violence (Europe)','pour 100 000 habitants',H('europe-robbery-rates/data/robberies.csv','robberies_per_100000','country_code',1)),
('q:autor','Longueur d\'autoroutes (Europe)','km',H('europe-motorways/data/motorways.csv','motorway_km','country_code',0)),
('q:renouv','Énergie renouvelable dans toute l\'énergie consommée (Europe)','%',H('eu-renewable-energy-share/data/renewable-share.csv','renewable_share_pct','code',1)),
('q:immi','Arrivées de l\'étranger dans l\'année (Europe)','pour 1 000 habitants',H('europe-immigration/data/countries.csv','immigration_per_1000','iso3',1)),
('q:emig','Départs vers l\'étranger dans l\'année (Europe)','pour 1 000 habitants',H('europe-immigration/data/countries.csv','emigration_per_1000','iso3',1))]
new=lambda r:r['series']=='2010 onwards'
FI='fish-consumption-by-country/data/fish-per-person.csv';FV='fruit-and-vegetable-consumption/data/fruit-and-vegetables-per-person.csv'
L2=[('q:poisson','Poisson et fruits de mer disponibles par personne','kg par an',H(FI,'all_fish_kg','area_code',1,new)),('q:legume','Légumes disponibles par personne','kg par an',H(FV,'all_vegetables_kg','area_code',1,new)),('q:fruit','Fruits disponibles par personne','kg par an',H(FV,'all_fruit_kg','area_code',1,new)),('q:tomate','Tomates disponibles par personne','kg par an',H(FV,'tomatoes_kg','area_code',1,new)),('q:bananep','Bananes disponibles par personne','kg par an',H(FV,'bananas_kg','area_code',1,new))]
def T(L):
    T=[];dat={};n=0
    for c,nom,u,h in L:
        h={i:d for i,d in h.items() if d};nb=sum(map(len,h.values()));n+=nb
        T.append([c,nom,u,nb,len([i for i in h if i in C]),min(min(d) for d in h.values()),max(max(d) for d in h.values())]);dat[c]={i:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] for i,d in h.items()};print(T[-1],{i:list(d.items())[-1] for i,d in h.items() if i in('FRA','CHE','WLD')})
    return T,n,gzip.compress(json.dumps(dat,separators=(',',':')).replace('null','').encode(),9,mtime=0)
T0,n0,b0=T(L);T1,n1,b1=T(L2)
# villes Airbnb : ville, pays, annonces, hôtes, % logements entiers, % hôtes à plusieurs annonces, % libres plus de 90 jours
A=[[r['city'],NM.get(r['country'],r['country']),int(r['listings']),int(r['hosts']),float(r['entire_home_percent']),float(r['multi_listing_host_percent']),float(r['available_over_90_days_percent'])] for r in rd('airbnb-listings-by-city/data/cities.csv')]
print([a[1] for a in A if a[1] not in C],sum(a[2] for a in A));A.sort(key=lambda a:-a[2])
QP=sorted([[r['neighbourhood'],int(r['listings'])] for r in rd('airbnb-listings-by-city/data/neighbourhoods.csv') if r['city']=='Paris'],key=lambda a:-a[1])
M=co.defaultdict(list)
for r in rd('company-operating-metrics/data/company-operating-metrics.csv'):M[r['series_id']].append([r['period_end'][:7],float(r['value'])])
M={k:sorted(v) for k,v in M.items()}
G=co.defaultdict(dict);GT=co.defaultdict(dict)
for r in rd('bigtech-revenue-segments/data/revenue-annual.csv'):
    if r['kind']=='total':GT[r['company']][int(r['fiscal_year'])]=int(float(r['value']))
    elif r['is_aggregate']=='false' or (r['company'],r['series'])==('Apple','Services'):G[r['company']].setdefault(r['kind'],{}).setdefault(int(r['fiscal_year']),{})[r['series']]=int(float(r['value']))
G={c:{'an':max(GT[c]),'t':sorted(map(list,GT[c].items())),**{k:sorted(map(list,d[max(d)].items()),key=lambda a:-a[1]) for k,d in v.items()}} for c,v in G.items()}
IP=[[int(r['fiscal_year']),float(r['iphone_net_sales'])/1000,float(r['iphone_share_pct']),float(r['iphone_units_sold'] or 0)/1000] for r in rd('apple-iphone-sales/data/iphone-share-of-apple-annual.csv')]
FL=[[r['quarter'],float(r['bankruptcies_index'])] for r in rd('europe-business-bankruptcies/data/european-union.csv') if r['area'].startswith('European Union') and r['bankruptcies_index']]
FN=co.defaultdict(dict)
for r in rd('europe-business-bankruptcies/data/annual-numbers.csv'):
    if r['bankruptcies']:FN[r['iso3']][int(r['year'])]=int(r['bankruptcies'])
villes={'a':A,'qp':QP,'m':M,'g':G,'ip':IP,'fl':FL,'fn':{i:sorted(map(list,d.items())) for i,d in FN.items() if i in C}}
for k,v in villes.items():print(k,str(v)[:500])
Z=lambda o:gzip.compress(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0)
cnt=lambda o:sum(map(cnt,o.values())) if isinstance(o,dict) else sum(map(cnt,o)) if isinstance(o,(list,tuple)) else isinstance(o,(int,float))
fs=[['g-villes.dat',Z(villes)],['i30.dat',b0],['i31.dat',b1]]
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'))
for a,_ in fs:assert not os.path.exists(OUT+a) or 'v41' in J['d'],a
J['th']=J['th'][:30]+[['Logement, études, emploi, vols en Europe',T0],['Poisson, fruits et légumes',T1]];n=n0+n1;nt=cnt(villes);old=J['d'].get('v41',0)+J['d'].get('i30',0)+J['d'].get('i31',0);J['d']['ind']+=n-J['d'].get('i30',0)-J['d'].get('i31',0);J['d'].update({'v41':nt,'i30':n0,'i31':n1});J['n']+=nt+n-old
J['f']=[f for f in J['f'] if f[0] not in dict(fs)]+[[a,len(x)] for a,x in fs]
for a,x in fs:open(OUT+a,'wb').write(x)
open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(nt,n,[(a,len(x)) for a,x in fs],J['n'])
