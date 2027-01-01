# Recompte à part les guerres, l'eau et le bonheur depuis les fichiers d'origine
import csv,gzip,json,re,collections as c
B='../raw/ds/';t=gzip.open('../app/chiffres2/g-monde.dat').read().decode();Z=json.loads(re.sub(r',(?=[,\]])',',null',t.replace('[,','[null,')));L=lambda f:list(csv.DictReader(open(B+f)))
S=L('battle-deaths/data/state-based-conflicts.csv');ok=lambda n,a,b:print('OK  ' if a==b else 'FAUX',n,a,b)
for y in(1989,1999,2022,2025):
    ok('morts %d'%y,sum(r[1] for g in Z['g'] for r in g[7] if r[0]==y),sum(int(r['deaths_best']) for r in S if r['year']==str(y)));ok('conflits %d'%y,sum(1 for g in Z['g'] for r in g[7] if r[0]==y),sum(r['year']==str(y) for r in S))
    ok('total région %d'%y,sum(v[y-1989] for v in Z['t']['state-based'].values()),sum(int(r['deaths_best']) for r in S if r['year']==str(y)))
O=L('battle-deaths/data/one-sided-violence.csv');ok('civils 2025',sum(v[36] for v in Z['t']['one-sided'].values()),sum(int(r['deaths_best']) for r in O if r['year']=='2025'))
ok('Russie Ukraine',sum(r[1] for g in Z['g'] if g[0]==13243 for r in g[7]),sum(int(r['deaths_best']) for r in S if r['conflict_id']=='13243'))
W=[r for r in L('water-risk-by-country/data/baseline.csv') if r['indicator']=='water_stress' and r['weight']=='total' and r['score']]
ok('pays',len(Z['e']['b']),len(W));ok('extrême',sum(v>=4 for v in Z['e']['b'].values()),sum(r['category']=='4' for r in W))
for y,k in((2050,1),(2080,2)):ok('extrême %d moyen'%y,sum(f[1][k]>=4 for f in Z['e']['f'].values()),sum(r['year']==str(y) and r['scenario']=='business_as_usual' and r['weight']=='total' and r['category']=='4' for r in L('water-risk-by-country/data/future-water-stress.csv')))
I=json.loads(re.sub(r',(?=[,\]])',',null',gzip.open('../app/chiffres2/i21.dat').read().decode()));H=L('world-happiness-report/data/happiness.csv');ok('bonheur, lignes',sum(x is not None for s in I['q:bonheur'].values() for x in s[1:]),len(H));print('écart :',c.Counter(r['country'] for r in H).keys()-set() and len({r['country'] for r in H}),len(I['q:bonheur']))
