# Version 22 : climat (NASA, NOAA) et missions de l'ONU -> g-climat.dat
import csv,gzip,json,collections as co
D='../../raw/ds/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
T=[[int(r['Year']),round(float(r['Mean']),2)] for r in rd('global-temp/data/annual.csv') if r['Source']=='GISTEMP'];T.sort()
M=[[r['Year'],float(r['Mean'])] for r in rd('global-temp/data/monthly.csv') if r['Source']=='GISTEMP' and r['Year']>='2023'];M.sort()
A=[[int(r['Year']),float(r['Mean'])] for r in rd('co2-ppm/data/co2-annmean-mlo.csv')];L=rd('co2-ppm/data/co2-mm-mlo.csv')
S=[[int(r['year']),float(r['gmsl_mm'])] for r in rd('sea-level-rise/data/satellite-gmsl-annual.csv')]
P=rd('un-peacekeepers/data/monthly-totals.csv');B=rd('un-peacekeepers/data/by-mission.csv');m=P[-1]['month'];K=rd('un-peacekeepers/data/by-country.csv')
MI=sorted([[r['mission'],int(r['total'])] for r in B if r['month']==m],key=lambda a:-a[1]);CO=sorted([[r['iso3'],int(r['total'])] for r in K if r['month']==m and r['iso3'] in C],key=lambda a:-a[1])
assert sum(a[1] for a in MI)==int(P[-1]['total'])
H=co.defaultdict(list)
for r in B:H[r['mission']].append((r['month'],int(r['total'])))
O={'t':T,'m':M,'c':A,'cd':[L[-1]['Date'],float(L[-1]['Average'])],'s':S,'cb':{'d':m,'p':[int(r['total']) for r in P],'p0':P[0]['month'],'f':float(P[-1]['women_pct']),'m':MI,'c':CO}}
b=gzip.compress(json.dumps(O,separators=(',',':')).encode(),9,mtime=0);open('../../app/chiffres2/g-climat.dat','wb').write(b)
n=len(T)+len(M)+len(A)+len(S)+len(P)+len(MI)
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));old=J['d'].get('v22',0);J['d']['v22']=n;J['n']+=n-old
J['f']=[f for f in J['f'] if f[0]!='g-climat.dat']+[['g-climat.dat',len(b)]];open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n')
print(n,J['n'],len(b),T[0],T[-3:],M[-1],A[0],A[-1],O['cd'],S[0],S[-1],m,P[-1]['total'],MI,CO[:5],max((int(r['total']),r['month']) for r in P))
