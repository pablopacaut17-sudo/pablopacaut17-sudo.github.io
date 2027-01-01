import json,glob,re,html,csv,collections
R='../raw/';W={'meta','oceans','world','antarctica'}
T=dict(x.split('=',1) for x in open('trad.txt').read().strip().split('|'))
cc=list(csv.DictReader(open(R+'country-codes.csv')))
fr=json.load(open('../lib/i18n-iso-countries-7.14.0/package/langs/fr.json'))['countries']
def frn(a2):
  v=fr.get(a2);v=v[0] if isinstance(v,list) else v
  return {'US':'États-Unis','RU':'Russie','KR':'Corée du Sud','KP':'Corée du Nord','IR':'Iran','SY':'Syrie','LA':'Laos','VN':'Viêt Nam','TW':'Taïwan','HK':'Hong Kong','MO':'Macao','CD':'RD Congo','CG':'Congo','TZ':'Tanzanie','MD':'Moldavie','BO':'Bolivie','VE':'Venezuela','GB':'Royaume-Uni','MK':'Macédoine du Nord','XK':'Kosovo','PS':'Palestine','CZ':'Tchéquie','FM':'Micronésie','LY':'Libye','CI':"Côte d'Ivoire",'SZ':'Eswatini','TR':'Turquie','NL':'Pays-Bas','CV':'Cap-Vert','VA':'Vatican','BN':'Brunei','MM':'Birmanie (Myanmar)','CF':'République centrafricaine','DO':'République dominicaine','SA':'Arabie saoudite','AE':'Émirats arabes unis','NG':'Nigeria','LR':'Liberia','SX':'Saint-Martin (Pays-Bas)','MF':'Saint-Martin (France)','IO':"Territoire britannique de l'océan Indien"}.get(a2,v)
F2={};EN={};NUM={};NAME={}
for c in cc:
  i=c['ISO3166-1-Alpha-3'];a2=c['ISO3166-1-Alpha-2']
  if not i:continue
  for f in c['FIPS'].split(','):F2[f.strip().lower()]=i
  NAME[i]=frn(a2) or c['CLDR display name'];EN[c['CLDR display name']]=i
  if c['ISO3166-1-numeric']:NUM[c['ISO3166-1-numeric'].zfill(3)]=i
F2.update({'kv':'XKX','gz':None,'we':'PSE','cs':'CRI','od':'SSD','su':'SDN','ri':'SRB','mj':'MNE','tt':'TLS','hk':'HKG','tw':'TWN','mc':'MAC','fr':'FRA'})
NAME['XKX']='Kosovo'
EN.update({'USA':'USA','US':'USA','United States':'USA','S. Korea':'KOR','South Korea':'KOR','UAE':'ARE','NZ':'NZL','Trinidad & Tobago':'TTO','Czechia':'CZE','Hong Kong':'HKG','Taiwan':'TWN','Russia':'RUS','Turkey':'TUR','DRC':'COD',"Cote d'Ivoire":'CIV','Vietnam':'VNM','Bosnia & Herzegovina':'BIH','St. Vincent & the Grenadines':'VCT','St. Lucia':'LCA','St. Kitts & Nevis':'KNA','Antigua & Barbuda':'ATG','Antigua and Barbuda':'ATG','British Virgin Islands':'VGB','North Macedonia':'MKD','Congo':'COG','Bahamas':'BHS','Iran':'IRN','Kyrgyzstan':'KGZ','UK':'GBR','Burma':'MMR','Laos':'LAO','Syria':'SYR','Tanzania':'TZA','Gambia':'GMB'})
M={'trillion':1e3,'billion':1,'million':1e-3}
txt=lambda o:html.unescape(re.sub('<.*?>',' ',(o or {}).get('text',''))).replace('\xa0',' ').strip()
def money(s):
  m=re.search(r'\$([\d.,]+)\s*(trillion|billion|million)?',s);y=re.search(r'\((\d{4})',s)
  if not m or not y:return None
  v=float(m[1].replace(',',''))*(M[m[2]] if m[2] else 1e-9)
  return [int(y[1]),float(f'{v:.5g}')]
def series(o):
  r=[money(txt(v)) for k,v in (o or {}).items() if isinstance(v,dict)]
  return sorted([x for x in r if x])
