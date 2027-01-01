# produits agricoles (FAO 2023), minerais (USGS 2025), énergies (OWID), ports (NGA), aéroports (OurAirports)
import csv,json,re,sys
sys.argv=['x'];exec(open('build.py').read().split("C={}\nfor f in sorted")[0].split("OW={}")[0])
M='../raw/mc/'
EN.update({'Bolivia (Plurinational State of)':'BOL','Brunei Darussalam':'BRN','Cabo Verde':'CPV','China, Hong Kong SAR':'HKG','China, Macao SAR':'MAC','China, Taiwan Province of':'TWN','China, mainland':'CHN',"Democratic People's Republic of Korea":'PRK','Democratic Republic of the Congo':'COD','Iran (Islamic Republic of)':'IRN',"Lao People's Democratic Republic":'LAO','Micronesia (Federated States of)':'FSM','Netherlands (Kingdom of the)':'NLD','Palestine':'PSE','Republic of Korea':'KOR','Republic of Moldova':'MDA','Russian Federation':'RUS','Syrian Arab Republic':'SYR','Türkiye':'TUR','United Kingdom of Great Britain and Northern Ireland':'GBR','United Republic of Tanzania':'TZA','United States of America':'USA','Venezuela (Bolivarian Republic of)':'VEN','Viet Nam':'VNM','Myanmar':'MMR','Saint Lucia':'LCA','Bosnia and Herzegovina':'BIH','Trinidad and Tobago':'TTO','Saint Vincent and the Grenadines':'VCT','Saint Kitts and Nevis':'KNA','Burma (Myanmar)':'MMR','Congo (Kinshasa)':'COD','Congo (Kinshasa) / DRC':'COD','Korea, Republic of':'KOR','Korea, North':'PRK','North Korea':'PRK','New Caledonia':'NCL','Côte d’Ivoire':'CIV',"Côte d'Ivoire":'CIV','Burma':'MMR','Turkey':'TUR','Kyrgyzstan':'KGZ','Czechia':'CZE','Eswatini':'SWZ','Timor-Leste':'TLS','Sao Tome and Principe':'STP'})
bad=set()
def iso(n):
  n=n.strip()
  if 'Ivoire' in n:return 'CIV'
  n=re.sub(r'\s*\d+(, ?\d+)*$','',n)
  if n in EN:return EN[n]
  bad.add(n);return None
