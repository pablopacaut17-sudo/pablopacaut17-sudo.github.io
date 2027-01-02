# Version 38 : dettes, Chine, droits de douane américains, logistique, pétrole mois par mois, volcans, chaleur, terres, droits des femmes, langues menacées, IA, budget européen, vie en Europe
# -> g-dettes.dat, g-planete.dat, g-societe.dat, i27.dat (L'Europe au quotidien), i28.dat (Salaires, femmes, dettes, logistique)
import csv,gzip,json,collections as co,os,glob
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
F=lambda v,n=2:None if v in('',None) else round(float(v),n)
CCR=list(csv.DictReader(open('../../raw/country-codes.csv',encoding='utf-8')));I2={r['ISO3166-1-Alpha-2']:r['ISO3166-1-Alpha-3'] for r in CCR if r.get('ISO3166-1-Alpha-2')};I2.update({'EL':'GRC','UK':'GBR','XK':'XKX','NA':'NAM'})
NM={r['CLDR display name']:r['ISO3166-1-Alpha-3'] for r in CCR};NM.update({'China, Mainland':'CHN','China':'CHN','Korea, South':'KOR','South Korea':'KOR','Hong Kong':'HKG','Taiwan':'TWN','Vietnam':'VNM','United Kingdom':'GBR','Turkey':'TUR','Türkiye':'TUR','Russia':'RUS','Czech Republic':'CZE','Macau':'MAC','Ivory Coast':'CIV',"Cote d'Ivoire":'CIV','Congo (Kinshasa)':'COD','Burma':'MMR','United States':'USA','United States of America':'USA','Cape Verde':'CPV','Martinique':'MTQ','Trinidad':'TTO','Papua New Guinea':'PNG','Iran':'IRN','Syria':'SYR','Laos':'LAO','Bolivia':'BOL','Venezuela':'VEN','Tanzania':'TZA','South Africa':'ZAF','Russia':'RUS','United Arab Emirates':'ARE'})
# --- dettes
W=[[int(r['year']),round(float(r['debt_in_default_usd_million'])/1000,1),F(r['share_of_world_public_debt_percent']),int(r['governments_in_default'])] for r in rd('sovereign-debt-defaults/data/defaults-world.csv')]
df=co.defaultdict(dict)
for r in rd('sovereign-debt-defaults/data/defaults-by-country.csv'):
    if r['country_code'] in C and r['debt_in_default_usd_million']:df[r['country_code']][int(r['year'])]=round(float(r['debt_in_default_usd_million']))
cs=co.defaultdict(dict);cg={}
for r in rd('china-lending-developing-countries/data/by-country.csv'):
    if r['country_code'] in C and r['creditor']=='China' and r['debt_stock_usd']:cs[r['country_code']][int(r['year'])]=[F(float(r['debt_stock_usd'])/1e6,0),F(float(r['disbursements_usd'] or 0)/1e6,0),F(float(r['principal_repayments_usd'] or 0)/1e6,0),F(float(r['interest_paid_usd'] or 0)/1e6,0)]
print({(r['country_code'],r['country']) for r in rd('china-lending-developing-countries/data/by-group.csv')})
for r in rd('china-lending-developing-countries/data/by-group.csv'):
    if r['country_code']=='LMY' and r['creditor']=='China':cg[int(r['year'])]=[F(float(r[k] or 0)/1e9,1) for k in('debt_stock_usd','disbursements_usd','principal_repayments_usd','interest_paid_usd')]
ft=co.defaultdict(dict);tot={};off={}
for r in rd('foreign-holders-us-treasuries/data/foreign-holders-us-treasuries.csv'):
    v=F(r['holdings_billion_usd'],0)
    if r['kind']=='country' and r['holder'] in NM:ft[NM[r['holder']]][r['month']]=v
    elif r['kind']=='country' and r['month']=='2026-10':print('?',r['holder'])
    elif r['holder']=='Grand total':tot[r['month']]=v
    elif r['holder']=='Of which: foreign official':off[r['month']]=v
