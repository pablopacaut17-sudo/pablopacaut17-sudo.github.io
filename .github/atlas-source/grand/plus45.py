# Version 45 : pétrole et gaz américains, frontière du Mexique, BYD et Tesla, impôts de 143 pays -> g-usa.dat, i32.dat (thème 32)
import csv,gzip,json,collections as co,os
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
N=lambda v:float(v or 0);BCM=28316.8466/1e9
L=rd('us-lng-exports-by-country/data/lng-by-country.csv');last=max(r['month'] for r in L)[:7];y,m=int(last[:4]),int(last[5:]);deb='%d-%02d'%(y-1,m+1) if m<12 else '%d-01'%y
def douze(f,k,g):
    c=co.Counter();mo=set()
    for r in rd(f):
        if deb<=r['month'][:7]<=last:c[r['iso3']]+=N(r[k]);mo.add(r['month'][:7])
    assert len(mo)==12,mo
    return [[i,g(v)] for i,v in c.most_common(20) if i in C]
lg=co.Counter();n12=co.Counter()
for r in rd('us-lng-exports-by-country/data/monthly.csv'):lg[r['month'][:4]]+=N(r['lng_mmcf']);n12[r['month'][:4]]+=1
lga=[[int(a),round(v*BCM,1)] for a,v in lg.items() if n12[a]==12]
lg12=round(sum(N(r['lng_mmcf']) for r in rd('us-lng-exports-by-country/data/monthly.csv') if deb<=r['month'][:7]<=last)*BCM,1)
ca=co.defaultdict(list)
for r in rd('us-crude-oil-exports/data/monthly.csv'):ca[r['month'][:4]].append(N(r['total']))
caa=[[int(a),round(sum(v)/len(v))] for a,v in ca.items() if int(a)>=1990 and len(v)==12]
sp={}
for r in rd('us-strategic-petroleum-reserve/data/spr-weekly.csv'):sp[r['date'][:7]]=[r['date'],round(N(r['spr_stocks'])/1000,1),round(N(r['commercial_stocks'])/1000,1)]
be=[[int(r['fiscal_year']),int(N(r['border_patrol']))] for r in rd('us-border-encounters/data/border-patrol-annual.csv')]
em=[[r['month'],int(N(r['encounters']))] for r in rd('us-border-encounters/data/encounters-monthly.csv')]
ic=[[int(r['fiscal_year']),int(r['ice_removals']),r['data_through']] for r in rd('us-deportations/data/ice-removals-by-year.csv')]
rp=[[int(r['fiscal_year']),int(N(r['removals'])),int(N(r['returns'])),int(N(r['title42_expulsions']))] for r in rd('us-deportations/data/repatriations-by-year.csv') if int(r['fiscal_year'])>=1980]
ts=[[r['quarter'],int(r['value'])] for r in rd('tesla-deliveries/data/tesla-quarterly.csv') if r['measure']=='deliveries' and r['model_group']=='Total']
o={'der':last,'lga':lga,'lg12':lg12,'lgc':douze('us-lng-exports-by-country/data/lng-by-country.csv','lng_mmcf',lambda v:round(v*BCM,1)),'caa':caa,'cac':douze('us-crude-oil-exports/data/by-country.csv','thousand_barrels_a_day',lambda v:round(v/12)),'sp':list(sp.values()),'be':be,'em':em,'ic':ic,'rp':rp,'ts':ts}
for k,v in o.items():print(k,str(v)[:150],'...',str(v)[-90:])
T=rd('tax-revenue-by-country/data/tax-revenue-by-country.csv')
def H(k):
    h={}
    for r in T:
        if r['country_code'] in C and r[k]:h.setdefault(r['country_code'],{})[int(r['year'])]=round(float(r[k]),1)
    return h
I=[('q:imptot','Tous les impôts et cotisations','% du PIB',H('total_tax')),('q:impven','Taxes sur les ventes, comme la TVA','% du PIB',H('goods_services')),('q:imprev','Impôts sur les revenus et les bénéfices','% du PIB',H('income_profits')),('q:impcot','Cotisations sociales','% du PIB',H('social_security')),('q:impprop','Impôts sur la propriété et l\'héritage','% du PIB',H('property'))]
t=[];dat={};n=0
for c,nom,u,h in I:
    nb=sum(map(len,h.values()));n+=nb;t.append([c,nom,u,nb,len(h),min(min(d) for d in h.values()),max(max(d) for d in h.values())]);dat[c]={i:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] for i,d in h.items()};print(t[-1])
b=gzip.compress(json.dumps(dat,separators=(',',':')).replace('null','').encode(),9,mtime=0);x=gzip.compress(json.dumps(o,separators=(',',':')).encode(),9,mtime=0)
cnt=lambda o:sum(map(cnt,o.values())) if isinstance(o,dict) else sum(map(cnt,o)) if isinstance(o,(list,tuple)) else isinstance(o,(int,float))
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));fs=[['g-usa.dat',x],['i32.dat',b]]
for a,_ in fs:assert not os.path.exists(OUT+a) or 'v45' in J['d'],a
J['th']=J['th'][:32]+[['Tous les impôts',t]];nt=cnt(o);old=J['d'].get('v45',0)+J['d'].get('i32',0);J['d']['ind']+=n-J['d'].get('i32',0);J['d'].update({'v45':nt,'i32':n});J['n']+=nt+n-old
J['f']=[f for f in J['f'] if f[0] not in dict(fs)]+[[a,len(q)] for a,q in fs]
for a,q in fs:open(OUT+a,'wb').write(q)
open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n');print(nt,n,len(x),len(b),J['n'])