A=[r.split('|') for r in '''ble|Wheat|Blé|Pain, pâtes, biscuits|blé,farines de blé
mais|Maize (corn)|Maïs|Nourrit surtout les animaux, sert aussi aux carburants|maïs
riz|Rice|Riz (paddy)|Aliment de base en Asie, récolté avec son enveloppe|riz
orge|Barley|Orge|Alimentation animale et bière|
soja|Soya beans|Soja|Nourrit les élevages, donne de l'huile|soja,tourteaux de soja
pommeterre|Potatoes|Pommes de terre|Aliment de base|
manioc|Cassava, fresh|Manioc|Aliment de base en Afrique|manioc
igname|Yams|Igname|Aliment de base en Afrique de l'Ouest|
cafe|Coffee, green|Café vert|Cultivé au Sud, bu surtout au Nord|café
cacao|Cocoa beans|Fèves de cacao|Chocolat|fèves de cacao,pâte de cacao
the|Tea leaves|Feuilles de thé|Poids des feuilles fraîches|thé
canne|Sugar cane|Canne à sucre|Sucre, éthanol|sucre brut
betterave|Sugar beet|Betterave à sucre|Sucre en Europe|
banane|Bananas|Bananes|Le fruit frais le plus exporté|bananes
plantain|Plantains and cooking bananas|Bananes plantains|Se mangent cuites|
ananas|Pineapples|Ananas|Frais, en jus ou en boîte|fruits tropicaux
mangue|Mangoes, guavas and mangosteens|Mangues et goyaves|Consommées surtout sur place|fruits tropicaux
avocat|Avocados|Avocats|Demande en forte hausse au Nord|
orange|Oranges|Oranges|Fruit frais et jus|
citron|Lemons and limes|Citrons et citrons verts|Cuisine, boissons|
pomme|Apples|Pommes|Le fruit des climats tempérés|
raisin|Grapes|Raisin|Vin, raisin frais, raisins secs|raisin,vin
fraise|Strawberries|Fraises|Fragiles, voyagent peu|
tomate|Tomatoes|Tomates|Fraîches, en conserve, en sauce|tomates
oignon|Onions and shallots, dry (excluding dehydrated)|Oignons|Cuisine du monde entier|
olive|Olives|Olives|Surtout pour l'huile|huile d'olive
palme|Oil palm fruit|Fruits du palmier à huile|L'huile la plus échangée au monde|huile de palme
tournesol|Sunflower seed|Tournesol|Huile de cuisine|huiles de graines
colza|Rape or colza seed|Colza|Huile, carburant|
arachide|Groundnuts, excluding shelled|Arachides|Huile, pâte, apéritif|arachides
coco|Coconuts, in shell|Noix de coco|Huile, eau, fibre|huile de coco,coprah
noisette|Hazelnuts, in shell|Noisettes|Pâtes à tartiner|
amande|Almonds, in shell|Amandes|Presque toutes exportées de Californie|
cajou|Cashew nuts, in shell|Noix de cajou|Souvent décortiquées loin du champ|noix de coco, du Brésil et de cajou
pistache|Pistachios, in shell|Pistaches|Apéritif, pâtisserie|
vanille|Vanilla, raw|Vanille|Une des épices les plus chères|vanille
poivre|Pepper (Piper spp.), raw|Poivre|L'épice des grandes routes anciennes|
girofle|Cloves (whole stems), raw|Clous de girofle|Épice, cigarettes, parfum|clous de girofle
cannelle|Cinnamon and cinnamon-tree flowers, raw|Cannelle|Épice|
gingembre|Ginger, raw|Gingembre|Épice, boissons|
piment|Chillies and peppers, dry (Capsicum spp., Pimenta spp.), raw|Piments secs|Venus d'Amérique, adoptés par l'Asie|
datte|Dates|Dattes|Fruit des oasis|
coton|Seed cotton, unginned|Coton brut (avec graines)|Vêtements|coton,fil de coton
jute|Jute, raw or retted|Jute|Sacs, cordes|
caoutchouc|Natural rubber in primary forms|Caoutchouc naturel|Pneus|caoutchouc
tabac|Unmanufactured tobacco|Tabac brut|Cigarettes|tabac
lentille|Lentils, dry|Lentilles|Protéines végétales|légumes secs
poischiche|Chick peas, dry|Pois chiches|Houmous, currys|légumes secs
sesame|Sesame seed|Sésame|Huile, pâtisserie|graines oléagineuses'''.split('\n')]
rows=list(csv.DictReader(open(M+'crop-production-prediction/outputs/cleaned_crop_data.csv',encoding='latin-1')))
P=[]
for id,it,n,us,g in A:
  Y={}
  for r in rows:
    if r['item']!=it or r['area']=='China':continue
    a=r['area'].encode('latin-1').decode('utf-8','replace') if 'rkiye' in r['area'] else r['area']
    a='Türkiye' if 'rkiye' in a else a
    v=float(r['production'] or 0)
    if v>0:Y.setdefault(int(r['year']),{})[iso(a)]=v
  l=sorted(((i,v) for i,v in Y[2023].items() if i),key=lambda x:-x[1]);w=sum(Y[2023].values())
  P.append(dict(id=id,c='agri',n=n,us=us,y=2023,u='t',w=round(w),l=[[i,round(v)] for i,v in l[:20]],h=[[y,round(sum(Y[y].values()))] for y in sorted(Y)],g=g.split(',')if g and id!='cajou' else [g] if g else [],s='fao',nb=len(l)))
