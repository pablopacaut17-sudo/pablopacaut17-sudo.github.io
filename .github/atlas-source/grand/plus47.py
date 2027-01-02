# Version 47 : prix quotidien du Brent pendant la crise d'Ormuz -> g-ormuz.dat
import csv,gzip,json,os
OUT='../../app/chiffres2/';r=[[a,float(b)] for a,b in list(csv.reader(open('../../raw/ds/oil-prices/data/brent-daily.csv')))[1:] if a>='2025-07']
o={'b':r};x=gzip.compress(json.dumps(o,separators=(',',':')).encode(),9,mtime=0)
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));assert not os.path.exists(OUT+'g-ormuz.dat') or 'v47' in J['d']
J['n']+=len(r)-J['d'].get('v47',0);J['d']['v47']=len(r);J['f']=[a for a in J['f'] if a[0]!='g-ormuz.dat']+[['g-ormuz.dat',len(x)]]
open(OUT+'g-ormuz.dat','wb').write(x);open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(len(r),r[-1],J['n'])
