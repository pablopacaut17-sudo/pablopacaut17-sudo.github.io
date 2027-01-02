# Version 30 : prix Nobel (base CC0) -> g-nobel.dat
import csv,gzip,json,collections as co,re
src=open('plus29.py').read();i=src.index("EN={r[k]");j=src.index("NB=co.Counter()");exec(src[i:j])
EN.update({'Guadeloupe, France':'FRA','Tunisia':'TUN','Soviet Union':'RUS','Alsace (then Germany, now France)':'FRA','Czechoslovakia':'CZE','Federal Republic of Germany':'DEU','Hong Kong':'HKG'})
K=['Chemistry','Economic Sciences','Literature','Peace','Physics','Physiology or Medicine'];L=[];mq=co.Counter()
for r in csv.DictReader(open('../../raw/ds/nobel-prizes/data/nobel-awards.csv')):
    b=EN.get(r['birth_country_now'],'');a=EN.get(r['affiliation_country_now'],'')
    for x,k in((r['birth_country_now'],b),(r['affiliation_country_now'],a)):
        if x and not k:mq[x]+=1
    L.append([int(r['year']),K.index(r['category']),r['name'],b,a,{'male':1,'female':2}.get(r['gender'],0)])
L.sort(key=lambda a:(-a[0],a[1]));print(mq,len(L),L[:3],co.Counter(a[5] for a in L))
b=gzip.compress(json.dumps(L,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0);open('../../app/chiffres2/g-nobel.dat','wb').write(b)
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));n=len(L)*5;o=J['d'].get('v30',0);J['d']['v30']=n;J['n']+=n-o;J['f']=[f for f in J['f'] if f[0]!='g-nobel.dat']+[['g-nobel.dat',len(b)]];open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n')
# codes à deux lettres, pour les drapeaux
C=json.load(open('../pays.json'))['C'];A={r['ISO3166-1-Alpha-3']:r['ISO3166-1-Alpha-2'] for r in csv.DictReader(open('../../raw/country-codes.csv'))};A['NAM']='NA';A['XKX']='XK'
open('/tmp/drap.txt','w').write(' '.join(i+A[i] for i in C if A.get(i)));print([i for i in C if not A.get(i)])
