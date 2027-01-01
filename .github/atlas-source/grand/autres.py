# Récoltes (FAO), centrales électriques (WRI), lignes aériennes (OpenFlights, juin 2014) -> app/chiffres1/
import csv,json,gzip,os,re,collections,math
B='../../raw/big/';OUT='../../app/chiffres1/';N=json.load(open('../pays.json'));C=set(N['C'])
def w(n,o):
    b=gzip.compress(json.dumps(o,separators=(',',':'),ensure_ascii=False).replace('null','').encode(),9,mtime=0);open(OUT+n,'wb').write(b);print(n,len(b)//1024,'Ko')
IT='''Abaca|Agave|Amandes|Anis, coriandre, cumin, fenouil|Pommes|Abricots|Noix d'arec|Artichauts|Asperges|Avocats|Pois bambara|Bananes|Orge|Haricots secs|Myrtilles|Fèves sèches|Fèves fraîches|Sarrasin|Choux|Alpiste|Melons|Carottes et navets|Noix de cajou|Pommes de cajou|Manioc|Ricin|Choux-fleurs et brocolis|Autres céréales|Cerises|Châtaignes|Pois chiches|Racines de chicorée|Piments et poivrons secs|Piments et poivrons frais|Cannelle|Clous de girofle|Cacao|Noix de coco|Café|Niébé|Canneberges|Concombres et cornichons|Groseilles et cassis|Dattes|Autres racines et tubercules|Aubergines|Figues|Lin (fibre)|Fonio|Gingembre|Groseilles à maquereau|Raisin|Maïs doux|Ail|Arachides|Noisettes|Graines de chanvre|Houblon|Jojoba|Jute|Kapok|Karité|Kénaf et fibres similaires|Kiwis|Noix de kola|Poireaux|Citrons|Lentilles|Laitue et chicorée|Graines de lin|Caroubes|Lupins|Maïs|Mangues, goyaves, mangoustans|Maté|Graines de melon|Millet|Céréales mélangées|Moutarde|Caoutchouc naturel|Muscade et cardamome|Avoine|Fruits du palmier à huile|Gombo|Olives|Oignons secs|Oignons verts|Oranges|Autres haricots verts|Autres baies|Autres agrumes|Autres fibres|Autres fruits|Autres noix|Autres oléagineux|Autres fruits à pépins|Autres légumes secs|Autres épices et stimulants|Autres fruits à noyau|Autres plantes sucrières|Autres fruits tropicaux|Autres légumes|Papayes|Pêches et nectarines|Poires|Pois secs|Petits pois|Poivre|Menthe|Kakis|Pois d'Angole|Ananas|Pistaches|Bananes plantains|Prunes|Pamplemousses|Graines de pavot|Pommes de terre|Citrouilles et courges|Pyrèthre|Coings|Quinoa|Ramie|Colza|Framboises|Riz|Seigle|Carthame|Coton (graines et fibres)|Sésame|Sisal|Sorgho|Griottes|Soja|Épinards|Fraises|Haricots à écosser|Betterave à sucre|Canne à sucre|Tournesol|Patates douces|Arbre à suif|Mandarines et clémentines|Taro|Thé|Tomates|Triticale|Chanvre|Noix de tung|Tabac|Vanille|Vesces|Noix|Pastèques|Blé|Ignames|Yautia'''.split('|')
rows=list(csv.DictReader(open('../../raw/mc/crop-production-prediction/outputs/cleaned_crop_data.csv',encoding='latin-1')))
it=sorted({r['item'] for r in rows});assert len(it)==len(IT),(len(it),len(IT))
src=open('../prod.py').read();i=src.index('FA=') if 'FA=' in src else -1
en={}
import unicodedata
W=list(csv.reader(open('../../raw/country-codes.csv',encoding='utf8')));h=W[0]
for r in W[1:]:
    a=r[h.index('ISO3166-1-Alpha-3')]
    for k in('official_name_en','UNTERM English Short','CLDR display name','UNTERM English Formal'):
        if k in h and r[h.index(k)]:en[r[h.index(k)].lower().replace(' (the)','')]=a
en.update({'bolivia (plurinational state of)':'BOL','china, mainland':'CHN','china, taiwan province of':'TWN','china, hong kong sar':'HKG','china, macao sar':'MAC','iran (islamic republic of)':'IRN','venezuela (bolivarian republic of)':'VEN','türkiye':'TUR','côte d\'ivoire':'CIV','micronesia (federated states of)':'FSM','united kingdom of great britain and northern ireland':'GBR','united states of america':'USA','netherlands (kingdom of the)':'NLD','republic of korea':'KOR','democratic people\'s republic of korea':'PRK','palestine':'PSE','réunion':'REU','united republic of tanzania':'TZA','republic of moldova':'MDA','lao people\'s democratic republic':'LAO','syrian arab republic':'SYR','viet nam':'VNM','russian federation':'RUS','czechia':'CZE','eswatini':'SWZ','cabo verde':'CPV','congo':'COG','democratic republic of the congo':'COD'})
D={};n=0;miss=collections.Counter();dup=0
for r in rows:
    a=r['area']
    try:a=a.encode('latin-1').decode('utf-8')
    except Exception:pass
    if 'Ivoire' in a:a="côte d'ivoire"
    if a=='China':continue
    c=en.get(a.lower()) or en.get(a.lower().replace(' (the)',''))
    if not c:miss[a]+=1;continue
    k=it.index(r['item']);y=int(r['year'])-2019;e=D.setdefault(k,{}).setdefault(c,[[None]*5,[None]*5]);e[0][y]=round(float(r['production']));e[1][y]=round(float(r['area_harvested']));n+=2
w('r-recoltes.dat',{'n':IT,'d':D});print(n,'récoltes, pays inconnus',miss.most_common(12))
# centrales
F={'Solar':0,'Hydro':1,'Wind':2,'Gas':3,'Coal':4,'Oil':5,'Biomass':6,'Waste':7,'Nuclear':8,'Geothermal':9,'Storage':10,'Other':11,'Cogeneration':11,'Petcoke':5,'Wave and Tidal':12}
E={};m=0
for r in csv.DictReader(open(B+'wri_global-power-plant-database/output_database/global_power_plant_database.csv')):
    c={'KOS':'XKX'}.get(r['country'],r['country']);nm=r['name'].strip();nm=nm.title() if nm.isupper() and len(nm)>4 else nm;x=[nm,F[r['primary_fuel']],round(float(r['capacity_mw']),1),round(float(r['longitude']),2),round(float(r['latitude']),2)]
    if r['commissioning_year']:x.append(int(float(r['commissioning_year'])))
    E.setdefault(c,[]).append(x);m+=1
for c in E:E[c].sort(key=lambda x:-x[2])
w('p-centrales.dat',E);print(m,'centrales',[c for c in E if c not in C])
# lignes aériennes
A={}
for r in csv.reader(open(B+'jpatokal_openflights/data/airports.dat',encoding='utf8')):
    if r[4]!='\\N':A[r[4]]=[r[2] or r[1],r[3],round(float(r[7]),2),round(float(r[6]),2)]
L={};al={};AL={}
for r in csv.reader(open(B+'jpatokal_openflights/data/airlines.dat',encoding='utf8')):
    if r[3] not in('','-','\\N') and (r[7]=='Y' or r[3] not in AL):AL[r[3]]=r[1]
    al[r[0]]=r[1]
R=collections.defaultdict(set)
for r in csv.reader(open(B+'jpatokal_openflights/data/routes.dat',encoding='utf8')):
    if r[2] in A and r[4] in A and r[7]=='0':R[(r[2],r[4])].add(al.get(r[1]) or AL.get(r[0]) or r[0])
us=sorted({a for k in R for a in k});ai=sorted({a for v in R.values() for a in v});ax={a:i for i,a in enumerate(ai)};ux={a:i for i,a in enumerate(us)}
ct=sorted({A[u][1] for u in us});mi=[c for c in ct if c.lower() not in en];print('pays openflights à relier',mi)
X={'Bolivia':'BOL','Burma':'MMR','Brunei':'BRN','Cape Verde':'CPV','Congo (Brazzaville)':'COG','Congo (Kinshasa)':'COD','Cote d\'Ivoire':'CIV','Czech Republic':'CZE','East Timor':'TLS','Falkland Islands':'FLK','Hong Kong':'HKG','Iran':'IRN','Laos':'LAO','Macau':'MAC','Macedonia':'MKD','Micronesia':'FSM','Moldova':'MDA','North Korea':'PRK','Reunion':'REU','Russia':'RUS','South Korea':'KOR','Swaziland':'SWZ','Syria':'SYR','Taiwan':'TWN','Tanzania':'TZA','Turkey':'TUR','United Kingdom':'GBR','United States':'USA','Venezuela':'VEN','Vietnam':'VNM','Virgin Islands':'VIR','British Virgin Islands':'VGB','Saint Helena':'SHN','Saint Pierre and Miquelon':'SPM','Netherlands Antilles':'CUW','Palestine':'PSE','Cocos (Keeling) Islands':'CCK','Christmas Island':'CXR','Faroe Islands':'FRO','Curacao':'CUW','Sao Tome and Principe':'STP','Saint Kitts and Nevis':'KNA','Kosovo':'XKX','Cook Islands':'COK','Netherlands':'NLD'}
V={}
for (a,b),s in R.items():V.setdefault(ux[a],[]).append([ux[b],*sorted(ax[x] for x in s)])
print('sans pays',[c for c in ct if not(X.get(c) or en.get(c.lower()))])
w('l-lignes.dat',{'c':ai,'a':[[u,A[u][0],X.get(A[u][1]) or en.get(A[u][1].lower(),''),A[u][2],A[u][3]] for u in us],'r':[V.get(i,[]) for i in range(len(us))]})
json.dump({'recoltes':n,'centrales':m*4,'lignes':len(R),'aero':len(us),'cies':len(ai),'items':IT},open('autres.json','w'),ensure_ascii=False);print(len(R),len(us),len(ai))
