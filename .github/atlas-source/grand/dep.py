# Dépendances : pour chaque acheteur et produit, premier fournisseur et sa part (2024 ; 2015 pour comparer) -> chiffres2/d-dep.dat
import duckdb,json,gzip
B='../../raw/big/GeorgiyKvatsbaya_mirror-flows/web/public/data/';q=duckdb.sql
q(f"create table r as select regexp_extract(filename,'([A-Z]+).parquet',1) x,importer m,hs4 h,year y,value v from read_parquet('{B}routes/exporter/*.parquet',filename=true) where year in(2015,2024)")
print('couverture 2024 :',q("select count(*),sum(v) from r where y=2024").fetchall())
q("create table t as select m,h,y,sum(v) w,count(*) n,arg_max(x,v) s,max(v) mx from r group by 1,2,3")
D={};n=0
for m,h,w,c,s,mx,s0,p0 in q("select a.m,a.h,a.w,a.n,a.s,a.mx,b.s,100*b.mx/b.w from t a left join t b on a.m=b.m and a.h=b.h and b.y=2015 and b.w>=10 where a.y=2024 and a.w>=10 order by a.m,a.h").fetchall():
    D.setdefault(m,[]).append([int(h),round(w),s,round(100*mx/w),c]+([s0,round(p0)] if s0 else []));n+=3+(1 if s0 else 0)
b=gzip.compress(json.dumps(D,separators=(',',':')).encode(),9,mtime=0);open('../../app/chiffres2/d-dep.dat','wb').write(b);json.dump({'n':n},open('dep.json','w'));print(len(D),n,len(b)//1024,'Ko')
# part des achats couverte par les lignes >= 1 M$
T=0;U=0
for m in('FRA','DEU','KEN','IND'):
    j=json.load(open(B+f'countries/{m}.json'));tot={int(r[0]):r[2] or 0 for r in j['products']['rows']};L=D[m];a=sum(x[1] for x in L);z=sum(tot.get(x[0],0) for x in L);print(m,len(L),round(a/z,4),sum(x[3]>50 for x in L),[x for x in L if x[3]>85 and x[1]>200][:6])
