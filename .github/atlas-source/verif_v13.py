import json,gzip,re,csv,random,pyreadr
def L(n):return json.loads(re.sub(r',(?=[,\]])',',null',re.sub(r'\[(?=,)','[null',gzip.open('/home/claude/atlas/app/chiffres2/'+n).read().decode())))
va=lambda s,y:(s[1+y-s[0]] if s and s[0]<=y<s[0]+len(s)-1 else None)
b=L('g-baro.dat');D='/home/claude/atlas/raw/ds/';bad=n=0
for r in csv.DictReader(open(D+'shipping-chokepoints/data/monthly.csv')):
    s=b['p'][int(r['chokepoint_id'])-1]['s'];j=b['mo'].index(r['month']);n+=2;bad+=abs(s[0][j]-float(r['ships_per_day']))>.11;bad+=abs(s[6][j]-float(r['tonnes_per_day'])/1e6)>.006
print('détroits',n,bad)
P=pyreadr.read_r('/home/claude/atlas/raw/mig/refugees/data/population.rda')['population'];R=L('g-refugies.dat');bad=n=0
q=P[P.refugees>0].sample(4000,random_state=3)
for r in q.itertuples():
    if r.coo_iso==r.coo_iso and isinstance(r.coa_iso,str) and r.coa_iso in R['r'] and r.coo_iso in R['r'][r.coa_iso]:
        n+=1;v=va(R['r'][r.coa_iso][r.coo_iso],int(r.year));bad+=(v is None or v<r.refugees or (v!=r.refugees and r.coo_iso in ('SYR','AFG','UKR')))
print('réfugiés',n,bad)
import collections
T=json.loads(re.match(r'window\.GD=(.*);\n$',open('/home/claude/atlas/app/grand.js').read(),re.S).group(1))['th'][16:]
I=[L(f'i{k}.dat') for k in range(16,21)]
def chk(f,k,col,code,th,flt=None,mul=1):
    bad=n=0
    for r in csv.DictReader(open(D+f)):
        if flt and not flt(r) or not r[col]:continue
        y=int(r['year']);s=I[th][code].get(r[k])
        if not s:continue
        v=va(s,y);n+=1;x=float(r[col])*mul;bad+=v is None or abs(v-x)>abs(x)*.0006+1e-9
    print(code,n,bad)
chk('human-development-index/data/hdi.csv','iso3','value','h:hdi',0,lambda r:r['indicator']=='hdi')
chk('crop-yields/data/countries.csv','iso3','production_t','f:p_rice',2,lambda r:r['crop']=='Rice')
chk('livestock-numbers/data/livestock.csv','iso3','head','f:pigs',2,lambda r:r['species']=='Pigs')
chk('oda-by-donor/data/oda-by-donor.csv','donor_code','oda_usd_m','o:apd',1,mul=1e6)
chk('tree-cover-loss/data/by-country.csv','iso3','loss_ha','t:perte',2)
m=L('g-migrants.dat');print('dest sommes',max(abs(sum(v[7] or 0 for v in m['f'][d].values())/m['d'][d][0][7]-1) for d in m['f'] if m['d'][d][0][7]>1e5))
x=[a for a in L('g-mines.dat') if 'titane' in a[0]];print([(a[1],a[4]) for a in x]);print([ (a[1]) for a in L('g-mines.dat') if a[4][1] is None])
