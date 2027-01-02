# Version 37 : pêche, océans, assiette, prix de la nourriture, café et cacao, carburants, incertitude, déficit américain, essais nucléaires, débris, routes
# -> g-mers.dat, g-table.dat, g-suivi.dat, i26.dat (thème 26)
import csv,gzip,json,collections as co
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
F=lambda v,n=2:None if v in('',None) else round(float(v),n)
M49={r['ISO3166-1-numeric'].zfill(3):r['ISO3166-1-Alpha-3'] for r in csv.DictReader(open('../../raw/country-codes.csv',encoding='utf-8')) if r.get('ISO3166-1-numeric')}
# pêche : tonnes, animaux aquatiques
W=[[int(r['year']),round(float(r['capture'])),round(float(r['aquaculture'])),round(float(r['algae_capture'])+float(r['algae_aquaculture']))] for r in rd('fish-production/data/fish-production-world.csv')]
P=co.defaultdict(dict)
for r in rd('fish-production/data/fish-production-by-country.csv'):
    if r['country_code'] in C:P[r['country_code']][int(r['year'])]=[round(float(r['capture'] or 0)),round(float(r['aquaculture'] or 0))]
OH=[[int(r['year']),F(r['heat_content_anomaly'],1)] for r in rd('ocean-heat-content/data/ocean-heat-content-annual.csv') if r['region']=='World Ocean' and r['depth']=='0-700 m']
OB=[[int(r['year']),F(r['heat_content_anomaly'],1)] for r in rd('ocean-heat-content/data/ocean-heat-content-annual.csv') if r['region']=='World Ocean' and r['depth']=='0-2000 m']
SL=rd('sea-level-rise/data/'+__import__('os').listdir(D+'sea-level-rise/data')[0]);print('mer',__import__('os').listdir(D+'sea-level-rise/data'),SL[0],SL[-1])
mers={'w':W,'p':{i:{str(y):v[y] for y in sorted(v) if y in(1950,1960,1970,1980,1990,2000,2010,2015,2020,2024)} for i,v in P.items()},'oh':OH,'ob':OB}
# assiette
G=['cereals','starchy_roots','sugar_and_sweeteners','pulses','tree_nuts','oilcrops','vegetable_oils','vegetables','fruits','alcoholic_drinks','meat','animal_fats','eggs','milk','fish_and_seafood']
def garde(r):y=int(r['year']);return r['series']==('historic' if y<2010 else 'current')
cal=co.defaultdict(dict);prot=co.defaultdict(dict);ani=co.defaultdict(dict);gr={}
for r in rd('calorie-supply-by-country/data/calories-by-food-group.csv'):
    i=r['iso3'] or('WLD' if r['area']=='World' else '')
    if (i in C or i=='WLD') and garde(r):
        y=int(r['year'])
        if r['total']:cal[i][y]=round(float(r['total']));ani[i][y]=F(float(r['animal_total'] or 0)/float(r['total'])*100,1)
        if y in(1961,2024) or (i=='WLD' and y%10==0):gr.setdefault(i,{})[str(y)]=[round(float(r[g] or 0)) for g in G]+[round(float(r['total'] or 0))]
for r in rd('calorie-supply-by-country/data/food-supply.csv'):
    i=r['iso3'] or('WLD' if r['area']=='World' else '')
    if (i in C or i=='WLD') and garde(r) and r['protein_g']:prot[i][int(r['year'])]=F(r['protein_g'],1)
V={k:co.defaultdict(dict) for k in('all','beef','pork','poultry')}
for r in rd('meat-consumption-by-country/data/meat-per-person.csv'):
    i='WLD' if r['area']=='World' else M49.get(r['area_code'],'') if r['area_type']=='country' else '';y=int(r['year'])


    if (i in C or i=='WLD') and (r['series'].startswith('2010'))==(y>=2010):
        for k,c in(('all','all_meat_kg'),('beef','beef_kg'),('pork','pork_kg'),('poultry','poultry_kg')):
            if r[c]:V[k][i][y]=F(r[c],1)
