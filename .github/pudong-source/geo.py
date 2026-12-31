import math,random
from shapely.geometry import *
from shapely.ops import unary_union, nearest_points
from shapely.strtree import STRtree
from shapely import affinity
R=random.Random(17)
DX=2620
W,H=12400+DX,6700  # v3 : 500 millions de passagers, 12 pistes de 4 500 m
RX=[350,1630,2070,4250,4690,7170,7610,9790,10230,12410,12850,11510+DX]
RL=[4500]*12
RN=['15R','15L','16R','16C','16L','17R','17C','17L','18R','18L','19R','19L']
RS=['33L','33R','34L','34C','34R','35L','35C','35R','36L','36R','01L','01R']
Y0=1100
RY=[Y0+l for l in RL]
T1Y=1100
# twys: (x, runway idx list)
SIDE={0:[1],11:[-1],**{i:[-1,'m+'] for i in range(1,11,2)},**{i:['m-',1] for i in range(2,11,2)}}
ZONES=[('cargo',640,1340),('W',2360,3960),('C',4980,6880),('E',7900,9500),('X',10520,12120),('mro',10520+DX,11220+DX)]
EATN,EATS=640,6060
def chaikin(p,n=3):
    for _ in range(n):
        q=[p[0]]
        for a,b in zip(p,p[1:]):
            q+= [(a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75)]
        p=q+[p[-1]]
    return p
twy=[];arcs=[];holds=[];vert=[]
def V(x,a,b): twy.append(LineString([(x,a),(x,b)])); vert.append(x)
def arc(x,y,sx,sy,r=48):
    # quarter from (x+sx*r,y) to (x,y+sy*r)
    arcs.append(LineString([(x+sx*r*(1-math.sin(t))if 0 else x+sx*r-sx*r*math.sin(t), y+sy*r-sy*r*math.cos(t)) for t in [i*math.pi/16 for i in range(9)]]))
def Hc(x1,x2,y,ends=(1,1)):
    if x1>x2:x1,x2=x2,x1
    twy.append(LineString([(x1,y),(x2,y)]))
    for x,s,e in((x1,1,ends[0]),(x2,-1,ends[1])):
        if e:
            for sy in(-1,1): arc(x,y,s,sy)
def rapid(r,xt,y,dy):
    L=abs(xt-r)/math.tan(math.radians(32))*dy
    p=chaikin([(r,y-110*dy),(r,y),(xt,y+L),(xt,y+L+110*dy)])
    twy.append(LineString(p)); 
    f=110/abs(xt-r); s=1 if xt>r else -1
    holds.append((r+(xt-r)*f,y+L*f,math.degrees(math.atan2(s,-dy/math.tan(math.radians(32)))),r))
for i,x in enumerate(RX):
    y1=RY[i]
    for s in SIDE[i]:
        if s in(1,-1):
            xs=[x+190*s,x+290*s]
            for xt in xs: V(xt,EATN,EATS)
        elif s=='m+': xs=[x+220]; V(x+220,Y0-0,max(RY[i],RY[i+1]))
        else: xs=[x-220]
        for y in(Y0+32,Y0+150,y1-150,y1-32):
            Hc(x,xs[-1],y); 
            for xt in xs[:-1]:
                for sx in(-1,1):
                    for sy in(-1,1): arc(xt,y,sx,sy)
            d=1 if xs[0]>x else -1
            holds.append((x+d*108,y,90*d,x))
        for yy in(1650,2350): rapid(x,xs[0],Y0+yy,1)
        for yy in(1650,2350): rapid(x,xs[0],y1-yy,-1)
        if len(xs)==2:
            for y in range(1500,5500,460): Hc(xs[0],xs[1],y+ (60 if s==1 else 0))
eatx=[540,11320+DX]
for y in(EATN,EATS): Hc(eatx[0],eatx[1],y,(1,1))
runways=unary_union([box(x-30,Y0-60,x+30,RY[i]+60) for i,x in enumerate(RX)])
# ---- landside
LS={'W':box(2985,-50,3335,2120),'C1':box(5450,-50,6410,2520),'C2':box(5740,5060,6120,H+50),'E':box(8510,4720,8890,H+50),
    'X':box(11130,4720,11510,H+50),
    'cargo':box(955,-50,1025,H+50),'mro':box(10845+DX,3350,10895+DX,H+50)}
