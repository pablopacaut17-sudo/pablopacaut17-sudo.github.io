# Version 20 : diffusion des inventions (CHAT, Comin et Hobijn) -> g-inventions.dat, ramené au nombre d'habitants
import csv,gzip,json,collections as co
C=json.load(open('../pays.json'))['C'];en={}
for r in csv.DictReader(open('../../raw/country-codes.csv')):
    for k in('official_name_en','CLDR display name'):
        if r.get(k):en[r[k]]=r['ISO3166-1-Alpha-3']
en.update({'United States':'USA','United Kingdom':'GBR','Russia':'RUS','Burma':'MMR','Bosnia-Herzegovina':'BIH','Czech Republic':'CZE','Democratic Republic of the Congo':'COD','Republic of the Congo':'COG','Ivory Coast':'CIV','Hong Kong':'HKG','Iran':'IRN','Laos':'LAO','Macedonia':'MKD','Moldova':'MDA','Slovak Republic':'SVK','South Korea':'KOR','Swaziland':'SWZ','Syria':'SYR','Taiwan':'TWN','Tanzania':'TZA','Turkey':'TUR','Venezuala':'VEN','Vietnam':'VNM','Bolivia':'BOL','Netherlands':'NLD'})
R=list(csv.DictReader(open('../../raw/ds/historical-adoption-of-technology/data/historical-adoption-of-technology.csv')))
# code, multiplicateur vers l'unité, diviseur (habitants)
T={'rail':('railline',1,1e6),'tel':('telephone',1,100),'telg':('telegram',1e6,1),'mail':('mail',1e6,1),'elec':('elecprod',1,1),'car':('vehicle_car',1,100),'radio':('radio',1e3,100),'tv':('tv',1,100),'mob':('cellphone',1,100)}
num=lambda s:float(s) if s and s.strip() else None
P={};V={k:{} for k in T};F={};bad=set();out=[]
for r in R:
    i=en.get(r['country_name'])
    if not i or i not in C:bad.add(r['country_name']);continue
    y=int(r['year']);p=num(r['xlpopulation'])
    if p:P.setdefault(i,{})[y]=p*1e3
    for k,(c,m,d) in T.items():
        v=num(r[c])
        if v is not None and v>0:V[k].setdefault(i,{})[y]=v*m
def pop(i,y):
    p=P.get(i)
    if not p:return None
    if y in p:return p[y]
    a=[z for z in p if z<y];b=[z for z in p if z>y]
    if a and b and min(b)-max(a)<=12:
        a,b=max(a),min(b);return p[a]+(p[b]-p[a])*(y-a)/(b-a)
    if a and y-max(a)<=2:return p[max(a)]
    return None
s4=lambda v:float('%.4g'%v);O={};n=0
for k,(c,m,d) in T.items():
    o={}
    for i,s in V[k].items():
        q={y:v/pop(i,y)*d for y,v in s.items() if pop(i,y)};ys=sorted(q);w=dict(q)
        # point isolé très loin de ses deux voisins : écarté
        for a,b,e in zip(ys,ys[1:],ys[2:]):
            if e-a<=6 and (w[b]>3*max(w[a],w[e]) or w[b]<min(w[a],w[e])/3):out.append((k,i,b,s4(w[a]),s4(w[b]),s4(w[e])));q[b]=None
        q={y:v for y,v in q.items() if v is not None}
        # chute de plus de 80 % sans retour après 1950 : rupture d'unité dans la source, la suite est écartée
        ys=sorted(q)
        for a,b in zip(ys,ys[1:]):
            if b>1950 and b-a<=3 and q[b]<q[a]/5:out.append((k,i,b,s4(q[a]),s4(q[b]),'fin'));q={y:v for y,v in q.items() if y<=a};break
            if b-a<=3 and k in('tv','tel','car') and q[b]>12*q[a] and q[a]>1:out.append((k,i,b,s4(q[a]),s4(q[b]),'saut'));q={y:v for y,v in q.items() if y<=a};break
        if k=='rail' and q and max(q.values())>9000:out.append((k,i,'unité douteuse',max(q.values())));continue
        if len(q)<5:continue
        a,b=min(q),max(q);o[i]=[a]+[s4(q[y]) if y in q else None for y in range(a,b+1)];n+=len(q)
    O[k]=o;F[k]={i:min(s) for i,s in V[k].items()}
O['rail0']=F['rail'];n+=len(F['rail'])
t=json.dumps(O,separators=(',',':')).replace('null','');b=gzip.compress(t.encode(),9,mtime=0);open('../../app/chiffres2/g-inventions.dat','wb').write(b)
print('écartés',len(out),out[:20]);print('ignorés',sorted(bad));print({k:(len(o),max((v,i) for i,s in o.items() for v in s[1:] if v)) for k,o in O.items() if k!='rail0'},n,len(b))
p='../../app/grand.js';s=open(p).read();G=json.loads(s[s.index('=')+1:].strip().rstrip(';'));old=G['d'].get('v20',0);G['d']['v20']=n;G['n']+=n-old
G['f']=[f for f in G['f'] if f[0]!='g-inventions.dat']+[['g-inventions.dat',len(b)]];open(p,'w').write('window.GD='+json.dumps(G,ensure_ascii=False,separators=(',',':'))+';\n');print(G['n'])
for k,i,y in[('car','USA',2000),('tel','FRA',1985),('rail','FRA',1914),('radio','USA',1938),('tv','IND',2001),('mob','FRA',2002),('elec','FRA',2001),('mail','FRA',1993),('telg','USA',1930)]:
    s=O[k][i];print(k,i,y,s[1+y-s[0]] if y-s[0]+1<len(s) else '-')
