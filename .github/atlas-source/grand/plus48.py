# Version 48 : commerce des États-Unis avec ses voisins, richesse par habitant 1925-1950 -> g-nord.dat
import csv,gzip,json,os
OUT='../../app/chiffres2/';n=0;o={'us':{},'md':{}}
for r in csv.DictReader(open('../../raw/ds/us-trade-by-country/data/annual.csv')):
    k={'Mexico':'MEX','Canada':'CAN','China':'CHN'}.get(r['country'])
    if k and r['months']=='12':o['us'].setdefault(k,[]).append([int(r['year']),round(float(r['imports'])/1000,1),round(float(r['exports'])/1000,1)]);n+=2
for r in csv.DictReader(open('../../raw/ds/gdp-per-capita-long-run/data/maddison-gdp-per-capita.csv')):
    if r['country_code'] in('USA','DEU','FRA','GBR','JPN') and 1925<=int(r['year'])<=1940 and r['gdp_per_capita']:o['md'].setdefault(r['country_code'],[]).append([int(r['year']),round(float(r['gdp_per_capita']))]);n+=1
n+=46+105+80
x=gzip.compress(json.dumps(o,separators=(',',':')).encode(),9,mtime=0)
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));assert not os.path.exists(OUT+'g-nord.dat') or 'v48' in J['d']
J['n']+=n-J['d'].get('v48',0);J['d']['v48']=n;J['f']=[a for a in J['f'] if a[0]!='g-nord.dat']+[['g-nord.dat',len(x)]]
open(OUT+'g-nord.dat','wb').write(x);open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(n,{k:v[-1] for k,v in o['us'].items()},J['n'])
