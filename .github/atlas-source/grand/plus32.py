# Version 32 : taux de change (BCE), inflation mensuelle (FMI), limites planétaires, Amazonie, El Niño, groupes de revenu -> g-actuel.dat ; femmes -> i25.dat (thème 25)
import csv,gzip,json,collections as co
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
fx=rd('euro-exchange-rates/data/daily.csv');last=fx[-1];cur=[c for c in last if c!='date' and last[c]]
me={}
for r in fx:
    for c in cur:
        if r[c]:me.setdefault(r['date'][:7],{})[c]=float(r[c])
ms=sorted(me);FX={'d':last['date'],'c':cur,'t':[float(last[c]) for c in cur],'m':{c:[me[m].get(c) for m in ms] for c in cur},'m0':ms[0]}
im=rd('inflation-monthly/data/monthly.csv');ser=co.defaultdict(dict)
for r in im:
    if r['month']>='2018-01' and r['iso3'].replace('WBG','PSE') in C:ser[r['iso3'].replace('WBG','PSE')][r['month']]=float(r['inflation_pct'])
IN={'s':[[r['month'],float(r['median_inflation_pct']),float(r['share_above_10pct']),int(r['countries_reporting'])] for r in rd('inflation-monthly/data/summary.csv')],'l':{},'m':{}}
for r in rd('inflation-monthly/data/latest.csv'):
    i=r['iso3'].replace('WBG','PSE')
    if i in C:IN['l'][i]=[r['month'],float(r['inflation_pct'])]
al=[f'{y}-{m:02d}' for y in range(2018,2027) for m in range(1,13)]
for i,d in ser.items():
    a=[round(d[m],1) if m in d else None for m in al]
    while a and a[-1] is None:a.pop()
    IN['m'][i]=a
PB=[[r['process'],r['status_2023'],r['status_2026']] for r in rd('planetary-boundaries/data/boundaries.csv')]
AM=[[int(r['year']),int(r['deforestation_km2']),1 if r['preliminary']=='true' else 0] for r in rd('amazon-deforestation/data/annual.csv')]
NI=[[int(r['centre_month'][:4]),int(r['centre_month'][5:7]),float(r['oni'])] for r in rd('el-nino-oni/data/seasons.csv')]
g=rd('world-bank-income-groups/data/income-groups.csv');GR={'n':[[int(r['data_year']),*(int(r[k]) for k in('low','lower_middle','upper_middle','high'))] for r in rd('world-bank-income-groups/data/economies-by-group.csv')],'c':{},'o':{}}
K=['low','lower-middle','upper-middle','high']
for r in rd('world-bank-income-groups/data/current-classification.csv'):
    if r['iso3'] in C and r['income_group'] in K:GR['c'][r['iso3']]=K.index(r['income_group'])
for r in g:
    if r['data_year']=='2000' and r['iso3'] in C and r['income_group'] in K:GR['o'][r['iso3']]=K.index(r['income_group'])
O={'fx':FX,'inf':IN,'pb':PB,'am':AM,'ni':NI,'gr':GR}
print(cur,ms[0],last['date'],len(IN['l']),IN['s'][-4:],PB,AM[-3:],NI[-3:],GR['n'][0],GR['n'][-1],len(GR['c']))
def H(f,k,i='area_code',ok=lambda r:True):
    h={}
    for r in rd(f):
        if r[i] in C and r[k] and ok(r):h.setdefault(r[i],{})[int(r['year'])]=round(float(r[k]),2)
    return h
L=[('q:ecartil','Écart de salaire horaire entre hommes et femmes (monde)','%',H('gender-gap-in-work-by-country/data/pay-gap.csv','pay_gap_pct')),('q:cherch','Part des femmes parmi les chercheurs','%',H('women-researchers/data/countries.csv','women_researchers_pct','iso3')),('q:chefs','Part des femmes parmi les dirigeants et managers (OIT)','%',H('gender-gap-in-work-by-country/data/women-in-management.csv','women_share_pct',ok=lambda r:int(r['year'])<=2025))]
T=[];dat={};n=0
for c,nom,u,h in L:
    nb=sum(map(len,h.values()));n+=nb;T.append([c,nom,u,nb,len(h),min(min(d) for d in h.values()),max(max(d) for d in h.values())]);dat[c]={i:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] for i,d in h.items()}
b=gzip.compress(json.dumps(O,separators=(',',':')).encode(),9,mtime=0);b1=gzip.compress(json.dumps(dat,separators=(',',':')).replace('null','').encode(),9,mtime=0)
nb=lambda o:sum(map(nb,o.values())) if isinstance(o,dict) else sum(map(nb,o)) if isinstance(o,(list,tuple)) else isinstance(o,(int,float))
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));J['th']=J['th'][:25]+[['Femmes et hommes au travail',T]];nt=nb(O);o1,o2=J['d'].get('v32',0),J['d'].get('i25',0);J['d'].update({'v32':nt,'i25':n});J['d']['ind']+=n-o2;J['n']+=nt+n-o1-o2
fs=[['g-actuel.dat',b],['i25.dat',b1]];J['f']=[f for f in J['f'] if f[0] not in('g-actuel.dat','i25.dat')]+[[a,len(x)] for a,x in fs]
for a,x in fs:open(OUT+a,'wb').write(x)
open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(nt,n,len(b),len(b1),T)