mt=sorted(tot);TR={'m':[[m,tot[m],off.get(m)] for m in mt if m[5:] in('03','06','09','12') or m==mt[-1]],'c':{i:[[m,d[m]] for m in sorted(d) if m[5:] in('03','06','09','12') or m==mt[-1]] for i,d in ft.items() if i in('JPN','CHN','GBR')},'l':{i:d.get(mt[-1]) for i,d in ft.items() if mt[-1] in d and (i in C or i in('CYM','BMU'))},'d':mt[-1],'pk':max(([v,m] for m,v in ft['CHN'].items()))}
TA=[[int(r['year']),F(r['duties_to_total_pct'],1)] for r in rd('us-average-tariff-rate/data/tariff-rate-since-1821.csv')]
CD=[[r['month'],round(float(r['gross_usd'])/1e9,1),round(float(r['refunds_usd'])/1e9,1)] for r in rd('us-customs-duties/data/customs-duties-monthly.csv')]
ut=co.defaultdict(dict);ua={};
for r in rd('us-trade-by-country/data/annual.csv'):
    y=int(r['year'])
    if r['country'] in NM and y>=2000:ut[NM[r['country']]][y]=[round(float(r['imports'])/1000,1),round(float(r['exports'])/1000,1)]
for r in rd('us-trade-by-country/data/annual.csv'):
    y=int(r['year'])
    if y>=2000 and r['country'] in('World, Seasonally Adjusted','World, Not Seasonally Adjusted','World','Total'):ua[y]=[round(float(r['imports'])/1000,1),round(float(r['exports'])/1000,1),int(r['months'])]
print('monde US',ua.get(2025),[r['country'] for r in rd('us-trade-by-country/data/annual.csv') if r['year']=='2025' and float(r['imports'] or 0)>1e6]);
if not ua:
    for y in range(2000,2027):
        L=[r for r in rd('us-trade-by-country/data/annual.csv') if int(r['year'])==y];ua[y]=[round(sum(float(r['imports'] or 0) for r in L)/1000,1),round(sum(float(r['exports'] or 0) for r in L)/1000,1),int(L[0]['months'])]
big=sorted((i for i in ut if 2025 in ut[i]),key=lambda i:-ut[i][2025][0])[:25]
LP={};LY=co.defaultdict(dict)
for r in rd('logistics-performance-index/data/logistics-performance-index.csv'):
    if r['iso3'] in C and r['lpi_score']:
        LY[r['iso3']][int(r['year'])]=F(r['lpi_score'],2)
        if r['year']=='2023':LP[r['iso3']]=[F(r[k],1) for k in('lpi_score','customs','infrastructure','international_shipments','logistics_competence','tracking_tracing','timeliness')]
BU={i:{} for i in C}
for r in rd('eu-budget-by-country/data/eu-budget-by-country.csv'):
    i=I2.get(r['country_code']) 
    if i in C:BU[i][int(r['year'])]=[F(r['expenditure'],0),F(r['national_contributions'],0),F(r['net_balance'],0),F(r['ngeu_expenditure'] or 0,0)]