unk=collections.Counter()
def partners(o):
  t=txt(o);y=re.search(r'\((\d{4})',t)
  t=re.sub(r'(Congo|Bahamas|Gambia), (?:Republic of the|The)',r'\1',t);t=t.replace('Republic of the Congo','Congo')
  r=[]
  for n,lt,p in re.findall(r'([^,;]+?) (<?)(\d+(?:\.\d+)?)%',t):
    if lt:continue
    i=EN.get(n.strip())
    if not i:unk[n.strip()]+=1;continue
    r.append([i,float(p)])
  return [int(y[1]),r] if y and r else None
def goods(o):
  t=txt(o);y=re.search(r'\((\d{4})',t);t=re.sub(r'\(\d{4}.*','',t)
  r=[x.strip() for x in re.split(r'[,;]',t)];out=[]
  for x in r:
    if not x:continue
    if x not in T:unk['!'+x]+=1;continue
    if T[x] not in out:out.append(T[x])
  return [int(y[1]) if y else None,out] if out else None
def num(o):
  t=txt(o);m=re.match(r'([\d,]+)',t);y=re.search(r'\((\d{4})',t)
  return [int(y[1]) if y else None,int(m[1].replace(',',''))] if m else None
gdp=collections.defaultdict(list);pop={}
for r in csv.DictReader(open(R+'gdp.csv')):
  if r['Value']:gdp[r['Country Code']].append([int(r['Year']),round(float(r['Value'])/1e9,3)])
for r in csv.DictReader(open(R+'pop.csv')):
  if r['Value']:
    i=r['Country Code'];y=int(r['Year'])
    if i not in pop or y>pop[i][0]:pop[i]=[y,int(float(r['Value']))]
OW={}
def ow(f,ks,mn=1900):
  for r in csv.DictReader(open(R+f)):
    i=r['iso_code'];i='WLD' if r['country']=='World' else ('XKX' if r['country']=='Kosovo' else i)
    if len(i)!=3:continue
    for k,k2 in ks.items():
      if r.get(k) and int(r['year'])>=mn:OW.setdefault(i,{}).setdefault(k2,[]).append([int(r['year']),float(f"{float(r[k]):.4g}")])
ow('energy.csv',{'renewables_share_elec':'re','nuclear_share_elec':'nu','fossil_share_elec':'fo','electricity_generation':'el','oil_production':'oil','gas_production':'gaz','coal_production':'cha','primary_energy_consumption':'en','fossil_share_energy':'fe','solar_share_elec':'so','wind_share_elec':'wi','hydro_share_elec':'hy','coal_share_elec':'ce','gas_share_elec':'ge'},1965)
ow('co2.csv',{'co2':'co','co2_per_capita':'ch','trade_co2_share':'ct','trade_co2':'cx'},1960)
BM={r['iso_a3']:[2026,round(float(r['dollar_price']),2)] for r in csv.DictReader(open(R+'mc/big-mac-data/output-data/big-mac-full-index.csv')) if r['date']=='2026-07-01'}
EUR='AUT BEL BGR HRV CYP EST FIN FRA DEU GRC IRL ITA LVA LTU LUX MLT NLD PRT SVK SVN ESP'.split()
import glob
FOR={}
for r in csv.DictReader(open(glob.glob(R+'mc/owid-datasets/datasets/Forest land*/*.csv')[0])):
  if r['Year']=='2020' and r['Forest cover'] and EN.get(r['Entity']):FOR[EN[r['Entity']]]=[2020,round(float(r['Forest cover']),1)]
L=lambda i,k:(OW.get(i,{}).get(k) or [None])[-1]
def pct(o):
  t=txt(o);m=re.match(r'(-?[\d.]+)',t);y=re.search(r'\((\d{4})',t)
  return [int(y[1]),float(m[1])] if m and y else None
def pctl(o):
  r=[pct(v) for k,v in (o or {}).items() if isinstance(v,dict)];r=sorted(x for x in r if x);return r[-1] if r else None
MIG={}
for l in open('migrants.txt'):
  n,v=l.rsplit('|',1);n=n.strip();i={'Russian Federation':'RUS','Lebanese Republic':'LBN','Ethiopia PDR':'ETH','Taiwan Province of China':'TWN','Congo DR':'COD','Hong Kong SAR':'HKG'}.get(n) or EN[n];MIG[i]=int(v.replace(',',''))