# minerais suivis dans le dépôt vérifié
mt=list(csv.DictReader(open(M+'metals-production-by-country/data/usgs-mcs-country-production.csv')))
rs=list(csv.DictReader(open(M+'metals-production-by-country/data/usgs-mcs-country-reserves.csv')))
T=[('fer','iron-ore','usable_ore','Minerai de fer','Acier : navires, rails, immeubles',1000,'minerai de fer'),('cuivre','copper','mine','Cuivre','Fils électriques, moteurs, réseaux',1000,'minerai de cuivre,cuivre raffiné,cuivre brut'),('cuivreraf','copper','refinery','Cuivre raffiné','Le métal prêt à l\'emploi',1000,'cuivre raffiné'),('alu','aluminium','smelter','Aluminium','Avions, canettes, fenêtres',1000,'aluminium'),('nickel','nickel','mine','Nickel','Acier inoxydable, batteries',1,'nickel,minerai de nickel'),('zinc','zinc','mine','Zinc','Protège l\'acier de la rouille',1000,'minerai de zinc'),('plomb','lead','mine','Plomb','Batteries de voitures classiques',1000,'minerai de plomb'),('etain','tin','mine','Étain','Soudures électroniques',1,'minerai d\'étain'),('lithium','lithium','mine','Lithium','Batteries',1,'carbonates')]
for id,m,b,n,us,k,g in T:
  f=lambda y:[x for x in mt if x['metal']==m and x['basis']==b and x['year']==str(y)]
  q=lambda x:float(x['quantity'])*k if x['quantity'] else None
  l=sorted(((iso(x['country']),q(x)) for x in f(2025) if x['row_type']=='country_or_territory' and q(x)),key=lambda x:-x[1]);w=[q(x) for x in f(2025) if x['country']=='World'][0]
  P.append(dict(id=id,c='mine',n=n,us=us,y=2025,u='t',w=round(w),l=[[i,round(v)] for i,v in l if i],g=g.split(','),s='usgs26',est=1))
N=[('cobalt','cobalt',None,'Cobalt','Batteries, turbines',1,'cobalt'),('terresrares','rare-earths',None,'Terres rares','Aimants de moteurs et d\'éoliennes',1,'minerais de terres rares'),('graphite','graphite',None,'Graphite naturel','Batteries',1,''),('argent','silver',None,'Argent','Panneaux solaires, électronique, bijoux',1,'minerais de métaux précieux'),('manganese','manganese',None,'Manganèse','Acier, batteries',1000,'minerai de manganèse'),('chrome','chromium',None,'Chrome','Acier inoxydable',1000,'ferroalliages'),('tungstene','tungsten',None,'Tungstène','Outils très durs',1,'minerai de tungstène'),('tantale','tantalum',None,'Tantale','Condensateurs de téléphones',1,''),('niobium','niobium',None,'Niobium','Aciers spéciaux',1,''),('molybdene','molybdenum',None,'Molybdène','Aciers résistants',1,''),('vanadium','vanadium',None,'Vanadium','Aciers, grandes batteries',1,''),('antimoine','antimony',None,'Antimoine','Retardateurs de flamme, munitions',1,'antimoine'),('potasse','potash',None,'Potasse','Engrais',1000,'engrais'),('phosphate','phosphate',None,'Phosphate','Engrais',1000,'phosphates,engrais'),('magnesium','magnesium',None,'Magnésium','Alliages légers',1000,''),('gallium','gallium',None,'Gallium','Puces, LED',.001,''),('platine','platinum-group-metals','Platinum','Platine','Pots catalytiques, bijoux',.001,'platine'),('palladium','platinum-group-metals','Palladium','Palladium','Pots catalytiques',.001,'platine'),('indium','indium',None,'Indium','Écrans tactiles',1,'')]
for id,s,sub,n,us,k,g in N:
  d=json.load(open(M+f'usgs-mineral-commodity-summaries/data/audit/{s}/data.json'));l=[];w=None
  for r in d['world_production']:
    v=(r['sub_metal_production_latest'] or {}).get(sub) if sub else r['production_latest_year']
    c=r['country'].lower()
    if 'world' in c:w=v if v else w;continue
    if 'other' in c or not v:continue
    i=iso(r['country']); 
    if i:l.append([i,round(v*k,3) if k<1 else round(v*k)])
  l.sort(key=lambda x:-x[1]);tot=w*k if w else None
  sm=sum(v for i,v in l);print(n,'monde',tot,'somme',round(sm),[(i,v) for i,v in l[:3]],[r['country'] for r in d['world_production'] if 'orld' in r['country'] or 'ther' in r['country']])
  P.append(dict(id=id,c='mine',n=n,us=us,y=2025,u='t',w=tot,l=l,g=[x for x in g.split(',') if x],s='usgs26',est=1))