landside=unary_union(list(LS.values()))
# ---- piers
piers=[];halls=[]
def pol(cx,cy,a,l,r0=0): 
    a=math.radians(a);return (cx+l*math.sin(a),cy-l*math.cos(a))
def pier(name,pts,hw,sides=(1,1),caps=(1,1),mix='mix'):
    piers.append(dict(n=name,l=LineString(pts),hw=hw,s=sides,c=caps,m=mix))
def bow(x,y0,y1,b): return [(x+b*(1-((t/20-.5)*2)**2),y0+(y1-y0)*t/20) for t in range(21)]
pier('T1',bow(5400,1170,2660,-45),36,(0,1),(1,1),'wide')
pier('T2',bow(6460,1170,2660,45),36,(1,0),(1,1),'wide')
halls+=[('T1',box(5400,1520,5570,2300).buffer(-20).buffer(20)),('T2',box(6290,1520,6460,2300).buffer(-20).buffer(20))]
for n,cx in(('S1',5475),('S2',6385)):
    for y in(3120,3650): pier(n,[(cx-285,y),(cx+285,y)],30,mix='mix')
    pier(n,[(cx,3120),(cx,3650)],34,caps=(0,0),mix='nar')
for a,l in((0,770),(-52,800),(52,800),(-90,650),(90,650)):
    pier('T3',[(5930,4960),pol(5930,4960,a,l)],30,caps=(0,1),mix='wide' if a in(0,52,-52) else 'mix')
halls.append(('T3',unary_union([box(5740,4880,6120,5060),Point(5930,4940).buffer(170)]).buffer(-20).buffer(20)))
for a,l in((-50,780),(50,780),(-90,600),(90,600),(-130,780),(130,780),(180,760)):
    pier('T4',[(3160,2250),pol(3160,2250,a,l)],30,caps=(0,1),mix='wide' if abs(a)!=90 else 'mix')
halls.append(('T4',Point(3160,2250).buffer(200)))
for a in(45,135,225,315): pier('S3',[(3160,4330),pol(3160,4330,a,700)],30,caps=(0,1),mix='mix')
halls.append(('S3',Point(3160,4330).buffer(95)))
for y in(1500,1980,2460,2940,3420,3900): pier('T5',[(8100,y),(9300,y)],30,mix='mix' if y%960 else 'nar')
pier('T5',[(8700,1500),(8700,4600)],38,caps=(0,0),mix='nar')
halls.append(('T5',unary_union([box(8480,4520,8920,4740),Point(8700,4540).buffer(190)]).buffer(-20).buffer(20)))
def onde(x,y0,y1): return [(x+34*math.sin((y-1300)/760*2*math.pi),y) for y in [y0+(y1-y0)*i/40 for i in range(41)]]
for dx in(-440,0,440):
    pier('T6',onde(11320+dx,1310,2690),32,mix='mix')
    pier('T6',onde(11320+dx,3070,4500 if dx else 4640),32,caps=(1,1 if dx else 0),mix='mix')
halls.append(('T6',box(11110,4555,11530,4745).buffer(-20).buffer(20)))
for p in piers:
    p['poly']=p['l'].buffer(p['hw'])
    for k in(0,1):
        if p['c'][k]: p['poly']=p['poly'].union(Point(p['l'].coords[0 if k==0 else -1]).buffer(p['hw']+12))
names=[]
for n,_ in halls: names.append(n)
for n in('S1','S2'): names.append(n)
TB={}
for n in names:
    g=[p['poly'] for p in piers if p['n']==n]+[h for m,h in halls if m==n]
    TB[n]=unary_union(g).buffer(14).buffer(-14)
pax=unary_union(list(TB.values()))
wh=[]
for y in range(1230,5300,620):
    for x in(885,1035): wh.append(box(x,y,x+60,y+520))