C={}
for f in sorted(glob.glob(R+'factbook.json-master/*/*.json')):
  reg=f.split('/')[-2]
  if reg in W:continue
  g=f.split('/')[-1][:-5];i=F2.get(g)
  if not i or i in C:
    if g not in('we',):print('skip',g,i)
    continue
  d=json.load(open(f));e=d.get('Economy',{});t=d.get('Transportation',{})
  c=dict(n=NAME[i],r=reg,x=series(e.get('Exports')),m=series(e.get('Imports')),xp=partners(e.get('Exports - partners')),mp=partners(e.get('Imports - partners')),xg=goods(e.get('Exports - commodities')),mg=goods(e.get('Imports - commodities')),
   g=gdp.get(i) or [],go=money(txt(e.get('GDP (official exchange rate)'))),p=pop.get(i),
   ap=num(t.get('Airports')),rw=num((t.get('Railways') or {}).get('total')),mm=num((t.get('Merchant marine') or {}).get('total')),po=num((t.get('Ports') or {}).get('total ports')),kp=txt((t.get('Ports') or {}).get('key ports')) or None)
  co=d.get('Communications',{});pe=d.get('People and Society',{})
  c.update(net=pct((co.get('Internet users') or {}).get('percent of population')),urb=pct((pe.get('Urbanization') or {}).get('urban population')),nm=pct(pe.get('Net migration rate')),rem=pctl(e.get('Remittances')),ref=num((((d.get('Transnational Issues') or {}).get('Refugees and internally displaced persons') or {}).get('refugees'))),gini=pctl(e.get('Gini Index coefficient - distribution of family income')),cho=pctl(e.get('Unemployment rate')),inf=pctl(e.get('Inflation rate (consumer prices)')),sec=[pct((e.get('GDP - composition, by sector of origin') or {}).get(k)) for k in('agriculture','industry','services')],mi=[2024,MIG[i]] if i in MIG else None)
  if not all(c['sec']):c['sec']=None
  a=re.match(r'([\d.,]+)( million)?',txt(next((v for k,v in (d.get('Geography',{}).get('Area') or {}).items() if k.strip()=='total'),None)))
  c['sup']=float(a[1].replace(',',''))*(1e6 if a[2] else 1) if a and a[1].strip('.,') else None
  for k in('re','nu','fo','oil','gaz','cha','en','ch','ct'):c[k]=L(i,k)
  for k in('oil','gaz','cha'):
    if c[k] and (c[k][1]==0 or c[k][0]<2023):c[k]=None
  c['co']=OW.get(i,{}).get('co')
  le=(pe.get('Life expectancy at birth') or {}).get('total population');t=txt(le);m=re.match(r'([\d.]+) years.*?\((\d{4})',t);c['vie']=[int(m[2]),float(m[1])] if m else None
  t=txt(pe.get('Total fertility rate'));m=re.match(r'([\d.]+) children.*?\((\d{4})',t);c['fec']=[int(m[2]),float(m[1])] if m else None
  c['mil']=pctl((d.get('Military and Security') or {}).get('Military expenditures'))
  c['bm']=BM.get(i) or (BM['EUZ'] if i in EUR else None);c['bois']=FOR.get(i)
  if not(c['x'] or c['xp'] or c['g']):continue
  C[i]={k:v for k,v in c.items() if v}
print(len(C),unk);print({k:v for k,v in C['FRA'].items() if k!='g'});print(sum('x' in c for c in C.values()),sum('xp' in c for c in C.values()),sum('g' in c for c in C.values()))
WO=OW['WLD'];json.dump({k:WO[k] for k in('oil','gaz','cha','co','re','nu','fo','so','wi','hy','ce','ge','en','fe')},open('monde.json','w'))
tx=[(i,OW[i]['cx'][-1]) for i in OW if i!='WLD' and OW[i].get('cx')];pos=sum(v[1] for i,v in tx if v[1]>0 and v[0]==2024);print('CO2 importé net',pos,pos/[v for y,v in WO['co'] if y==2024][0])
for k in('vie','fec','mil','bm','bois','net','urb','nm','rem','ref','gini','cho','inf','sec','mi','sup','re','oil','gaz','cha','en','ch','ct','co'):print(k,sum(k in c for c in C.values()),end=' ')
json.dump({'C':C,'NUM':NUM,'NAME':NAME},open('pays.json','w'),ensure_ascii=False,separators=(',',':'))