BU={i:d for i,d in BU.items() if d}
NO=[[int(r['year']),round(float(r['value_usd_bn'])),round(float(r['value_per_person_nok'])/float(r['nok_per_usd']))] for r in rd('norway-oil-fund/data/fund-value.csv') if r['value_usd_bn'] and r['value_per_person_nok']]
dettes={'w':W,'df':{i:[d.get(2025),d.get(2015)] for i,d in df.items() if d.get(2025)},'cs':{i:d[max(d)]+[max(d)] for i,d in cs.items() if max(d)==2025},'cg':[[y]+cg[y] for y in sorted(cg)],'tr':TR,'ta':TA,'cd':CD,'ut':{i:ut[i] for i in big},'ua':ua,'lp':LP,'bu':BU,'no':NO}
# --- planète
V=[r for r in rd('significant-volcanic-eruptions/data/eruptions.csv')]
dth=lambda r:int(r['deaths_total'] or r['deaths'] or 0)
VL=[[int(r['year']),r['volcano'],NM.get(r['country'],r['country']),F(r['latitude'],1),F(r['longitude'],1),F(r['vei'],0),dth(r)] for r in V if r['latitude']]
VD=sorted(VL,key=lambda a:-a[6])[:20];V2=[a for a in VL if a[0]>=1900];vc=co.Counter()
for a in VL:vc[a[2]]+=1
OW=[[r['month'][:7],F(r['production'],1),F(r['consumption'],1),F(r['outages'],1),F(r['spare_capacity_opec'],1)] for r in rd('world-oil-supply-and-demand/data/world.csv') if r['kind']=='past']
ob=co.defaultdict(dict);oz=co.defaultdict(dict)
for r in rd('world-oil-supply-and-demand/data/by-country.csv'):
    if r['what']=='crude oil' and r['country'] in NM:ob[NM[r['country']]][r['month'][:7]]=F(r['million_barrels_a_day'],2)
for r in rd('world-oil-supply-and-demand/data/by-country.csv'):
    if r['what']=='all oil liquids' and r['country'] in NM:oz[NM[r['country']]][r['month'][:7]]=F(r['million_barrels_a_day'],2)
lm=OW[-1][0];OL={i:[d.get('2026-02'),d[lm]] for i,d in oz.items() if lm in d};OC={i:[[m,d[m]] for m in sorted(d) if m>='2024'] for i,d in ob.items() if lm in d}
CK=co.defaultdict(dict)
for r in rd('oil-chokepoints/data/chokepoint-flows.csv'):
    CK[r['route']].setdefault(r['product'],{})[r['period']]=F(r['value'],1)
print({k:list(v) for k,v in CK.items()},CK['Strait of Hormuz'])
te=co.defaultdict(dict)
for r in rd('temperature-change-by-country/data/countries.csv'):
    if r['iso3'] in C and r['temperature_change'] and int(r['months_with_data'])>=12:te[r['iso3']][int(r['year'])]=F(r['temperature_change'],2)
for r in rd('temperature-change-by-country/data/regions.csv'):
    if r['region']=='World':te['WLD'][int(r['year'])]=F(r['temperature_change'],2)
