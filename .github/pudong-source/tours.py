from geo import *
import math
PV=taxi.union(apr).union(runways.buffer(12));obst=PV.buffer(4).union(landside.buffer(6)).union(builds.buffer(20))
def best(a,b,y0,y1,yc):
    g=box(a,y0,b,y1).difference(obst);m=None
    for y in range(y0,y1,20):
        for x in range(int(a),int(b),20):
            p=Point(x,y)
            if not g.contains(p): continue
            d=min(g.exterior.distance(p) if g.geom_type=='Polygon' else g.boundary.distance(p),60);s=d*30-abs(y-yc)
            if d>24 and(m is None or s>m[0]): m=(s,x,y,round(d))
    return m
T=[('centrale',5930,2200)]
for n,a,b,y0,y1,yc,sect in(('ouest',2360,3960,1000,5700,3350,0),('est',7900,9500,1000,5700,3350,0),('T6',10520,12120,1000,5700,3000,0),('fret',640,1340,700,6050,3350,0),('maintenance',13140,13840,700,6050,3350,0)):
    m=best(a,b,y0,y1,yc);print(n,m);T.append((n,m[1],m[2]))
S={'centrale':range(12),'ouest':(1,2,3,4),'est':(5,6,7,8),'T6':(7,8,9,10),'fret':(0,1,2),'maintenance':(9,10,11)}
for n,x,y in T:
    d=max(math.hypot(RX[i]-x,yy-y) for i in S[n] for yy in(1040,5660));print(n,x,y,round(d),round(d*math.tan(math.radians(.8)),1))
print('ponts',sum(1 for g in getattr(taxi.intersection(landside),'geoms',[]) if g.area>=900),'fillet',len(twy))
import json;d=json.load(open('app/data.json'));L=[]
for t in d['twy']:pass
br=0
for s in d['stands']:
    if s[4]==0: br+=3 if s[3]==0 else 1 if d['types'][s[3]] in('A320','A321','C919') else 2
print('passerelles',br)
for i,t in enumerate(d['terms']): print(t,[ (min(p[0] for p in q),max(p[0] for p in q),min(p[1] for p in q),max(p[1] for p in q)) for q in d['tpoly'][i]][:2], sum(p['l'].length for p in piers if p['n']==t))
