# Version 26 (suite) : population 1950-2100, pyramides des âges, solde migratoire (ONU, WPP 2024, scénario moyen, copie Open Numbers) -> g-avenir.dat
import csv,gzip,json,collections as co
D='../../raw/ds/ddf--unpop--world_population_prospects/';C=json.load(open('../pays.json'))['C'];rd=lambda f:csv.reader(open(D+f,encoding='utf-8-sig'))
W={'900':'WLD'};L=rd('ddf--entities--location--country_area.csv');next(L)
for r in L:
    if r[2] in C:W[r[0]]=r[2]
    elif r[1].startswith('Kosovo'):W[r[0]]='XKX'
RG={};L=rd('ddf--entities--location--geographic_region.csv');print(next(L))
for r in L:RG[r[0]]=r[1]
print(RG,len(W))
def ser(f,nd,k2=None):
    O={}
    for lv in('country_area','world')+(('geographic_region',) if k2 else ()):
        L=rd(f.replace('LV',lv));next(L)
        for a,y,v in L:
            i=W.get(a) or (a if k2 and a in RG else None)
            if i:O.setdefault(i,[None]*151)[int(y)-1950]=round(float(v),nd)
    return O
def rn(v):return int(round(v)) if v>=100 else round(v,1)
P={i:[rn(v) for v in l] for i,l in ser('population/ddf--datapoints--population--by--LV--time.csv',3,1).items()}
NM={i:[None if v is None else rn(v) if v>=0 else -rn(-v) for v in l] for i,l in ser('demographic_indicators/ddf--datapoints--netmigrations--by--LV--time.csv',3).items() if i!='WLD'}
NC={i:[None if v is None else rn(v) if v>=0 else -rn(-v) for v in l] for i,l in ser('demographic_indicators/ddf--datapoints--natchange--by--LV--time.csv',3).items()}
MA=ser('demographic_indicators/ddf--datapoints--medianagepop--by--LV--time.csv',1)
AG=[f'{a}_{a+4}' for a in range(0,100,5)]+['100plus'];Y={}
for n,g in enumerate(AG):
    L=rd(f'population_age5/ddf--datapoints--population--by--country_area--time--age_group_5year-{g}--sex.csv');h=next(L);assert h==['country_area','time','age_group_5year','sex','population'],h
    for a,y,_,s,v in L:
        y=int(y)
        if a in W and y%5==0:Y.setdefault(W[a],[[None]*42 for _ in range(31)])[(y-1950)//5][(int(s)-1)*21+n]=rn(float(v))
L=rd('population_age5/ddf--datapoints--population--by--world--time--age_group_5year--sex.csv');next(L)
for a,y,g,s,v in L:
    y=int(y)
    if a=='900' and y%5==0:Y.setdefault('WLD',[[None]*42 for _ in range(31)])[(y-1950)//5][(int(s)-1)*21+AG.index(g)]=rn(float(v))
for i,l in Y.items():
    for k,a in enumerate(l):
        t=sum(a);assert abs(t-P[i][k*5])<=max(3,.002*t),(i,k,t,P[i][k*5])
O={'p':P,'nm':NM,'nc':NC,'ma':MA,'y':Y,'rg':RG}
b=gzip.compress(json.dumps(O,separators=(',',':')).encode(),9,mtime=0);open('../../app/chiffres2/g-avenir.dat','wb').write(b)
n=sum(sum(v is not None for v in l) for o in(P,NM,NC,MA) for l in o.values())+sum(1302 for _ in Y)
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));old=J['d'].get('v27',0);J['d']['v27']=n;J['n']+=n-old
J['f']=[f for f in J['f'] if f[0]!='g-avenir.dat']+[['g-avenir.dat',len(b)]];open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n')
print(n,J['n'],len(b),len(P),len(Y),[i for i in C if i not in P]);w=P['WLD'];print(w[75],max(w),1950+w.index(max(w)),w[150]);print({RG[r]:(P[r][75],P[r][150]) for r in RG});print('FRA',P['FRA'][74:77],NM['FRA'][70:80],MA['FRA'][75],NC['FRA'][75])
