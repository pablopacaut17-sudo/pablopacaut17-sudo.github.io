# Version 42 : gaz en réserve, loyers et prix des logements, dettes publiques, cerisiers de Kyoto -> g-hiver.dat
import csv,gzip,json,collections as co,os
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
CCR=list(csv.DictReader(open('../../raw/country-codes.csv',encoding='utf-8')));I2={r['ISO3166-1-Alpha-2']:r['ISO3166-1-Alpha-3'] for r in CCR if r.get('ISO3166-1-Alpha-2')};I2.update({'EL':'GRC','UK':'GBR','XK':'XKX'})
ic=lambda c:'EU' if c=='EU27' else I2.get(c)
f=lambda v:None if v in('',None) else float(v)
gs=co.defaultdict(list);lo=co.defaultdict(list);dt=co.defaultdict(list)
for r in rd('eu-gas-storage/data/monthly.csv'):
    i=ic(r['country_code'])
    if (i in C or i=='EU') and r['gas_in_store_twh']:gs[i].append([r['month'][:7],f(r['gas_in_store_twh']),f(r['difference_percent'])])
for r in rd('europe-house-prices-and-rents/data/quarterly.csv'):
    i=ic(r['country_code'])
    if (i in C or i=='EU') and (r['house_price_index'] or r['rent_index']):lo[i].append([r['quarter'][:7],f(r['house_price_index']),f(r['rent_index'])])
for r in rd('europe-government-debt/data/quarterly.csv'):
    i=ic(r['country_code'])
    if (i in C or i=='EU') and r['debt_percent_of_gdp']:dt[i].append([r['quarter'][:7],f(r['debt_percent_of_gdp']),round(f(r['debt_million_euros'])/1000,1) if r['debt_million_euros'] else None])
kc=[[int(r['year']),int(r['jma_doy'] or r['historical_doy'])] for r in rd('kyoto-cherry-blossom/data/kyoto-cherry-blossom.csv') if r['jma_doy'] or r['historical_doy']]
o={'gs':gs,'lo':lo,'dt':dt,'kc':kc}
for k in('gs','lo','dt'):print(k,len(o[k]),o[k]['EU'][-1],o[k]['FRA'][-1])
print(len(kc),kc[0],kc[-1])
x=gzip.compress(json.dumps(o,separators=(',',':')).encode(),9,mtime=0);cnt=lambda o:sum(map(cnt,o.values())) if isinstance(o,dict) else sum(map(cnt,o)) if isinstance(o,(list,tuple)) else isinstance(o,(int,float))
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));assert not os.path.exists(OUT+'g-hiver.dat') or 'v42' in J['d']
n=cnt(o);J['n']+=n-J['d'].get('v42',0);J['d']['v42']=n;J['f']=[a for a in J['f'] if a[0]!='g-hiver.dat']+[['g-hiver.dat',len(x)]];open(OUT+'g-hiver.dat','wb').write(x)
open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(n,len(x),J['n'])
