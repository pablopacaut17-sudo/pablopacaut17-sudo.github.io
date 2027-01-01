# Indicateurs Banque mondiale (WDI, dépôt open-numbers) et Our World in Data -> app/chiffres2/i-*.dat
import csv,os,re,json,gzip,sys
B='../../raw/big/';W=B+'open-numbers_ddf--open_numbers--world_development_indicators/datapoints/ddf--datapoints--%s--by--%s--time.csv'
OUT='../../app/chiffres2/';os.makedirs(OUT,exist_ok=True)
ISO=set(json.load(open('../pays.json'))['C']) if isinstance(json.load(open('../pays.json'))['C'],dict) else set(json.load(open('../pays.json'))['C'])
fn=json.load(open('../pays.json'));ISO=set(fn['C'])
def s4(v):
    v=float(v)
    if v==0:return 0
    r=float('%.4g'%v);return int(r) if r==int(r) else r
ow={}
for p,f in(('e',B+'owid_energy-data/owid-energy-data.csv'),('c',B+'owid_co2-data/owid-co2-data.csv')):
    ow[p]=[r for r in csv.DictReader(open(f)) if r['iso_code'] in ISO or r['country']=='World']
th=[];cur=None;tot=0;mq=[]
def ser(d):
    ys=sorted(d);a,b=ys[0],ys[-1];return [a]+[d.get(y) for y in range(a,b+1)]
for l in open('ind_tout.txt'):
    l=l.rstrip('\n')
    if not l:continue
    if l[0]=='#':cur={'n':l[2:],'i':[]};th.append(cur);continue
    c,n,u=l.split('|');D={}
    if c[1]==':':
        k=c[2:];mn=1900 if c[0]=='c' else 1965
        for r in ow[c[0]]:
            if r.get(k) not in('',None) and int(r['year'])>=mn:D.setdefault(r['iso_code'] or 'WLD' if r['country']!='World' else 'WLD',{})[int(r['year'])]=s4(r[k])
    else:
        f=W%(c,'geo')
        if not os.path.exists(f):mq.append(c);continue
        for r in list(csv.reader(open(f)))[1:]:
            i=r[0].upper()
            if i in ISO and r[2]!='':D.setdefault(i,{})[int(r[1])]=s4(r[2])
        g=W%(c,'global')
        if os.path.exists(g):
            for r in list(csv.reader(open(g)))[1:]:
                if r[2]!='' and not(c[:3]=='ne_' and r[1]=='2025'):D.setdefault('WLD',{})[int(r[1])]=s4(r[2])
    nb=sum(len(d) for d in D.values());
    if not D:mq.append(c+' vide');continue
    tot+=nb;ly=max(max(d) for d in D.values());cur['i'].append([c,n,u,nb,len([i for i in D if i!='WLD']),min(min(d) for d in D.values()),ly])
    cur.setdefault('d',{})[c]={i:ser(d) for i,d in D.items()}
M=[]
for k,t in enumerate(th):
    b=json.dumps(t.pop('d'),separators=(',',':')).replace('null','').encode() # trous : ",," réparé à la lecture
    open(OUT+f'i{k}.dat','wb').write(gzip.compress(b,9,mtime=0));M.append([t['n'],t['i']]);print(k,t['n'],len(t['i']),sum(i[3] for i in t['i']),os.path.getsize(OUT+f'i{k}.dat')//1024,'Ko')
json.dump({'th':M,'tot':tot},open('indic.json','w'),ensure_ascii=False,separators=(',',':'))
print('total',tot,'manquants',mq)