HY=[[int(r['year'])]+[round(float(r[k])/1e6,2) for k in('cropland_km2','grazing_km2','built_up_km2')]+[round(float(r['population'])/1e6)] for r in rd('historical-land-use/data/hyde-world.csv') if int(r['year'])>=0]
AN={};
for r in rd('animals-slaughtered-for-meat/data/world.csv'):AN.setdefault(r['species'],{})[int(r['year'])]=int(r['animals'])
AN={k:[v.get(1961),v.get(2000),v[2024]] for k,v in AN.items() if 2024 in v and v[2024]>1e6}
SP=[[r['port'],NM.get(r['country'],r['country']),F(r['rise_cm_per_century'],0),F(r['latitude'],1),F(r['longitude'],1),int(r['first_year'])] for r in rd('sea-level-by-port/data/ports.csv')]
VB=[[int(r['year']),float(r['harvest_days_after_sep_1'])] for r in rd('burgundy-harvest-dates/data/harvest-dates.csv') if r['harvest_days_after_sep_1']]
dec=co.defaultdict(list)
for y,v in VB:dec[y//25*25].append(v)
planete={'vd':VD,'vn':[[a[1],a[2],a[3],a[4],a[0],a[6],a[5]] for a in V2 if a[6]>=100 or (a[5] or 0)>=5],'vc':vc.most_common(15),'vt':[len(VL),sum(a[6] for a in VL if a[0]>=1950)],'ow':OW,'oc':OC,'ol':OL,'ck':CK,'hy':HY,'an':AN,'sp':SP,'vb':[[y,round(sum(v)/len(v),1)] for y,v in sorted(dec.items()) if len(v)>10]}
# --- société
VO={r['iso3']:[int(r['first_year']) if r['first_year'] else None,int(r['men_first_year']) if r['men_first_year'] else None,r['status_now']] for r in rd('womens-right-to-vote/data/womens-vote-by-country.csv') if r['iso3'] in C}
VC=[[int(r['year']),int(r['women']),int(r['men'])] for r in rd('womens-right-to-vote/data/countries-by-year.csv')]
WT=co.defaultdict(dict)
for r in rd('women-legal-rights/data/totals.csv'):
    if r['year'] in('1970','2000','2025'):WT[r['question_id']][r['year']]=int(r['countries_yes'])
wl=rd('world-languages/data/world-languages.csv');sp=[r for r in wl if r['category']=='Spoken L1 Language'];LE=co.Counter(r['endangerment'] for r in sp);LC=co.defaultdict(lambda:[0,0]);
for r in sp:
    if r['endangerment']=='extinct':continue
    for c in r['countries'].split(';') if ';' in r['countries'] else r['countries'].split(' ') if ' ' in r['countries'] else r['countries'].split('|'):
        i=I2.get(c.strip())
        if i in C:LC[i][0]+=1;LC[i][1]+=r['endangerment'] not in('not endangered','')
LF=[[r['family'],int(r['languages']),int(r['extinct'])] for r in sorted(rd('world-languages/data/language-families.csv'),key=lambda r:-int(r['languages']))[:12]];print(LE,LF,sp[5]['countries'],sp[300]['countries'])
am=rd('ai-notable-models/data/notable-models.csv');AC=co.Counter();AO=co.Counter();AY=co.Counter()
for r in am:
    y=int(r['publication_date'][:4]) if r['publication_date'] else 0
    if y>=2020:
        for c in {x.strip() for x in r['country'].split(',')}:
            if c in NM:AC[NM[c]]+=1
        AO[r['organization'].split(',')[0]]+=1
    AY[y]+=1
CR=[[r['publication_date'],r['model'],r['organization'],float(r['training_compute_flop'])] for r in rd('ai-notable-models/data/compute-records.csv')]
CX=co.defaultdict(dict);
for r in rd('bigtech-capex/data/bigtech-capex-quarterly.csv'):CX[r['company']][r['quarter']]=F(float(r['capex_usd'])/1e9,1)
IU={I2[r['country_code']]:[F(r['any_use'],0),F(r['age_16_to_24'],0),F(r['age_65_to_74'],0),int(r['year'])] for r in rd('generative-ai-use-europe/data/latest.csv') if r['country_code'] in I2 and r['any_use']}
IE=[[int(r['year']),F(r['any_use'],0)] for r in rd('generative-ai-use-europe/data/use.csv') if r['country']=='EU average' and r['breakdown']=='Everyone'];print('ue ia',IE,{(r['breakdown'],r['group']) for r in rd('generative-ai-use-europe/data/use.csv')})
PE=[[int(r['year']),int(r['prisoners']),F(r['prisoners_per_100000'],0)] for r in rd('europe-prison-population/data/eu-total.csv')]
PR={I2[r['country_code']]:[int(r['prisoners']),F(r['prisoners_per_100000'],0),F(r['women_share'],1),F(r['occupancy_rate'],0),int(r['year'])] for r in rd('europe-prison-population/data/prisoners.csv') if r['country_code'] in I2 and r['prisoners'] and r['prisoners_per_100000']}
ME=[[int(r['year']),F(r['marriage_rate'],1),F(r['divorce_rate'],1)] for r in rd('europe-marriages-divorces/data/marriages-divorces-eu.csv')]
LI=[[int(r['year']),float(r['labour_hours_per_1000_lumen_hours'])] for r in rd('price-of-light-labour-hours/data/nordhaus-light-prices.csv') if r['labour_hours_per_1000_lumen_hours']]
WK=[[r['language'],r['language_code'],int(r['articles'])] for r in rd('wikipedia-growth/data/wikipedia-languages.csv')]
societe={'vo':VO,'vc':VC,'wt':WT,'le':LE,'lc':LC,'lf':LF,'ac':AC.most_common(12),'ao':AO.most_common(12),'ay':sorted(AY.items()),'cr':CR,'cx':CX,'iu':IU,'ie':IE,'pe':PE,'pr':PR,'me':ME,'li':LI,'wk':WK}
# --- indicateurs
def H(f,k,i='iso3',n=2,ok=lambda r:True,m=1,yr='year'):
    h={}
    for r in rd(f):
        c=r[i];c=c if i=='iso3' or len(c)==3 else I2.get(c)
        if c in C and r[k] and ok(r):h.setdefault(c,{})[int(r[yr])]=round(float(r[k])*m,n)
    return h
hp=rd('eu-household-energy-prices/data/household-prices.csv')
def E(e):
    h={}
    for r in hp:
        c=I2.get(r['country_code'])
        if c in C and r['energy']==e and r['eur_per_kwh']:h.setdefault(c,{}).setdefault(int(r['year']),[]).append(float(r['eur_per_kwh'])*100)
    return {c:{y:round(sum(v)/len(v),1) for y,v in d.items()} for c,d in h.items()}
M='europe-marriages-divorces/data/marriages-divorces-by-country.csv'
hol={(r['income_group']) for r in rd('europe-cannot-afford-holiday/data/cannot-afford-holiday.csv')};print(hol)
L27=[('q:vacan','Habitants qui ne peuvent pas se payer une semaine de vacances','%',H('europe-cannot-afford-holiday/data/cannot-afford-holiday.csv','share_pct',ok=lambda r:r['income_group'] in('All','Total','Everyone','All incomes'),n=1)),
('q:froid','Habitants qui ne peuvent pas assez chauffer leur logement','%',H('europe-unable-to-keep-home-warm/data/unable-to-keep-home-warm.csv','total_pct','geo_code',1)),
('q:pauvue','Habitants sous le seuil de pauvreté de leur pays (Europe)','%',H('eu-poverty-rate/data/eu-poverty-rate.csv','poverty_rate','geo',1,lambda r:r['aggregate']!='true')),
('q:elecp','Prix de l\'électricité pour une famille','centimes d\'€ le kWh',E('electricity')),('q:gazp','Prix du gaz pour une famille','centimes d\'€ le kWh',E('gas')),
('q:voit','Voitures pour 1 000 habitants (Europe)','',H('europe-cars-per-person/data/countries.csv','cars_per_1000',n=0)),
('q:achat','Habitants qui achètent sur Internet','%',H('online-shopping-europe/data/online-shopping-europe.csv','share_pct','geo',1)),
('q:iaeu','Habitants qui utilisent une IA comme ChatGPT','%',H('generative-ai-use-europe/data/use.csv','any_use','country_code',1,lambda r:r['breakdown'] in('All','Total','Everyone'))),
('q:etrang','Habitants d\'une autre nationalité (Europe)','%',H('europe-foreign-citizens/data/population-by-citizenship.csv','foreign_citizens_pct','geo_code',1)),
('q:prison','Prisonniers pour 100 000 habitants (Europe)','',H('europe-prison-population/data/prisoners.csv','prisoners_per_100000','country_code',0)),
('q:mariag','Mariages pour 1 000 habitants (Europe)','',H(M,'marriage_rate',n=1)),('q:divorc','Divorces pour 1 000 habitants (Europe)','',H(M,'divorce_rate',n=1)),
('q:budue','Solde avec le budget européen','millions €',H('eu-budget-by-country/data/eu-budget-by-country.csv','net_balance','country_code',0))]
L28=[('q:salmoy','Salaire moyen à plein temps, prix comparables','$ PPA',H('oecd-average-wages/data/average-wages.csv','wage_usd_ppp_constant','country_code',0)),
('q:partrav','Part de la richesse qui va aux travailleurs','%',H('labour-income-share/data/labour-income-share.csv','labour_income_share_pct','ref_area',1,lambda r:r['kind']=='country')),
('q:greve','Journées de travail perdues en grève','jours',H('strike-days-by-country/data/countries.csv','days_lost',n=0,ok=lambda r:not r['check'])),
('q:droitf','Égalité des femmes dans la loi','note sur 100',H('women-legal-rights/data/scores.csv','score',n=1)),
('q:lpi','Facilité à faire circuler les marchandises','note sur 5',{i:dict(d) for i,d in LY.items()}),
('q:chaud','Réchauffement par rapport à 1951-1980','°C',te),
('q:defaut','Dette publique non payée à temps','millions $',df),('q:chinep','Dette due à la Chine','millions $',{i:{y:v[0] for y,v in d.items()} for i,d in cs.items()}),
('q:dengue','Cas de dengue déclarés','cas',H('dengue-cases/data/cases-by-place.csv','cases',n=0,ok=lambda r:r['in_totals']=='yes' and r['full_year']=='yes')),
('q:infir','Infirmiers et sages-femmes','pour 10 000 habitants',H('health-workforce/data/workforce-by-country.csv','nurses_per_10k',n=1))]
print({r['check'] for r in rd('strike-days-by-country/data/countries.csv')})
def theme(L):
    T=[];dat={};n=0
    for c,nom,u,h in L:
        h={i:{y:v for y,v in d.items() if v is not None} for i,d in h.items()};h={i:d for i,d in h.items() if d};nb=sum(map(len,h.values()));n+=nb
        T.append([c,nom,u,nb,len([i for i in h if i in C]),min(min(d) for d in h.values()),max(max(d) for d in h.values())]);dat[c]={i:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] for i,d in h.items()};print(T[-1])
    return T,n,gzip.compress(json.dumps(dat,separators=(',',':')).replace('null','').encode(),9,mtime=0)