E={}
for r in csv.DictReader(open('../raw/energy.csv')):
  for k in('oil_production','gas_production','coal_production'):
    if r['year']=='2024' and r[k]:
      i='WLD' if r['country']=='World' else r['iso_code']
      if len(i)==3:E.setdefault(k,{})[i]=float(r[k])
for id,k,n,us,g in(('petrole','oil_production','Pétrole','Transports, plastiques','pétrole brut'),('gaz','gas_production','Gaz naturel','Chauffage, électricité, engrais','gaz naturel'),('charbon','coal_production','Charbon','Électricité, acier','charbon')):
  w=E[k].pop('WLD');l=sorted(E[k].items(),key=lambda x:-x[1]);P.append(dict(id=id,c='ener',n=n,us=us,y=2024,u='TWh',w=round(w),l=[[i,round(v)] for i,v in l if v>=1][:20],g=[g],s='owe'))
print('non reconnus',bad)
for p in P:
  s=sum(v for i,v in p['l']);assert p['l'],p['id']
  if p['w'] and (s>p['w']*1.06):print('!! somme',p['n'],s,p['w'])
json.dump(P,open('prod.json','w'),ensure_ascii=False)
# ports et aéroports
bad.clear();W=[];Z={'Major':4,'Minor':3,'Small':2,'Very Small':1}
WN={'Turkiye':'TUR','China - Hong Kong':'HKG','Korea':'KOR'}
for p in json.load(open(M+'ports/ports.json'))['ports']:
  if not p.get('port_size') or p['port_size']=='unknown':continue
  i=WN.get(p['country']) or iso(p['country'])
  n=p['wpi_port_name'];n=re.sub(r"(^|[\s\-(/'])([a-zà-ÿ])",lambda m:m[1]+m[2].upper(),n.lower());n=re.sub(r"\b(De|Du|La|Le|Les|Des|Del|Of|Da|Do|Di|And|En|Sur)\b",lambda m:m[1].lower(),n);n=n[0].upper()+n[1:]
  dp=p.get('cargo_pier_depth_max_m');W.append([n,i,[p['longitude'],p['latitude']],Z[p['port_size']],1 if p['max_vessel_size']=='large vessels' else 0,dp])
print('ports',len(W),'sans pays',bad)
AP=[]
i2={r['ISO3166-1-Alpha-2']:r['ISO3166-1-Alpha-3'] for r in csv.DictReader(open('../raw/country-codes.csv'))};i2['XK']='XKX';i2['NA']='NAM'
for r in csv.DictReader(open('../raw/airports.csv')):
  if r['iata_code'] and r['scheduled_service']=='yes' and r['type'] in('large_airport','medium_airport','small_airport'):
    AP.append([r['name'].replace(' International Airport','').replace(' Airport',''),r['iata_code'],i2.get(r['iso_country'],''),[float(r['longitude_deg']),float(r['latitude_deg'])],3 if r['type'][0]=='l' else 2 if r['type'][0]=='m' else 1,r['municipality']])
print('aéroports',len(AP),sum(a[4]==3 for a in AP));json.dump({'W':W,'A':AP},open('lieux.json','w'),ensure_ascii=False)