hang=[]
for y in(1300,1520,1740,1960): hang+= [box(10800+DX,y,10940+DX,y+150)]
hang+=[box(10780+DX,2300,10960+DX,2560),box(10780+DX,2700,10960+DX,2960)]
builds=unary_union([pax]+wh+hang)
main=unary_union([LineString([(x,EATN),(x,EATS)]) for x in set(vert) if x not in[r+220 for r in RX]])
rings=[]
reg=pax.buffer(140)
for g in getattr(reg,'geoms',[reg]):
    for r in[g.exterior]+list(g.interiors): rings.append(LineString(r.coords))
rings=unary_union(rings).difference(landside.buffer(45)).difference(main.buffer(75)).difference(box(0,0,W,1000)).difference(box(0,5730,W,H))
rings=[g.simplify(1) for g in getattr(rings,'geoms',[rings]) if g.length>120]
from shapely.ops import linemerge
rm=linemerge(rings);rings=list(getattr(rm,'geoms',[rm]))
for g in list(rings):
    for e in(g.coords[0],g.coords[-1]):
        p=Point(e);v=min((m for m in set(vert) if m-220 not in RX),key=lambda m:abs(m-p.x))
        if g.coords[0]!=g.coords[-1] and 30<abs(v-p.x)<130 and 1000<p.y<5730: twy.append(LineString([e,(v,p.y)])); arc(v,p.y,1 if p.x>v else -1,1);arc(v,p.y,1 if p.x>v else -1,-1)
_n=list(rings)
for i in range(len(_n)):
    for j in range(i):
        d=_n[i].distance(_n[j])
        if 5<d<330:
            a,b=nearest_points(_n[i],_n[j]);k=LineString([a,b])
            if not k.intersects(builds.buffer(90)) and not k.intersects(landside.buffer(30)): twy.append(k)
RU=unary_union(rings)
lanes=list(rings)
for z,a,b in ZONES:
    if z in('cargo','mro'):
        for x in((a+90),(b-90)):
            lanes.append(LineString([(x,1180),(x,5500)]))
            for y in range(1180,5501,382): Hc(x,a if x<a+200 else b,y)
        continue
    for y in range(1230,5650,330):
        for x,s in((a,1),(b,-1)):
            ln=LineString([(x,y),(x+s*650,y)])
            it=ln.intersection(RU)
            if it.is_empty: continue
            p=min(getattr(it,'geoms',[it]),key=lambda q:abs(q.coords[0][0]-x)); X=p.coords[0][0]
            seg=LineString([(x,y),(X,y)])
            if seg.length<20 or seg.intersects(builds.buffer(60)) or seg.intersects(landside.buffer(40)): continue
            twy.append(seg)
            arc(x,y,s,1);arc(x,y,s,-1)
    for y in(1000,5730):
        Hc(a,b,y)
        for x in range(a+260,b-200,340):
            ln=LineString([(x,y),(x,y+(700 if y<3000 else -700))]); it=ln.intersection(RU)
            if it.is_empty: continue
            p=min(getattr(it,'geoms',[it]),key=lambda q:abs(q.coords[0][1]-y)); seg=LineString([(x,y),(x,p.coords[0][1])])
            if seg.intersects(landside.buffer(40)) or seg.intersects(builds.buffer(60)) or seg.length<30: continue
            twy.append(seg)
