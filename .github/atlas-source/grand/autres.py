# Récoltes (FAO), centrales électriques (WRI), lignes aériennes (OpenFlights, juin 2014) -> app/chiffres2/
import csv,json,gzip,os,re,collections,math
B='../../raw/big/';OUT='../../app/chiffres2/';N=json.load(open('../pays.json'));C=set(N['C'])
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
# flotte marchande par pavillon (CNUCED), 2011-2026 : tonnes de port en lourd, navires, jauge, âge moyen
num={r[h.index('M49')].zfill(3):r[h.index('ISO3166-1-Alpha-3')] for r in W[1:]};TY=['All ships','Container ships','Bulk carriers','Oil tankers','General cargo ships','Other ships'];FL={};nf=0;NF={};an=set()
for r in csv.DictReader(open(B+'datasets_merchant-fleet-by-flag/data/merchant-fleet.csv')):
    c=num.get(r['code']) or {'China, Taiwan Province of':'TWN'}.get(r['flag'])
    if not c:NF[r['flag']]=NF.get(r['flag'],0)+1;c='_'+r['flag']
    y=int(r['year']);an.add(y);e=FL.setdefault(c,{}).setdefault(TY.index(r['ship_type']),[{},{},{},{}])
    for k,f in enumerate(('deadweight_tonnes','ships','gross_tonnage','average_age_years')):
        if r[f]!='':v=float(r[f]);e[k][y]=int(v) if v==int(v) else v;nf+=1
ser=lambda d:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] if d else []
w('m-flotte.dat',{c:{k:[ser(d) for d in x] for k,x in o.items()} for c,o in FL.items() if c[0]!='_'});print(nf,'flotte',sorted(an)[:2],max(an),NF)
json.dump({'recoltes':n,'centrales':m*4,'flotte':nf,'items':IT},open('autres.json','w'),ensure_ascii=False)
