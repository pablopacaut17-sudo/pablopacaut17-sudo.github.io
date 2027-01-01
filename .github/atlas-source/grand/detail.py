# Détail BACI par pays vendeur -> chiffres1/x-XXX.dat : c = acheteur -> famille -> série depuis 1995 ; r = acheteur -> produit -> série depuis 2015 (M$)
import duckdb,json,gzip,os,glob
B='../../raw/big/GeorgiyKvatsbaya_mirror-flows/web/public/data/';OUT='../../app/chiffres2/';os.makedirs(OUT,exist_ok=True);q=duckdb.sql
def s3(v):
    r=float('%.3g'%v);return int(r) if r==int(r) else r
def ser(d,o):
    ys=sorted(d);return [ys[0]-o]+[d.get(y) for y in range(ys[0],ys[-1]+1)]
nc=nr=tot=0
for f in sorted(glob.glob(B+'cross/*.parquet')):
    a=os.path.basename(f)[:3];c={};r={}
    for y,p,h,v in q(f"select year,partner,hs2,exports from '{f}' where hs2 is not null and partner is not null and exports>=.1").fetchall():c.setdefault(p,{}).setdefault(h,{})[y]=s3(v);nc+=1
    g=B+f'routes/exporter/{a}.parquet'
    if os.path.exists(g):
        for y,p,h,v in q(f"select year,importer,hs4,value from '{g}'").fetchall():r.setdefault(p,{}).setdefault(h,{})[y]=s3(v);nr+=1
    o={'c':{p:{h:ser(s,1995) for h,s in x.items()} for p,x in c.items()},'r':{p:{h:ser(s,2015) for h,s in x.items()} for p,x in r.items()}}
    t=json.dumps(o,separators=(',',':')).replace('null','').replace(',0.',',.');b=gzip.compress(t.encode(),9,mtime=0);open(OUT+f'x-{a}.dat','wb').write(b);tot+=len(b)
json.dump({'c':nc,'r':nr},open('detail.json','w'));print(nc,nr,tot/1e6,'Mo',max((os.path.getsize(x),x) for x in glob.glob(OUT+'x-*')))