# ---- stands
SP={'A380':(72.7,79.8,7.1,4),'B748':(76.3,68.4,6.5,4),'B777':(73.9,64.8,6.2,2),'A350':(66.8,64.8,6,2),'B787':(62.8,60.1,5.8,2),'A330':(63.7,60.3,5.6,2),'A321':(44.5,35.8,4,2),'A320':(37.6,35.8,4,2),'C919':(38.9,35.8,4,2)}
MIX={'wide':['B777']*4+['A350']*4+['B787']*3+['A330']*3+['A380']*2,'nar':['A320']*5+['A321']*4+['C919']*4,'mix':['A320','A321','C919']+['B787']*4+['A330']*3+['A350']*3+['B777']*2,
'frt':['B748']*3+['B777']*4,'com':['C919']*5+['A330','A350']}
stands=[];occ=[]
keep=unary_union([main.buffer(48),landside,runways.buffer(150)]+[LineString(l.coords).buffer(38) for l in twy]).union(RU.buffer(34))
def rect(cx,cy,w,h,ang): return affinity.rotate(affinity.translate(box(-w/2,-h/2,w/2,h/2),cx,cy),ang,origin=(cx,cy))
from shapely.prepared import prep
KP=prep(keep);BP=prep(builds.buffer(5))
def heading(dx,dy): return math.degrees(math.atan2(dx,-dy))
def trystand(nx,ny,dx,dy,ty,kind,fill,gap=20,num=''):
    L,S,_,_=SP[ty];cx,cy=nx-dx*L/2,ny-dy*L/2;hd=heading(dx,dy)
    env=rect(cx-dx*0,cy-dy*0,S+5.5,L+16,hd)
    if KP.intersects(env) or BP.intersects(env): return False
    for o in occ:
        if abs(o[0]-cx)<95 and abs(o[1]-cy)<95 and o[2].intersects(env): return False
    occ.append((cx,cy,env)); stands.append(dict(x=cx,y=cy,h=hd,t=ty,k=kind,f=R.random()<fill,env=env,num=num)); return True
def shrink(ty): return {'wide':0}.get(ty)
for p in piers:
    l,hw=p['l'],p['hw'];mix=MIX[p['m']]
    for k in(0,1):
        if not p['c'][k]: continue
        q=l.coords[0] if k==0 else l.coords[-1]; o=l.coords[1] if k==0 else l.coords[-2]
        base=math.atan2(q[1]-o[1],q[0]-o[0])
        for da in(0,60,-60):
            a=base+math.radians(da);d=(math.cos(a),math.sin(a));r=hw+12+19
            for ty in('B777','B787','A320'):
                if trystand(q[0]+d[0]*r,q[1]+d[1]*r,-d[0],-d[1],ty,'gate',.9):break
    for side in(0,1):
        if not p['s'][side]: continue
        sg=1 if side else -1
        s=5;ty=R.choice(mix);miss=0
        while s<l.length-5:
            a=l.interpolate(max(s-2,0));b=l.interpolate(min(s+2,l.length)); m=l.interpolate(s)
            t=math.atan2(b.y-a.y,b.x-a.x);n=(-math.sin(t)*sg,math.cos(t)*sg)
            tt=ty if miss<9 else 'A320'
            if trystand(m.x+n[0]*(hw+19),m.y+n[1]*(hw+19),-n[0],-n[1],tt,'gate',.91):
                w0=SP[tt][1];ty=R.choice(mix);s+=w0/2+SP[ty][1]/2+6;miss=0
            else: s+=5;miss+=1
for w in wh:
    a=w.bounds
    for y in range(int(a[1])+40,int(a[3])-20,76):
        if a[0]<950: trystand(a[0]-16,y,1,0,R.choice(MIX['frt']),'cargo',.8)
        else: trystand(a[2]+16,y,-1,0,R.choice(MIX['frt']),'cargo',.8)
for h in hang:
    a=h.bounds
    for y in range(int(a[1])+26,int(a[3])-14,50):
        trystand(a[0]-22,y,1,0,R.choice(MIX['com']),'mro',.75);trystand(a[2]+22,y,-1,0,R.choice(MIX['com']),'mro',.75)
# remote stands: grid search
gateN=len(stands)
def remotes(x0,x1,y0,y1,hd,mix,fill=.8):
    dx,dy=(0,-1) if hd==0 else(0,1)
    y=y0
    while y<y1:
        x=x0;got=0
        while x<x1:
            ty=R.choice(MIX[mix])
            if trystand(x,y,dx,dy,ty,'rem',fill,): x+=SP[ty][1]+7;got=1
            else: x+=9
        y+=95 if got else 14
for z,a,b in ZONES:
    if z in('cargo',): continue
    if z=='mro': remotes(a+130,b-130,3100,3900,0,'com',.7)
    elif z=='W': remotes(a+90,b-90,1080,1420,0,'wide',.8); remotes(a+90,b-90,3280,3480,0,'mix',.8); remotes(a+90,b-90,4950,5650,0,'wide',.8)
    elif z=='X': remotes(a+90,b-90,4850,5650,0,'wide',.8)
    elif z=='C': remotes(a+90,b-90,5250,5650,0,'wide',.8); remotes(a+90,b-90,2800,2990,0,'wide',.8); remotes(a+90,b-90,3900,4100,0,'wide',.8)
    else: remotes(a+90,b-90,4200,5650,0,'wide',.8)