FP=[[r['date'][:7]]+[F(r[k],1) for k in('food_price_index','meat','dairy','cereals','oils','sugar')] for r in rd('food-price-index/data/monthly.csv')]
FA=[[int(r['year']),F(r['nominal'],1),F(r['real'],1)] for r in rd('food-price-index/data/annual.csv')]
CC={}
for k,f in(('cafe','coffee-production'),('cacao','cocoa-production')):
    d=co.defaultdict(dict)
    for r in rd(f+'/data/countries.csv'):
        if r['iso3'] in C and r['production_tonnes'] and r.get('doubtful')!='true':d[r['iso3']][int(r['year'])]=round(float(r['production_tonnes']))
    w={int(r['year']):[round(float(r['production_tonnes'])),round(float(r['yield_kg_per_ha'] or 0))] for r in rd(f+'/data/regions.csv') if r['region']=='World'}
    CC[k]={'w':[[y]+w[y] for y in sorted(w)],'p':{i:[[y,v[y]] for y in sorted(v)] for i,v in d.items() if max(v.values())>20000}}
table={'g':G,'a':gr,'fp':FP,'fa':FA,**CC}
# suivi : carburants (moyenne du mois), incertitude, déficit, essais, horloge, débris, routes
E2={'EL':'GRC','UK':'GBR'};I2={r['ISO3166-1-Alpha-2']:r['ISO3166-1-Alpha-3'] for r in csv.DictReader(open('../../raw/country-codes.csv',encoding='utf-8')) if r.get('ISO3166-1-Alpha-2')}
fu=co.defaultdict(lambda:co.defaultdict(list));la={}
for r in rd('eu-fuel-prices/data/fuel-prices.csv'):
    c=r['country_code'];i=c if c in('EU','EA') else E2.get(c) or I2.get(c)
    v=[F(r[k],3) for k in('petrol_with_tax','petrol_without_tax','diesel_with_tax','diesel_without_tax')]
    if i and any(x is not None for x in v):
        fu[i][r['date'][:7]].append(v)
        if v[0] is not None and v[2] is not None:la[i]=[r['date'],*v]
mo=sorted({m for d in fu.values() for m in d});moy=lambda l:round(sum(l)/len(l),3) if l else None
carb={'m0':mo[0],'m':{i:[[moy([v[k] for v in d.get(m,[]) if v[k] is not None]) for m in mo] for k in range(4)] for i,d in fu.items() if i in('EU','FRA','DEU','ESP','ITA','BEL','POL','NLD','GRC','PRT','LUX')},'l':la}
yr=lambda k:{i:{int(y):moy([v[k] for m,l in d.items() if m[:4]==y for v in l if v[k] is not None]) for y in sorted({m[:4] for m in d})} for i,d in fu.items() if i in C}
EP=[[r['month'][:7],round(float(r['index_current_prices']))] for r in rd('economic-policy-uncertainty/data/global.csv')]
ER=[[r['country_code'],r['record_month'][:7],round(float(r['record_index'])),round(float(r['average_index'])),r['last_month'][:7],round(float(r['last_index']))] for r in rd('economic-policy-uncertainty/data/country-records.csv')]
TD=[[r['month'][:7]]+[round(float(r[k])/1000,1) for k in('balance_musd','goods_balance_musd','services_balance_musd')] for r in rd('us-trade-deficit/data/monthly.csv')]
NT=co.defaultdict(dict)
for r in rd('nuclear-tests/data/nuclear-tests-by-year.csv'):NT[int(r['year'])][r['country']]=int(r['tests'])
NY={r['country']:0 for r in rd('nuclear-tests/data/nuclear-tests-by-type.csv')};NP={k:[0,0] for k in NY}
for r in rd('nuclear-tests/data/nuclear-tests-by-type.csv'):NP[r['country']][r['test_type']!='atmospheric']=int(r['tests'])
HZ=[[int(r['year']),int(r['seconds_to_midnight'])] for r in rd('doomsday-clock/data/doomsday-clock.csv')]
SJ=rd('space-junk/data/history.csv')[-1];SC=[[r['country'],int(r['objects']),int(r['fragments']),int(r['dead_satellites']),int(r['rocket_stages'])] for r in rd('space-junk/data/countries.csv')][:12]
SB=[[r['broke_up'],r['country'],r['launch_date'][:4],int(r['fragments'])] for r in rd('space-junk/data/breakups.csv')][:8]
al=co.Counter()
for r in rd('space-junk/data/objects.csv'):
    if r['lowest_km']:h=float(r['lowest_km']);al[0 if h<500 else 1 if h<1000 else 2 if h<2000 else 3 if h<30000 else 4]+=1
