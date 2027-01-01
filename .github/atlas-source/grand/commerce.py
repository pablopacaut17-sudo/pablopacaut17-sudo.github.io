# BACI (CEPII) via mirror-flows -> app/chiffres1/b-*.dat ; montants en millions de dollars
import duckdb,json,gzip,os,glob,collections
B='../../raw/big/GeorgiyKvatsbaya_mirror-flows/web/public/data/';OUT='../../app/chiffres1/';q=duckdb.sql
C=set(json.load(open('../pays.json'))['C'])
def s3(v):
    if v is None:return None
    r=float('%.3g'%v);return int(r) if r==int(r) else r
def w(n,o):
    t=json.dumps(o,separators=(',',':'),ensure_ascii=False).replace('null','').replace(',0.',',.')
    b=gzip.compress(t.encode(),9,mtime=0);open(OUT+n,'wb').write(b);print(n,len(t)//1024,'Ko ->',len(b)//1024,'Ko',flush=True)
tot={}
# 1. flux bilatéraux (exportateur -> importateur), 1995-2024
F={};n=0
for f in sorted(glob.glob(B+'cross/*.parquet')):
    a=os.path.basename(f)[:3]
    for y,p,v in q(f"select year,partner,exports from '{f}' where hs2 is null and partner is not null and exports>=0.1 order by partner,year").fetchall():
        F.setdefault(a,{}).setdefault(p,{})[y]=s3(v);n+=1
def ser(d):
    ys=sorted(d);return [ys[0]-1995]+[d.get(y) for y in range(ys[0],ys[-1]+1)]
w('b-flux.dat',{a:{p:ser(d) for p,d in x.items()} for a,x in F.items()});tot['flux']=n
# 2. pays x chapitre x année
D={};n=0
for f in sorted(glob.glob(B+'chapters/*.parquet')):
    h=os.path.basename(f)[:2]
    for y,c,e,i in q(f"select year,code,exports,imports from '{f}'").fetchall():
        for k,v in((0,e),(1,i)):
            if v and v>=.05:D.setdefault(c,[{},{}])[k].setdefault(h,{})[y]=s3(v);n+=1
w('b-chap.dat',{c:[{h:ser(d) for h,d in s.items()} for s in x] for c,x in D.items()});tot['chap']=n
# 3. totaux par pays et par année
W=json.load(open(B+'world.json'));T={}
for y,c,e,i,_,_ in W['countries']['rows']:T.setdefault(c,[{},{}]);T[c][0][y]=s3(e);T[c][1][y]=s3(i)
n=sum(len(s) for x in T.values() for s in x)
# 4. pays x produit HS4 (2024) ; 5. mensuel FMI
P={};Mo={};np=nm=0
for f in sorted(glob.glob(B+'countries/*.json')):
    c=os.path.basename(f)[:3];j=json.load(open(f));r=[]
    for h,e,i,e5,sh,rca in j['products']['rows']:
        if (e or 0)>=.05 or (i or 0)>=.05:r.append([int(h),s3(e or 0),s3(i or 0),s3(e5 or 0)]);np+=3
    r.sort();z=0;o=[]
    for h,e,i,e5 in r:o+=[h-z,e,i,e5];z=h
    P[c]=o
    for m,p,e,i,_,_ in j.get('monthly',{}).get('rows',[]):
        k=(int(m[:4])-2023)*12+int(m[5:])-1
        for a,v in((0,e),(1,i)):
            if v:Mo.setdefault(c,{}).setdefault(p,[{},{}])[a][k]=s3(v);nm+=1
def sm(d):
    if not d:return []
    return [min(d)]+[d.get(k) for k in range(min(d),max(d)+1)]
w('b-prod.dat',P);tot['prod']=np
w('b-mois.dat',{'t':{c:x for c,x in T.items()} and {c:[ser(s) if s else [] for s in x] for c,x in T.items()},'m':{c:{p:[sm(a) for a in x] for p,x in y.items()} for c,y in Mo.items()}});tot['mois']=nm+n
# 6. produits : valeur mondiale par an + 14 premiers vendeurs par an
H={};n=0
for f in sorted(glob.glob(B+'products/*.json')):
    h=os.path.basename(f)[:4];j=json.load(open(f));v={r[0]:s3(r[1]) for r in j['years']['rows']};x={}
    for y,c,val,sh in j['exporters']['rows']:x.setdefault(c,{})[y]=s3(val)
    H[h]=[ser(v),{c:ser(d) for c,d in x.items()}];n+=len(v)+sum(len(d) for d in x.values())
w('b-hs.dat',H);tot['hs']=n
# 7. 10 premiers produits de chaque paire, 2024
R={};n=0
for f in sorted(glob.glob(B+'routes/exporter/*.parquet')):
    a=os.path.basename(f)[:3]
    for p,h,v in q(f"select importer,hs4,value from '{f}' where year=2024 qualify row_number() over(partition by importer order by value desc)<=10 order by importer,value desc").fetchall():
        R.setdefault(a,{}).setdefault(p,[]).extend([int(h),s3(v)]);n+=1
w('b-duo.dat',R);tot['duo']=n
json.dump(tot,open('commerce.json','w'));print(tot,sum(tot.values()))
print('hors atlas',sorted(set(F)-C))