# pavement
taxi=unary_union([l.buffer(21,cap_style=2,join_style=1) for l in twy]+[a.buffer(15) for a in arcs]+[l.buffer(21) for l in lanes]).buffer(16).buffer(-16)
apr=unary_union([pax.buffer(166)]+[s['env'].buffer(16) for s in stands]+[RU.buffer(24)]+[box(a+45,1200,b-45,5500) for z,a,b in ZONES if z in('cargo','mro')]).buffer(45).buffer(-45)
apr=apr.difference(landside).intersection(box(0,960,W,5760))
apr=unary_union([g for g in getattr(apr,'geoms',[apr]) if g.area>3000]).simplify(.6)
def fillh(g):
    return unary_union([Polygon(q.exterior,[r for r in q.interiors if Polygon(r).area>5000]) for q in getattr(g,'geoms',[g])])
apr=fillh(apr);taxi=taxi.simplify(.4)
# moving aircraft
mov=[]
def free(x,y,r=88): return all((m[0]-x)**2+(m[1]-y)**2>r*r for m in mov)
def addm(x,y,h,ty,st): mov.append((x,y,h,ty,st))
allm=MIX['wide']+MIX['nar']*2
for i,x in enumerate(RX):
    if i%2==0: # arrivées
        addm(x,Y0-R.randint(330,700),180,R.choice(allm),'air'); addm(x,Y0+R.randint(700,1700),180,R.choice(allm),'land')
    else:
        addm(x,Y0+45,180,R.choice(allm),'line'); addm(x,Y0+R.randint(1500,2600),180,R.choice(allm),'to')
        s=[q for q in SIDE[i] if q in(1,-1)][0]
        for k in range(R.randint(4,6)): addm(x+190*s,Y0+32+80+k*92,0,R.choice(allm),'taxi')
        addm(x+125*s,Y0+32,-90*s,R.choice(allm),'taxi')
for x in sorted(set(v for v in vert)):
    if x in[r+220 for r in RX]: continue
    y=2000+R.randint(0,500)
    while y<5500:
        if free(x,y,200) and not any(abs(o[0]-x)<75 and abs(o[1]-y)<75 for o in occ): addm(x,y,R.choice([0,180]) if 0 else(0 if int(x/100)%2 else 180),R.choice(allm),'taxi')
        y+=R.randint(520,1100)
for x in(1500,3600,5250,8300,9900,11700): addm(x,EATN,90,R.choice(allm),'taxi')
for x in(2700,7000,10800,13400): addm(x,EATS,-90,R.choice(allm),'taxi')
for r in rings:
    s=150
    while s<r.length-150:
        p,q=r.interpolate(s),r.interpolate(s+3)
        if R.random()<.5 and free(p.x,p.y,170): addm(p.x,p.y,heading(q.x-p.x,q.y-p.y),R.choice(MIX['nar']+['B787']),'taxi')
        s+=420
cnt=dict(gates=sum(s['k']=='gate' for s in stands),cargo=sum(s['k']=='cargo' for s in stands),mro=sum(s['k']=='mro' for s in stands),rem=sum(s['k']=='rem' for s in stands),parked=sum(s['f'] for s in stands),mov=len(mov),twykm=round((sum(l.length for l in twy)+sum(l.length for l in lanes))/1000))
import os
if os.environ.get('NOMOV'):
    _r=random.Random(3)
    for q in stands:
        if q['f'] and _r.random()<({'gate':.27,'rem':.12,'cargo':.16,'mro':.1}[q['k']]): q['f']=False
if __name__=='__main__':
    print(cnt); from collections import Counter
    for n in TB: print(n,round(TB[n].area), sum(1 for s in stands if s['k']=='gate' and TB[n].distance(Point(s['x'],s['y']))<75))