T7,n7,b7=theme(L27);T8,n8,b8=theme(L28)
Z=lambda o:gzip.compress(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0)
cnt=lambda o:sum(map(cnt,o.values())) if isinstance(o,dict) else sum(map(cnt,o)) if isinstance(o,(list,tuple)) else isinstance(o,(int,float))
fs=[['g-dettes.dat',Z(dettes)],['g-planete.dat',Z(planete)],['g-societe.dat',Z(societe)],['i27.dat',b7],['i28.dat',b8]]
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'))
for a,_ in fs:assert not os.path.exists(OUT+a) or 'v38' in J['d'],a
J['th']=J['th'][:27]+[['L\'Europe au quotidien',T7],['Salaires, femmes, dettes, logistique',T8]];nt=sum(map(cnt,(dettes,planete,societe)));old=J['d'].get('v38',0)+J['d'].get('i27',0)+J['d'].get('i28',0)
J['d']['ind']+=n7+n8-J['d'].get('i27',0)-J['d'].get('i28',0);J['d'].update({'v38':nt,'i27':n7,'i28':n8});J['n']+=nt+n7+n8-old
J['f']=[f for f in J['f'] if f[0] not in dict(fs)]+[[a,len(x)] for a,x in fs]
for a,x in fs:open(OUT+a,'wb').write(x)
open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(nt,n7,n8,[(a,len(x)) for a,x in fs],J['n'])
for k,o in(('dettes',dettes),('planete',planete),('societe',societe)):
    for q,v in o.items():print(k,q,str(v)[:330])