ra=rd('road-traffic-deaths/data/road-deaths-aggregates.csv');RW=[[int(r['year']),F(r['deaths_per_100k'],1),F(r['deaths_per_100k_men'],1),F(r['deaths_per_100k_women'],1)] for r in ra if r['code']=='GLOBAL']
RD={r['iso3']:int(r['deaths']) for r in rd('road-traffic-deaths/data/road-deaths-2021.csv') if r['iso3'] in C}
suivi={'ca':carb,'ep':EP,'er':ER,'td':TD,'nt':[[y,NT[y]] for y in sorted(NT)],'np':NP,'hz':HZ,'sj':SJ,'sc':SC,'sb':SB,'al':[al[k] for k in range(5)],'rw':RW,'rd':RD}
road=co.defaultdict(dict)
for r in rd('road-traffic-deaths/data/road-deaths-by-country.csv'):
    if r['iso3'] in C:road[r['iso3']][int(r['year'])]=F(r['deaths_per_100k'],1)
for r in RW:road['WLD'][r[0]]=r[1]
L=[('q:cal','Calories disponibles par personne et par jour','kcal',cal),('q:prot','Protéines disponibles par personne et par jour','g',prot),('q:anim','Part des calories qui vient des animaux','%',ani),
('q:viande','Viande disponible par personne','kg par an',V['all']),('q:boeuf','Bœuf disponible par personne','kg par an',V['beef']),('q:porc','Porc disponible par personne','kg par an',V['pork']),('q:volaille','Volaille disponible par personne','kg par an',V['poultry']),
('q:essence','Prix de l\'essence, taxes comprises','€ le litre',yr(0)),('q:essencht','Prix de l\'essence, sans les taxes','€ le litre',yr(1)),('q:gazole','Prix du gazole, taxes comprises','€ le litre',yr(2)),('q:gazoleht','Prix du gazole, sans les taxes','€ le litre',yr(3)),
('q:route','Morts sur la route, estimation de l\'OMS','pour 100 000 habitants',road)]
T=[];dat={};n=0
for c,nom,u,h in L:
    h={i:{y:v for y,v in d.items() if v is not None} for i,d in h.items()};h={i:d for i,d in h.items() if d}
    nb=sum(map(len,h.values()));n+=nb;T.append([c,nom,u,nb,len([i for i in h if i in C]),min(min(d) for d in h.values()),max(max(d) for d in h.values())]);dat[c]={i:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] for i,d in h.items()}
Z=lambda o:gzip.compress(json.dumps(o,separators=(',',':')).replace('null','null').encode(),9,mtime=0)
cnt=lambda o:sum(map(cnt,o.values())) if isinstance(o,dict) else sum(map(cnt,o)) if isinstance(o,(list,tuple)) else isinstance(o,(int,float))
fs=[['g-mers.dat',Z(mers)],['g-table.dat',Z(table)],['g-suivi.dat',Z(suivi)],['i26.dat',gzip.compress(json.dumps(dat,separators=(',',':')).replace('null','').encode(),9,mtime=0)]]
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));import os
for a,_ in fs:assert not os.path.exists(OUT+a) or 'v37' in J['d'],a
J['th']=J['th'][:26]+[['Assiette, carburants et routes',T]];nt=cnt(mers)+cnt(table)+cnt(suivi);o2=J['d'].get('i26',0);J['d'].update({'v37':nt,'i26':n});J['d']['ind']+=n-o2;J['n']=J['n']+nt+n-(J.get('_',0))
J['_']=nt+n
J['f']=[f for f in J['f'] if f[0] not in dict(fs)]+[[a,len(x)] for a,x in fs]
for a,x in fs:open(OUT+a,'wb').write(x)
open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(nt,n,[(a,len(x)) for a,x in fs]);[print(t) for t in T]
print(W[-1],len(P),OH[0],OH[-1],OB[-1],gr['WLD'].keys(),gr['FRA'],FP[-1],FA[-1],CC['cafe']['w'][-1],carb['l']['FRA'],carb['l']['EU'],EP[-1],max(EP,key=lambda a:a[1]),TD[-1],NP,SJ,al,SC[:4],SB[:3],RW[-1],mo[-1])
