# Données ajoutées en version 13 -> app/chiffres2/ (i16 à i20, g-*.dat) et grand.js
import csv,json,gzip,os,re,collections,math,sys,datetime
csv.field_size_limit(10**8)
D='../../raw/ds/';M='../../raw/mig/';OUT='../../app/chiffres2/';C=set(json.load(open('../pays.json'))['C'])
def rd(f):return csv.DictReader(open(f,encoding='utf-8-sig'))
def s4(v):
    v=float(v)
    if v==0:return 0
    r=float('%.4g'%v);return int(r) if r==int(r) else r
def w(n,o):
    b=gzip.compress(json.dumps(o,separators=(',',':'),ensure_ascii=False,allow_nan=False).replace('null','').encode(),9,mtime=0);open(OUT+n,'wb').write(b);print(n,len(b)//1024,'Ko')
def ser(d):
    a,b=min(d),max(d);return [a]+[d.get(y) for y in range(a,b+1)]
TOT={}
# ---------- indicateurs
TH=[('Développement humain et modes de vie',[]),('Travail, impôts et dettes',[]),('Élevage et grandes cultures',[]),('Production par secteur',[]),('Tourisme, espace et paix',[])];DA=[{} for _ in TH]
def add(t,code,nom,u,X):
    X={i:d for i,d in X.items() if (i in C or i=='WLD') and d}
    nb=sum(len(d) for d in X.values());TH[t][1].append([code,nom,u,nb,len([i for i in X if i!='WLD']),min(min(d) for d in X.values()),max(max(d) for d in X.values())]);DA[t][code]={i:ser(d) for i,d in X.items()}
def tab(f,ck,val,yk='year',filt=None,mp=None,mx=None):
    X={}
    for r in rd(D+f):
        if filt and not filt(r):continue
        v=r[val]
        if v in('',None):continue
        y=int(r[yk][:4])
        if mx and y>mx:continue
        i=mp.get(r[ck],r[ck]) if mp else r[ck];X.setdefault(i,{})[y]=s4(v)
    return X
H={'ZZK.WORLD':'WLD'}
for k,n,u in [('hdi','Indice de développement humain (IDH)','indice sur 1'),('mean_years_schooling','Années d\'école des adultes','ans'),('expected_years_schooling','Années d\'école attendues pour un enfant','ans'),('gni_per_capita','Revenu national par habitant (calcul de l\'IDH)','$ PPA 2021'),('ihdi','IDH ajusté aux inégalités','indice sur 1'),('gii','Inégalités entre femmes et hommes','indice, 0 = égalité'),('gdi','IDH des femmes comparé à celui des hommes','1 = égalité'),('phdi','IDH ajusté à la pression sur la planète','indice sur 1')]:add(0,'h:'+k,n,u,tab('human-development-index/data/hdi.csv','iso3','value',filt=lambda r:r['indicator']==k,mp=H))
for k,n,u in [('obesity_pct_both','Adultes obèses','%'),('obesity_pct_women','Femmes obèses','%'),('obesity_pct_men','Hommes obèses','%'),('tobacco_pct_both','Adultes qui consomment du tabac','%'),('alcohol_litres_per_capita','Alcool consommé par adulte','litres d\'alcool pur')]:add(0,'w:'+k.split('_pct')[0]+('_f' if 'women' in k else '_h' if k.endswith('_men') else ''),n,u,tab('obesity-tobacco-alcohol-by-country/data/risk-factors-by-country.csv','iso3',k,filt=lambda r:not(k.startswith('tob') and r['tobacco_projected']=='true')))
f='hours-worked-by-country/data/hours-worked.csv';add(1,'o:hours','Heures travaillées par personne et par an','heures',tab(f,'country_code','hours_per_worker'))
f='oecd-minimum-wages/data/minimum-wages.csv';add(1,'o:smic','Salaire minimum par an, prix comparables','$ PPA',tab(f,'country_code','annual_usd_ppp'));add(1,'o:smicmed','Salaire minimum par rapport au salaire médian','%',tab(f,'country_code','pct_of_median_wage'))
f='trade-union-density/data/union-density.csv';add(1,'o:syndicat','Salariés syndiqués','%',tab(f,'country_code','union_density'));add(1,'o:convention','Salariés couverts par une convention collective','%',tab(f,'country_code','bargaining_coverage'))
IL={r['ISO3166-1-Alpha-3']:r for r in rd('../../raw/country-codes.csv')}
f='informal-employment/data/informal-employment.csv';ya=datetime.date.today().year
for k,n in [('informal_share','Travailleurs sans emploi déclaré'),('informal_share_women','Travailleuses sans emploi déclaré'),('informal_share_men','Hommes sans emploi déclaré')]:add(1,'i:'+k,n,'%',tab(f,'area_code',k,filt=lambda r:r['area_type']=='country',mx=2026))
add(1,'o:is','Impôt sur les bénéfices des entreprises, taux affiché','%',tab('corporate-tax-rates/data/rates.csv','iso3','combined_rate_pct'))
f='social-spending-by-country/data/social-spending-by-country.csv';add(1,'o:social','Dépenses sociales publiques','% du PIB',tab(f,'country_code','total_public'))
f='global-debt/data/debt-by-country.csv';G0=next(rd(D+f)).keys()
for k,n in [('general_government_debt','Dette publique'),('household_debt','Dette des ménages'),('nonfinancial_corporate_debt','Dette des entreprises')]:add(1,'d:'+k.split('_')[0],n+' (FMI)','% du PIB',tab(f,'iso3',k))
add(1,'g:or','Or détenu par la banque centrale','t',tab('gold-reserves-by-country/data/gold-reserves.csv','code','tonnes'))
f='oda-by-donor/data/oda-by-donor.csv';add(1,'o:apd','Aide au développement versée','$',{i:{y:s4(v*1e6) for y,v in d.items()} for i,d in tab(f,'donor_code','oda_usd_m').items()});add(1,'o:apdpct','Aide versée par rapport au revenu national','%',tab(f,'donor_code','oda_pct_gni'))
bis={};i2={r['ISO3166-1-Alpha-2']:r['ISO3166-1-Alpha-3'] for r in IL.values()}
for r in rd(D+'central-bank-policy-rates/data/monthly.csv'):
    i=i2.get(r['country_code'])
    if i and r['rate'] and int(r['date'][:4])>=1960:bis.setdefault(i,{})[int(r['date'][:4])]=s4(r['rate'])
add(1,'b:taux','Taux directeur de la banque centrale, fin d\'année','%',bis)
LV={}
for r in rd(D+'livestock-numbers/data/livestock.csv'):
    if r['iso3'] in C and r['head']:LV.setdefault(r['species'],{}).setdefault(r['iso3'],{})[int(r['year'])]=s4(r['head'])
LW=list(rd(D+'livestock-numbers/data/world.csv'))
for k,n,c in [('Cattle','Bovins','cattle'),('Pigs','Porcs','pigs'),('Chickens','Poulets','chickens'),('Sheep','Moutons','sheep'),('Goats','Chèvres','goats'),('Buffaloes','Buffles','buffaloes'),('Ducks','Canards','ducks'),('Camels','Chameaux et dromadaires','camels'),('Horses','Chevaux','horses'),('Turkeys','Dindes','turkeys')]:
    LV[k]['WLD']={int(r['year']):s4(r[c]) for r in LW if r[c]};add(2,'f:'+c,n+' élevés','',LV[k])
CY={}
for fn,g in(('countries','iso3'),('world',None)):
    for r in rd(D+f'crop-yields/data/{fn}.csv'):
        i=r[g] if g else 'WLD'
        for a,b in(('y','yield_t_per_ha'),('p','production_t')):
            if r[b]:CY.setdefault((r['crop'],a),{}).setdefault(i,{})[int(r['year'])]=s4(r[b])
for k,n in [('Wheat','Blé'),('Rice','Riz'),('Maize','Maïs'),('Soybeans','Soja'),('Potatoes','Pommes de terre'),('Cassava','Manioc'),('Barley','Orge')]:
    add(2,'f:p_'+k.lower(),n+' récolté'+('s' if k=='Potatoes' else ''),'t',CY[k,'p']);add(2,'f:y_'+k.lower(),n+' : rendement','t par ha',CY[k,'y'])
add(2,'f:pest','Pesticides par hectare','kg par ha',tab('pesticide-use-by-country/data/countries.csv','iso3','kg_per_hectare'));add(2,'f:pestt','Pesticides utilisés','t',tab('pesticide-use-by-country/data/countries.csv','iso3','total_tonnes'))
t='tree-cover-loss/data/by-country.csv';tl=tab(t,'iso3','loss_ha');tp=tab(t,'iso3','primary_forest_loss_ha')
for r in rd(D+'tree-cover-loss/data/global.csv'):tl.setdefault('WLD',{})[int(r['year'])]=s4(r['loss_ha']);tp.setdefault('WLD',{})[int(r['year'])]=s4(r['primary_forest_loss_ha'] or 0)
add(2,'t:perte','Arbres perdus dans l\'année (vue satellite)','ha',tl);add(2,'t:primaire','Forêt primaire tropicale perdue dans l\'année','ha',tp)
m49={r['M49'].lstrip('0'):i for i,r in IL.items() if r.get('M49')};m49['158']='TWN';m49['412']='XKX' if 'XKX' in C else 'XKX'
IU={}
nm={'agriculture':'Agriculture','manufacturing':'Industrie manufacturière','mining_manufacturing_utilities':'Mines, usines et énergie','construction':'Construction','trade_restaurants_hotels':'Commerce, hôtels et restaurants','transport_storage_communication':'Transport et télécoms','other_activities':'Autres services'}
inc=set()
for r in rd(D+'gdp-by-industry/data/gdp-by-industry.csv'):
    if r['area_type']=='country':i=m49.get(r['area_code'].lstrip('0'))
    elif r['area'].strip().lower()=='world':i='WLD'
    else:continue
    if not i:inc.add(r['area']);continue
    for a,b in(('v','value_usd'),('s','share_of_value_added_pct')):
        if r[b]:IU.setdefault((r['activity'],a),{}).setdefault(i,{})[int(r['year'])]=s4(r[b])
print('ONU secteurs sans code:',inc)
for k,n in nm.items():add(3,'u:v_'+k.split('_')[0],n+' : richesse produite','$',IU[k,'v']);add(3,'u:s_'+k.split('_')[0],n+' : part de la production','%',IU[k,'s'])
T={}
for r in rd(D+'tourist-arrivals/data/arrivals.csv'):
    if r['arrivals'] and r['code'] in C:T.setdefault(r['code'],{}).setdefault((r['visitor_type'],r['source']),{})[int(r['year'])]=s4(r['arrivals'])
tv={}
for i,o in T.items():
    for k in(('overnight','demand'),('overnight','supply')):
        if k in o:tv[i]=o[k];break
add(4,'o:touristes','Touristes étrangers, au moins une nuit','',tv)
nu=tab('nuclear-warheads/data/stockpiles-by-country.csv','iso3','warheads');nu={i:d for i,d in nu.items() if max(d.values())>0};nu['WLD']={int(r['year']):s4(r['stockpiles_sum']) for r in rd(D+'nuclear-warheads/data/world-total.csv') if r['stockpiles_sum']};add(4,'n:tetes','Têtes nucléaires (estimation)','',nu)
pk={}
for r in rd(D+'un-peacekeepers/data/by-country.csv'):
    y,m=r['month'].split('-')[:2]
    if r['iso3'] in C and r['total'] and (m=='12' or r['month'][:7]=='2026-10'):pk.setdefault(r['iso3'],{})[int(y)]=int(float(r['total']))
add(4,'k:casques','Casques bleus fournis à l\'ONU, fin d\'année','',pk)
sc={'AU':'AUS','BR':'BRA','CN':'CHN','F':'FRA','IL':'ISR','IN':'IND','IR':'IRN','J':'JPN','KP':'PRK','KR':'KOR','NZ':'NZL','RU':'RUS','UK':'GBR','US':'USA','D':'DEU'};ol={}
for r in rd(D+'orbital-launches/data/orbital-launches-by-state.csv'):
    i=sc.get(r['state_code'])
    if i:ol.setdefault(i,{})[int(r['year'])]=int(r['attempts'])
ol['WLD']={int(r['year']):int(r['attempts']) for r in rd(D+'orbital-launches/data/orbital-launches-by-year.csv')};add(4,'x:fusees','Lancements vers l\'espace','',ol)
for k,(t,_) in enumerate(TH):w(f'i{16+k}.dat',DA[k])
ni=sum(i[3] for _,l in TH for i in l);print('indicateurs',sum(len(l) for _,l in TH),ni)
# ---------- migrants (ONU 2024)
YS=[1990,1995,2000,2005,2010,2015,2020,2024];B=M+'international-migrant-stock/data/';F={};nn=0
m49['2003']='XX'
for r in rd(B+'destination-origin.csv'):
    if r['destination_is_aggregate']=='true' or r['origin_is_aggregate']=='true' or not r['migrants']:continue
    d=m49.get(r['destination_code']);o=m49.get(r['origin_code']) or 'XX';v=int(float(r['migrants']))
    if not d:inc.add(r['destination']);continue
    if v:
        q=F.setdefault(d,{}).setdefault(o,[None]*8);j=YS.index(int(r['year']));q[j]=(q[j] or 0)+v;nn+=1
Td={};To={};bas={}
for r in rd(B+'by-destination.csv'):
    i='WLD' if r['location_code']=='900' else None if r['is_aggregate']=='true' else m49.get(r['location_code'])
    if i and r['migrants']:Td.setdefault(i,[[None]*8,[None]*8]);j=YS.index(int(r['year']));Td[i][0][j]=int(float(r['migrants']));Td[i][1][j]=round(float(r['migrants_pct_population']),1) if r['migrants_pct_population'] else None;bas[i]=r['estimate_basis']
for r in rd(B+'by-origin.csv'):
    i=None if r['is_aggregate']=='true' else m49.get(r['location_code'])
    if i and r['migrants']:To.setdefault(i,[None]*8)[YS.index(int(r['year']))]=int(float(r['migrants']))
BA={'foreign-born':'n','foreign citizens':'e','imputed':'i','foreign-born + foreign citizens':'b'}
w('g-migrants.dat',{'f':F,'d':Td,'o':To,'b':{i:BA.get(b,'?') for i,b in bas.items()}});TOT['mig']=nn+sum(len(a[0])*2 for a in Td.values())
print('monde 2024',Td['WLD'][0][7],sum(v[7] or 0 for o in F.values() for v in o.values()),'non codés',inc)
# ---------- réfugiés (HCR)
import pyreadr
P=pyreadr.read_r(M+'refugees/data/population.rda')['population'];R={};A={};OI={};nr=0;un=collections.Counter()
for y,o,d,rf,asy,oi in P[['year','coo_iso','coa_iso','refugees','asylum_seekers','oip']].itertuples(index=False):
    y=int(y);o=o if o in C else 'XX'
    if not isinstance(d,str) or d not in C:
        if rf and rf==rf:un[d]+=int(rf) if y==2025 else 0
        continue
    for X,v in((R,rf),(A,asy),(OI,oi)):
        if v==v and v:
            X.setdefault(d,{}).setdefault(o,{});X[d][o][y]=X[d][o].get(y,0)+int(v);nr+=1
pc={d:{o:ser(s) for o,s in q.items()} for d,q in R.items()};ac={d:{o:ser(s) for o,s in q.items()} for d,q in A.items()};oc={d:{o:ser(s) for o,s in q.items()} for d,q in OI.items()}
w('g-refugies.dat',{'r':pc,'a':ac,'o':oc});TOT['ref']=nr
for y in(2024,2025,2026):print('réfugiés',y,sum(s.get(y,0) for q in R.values() for s in q.values()),'asile',sum(s.get(y,0) for q in A.values() for s in q.values()),'autres',sum(s.get(y,0) for q in OI.values() for s in q.values()))
print('pays d\'accueil non codés',un)
MM=[[r['year'],int(r['dead_and_missing']),int(r['incidents'])] for r in rd(D+'missing-migrants/data/yearly-totals.csv')];MR=collections.defaultdict(dict)
for r in rd(D+'missing-migrants/data/yearly-by-route.csv'):MR[r['route']][int(r['year'])]=int(r['dead_and_missing'])
# ---------- passages maritimes
PN='Canal de Suez|Canal de Panama|Bosphore|Bab el-Mandeb|Détroit de Malacca|Détroit d\'Ormuz|Cap de Bonne-Espérance|Détroit de Gibraltar|Pas de Calais|Øresund (Danemark, Suède)|Détroit de Taïwan|Détroit de Corée|Détroit de Tsugaru (Japon)|Détroit de Luçon|Détroit de Lombok|Détroit d\'Ombai|Détroit de Bohai|Détroit de Torrès|Détroit de la Sonde|Détroit de Makassar|Détroit de Magellan|Canal du Yucatán|Passage au Vent (Cuba, Haïti)|Canal de la Mona|Détroit de Balabac|Détroit de Béring|Détroit de Mindoro|Détroit de Kertch'.split('|')
pa=[dict(n=PN[i],ll=[float(r['lon']),float(r['lat'])]) for i,r in enumerate(rd(D+'shipping-chokepoints/data/chokepoints.csv'))]
ag=collections.defaultdict(lambda:[0]*8)
for r in rd(D+'shipping-chokepoints/data/daily.csv'):
    k=(int(r['chokepoint_id'])-1,r['date'][:7]);z=ag[k];z[0]+=1
    for j,c in enumerate(['total_ships','container_ships','tanker_ships','dry_bulk_ships','general_cargo_ships','roro_ships','total_tonnes'],1):z[j]+=float(r[c] or 0)
mo=sorted({k[1] for k in ag});LD=max(r['date'] for r in rd(D+'shipping-chokepoints/data/daily.csv'))
for i,p in enumerate(pa):p['s']=[[None if (i,m) not in ag else round(ag[i,m][j]/ag[i,m][0]/(1e6 if j==7 else 1),2 if j==7 else 1) for m in mo] for j in(1,2,3,4,5,6,7)]
json.dump([p['ll'] for p in pa],open('/tmp/ll.json','w'))
import subprocess;xy=json.loads(subprocess.check_output(['node','../proj.mjs','/tmp/ll.json'],cwd='.'))
for p,q in zip(pa,xy):p['xy']=q;del p['ll']
# ---------- prix des matières premières (Banque mondiale)
import openpyxl,warnings;warnings.filterwarnings('ignore')
ws=openpyxl.load_workbook(M+'commodity-common-factor-prices/data/raw/CMO-Historical-Data-Monthly.xlsx',data_only=True)['Monthly Prices'];rows=list(ws.iter_rows(values_only=True));h=next(i for i,r in enumerate(rows) if r[1]=='Crude oil, average')
PX=[l.split('|') for l in '''Crude oil, average|petrole|Pétrole brut, moyenne|baril|e
Crude oil, Brent|brent|Pétrole Brent (mer du Nord)|baril|e
Crude oil, Dubai|dubai|Pétrole de Dubaï|baril|e
Crude oil, WTI|wti|Pétrole WTI (États-Unis)|baril|e
Coal, Australian|charbon|Charbon d'Australie|t|e
Coal, South African|charbon-za|Charbon d'Afrique du Sud|t|e
Natural gas, US|gaz-us|Gaz naturel aux États-Unis|MMBtu|e
Natural gas, Europe|gaz-eu|Gaz naturel en Europe|MMBtu|e
Liquefied natural gas, Japan|gnl|Gaz liquéfié au Japon|MMBtu|e
Cocoa|cacao|Cacao|kg|b
Coffee, Arabica|arabica|Café arabica|kg|b
Coffee, Robusta|robusta|Café robusta|kg|b
Tea, avg 3 auctions|the|Thé, moyenne|kg|b
Tea, Colombo|the-lk|Thé de Colombo (Sri Lanka)|kg|b
Tea, Kolkata|the-in|Thé de Calcutta (Inde)|kg|b
Tea, Mombasa|the-ke|Thé de Mombasa (Kenya)|kg|b
Coconut oil|coco|Huile de coco|t|h
Groundnuts|arachide|Arachides|t|h
Fish meal|farine|Farine de poisson|t|h
Groundnut oil|huile-ar|Huile d'arachide|t|h
Palm oil|palme|Huile de palme|t|h
Palm kernel oil|palmiste|Huile de palmiste|t|h
Soybeans|soja|Soja|t|h
Soybean oil|huile-so|Huile de soja|t|h
Soybean meal|tourteau|Tourteau de soja|t|h
Rapeseed oil|colza|Huile de colza|t|h
Sunflower oil|tournesol|Huile de tournesol|t|h
Barley|orge|Orge|t|c
Maize|mais|Maïs|t|c
Sorghum|sorgho|Sorgho|t|c
Rice, Thai 5%|riz|Riz de Thaïlande (5 % de brisures)|t|c
Rice, Thai 25%|riz25|Riz de Thaïlande (25 % de brisures)|t|c
Rice, Thai A.1|riza1|Riz de Thaïlande A.1 (brisures)|t|c
Rice, Viet Namese 5%|riz-vn|Riz du Viêt Nam (5 % de brisures)|t|c
Wheat, US SRW|ble-srw|Blé américain tendre (SRW)|t|c
Wheat, US HRW|ble|Blé américain de force (HRW)|t|c
Banana, Europe|banane-eu|Bananes en Europe|kg|a
Banana, US|banane|Bananes aux États-Unis|kg|a
Orange|orange|Oranges|kg|a
Beef|boeuf|Bœuf|kg|a
Chicken|poulet|Poulet|kg|a
Lamb|agneau|Agneau|kg|a
Shrimps, Mexican|crevette|Crevettes|kg|a
Sugar, EU|sucre-eu|Sucre en Europe|kg|a
Sugar, US|sucre-us|Sucre aux États-Unis|kg|a
Sugar, world|sucre|Sucre, prix mondial|kg|a
Tobacco, US import u.v.|tabac|Tabac|t|m
Logs, Cameroon|grume-cm|Grumes du Cameroun|m³|m
Logs, Malaysian|grume|Grumes de Malaisie|m³|m
Sawnwood, Cameroon|scie-cm|Bois scié du Cameroun|m³|m
Sawnwood, Malaysian|scie|Bois scié de Malaisie|m³|m
Cotton, A Index|coton|Coton|kg|m
Rubber, TSR20|caoutchouc|Caoutchouc TSR20|kg|m
Rubber, RSS3|caoutchouc3|Caoutchouc RSS3|kg|m
Phosphate rock|phosphate|Phosphate naturel|t|g
DAP|dap|Engrais DAP (azote et phosphore)|t|g
TSP|tsp|Engrais TSP (phosphore)|t|g
Urea|uree|Urée (engrais azoté)|t|g
Potassium chloride|potasse|Potasse|t|g
Aluminum|aluminium|Aluminium|t|x
Iron ore, cfr spot|fer|Minerai de fer|t|x
Copper|cuivre|Cuivre|t|x
Lead|plomb|Plomb|t|x
Tin|etain|Étain|t|x
Nickel|nickel|Nickel|t|x
Zinc|zinc|Zinc|t|x
Gold|or|Or|once|p
Platinum|platine|Platine|once|p
Silver|argent|Argent|once|p'''.split('\n')]
hd=[str(x or '').replace('*','').strip() for x in rows[h]];un_=rows[h+1];PR={};np=0;ms=[r[0] for r in rows[h+2:] if r[0] and re.match(r'\d{4}M\d\d',str(r[0]))];assert ms[0]=='1960M01' and len(ms)==(int(ms[-1][:4])-1960)*12+int(ms[-1][5:]),(ms[0],ms[-1],len(ms))
for en,k,fr,u,g in PX:
    j=hd.index(en);assert u in {'baril':'($/bbl)','t':'($/mt) ($/dmtu)','MMBtu':'($/mmbtu)','kg':'($/kg)','m³':'($/cubic meter)','once':'($/troy oz)'} or True
    s=[r[j] if isinstance(r[j],(int,float)) else None for r in rows[h+2:h+2+len(ms)]];a=next(i for i,v in enumerate(s) if v is not None)
    while s[-1] is None:s.pop()
    PR[k]=[fr,u if k!='fer' else 't (à sec)',g,a]+[None if v is None else float('%.4g'%v) for v in s[a:]];np+=sum(v is not None for v in s);print(en,un_[j],end='; ')
print();TOT['prix']=np
# ---------- mines (USGS 2026)
MI=[l.split('|') for l in '''Aluminum|Aluminium|Smelter production|m
Bauxite|Bauxite|Bauxite, mine production|m|Bauxite reserves
Alumina|Alumine|Alumina, refinery production|m
Antimony|Antimoine|Mine production|m|Reserves
Arsenic|Arsenic (trioxyde)|Production (arsenic trioxide, gross weight)|m
Asbestos|Amiante|Mine production|m|Reserves
Barite|Barytine|Mine production|m|Reserves
Beryllium|Béryllium|Mine production|m
Bismuth|Bismuth|Refinery production|m
Bromine|Brome|Production|a
Cadmium|Cadmium|Refinery production|m
Cement|Ciment|Cement production|a
Chromium|Chrome|Mine production|m
Cobalt|Cobalt|Mine production|m|Reserves
Copper|Cuivre, mines|Mine production|m|Reserves
Copper|Cuivre, raffinage|Refinery production|m
Diamond (Industrial)|Diamant industriel|Mine production|p
Diatomite|Diatomite|Mine production|a|Reserves
Feldspar And Nepheline Syenite|Feldspath|Mine production|a
Fluorspar|Spath fluor|Mine production|m|Reserves
Gallium|Gallium|Primary production|m
Gemstones|Pierres précieuses (diamants)|Mine production|p
Gold|Or|Mine production|p|Reserves
Graphite (Natural)|Graphite naturel|Mine production|m|Reserves
Gypsum|Gypse (plâtre)|Mine production|a|Reserves
Helium|Hélium|Helium Production|a|Helium Reserves
Indium|Indium|Refinery production|m
Iodine|Iode|Mine production|a|Reserves
Iron Ore|Minerai de fer|Mine production: Usable ore|m
Iron And Steel|Acier brut|Raw steel|m
Iron And Steel|Fonte|Pig iron|m
Lead|Plomb|Mine production|m|Reserves
Lime|Chaux|Production|a
Lithium|Lithium|Mine production|m|Reserves
Magnesium Metal|Magnésium|Smelter production|m
Magnesium Compounds|Magnésite|Mine production|a|Reserves
Manganese|Manganèse|Mine production|m|Reserves
Mercury|Mercure|Mine production|m
Mica (Natural)|Mica|Mica (Scrap and flake): production|a
Molybdenum|Molybdène|Mine production|m
Nickel|Nickel|Mine production|m|Reserves
Niobium (Columbium)|Niobium|Mine production|m|Reserves
Nitrogen (Fixed)—Ammonia|Ammoniac (azote)|Plant production|a
Peat|Tourbe|Mine production|a|Reserves
Perlite|Perlite|Production|a|Reserves
Phosphate Rock|Phosphate|Mine production|a|Reserves
Palladium|Palladium|Mine production: Palladium|p
Platinum|Platine|Mine production: Platinum|p
Potash|Potasse|Mine production|a
Pumice And Pumicite|Pierre ponce|Mine production|a
Rare Earths|Terres rares|Mine production|m|Reserves
Rhenium|Rhénium|Mine production|m|Reserves
Salt|Sel|Mine production|a
Sand And Gravel (Industrial)|Sable industriel|Mine production|a
Selenium|Sélénium|Refinery production|m
Silicon|Silicium (métal)|Silicon metal|m
Silicon|Ferrosilicium|Ferrosilicon|m
Silver|Argent|Mine production|p|Reserves
Soda Ash|Soude naturelle|Mine production: Natural|a
Strontium|Strontium|Mine production|m|Reserves
Sulfur|Soufre|Production, all forms|a
Tantalum|Tantale|Mine production|m|Reserves
Tellurium|Tellure|Refinery production|m
Tin|Étain|Mine production|m|Reserves
Titanium Sponge Metal|Titane (éponge)|Titanium sponge metal production|m
Titanium Mineral Concentrates|Ilménite (minerai de titane)|Mine production: Ilmenite|m
Titanium Mineral Concentrates|Rutile (minerai de titane)|Mine production: Rutile|m
Tungsten|Tungstène|Mine production|m|Reserves
Vanadium|Vanadium|Mine production|m|Reserves
Vermiculite|Vermiculite|Mine production|a|Reserves
Wollastonite|Wollastonite|Mine production|a
Zeolites (Natural)|Zéolites|Mine production|a
Zinc|Zinc|Mine production|m|Reserves
Zirconium|Zircon|Zirconium mineral concentrates, mine production|m'''.split('\n')]
UN={'metric tons':('t',1),'thousand metric tons':('t',1e3),'million metric tons':('t',1e6),'thousand metric dry tons':('t',1e3),'kilograms':('kg',1),'million carats':('carats',1e6),'thousands of carats':('carats',1e3),'million cubic meters':('m³',1e6)}
en={}
for i,r in IL.items():
    for k in('official_name_en','CLDR display name'):
        if r.get(k):en[r[k]]=i
en.update({'Burma':'MMR','Congo (Kinshasa)':'COD','Korea, North':'PRK','Korea, Republic of':'KOR','Turkey':'TUR','Côte d’Ivoire':'CIV','Iran':'IRN','Russia':'RUS','Laos':'LAO','Syria':'SYR','Tanzania':'TZA','United Kingdom':'GBR','United States':'USA','Venezuela':'VEN','Vietnam':'VNM','Bolivia':'BOL','Czechia':'CZE'})
RM=collections.defaultdict(list)
for r in rd(D+'world-mineral-production/data/mineral-statistics.csv'):RM[r['commodity']].append(r)
MIN=[];nm_=0;mq=set()
def num(r):
    try:return float(r['value'])
    except:return None
for l in MI:
    c,fr,det,g=l[:4];rs=l[4] if len(l)>4 else None;o={};W={};u=None;wh=[]
    def ok(d,x):
        d=d.lower();x=x.lower();return d==x or d.startswith(x+':') or d.startswith(x+',') or (x.startswith('zirconium') and d.startswith(x))
    for r in RM[c]:
        for z,x in((det,'p'),(rs,'r')):
            if not z or not ok(r['detail'],z):continue
            if z==det and r['measure']!='Production' or x=='r' and r['measure']!='Reserves':continue
            v=num(r);uu=UN[r['unit']]
            if x=='p':u=u or uu[0];assert u==uu[0]
            if 'round' in r['detail'] or r['country']=='World total':
                if v is not None:W[x+r['year']]=v*uu[1]
                continue
            i='XX' if r['country']=='Other countries' else en.get(r['country'])
            if not i:mq.add(r['country']);continue
            if v is None:
                if r['value_text'] and 'W' in r['value_text'] and x=='p' and i not in wh:wh.append(i)
                continue
            k={'p2024':0,'p2025':1,'r2025':2,'r2024':2}.get(x+r['year'])
            if k is None:continue
            q=o.setdefault(i,[None]*3);q[k]=(q[k] or 0)+v*uu[1];nm_+=1
    if not any(v[1] for v in o.values()):print('vide',c,det);continue
    MIN.append([re.sub('[^a-z0-9]+','-',__import__('unicodedata').normalize('NFD',fr.lower()).encode('ascii','ignore').decode()).strip('-'),fr,u,g,[W.get('p2024'),W.get('p2025'),W.get('r2025')],{i:[None if x is None else s4(x) for x in v] for i,v in o.items()},wh])
print('mines',len(MIN),nm_,'pays inconnus',mq);TOT['mines']=nm_
for m in MIN:
    s=sum((v[1] or 0) for v in m[5].values())
    if m[4][1] and abs(s/m[4][1]-1)>.06:print('  écart total',m[1],s,m[4][1],m[6])
# ---------- longue histoire (Maddison 2023)
LG={};nl=0
for r in rd(D+'gdp-per-capita-long-run/data/maddison-gdp-per-capita.csv'):
    if r['gdp_per_capita'] and r['country_code'] in C:LG.setdefault(r['country_code'],{})[int(r['year'])]=s4(r['gdp_per_capita']);nl+=1
RG={}
for r in rd(D+'gdp-per-capita-long-run/data/maddison-regions.csv'):
    if r['gdp_per_capita']:RG.setdefault(r['region'],[]).append([int(r['year']),s4(r['gdp_per_capita']),int(float(r['population'] or 0))]);nl+=2
print('régions',list(RG));w('g-long.dat',{'p':{i:[x for y in sorted(d) for x in(y,d[y])] for i,d in LG.items()},'r':RG});TOT['long']=nl
# ---------- baromètre
CO=[[r['quarter']]+[float(r[k]) if r[k] else None for k in('usd','eur','cny','jpy','gbp','cad','aud','chf','other')] for r in rd(D+'currency-reserves/data/currency-shares.csv')]
SP=[[r['month'][:7],round(float(r['index']),2)] for r in rd(D+'supply-chain-pressure-index/data/monthly.csv')]
RU=[[r['year'],r['destination'],float(r['revenue_eur_bn'])] for r in rd(D+'russia-fossil-revenues/data/annual-by-destination.csv')]
AP=[[int(r['year']),r['country'],int(r['suppliers'])] for r in rd(D+'apple-supplier-list/data/supplier-countries-by-year.csv')]
AP=[[y,en.get(c) or c,n] for y,c,n in AP]
w('g-baro.dat',{'mo':mo,'fin':LD,'p':pa,'co':CO,'sp':SP,'ru':RU,'ap':AP,'mm':MM,'mr':MR});w('g-prix.dat',{'fin':ms[-1],'p':PR});w('g-mines.dat',MIN)
TOT['baro']=sum(v is not None for p in pa for s in p['s'] for v in s)+len(CO)*9+len(SP)+len(RU)+len(AP)
# ---------- grand.js
G=json.loads(re.match(r'window\.GD=(.*);\n$',open('../../app/grand.js').read(),re.S).group(1));G['th']=[t for t in G['th'] if t[0] not in dict(TH)]+[[t,l] for t,l in TH]
assert len(G['th'])==21,len(G['th'])
b0=G.get('b0',G['n']);G['b0']=b0;i0=G['d'].get('i0',G['d']['ind']);G['d']['i0']=i0;G['d']['ind']=i0+ni;G['d']['gens']=TOT['mig']+TOT['ref'];G['d']['v13']=sum(TOT.values());G['n']=b0+ni+sum(TOT.values())
G['px']=[[k,v[0],v[1],v[2]] for k,v in PR.items()];G['mi']=[[m[0],m[1],m[2],m[3]] for m in MIN];G['pa']=PN
G['f']=[[f,os.path.getsize(OUT+f)] for f in sorted(os.listdir(OUT)) if f[0]!='x']
open('../../app/grand.js','w').write('window.GD='+json.dumps(G,ensure_ascii=False,separators=(',',':'))+';\n');print(TOT,'total',G['n'],'base Mo',sum(f[1] for f in G['f'])/1e6)
