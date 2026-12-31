import skia,math,random,sys,os,numpy as np
NOMOV=os.environ.get('NOMOV');REC=[];VEH=[];LVR=[]
from geo import *
from shapely.prepared import prep
R=random.Random(5)
def C(r,g,b,a=255): return skia.Color(int(r),int(g),int(b),int(a))
def hx(s,a=255): return C(int(s[0:2],16),int(s[2:4],16),int(s[4:6],16),a)
def F(c): return skia.Paint(Color=c,AntiAlias=True)
def S(c,w,cap=0,dash=None,join=1):
    p=skia.Paint(Color=c,AntiAlias=True,Style=skia.Paint.kStroke_Style,StrokeWidth=w,StrokeCap=[skia.Paint.kButt_Cap,skia.Paint.kRound_Cap][cap],StrokeJoin=skia.Paint.kRound_Join)
    if dash: p.setPathEffect(skia.DashPathEffect.Make(dash,0))
    return p
def B(c,s): return skia.Paint(Color=c,AntiAlias=True,MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,s))
def path(g):
    p=skia.Path()
    for q in getattr(g,'geoms',[g]):
        if q.is_empty: continue
        if q.geom_type=='LineString': p.addPoly([skia.Point(*c[:2]) for c in q.coords],False);continue
        if q.geom_type!='Polygon': continue
        for r in[q.exterior]+list(q.interiors): p.addPoly([skia.Point(*c[:2]) for c in r.coords],True)
    p.setFillType(skia.PathFillType.kEvenOdd);return p
FB=skia.Typeface.MakeFromFile('/usr/share/fonts/opentype/inter/Inter-Bold.otf') or skia.Typeface('DejaVu Sans',skia.FontStyle.Bold())
FM=skia.Typeface.MakeFromFile('/usr/share/fonts/opentype/inter/Inter-Medium.otf') or FB
def text(c,s,x,y,sz,col,rot=0,tf=FB,al='c'):
    f=skia.Font(tf,sz);w=f.measureText(s);c.save();c.translate(x,y);c.rotate(rot)
    c.drawString(s,{'c':-w/2,'l':0,'r':-w}[al],sz*.36,f,F(col));c.restore();return w
full=skia.Rect(-100,-100,W+100,H+100)
rec=[skia.PictureRecorder() for _ in range(3)]
A,L,E=[r.beginRecording(full) for r in rec]   # albédo, lumière, émissif
def spr(core):
    n=64;yy,xx=np.mgrid[0:n,0:n];r=np.hypot(xx-31.5,yy-31.5)/32
    a=np.clip(1-r,0,1)**2.6*.55+ (np.clip(1-r/.22,0,1)>0)*np.clip((0.22-r)/.05,0,1)*.9*core
    a=np.clip(a,0,1);im=np.zeros((n,n,4),np.uint8);im[...,:3]=(a*255)[...,None];im[...,3]=(a*255);return skia.Image.fromarray(im,colorType=skia.kRGBA_8888_ColorType)
SPR,SFT=spr(1),spr(0)
LP={}
def glow(c,x,y,r,col,soft=False,k=1.):
    key=(col,k)
    if key not in LP:
        v=[int(col[i:i+2],16)/255*k for i in(0,2,4)]
        LP[key]=skia.Paint(BlendMode=skia.BlendMode.kPlus,ColorFilter=skia.ColorFilters.Matrix([v[0],0,0,0,0,0,v[1],0,0,0,0,0,v[2],0,0,0,0,0,1,0]))
    c.drawImageRect(SFT if soft else SPR,skia.Rect.MakeXYWH(x-r,y-r,2*r,2*r),skia.SamplingOptions(skia.FilterMode.kLinear),LP[key])
NL=[0]
def lamp(x,y,col,r=5): NL[0]+=1;glow(E,x,y,r,col)
# ============ SOL
A.drawRect(full,F(hx('5f7a4c')))
for _ in range(5200):
    A.drawOval(skia.Rect.MakeXYWH(R.uniform(-50,W),R.uniform(-50,H),R.uniform(30,190),R.uniform(20,110)),B(R.choice([hx('6f8a55',60),hx('4f6c42',60),hx('80925c',45),hx('56704a',70)]),9))
for i in range(0,H,14): A.drawRect(skia.Rect.MakeXYWH(-50,i,W,7),F(hx('ffffff',7)))
# mer + digue
sea=[(11830+DX+22*math.sin(y/310)+10*math.sin(y/97),y) for y in range(-60,H+80,20)]
sp=Polygon(sea+[(W+90,H+90),(W+90,-90)])
A.drawPath(path(sp.buffer(34)),F(hx('8d8a7c')));A.drawPath(path(sp.buffer(22)),F(hx('b5ad95')))
A.save();A.clipPath(path(sp),True);A.drawRect(full,F(hx('3f7286')))
A.drawPath(path(LineString(sea)),S(hx('7fa9a8',120),70))
for _ in range(5200):
    x,y=R.uniform(11820+DX,W),R.uniform(0,H);w=R.uniform(8,34);p=skia.Path();p.moveTo(x,y);p.quadTo(x+w/2,y-4,x+w,y);A.drawPath(p,S(hx('a9cfd6',R.randint(40,120)),1.1))
A.restore()
for x,y in((12100+DX,900),(12230+DX,2600),(12060+DX,4300),(12260+DX,5900)):
    A.save();A.translate(x,y);A.rotate(R.randint(-25,25));A.drawPath(path(Polygon([(-9,50),(9,50),(10,-30),(0,-58),(-10,-30)])),F(hx('9a4038')))
    for k in range(6):
        for j in(-1,0,1):A.drawRect(skia.Rect.MakeXYWH(j*5.5-2.5,-26+k*11,5,9),F(R.choice([hx('3f7fb0'),hx('d0a040'),hx('c9c9c9'),hx('b05040')])))
    A.drawRect(skia.Rect.MakeXYWH(-8,40,16,7),F(hx('eeeeee')));A.restore();lamp(x,y,'ffe0a0',14)
# canaux et bassins
for y in(420,5790):
    pass
for i in range(9):
    pass
PV=taxi.union(apr).union(runways.buffer(12));PVP=prep(PV.buffer(14).union(landside.buffer(10)).union(builds))
def pond(x,y,w,h):
    REC.append(('bassin',x-w,y-h,2*w,2*h,''))
    g=Point(0,0).buffer(1);g=affinity.translate(affinity.scale(g,w,h),x,y)
    A.drawPath(path(g.buffer(7)),F(hx('7f8a63')));A.drawPath(path(g),F(hx('447587')));A.drawPath(path(affinity.scale(g,.75,.6)),F(hx('55899a')))
for i,x in enumerate(RX):
    if i in(1,3,5,7,9): 
        pond(x+110,3050,16,170);pond(x+110,4000,14,120);pond(x+330,3050,15,170);pond(x+330,3950,14,120)
# ============ ROUTES
cars=[]
def road(pts,lanes=6,lit=True,w=None):
    l=LineString(pts);w=w or lanes*3.6+4
    A.drawPath(path(l),S(hx('8f9296'),w+5,0));A.drawPath(path(l),S(hx('43474d'),w,0))
    A.drawPath(path(l),S(hx('d9b640'),1.2))
    for k in range(1,lanes//2):
        for s in(-1,1):
            try:A.drawPath(path(l.parallel_offset(k*3.6+.6,'left' if s<0 else 'right')),S(hx('ffffff',190),.45,0,[6,7]))
            except Exception:pass
    s=0
    while s<l.length:
        p,q=l.interpolate(s),l.interpolate(s+1.5);h=heading(q.x-p.x,q.y-p.y)
        for k in range(lanes//2):
            for sd in(-1,1):
                if R.random()<.42:
                    o=(k*3.6+2.4)*sd;j=R.uniform(-6,6);a=math.radians(h)
                    cars.append((p.x+math.cos(a)*o+math.sin(a)*j,p.y+math.sin(a)*o-math.cos(a)*j,h if sd>0 else h+180,R.random()<.12))
        s+=22
    if lit:
        s=10
        while s<l.length:
            p=l.interpolate(s);glow(L,p.x,p.y,42,'ffcf90',True,.8);lamp(p.x,p.y,'ffe2b0',3.5);s+=46
def smooth(p): return chaikin(p,4)
for y in(70,H-70): road([(-40,y),(11790+DX,y)],10)
road([(120,70),(120,H-70)],4);road([(11745+DX,70),(11745+DX,H-70)],4)
def tree(x,y,r):
    A.drawCircle(x+r*.5,y+r*.4,r,F(hx('1c2a18',90)));A.drawCircle(x,y,r,F(R.choice([hx('3f6636'),hx('4b7540'),hx('355a30'),hx('5b8148')])));A.drawCircle(x-r*.25,y-r*.25,r*.55,F(hx('86a862',90)))
for x in range(150,11740+DX,17):
    for y in(26,116,H-26,H-116):
        if R.random()<.8 and not landside.buffer(12).intersects(Point(x,y)): tree(x+R.uniform(-4,4),y+R.uniform(-4,4),R.uniform(4,7))
# ============ CHAUSSÉES
A.drawPath(path(taxi.union(apr).buffer(9)),F(hx('6d705f')))
A.drawPath(path(taxi),F(hx('6a6d70')))
A.drawPath(path(apr.buffer(4)),F(hx('8b8d8c')));A.drawPath(path(apr),F(hx('a3a5a3')))
A.save();A.clipPath(path(apr),True)
b=apr.bounds
for _ in range(5200): A.drawRect(skia.Rect.MakeXYWH(R.randrange(0,W,25),R.randrange(950,5275,25),25,25),F(R.choice([hx('ffffff',20),hx('000000',18),hx('706a55',22)])))
for x in range(0,W,25): A.drawLine(x,900,x,5300,S(hx('62645f',120),.5))
for y in range(900,5300,25): A.drawLine(0,y,W,y,S(hx('62645f',120),.5))
A.restore()
for l in twy: A.drawPath(path(l.buffer(12,cap_style=2).difference(apr)),F(hx('55585c')))
for g in[l for l in twy]+rings: A.drawPath(path(g),S(hx('2b2d2f',38),9,0))
# pistes
for i,x in enumerate(RX):
    y0,y1=Y0,RY[i]
    for a,b_ in((y0-60-150,y0-60),(y1+60,y1+210)):
        A.drawRect(skia.Rect.MakeLTRB(x-30,a,x+30,b_),F(hx('5a5b5c')))
        A.save();A.clipRect(skia.Rect.MakeLTRB(x-30,a,x+30,b_))
        for k in range(8):
            up=b_>y1; yy=a+k*24;p=skia.Path();s=1 if up else -1
            p.moveTo(x-30,yy+(0 if up else 30));p.lineTo(x,yy+(30 if up else 0));p.lineTo(x+30,yy+(0 if up else 30));A.drawPath(p,S(hx('d8b83c'),1.6))
        A.restore()
    A.drawRect(skia.Rect.MakeLTRB(x-37.5,y0-60,x+37.5,y1+60),F(hx('6e7072')));A.drawRect(skia.Rect.MakeLTRB(x-30,y0-60,x+30,y1+60),F(hx('45474a')))
    for _ in range(420):
        t=R.random()**1.7*900;yy=(y0+250+t) if R.random()<.5 else(y1-250-t);xx=x+R.gauss(0,4.5);A.drawLine(xx,yy,xx+R.uniform(-.6,.6),yy+R.uniform(40,170),S(hx('111214',46),1.3))
    wp=F(hx('f3f4f2'))
    for sx in(-1,1): A.drawRect(skia.Rect.MakeXYWH(x+sx*28.5-.6,y0,1.2,y1-y0),wp)
    y=y0+120
    while y<y1-130: A.drawRect(skia.Rect.MakeXYWH(x-.6,y,1.2,30),wp);y+=50
    for top in(0,1):
        A.save()
        if top: A.translate(x,y0);A.rotate(180)
        else: A.translate(x,y1)
        A.drawRect(skia.Rect.MakeXYWH(-30,-1.5,60,1.8),wp)
        for sx in(-1,1):
            for k in range(8): A.drawRect(skia.Rect.MakeXYWH(sx*(3.6+k*3.3)-.9,-36,1.8,30),wp)
            A.drawRect(skia.Rect.MakeXYWH(sx*13-5,-460,10,60),wp)
            for n,d in((3,150),(2,300),(2,600),(1,750),(1,900)):
                for k in range(n): A.drawRect(skia.Rect.MakeXYWH(sx*(10+k*3.6)-1.4,-d-22,2.8,22.5),wp)
        nm=RN[i] if top else RS[i]
        text(A,nm[2],0,-52,16,hx('f3f4f2'));text(A,nm[:2],0,-72,18,hx('f3f4f2'));A.restore()
    # feux de piste
    y=y0
    while y<=y1:
        for sx in(-1,1): lamp(x+sx*31,y,'ffd070' if (y>y1-600) else 'fff4d8',5)
        y+=60
    y=y0+15
    while y<y1:
        rem=y1-y;lamp(x+1.5,y,'ff3020' if rem<300 or(rem<900 and int(y/15)%2) else 'ffffff',2.6);y+=15
    for k in range(-9,10):
        lamp(x+k*3.4,y0-3,'20ff60',4);lamp(x+k*3.4,y1+3,'ff2a1a',4)
    for k in range(1,31):
        for sx in(-1,1):
            for j in range(3): lamp(x+sx*(9+j*1.6),y0+k*30,'fff6e0',2.2)
    for sx,yy,h in((-1,y0+420,0),(1,y1-420,0)):
        for j in range(4): A.drawRect(skia.Rect.MakeXYWH(x+sx*(46+j*9)-1.5,yy-1,3,2),F(hx('dd8030')));lamp(x+sx*(46+j*9),yy,'ff3020' if (j<2) else 'ffffff',7)
    # rampe d'approche
    for d,sg in((y0,-1),(y1,1)):
        for k in range(1,31):
            yy=d+sg*(k*30+(60 if 0 else 0))
            if abs(yy-EATN)<26 or abs(yy-EATS)<26 : continue
            if yy>H-140 or yy<140: continue
            A.drawRect(skia.Rect.MakeXYWH(x-3,yy-.6,6,1.2),F(hx('b8b8b0')))
            for j in(-2,-1,0,1,2): lamp(x+j*1.3,yy,'ffffff' if sg<0 else 'd8d8c8',4.4 if sg<0 else 2.4)
            if k<=9:
                for sx in(-1,1):
                    for j in range(3): lamp(x+sx*(9+j*1.6),yy,'ff3a24',2.6)
            if k in(5,10,15,20,25):
                for j in range(-8,9): lamp(x+j*2.2,yy,'ffffff',3.2)
    # ILS localizer / glide / manche à air
    for yy in(y0-255,y1+255):
        for j in range(-8,9): A.drawRect(skia.Rect.MakeXYWH(x+j*3-.8,yy-2,1.6,4),F(hx('e07a2c')))
        A.drawRect(skia.Rect.MakeXYWH(x+34,yy-4,9,8),F(hx('e9e9e9')))
    for yy in(y0+330,y1-330):
        A.drawRect(skia.Rect.MakeXYWH(x-113,yy-3,6,6),F(hx('eeeeee')));A.drawCircle(x-104,yy,1.6,F(hx('e0502c')));lamp(x-104,yy,'ff2010',5)
        A.drawCircle(x-95,yy+60,9,S(hx('eeeeee'),1));A.drawPath(path(Polygon([(x-95,yy+58.5),(x-95,yy+61.5),(x-85,yy+64),(x-85,yy+62)])),F(hx('f07020')))
# marquages taxi
yl=hx('f2c521')
for g in twy+rings+arcs+lanes[len(rings):]:
    A.drawPath(path(g),S(hx('1c1c1c',90),1.5));A.drawPath(path(g),S(yl,.7))
RP=prep(runways)
for g in twy+rings+lanes[len(rings):]+arcs:
    s=7
    while s<g.length:
        p=g.interpolate(s);lamp(p.x,p.y,'28e070',2.1);s+=15 if g.geom_type and g.length<120 else 20
eb=taxi.union(apr);LB2=prep(landside.buffer(3).union(builds.buffer(5)))
for g in getattr(eb,'geoms',[eb]):
    for r in[g.exterior]+list(g.interiors):
        A.drawPath(path(LineString(r.coords).difference(runways.buffer(8))),S(yl,.5))
        s=0;l=LineString(r.coords)
        while s<l.length:
            p=l.interpolate(s)
            if not RP.contains(p) and not LB2.contains(p): lamp(p.x,p.y,'3a78ff',4)
            s+=30
for x,y,h,r in holds:
    A.save();A.translate(x,y);A.rotate(h)
    A.drawRect(skia.Rect.MakeXYWH(-17,-4,34,8),F(hx('26282a')))
    for k in range(2):
        A.drawLine(-16,1+k*1.6,16,1+k*1.6,S(yl,.7));A.drawLine(-16,-2.2+k*1.6-1,16,-2.2+k*1.6-1,S(yl,.7,0,[2,2]))
    i=min(range(len(RX)),key=lambda q:abs(RX[q]-r));t=RN[i]+'-'+RS[i]
    A.drawRect(skia.Rect.MakeXYWH(-14,4,12,3.4),F(hx('c22a1e')));text(A,t,-8,5.7,2.1,hx('ffffff'))
    for sx in(-1,1): A.drawRect(skia.Rect.MakeXYWH(sx*24-5,3,10,2.6),F(hx('c22a1e')));text(A,t,sx*24,4.3,1.8,hx('ffffff'))
    A.restore()
    a=math.radians(h)
    for k in range(-7,8): lamp(x+math.cos(a)*k*2.2-math.sin(a)*3.5,y+math.sin(a)*k*2.2+math.cos(a)*3.5,'ff2418',2.2)
    for sx in(-20,20): lamp(x+math.cos(a)*sx,y+math.sin(a)*sx,'ffc020',6)
LET='ABCDEFGHJKLMNPQRSTUVWY'
mains=sorted(v for v in set(vert) if v not in[r+220 for r in RX])
for i,x in enumerate(mains):
    for y in range(1300,5500,430):
        A.drawRect(skia.Rect.MakeXYWH(x+24,y,8,3.6),F(hx('17181a')));A.drawRect(skia.Rect.MakeXYWH(x+24.4,y+.4,7.2,2.8),S(yl,.35));text(A,LET[i%22]+str(1+i//22),x+28,y+1.8,2.6,yl)
        glow(E,x+28,y+1.8,6,'ffd860',True,.6)
# ============ CÔTÉ VILLE
def shadow(g,h,a=120): A.drawPath(path(affinity.translate(g,h*.75,h*.55)),B(hx('0a0e18',a),h*.18+.8))
def bld(g,h,col,trim='ffffff',win=True,ribs=0):
    shadow(g,h);A.drawPath(path(g),F(hx(col)));A.drawPath(path(g.buffer(-1.5)),S(hx(trim,170),1.1))
    if win:
        for q in getattr(g,'geoms',[g]): E.drawPath(path(LineString(q.exterior.coords)),S(hx('ffd18a',150),1.6))
        L.drawPath(path(g.buffer(5)),skia.Paint(Color=hx('ffbf70',70),MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,6),AntiAlias=True));L.drawPath(path(g),F(hx('1c1a18')))
def hvac(g,n):
    x0,y0,x1,y1=g.bounds
    for _ in range(n):
        x,y=R.uniform(x0+5,x1-9),R.uniform(y0+5,y1-9)
        if g.buffer(-6).contains(Point(x,y)): A.drawRect(skia.Rect.MakeXYWH(x+1.5,y+1.2,5,4),F(hx('222831',120)));A.drawRect(skia.Rect.MakeXYWH(x,y,5,4),F(hx('b9bec4')));A.drawCircle(x+2.5,y+2,1.3,F(hx('60666c')))
for n,g in LS.items():
    A.drawPath(path(g),F(hx('66804f' if n not in('cargo','mro') else '6c6f72')))
    A.drawPath(path(g),S(hx('c9cdd0'),1.2,0,[3,1.5]))
PC=[hx(c) for c in('e6e6e6','202326','9aa0a6','c9ccd0','7a2323','28497a','f4f4f4','585d63','b58b34')]
def car(x,y,h,truck=False,on=False):
    A.save();A.translate(x,y);A.rotate(h)
    if truck: A.drawRect(skia.Rect.MakeXYWH(-1.3,-6,2.6,12),F(R.choice(PC)));A.drawRect(skia.Rect.MakeXYWH(-1.2,-6,2.4,2.4),F(hx('30343a')))
    else:
        A.drawRoundRect(skia.Rect.MakeXYWH(-.95,-2.3,1.9,4.6),.6,.6,F(R.choice(PC)));A.drawRect(skia.Rect.MakeXYWH(-.75,-1,1.5,.8),F(hx('1b242c')));A.drawRect(skia.Rect.MakeXYWH(-.7,1.1,1.4,.6),F(hx('1b242c')))
    A.restore()
    if on:
        a=math.radians(h);k=7 if truck else 3.5
        lamp(x+math.sin(a)*k,y-math.cos(a)*k,'fff0c8',3.4);lamp(x-math.sin(a)*k*.7,y+math.cos(a)*k*.7,'ff2a1a',2.2)
def parking(x,y,w,h,label=None,roof=True):
    REC.append(('parking',x,y,w,h,label or ''))
    g=box(x,y,x+w,y+h)
    if roof: shadow(g,14)
    A.drawRect(skia.Rect.MakeXYWH(x,y,w,h),F(hx('7f8488' if roof else '4a4e53')));A.drawRect(skia.Rect.MakeXYWH(x,y,w,h),S(hx('d5d8da'),1.4))
    yy=y+4
    while yy+16<y+h:
        for row in(0,1):
            xx=x+5
            while xx<x+w-5:
                A.drawLine(xx-1.3,yy+row*5.2,xx-1.3,yy+row*5.2+5,S(hx('ffffff',150),.25))
                if R.random()<.8: car(xx,yy+row*5.2+2.5,0)
                xx+=2.7
        yy+=17
    for i in range(int(x+15),int(x+w),32):
        for j in range(int(y+12),int(y+h),34): glow(L,i,j,24,'ffe6c0',True,.7);lamp(i,j,'fff0d0',3)
    if label: A.drawCircle(x+w/2,y+h/2,11,F(hx('1f5fb5')));text(A,label,x+w/2,y+h/2,11,hx('ffffff'))
def hotel(x,y,w,h):
    REC.append(('hotel',x,y,w,h,''));g=box(x,y,x+w,y+h);bld(g,34,'d9d4c8');hvac(g,8);A.drawRect(skia.Rect.MakeXYWH(x+w/2-8,y+h/2-8,16,16),F(hx('4b86a0')))
def rrect(x0,y0,x1,y1,r): return list(box(x0,y0,x1,y1).buffer(-r).buffer(r).exterior.coords)
def tower(x,y,big=True,nm='centrale'):
    REC.append(('tour',x-16,y-16,32,32,nm))
    k=1 if big else .7;A.drawPath(path(affinity.translate(LineString([(0,0),(58*k,42*k)]).buffer(5*k).union(Point(58*k,42*k).buffer(13*k)),x,y)),B(hx('0a0e18',130),2))
    A.drawCircle(x,y,15*k,F(hx('c9ced3')));A.drawCircle(x,y,12*k,F(hx('27475a')));A.drawCircle(x,y,9*k,F(hx('eef0f2')));A.drawCircle(x,y,2,F(hx('d03020')))
    glow(E,x,y,20*k,'8fe6ff',True,.9);lamp(x,y,'ff2010',9)
def greens(g,n):
    x0,y0,x1,y1=g.bounds
    for _ in range(n):
        x,y=R.uniform(x0+6,x1-6),R.uniform(y0+6,y1-6)
        if NG.intersects(Point(x,y).buffer(5)): continue
        tree(x,y,R.uniform(3.2,6))
def land(n,cx,sgn,edge,curb,x0,x1):
    """sgn=1 : accès par le nord ; edge = bord carte ; curb = y du dépose-minute"""
    global NG
    used=[]
    def yy(d): return curb-d*sgn          # distance depuis le terminal
    Lm=abs(curb-(edge));wd=x1-x0
    mid=(x0+x1)/2
    road([(cx,edge),(cx,yy(20))],10);used.append(box(cx-24,min(edge,curb),cx+24,max(edge,curb)))
    lx=wd/2-26;lp=smooth([(cx-0,yy(Lm*.62)),(cx-lx,yy(Lm*.52)),(cx-lx,yy(18)),(cx,yy(18)),(cx+lx,yy(18)),(cx+lx,yy(Lm*.52)),(cx,yy(Lm*.62))]) if wd<500 else None
    if lp: road(lp,6);used.append(LineString(lp).buffer(17))
    # maglev
    mx=cx+38
    A.drawLine(mx,edge,mx,yy(110),S(hx('0a0e18',70),8));A.drawLine(mx-2,edge,mx-2,yy(110),S(hx('d4d8dc'),7));A.drawLine(mx-4,edge,mx-4,yy(110),S(hx('6d747b'),.8));A.drawLine(mx,edge,mx,yy(110),S(hx('6d747b'),.8))
    used.append(box(mx-9,min(edge,curb),mx+9,max(edge,curb)))
    ty=yy(Lm*.75);A.drawRoundRect(skia.Rect.MakeXYWH(mx-4,ty-65,4,130),2,2,F(hx('f5f5f5')))
    for k in range(10): A.drawRect(skia.Rect.MakeXYWH(mx-3.4,ty-60+k*12.5,2.8,8),F(hx('d2571f')))
    lamp(mx-2,ty+66*sgn,'ffffff',9)
    return used,yy,Lm
NG=box(0,0,1,1)
for n,cx,sg,ed,cb,x0,x1 in(('W',3160,1,-60,2030,2985,3335),('C2',5930,-1,H+60,5085,5740,6120),('E',8700,-1,H+60,4760,8510,8890),('X',11320,-1,H+60,4765,11130,11510)):
    used,yy,Lm=land(n,cx,sg,ed,cb,x0,x1)
    st=box(cx+29,min(yy(100),yy(300)),cx+72,max(yy(100),yy(300)));REC.append(('gare',st.bounds[0],st.bounds[1],43,st.bounds[3]-st.bounds[1],n));bld(st,16,'c5dbe2');used.append(st)
    for k in range(9): A.drawLine(cx+29,st.bounds[1]+10+k*22,cx+72,st.bounds[1]+10+k*22,S(hx('7ea6b4'),1))
    pk=0
    for d in range(60,int(Lm*.5)-90,150):
        for sx,wd in((-1,92),(1,55)):
            X=cx-28-wd if sx<0 else cx+78
            if d<310 and sx>0: X=cx+78;
            y=min(yy(d),yy(d+125));pk+=1;parking(X,y,wd,122,'P%d'%pk);used.append(box(X,y,X+wd,y+122))
    top=Lm*.62
    for k,d in enumerate(range(int(top)+70,int(Lm)-190,170)):
        for sx in(-1,1):
            X=cx+sx*105-(45 if sx>0 else 45)
            y=min(yy(d),yy(d+110))
            if (k+(sx>0))%2: hotel(X,y,86,56);used.append(box(X,y,X+86,y+60))
            else: parking(X,y,88,95,None,False);used.append(box(X,y,X+88,y+95))
    NG=prep(unary_union(used).buffer(4).union(taxi));greens(box(x0,min(ed,cb),x1,max(ed,cb)),1100)
# centre C1 façon Pudong
NG0=[]
cx=5930
road([(cx,-60),(cx,1130)],12)
lp=smooth(rrect(5606,1130,6254,2470,70));road(lp,8);NG0.append(LineString(lp).buffer(22))
road([(5606,1470),(6254,1470)],4);road([(5606,2340),(6254,2340)],4)
mx=cx+46;A.drawLine(mx,-60,mx,1600,S(hx('0a0e18',70),8));A.drawLine(mx-2,-60,mx-2,1600,S(hx('d4d8dc'),7));A.drawLine(mx-4,-60,mx-4,1600,S(hx('6d747b'),.8));A.drawLine(mx,-60,mx,1600,S(hx('6d747b'),.8))
A.drawRoundRect(skia.Rect.MakeXYWH(mx-4,760,4,150),2,2,F(hx('f5f5f5')));[A.drawRect(skia.Rect.MakeXYWH(mx-3.4,766+k*12.5,2.8,8),F(hx('d2571f'))) for k in range(11)]
NG0+=[box(cx-32,-60,cx+56,1600),box(5600,1450,6260,1490),box(5600,2325,6260,2355)]
st=box(5870,1560,5990,1850).buffer(-20).buffer(20);REC.append(('gare',5870,1560,120,290,'C'));bld(st,24,'cfe3e8');NG0.append(st)
for k in range(17): A.drawLine(5872,1572+k*16.5,5988,1572+k*16.5,S(hx('86aebb'),1.3))
for x0,x1 in((5570,5870),(5990,6290)):
    g=box(x0,1690,x1,1716);bld(g,14,'dfe7ea');NG0.append(g)
for i,(x,y,w,h) in enumerate(((5640,1505,200,170),(6020,1505,200,170),(5640,1735,200,250),(6020,1735,200,250),(5640,2000,200,310),(6020,2000,200,310))): parking(x,y,w,h,'P%d'%(i+1));NG0.append(box(x,y,x+w,y+h))
for x,y in((5660,1200),(5790,1330),(6060,1330),(6100,1200),(5490,300),(5600,300),(6200,300),(6310,300),(5490,800),(6310,800)): hotel(x,y,80,56);NG0.append(box(x,y,x+80,y+60))
for x,y in((5490,420),(5640,420),(6030,420),(6180,420),(5490,880),(5640,880),(6030,880),(6180,880)): parking(x,y,130,110,None,False);NG0.append(box(x,y,x+130,y+110))
tower(cx-0,2200);NG0.append(Point(cx,2200).buffer(20));pond(cx,2060,24,60);NG0.append(box(cx-34,1990,cx+34,2130))
NG=prep(unary_union(NG0).buffer(4).union(taxi));greens(LS['C1'],3600)
road([(990,-50),(990,H+50)],6);road([(10870+DX,3360),(10870+DX,H+50)],4)
for c in cars: car(*c[:3],truck=c[3],on=True)
# ponts taxiway au-dessus des routes
for g in taxi.intersection(landside).geoms if hasattr(taxi.intersection(landside),'geoms') else[]:
    if g.area<900: continue
    shadow(g,8,150);A.drawPath(path(g),F(hx('777a7d')))
    x0,y0,x1,y1=g.bounds
    A.drawRect(skia.Rect.MakeLTRB(x0,(y0+y1)/2-12,x1,(y0+y1)/2+12),F(hx('5b5e62')));A.drawLine(x0,(y0+y1)/2,x1,(y0+y1)/2,S(yl,.8))
    for y in(y0+1,y1-1):
        A.drawLine(x0,y,x1,y,S(hx('d9dcde'),2))
# ============ BÂTIMENTS CARGO / MRO
for i,w in enumerate(wh):
    bld(w,13,['c8ccd0','b9c3cb'][i%2],win=False);x0,y0,x1,y1=w.bounds
    for y in range(int(y0)+10,int(y1),13): A.drawLine(x0+2,y,x1-2,y,S(hx('8d959c',130),.7)); 
    for y in range(int(y0)+18,int(y1)-10,26): A.drawRect(skia.Rect.MakeXYWH(x0+22,y,16,8),F(hx('6f9db5')))
    text(A,'CARGO %d'%(i+1),(x0+x1)/2,(y0+y1)/2,22,hx('2c4a66'),90)
    rx=x1 if x0<950 else x0;s=1 if x0<950 else -1
    for y in range(int(y0)+8,int(y1)-5,7):
        if R.random()<.7: car(rx+s*7,y,90,True)
        A.drawRect(skia.Rect.MakeXYWH(rx-(2 if s>0 else 0),y-1.6,2,3.2),F(hx('3a4046')))
    for y in range(int(y0)+20,int(y1),40): glow(L,rx+s*6,y,30,'ffd9a0',True,.9)
    ax=x0-9 if x0<950 else x1+9
    for y in range(int(y0)+6,int(y1)-4,5):
        if R.random()<.6: A.drawRect(skia.Rect.MakeXYWH(ax-1.6+R.uniform(-3,3),y,3.2,3.2),F(R.choice([hx('d9dde0'),hx('b8bec4'),hx('d8a23c'),hx('5b87b0')])))
for i,h in enumerate(hang):
    x0,y0,x1,y1=h.bounds;bld(h,26,'d3d9dd' if i<4 else 'bcd0dc');
    for k in range(9): A.drawLine(x0+3,y0+(k+.5)*(y1-y0)/9,x1-3,y0+(k+.5)*(y1-y0)/9,S(hx('98a3ab'),1.6))
    for k in range(8): A.drawRect(skia.Rect.MakeXYWH(x0+16,y0+9+(k)*(y1-y0)/9+4,x1-x0-32,3),F(hx('7fb2c8')));E.drawRect(skia.Rect.MakeXYWH(x0+16,y0+13+k*(y1-y0)/9,x1-x0-32,3),F(hx('ffdca0',50)))
    text(A,('HANGAR %d'%(i+1)) if i<4 else 'ASSEMBLAGE %d'%(i-3),(x0+x1)/2,(y0+y1)/2,15,hx('24425c'))
# ferme carburant, casernes, tours, radar, solaire, hôtels hors zones
def tank(x,y,r): REC.append(('cuve',x-r,y-r,2*r,2*r,''));A.drawCircle(x+7,y+5,r,B(hx('0a0e18',120),2));A.drawCircle(x,y,r,F(hx('e4e6e6')));A.drawCircle(x,y,r-1.5,S(hx('a5aaad'),.8));[A.drawLine(x,y,x+(r-2)*math.cos(t*.785),y+(r-2)*math.sin(t*.785),S(hx('b4b9bc'),.5)) for t in range(8)];lamp(x,y,'ff5030',3)
for bx in(10620+DX,11050+DX):
    A.drawRect(skia.Rect.MakeXYWH(bx-15,4090,150,760),F(hx('8a8c80')))
    for j in range(8):
        for i in range(2): tank(bx+28+i*64,4140+j*92,25)
        A.drawRect(skia.Rect.MakeXYWH(bx-10,4095+j*92,140,88),S(hx('c5c6ba'),1.4))
def free0(g): return not PVP.intersects(g)
gaps=[(700,1300),(1900-60,1900+20),(2420,2960),(3360,3900),(5040,5430),(6430,6820),(7960,8500),(8900,9440),(10580,11120),(11520,12060),(10580+DX,11160+DX)]
fx=0;SIL_=[]
for a,b_ in gaps:
    if b_-a<200: continue
    for yb,yt in((170,590),(EATS+60,H-170)):
        mode=fx%4;fx+=1;g=box(a+15,yb+15,b_-15,yt-15)
        if g.intersects(landside.buffer(8)): g=max(getattr(g.difference(landside.buffer(12)),'geoms',[g.difference(landside.buffer(12))]),key=lambda q:q.area)
        x0,y0,x1,y1=g.bounds
        if mode==0:
            y=y0
            while y<y1-10:
                x=x0
                while x<x1-24: A.drawRect(skia.Rect.MakeXYWH(x+1.5,y+1.5,24,7),F(hx('1c2a18',90)));A.drawRect(skia.Rect.MakeXYWH(x,y,24,7),F(hx('25456f')));[A.drawLine(x+k*4,y,x+k*4,y+7,S(hx('7fa0c8',150),.3)) for k in range(7)];x+=27
                y+=13
        elif mode==1:
            y=y0
            while y+80<=y1:
                x=x0
                while x+90<=x1:
                    q=box(x,y,x+80,y+58);bld(q,R.choice([10,16,28]),R.choice(['cfd3d6','b9c4c9','d8cfc0','9fb2bd']));hvac(q,12);x+=112
                y+=92
            NG=prep(box(0,0,1,1))
        elif mode==2:
            pond((x0+x1)/2,(y0+y1)/2,(x1-x0)*.33,(y1-y0)*.3);NG=prep(affinity.scale(Point((x0+x1)/2,(y0+y1)/2).buffer(1),(x1-x0)*.36,(y1-y0)*.34));greens(g,900)
        else:
            x=x0;SIL_.append(1)
            while x+150<=x1:
                parking(x,y0,140,(y1-y0)*.95,'G%d'%(len(SIL_)*4-3+int((x-x0)/165)));x+=165
CAS=[];VOR_=[];PVB=PV.buffer(4)
for i in range(1,len(RX)-1,2):
    n=0
    for y in range(2350,4300,30):
        for x in(RX[i]+110,RX[i]+330):
            if n<2 and (not CAS or CAS[-1][0]//440!=x//440 or abs(CAS[-1][1]-y)>900 or n==0) and not PVB.intersects(box(x-36,y-30,x+36,y+38)) and not any(abs(q[2]+q[4]/2-x)<60 and abs(q[3]+q[5]/2-y)<q[5]/2+40 for q in [(0,)+t for t in REC if t[0]=='bassin']): CAS.append((x,y));n+=1
    for y in range(4700,5300,20):
        if not PVB.intersects(Point(RX[i]+330,y).buffer(20)): VOR_.append((RX[i]+330,y));break
for x,y in CAS:
    g=box(x-24,y-14,x+24,y+14);REC.append(('pompiers',x-34,y-26,68,60,''))
    A.drawRect(skia.Rect.MakeXYWH(x-34,y-26,68,60),F(hx('8b8d8c')));bld(g,8,'b8463a')
    for k in range(5): A.drawRect(skia.Rect.MakeXYWH(x-21+k*9,y+17,3.4,11),F(hx('e8382a')));A.drawRect(skia.Rect.MakeXYWH(x-20.6+k*9,y+18,2.6,2),F(hx('1b242c')))
    lamp(x,y,'4060ff',9)
for x,y in VOR_:
    if PV.buffer(5).intersects(Point(x,y)): continue
    REC.append(('vor',x-17,y-17,34,34,''));A.drawCircle(x,y,17,F(hx('9da08f')));A.drawCircle(x,y,14,F(hx('eceeec')));[A.drawCircle(x+11*math.cos(t*.52),y+11*math.sin(t*.52),1.1,F(hx('c83a2a'))) for t in range(12)];A.drawCircle(x,y,3,F(hx('c83a2a')));lamp(x,y,'ff2010',7)
for nm,x,y in (('ouest',2460,3180),('est',9420,3660),('T6',10620,3000),('fret',820,1120),('maintenance',13320,1120)):
    A.drawCircle(x,y,24,F(hx('8b8d8c')));A.drawCircle(x,y,24,S(hx('d5d8da'),.8));tower(x,y,False,nm)
# ============ TERMINAUX
rc={'T1':'dfe6ea','T2':'e4e6e2','S1':'d5dfe5','S2':'d5dfe5','S3':'d9dfe0','T3':'e6e4dc','T4':'e8dfcf','T5':'dce4ea','T6':'dbe8e6'}
for n,g in TB.items():
    shadow(g,20,150);A.drawPath(path(g.buffer(2.5)),F(hx('4d6c7c')));A.drawPath(path(g),F(hx(rc[n])))
    A.save();A.clipPath(path(g),True)
    for p in[p for p in piers if p['n']==n]:
        l,hw=p['l'],p['hw'];s=4
        while s<l.length:
            a,b_=l.interpolate(max(s-1,0)),l.interpolate(min(s+1,l.length));t=math.atan2(b_.y-a.y,b_.x-a.x);m=l.interpolate(s);nx,ny=-math.sin(t)*(hw+14),math.cos(t)*(hw+14)
            A.drawLine(m.x-nx,m.y-ny,m.x+nx,m.y+ny,S(hx('7f919c',210),.9));s+=9
        for o in(-.55,.55):
            q=l.parallel_offset(abs(o)*hw,'left' if o<0 else 'right');A.drawPath(path(q),S(hx('ffffff',150),3.5));A.drawPath(path(q),S(hx('b4c0c6',160),.8))
        A.drawPath(path(l),S(hx('ffffff',200),15));A.drawPath(path(l),S(hx('6fa6bd'),11,0,[7,2]))
        E.drawPath(path(l.difference(unary_union([h for m,h in halls]))),S(hx('ffd694',205),9,0,[7,2]))
    A.restore()
    for q in getattr(g,'geoms',[g]):
        for r in[q.exterior]+list(q.interiors): E.drawPath(path(LineString(r.coords)),S(hx('ffc87a',215),2.6,0,[7,1.2]))
    L.drawPath(path(g.buffer(9)),skia.Paint(Color=hx('ffb866',215),AntiAlias=True,MaskFilter=skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,10)));L.drawPath(path(g),F(hx('30281f')))
for n,g in halls:
    x0,y0,x1,y1=g.bounds;c=g.centroid;round_=n in('T4','S3','T3','T5')
    A.drawPath(path(g),F(hx(rc[n])));A.drawPath(path(g.buffer(-2)),S(hx('ffffff'),2.2));A.save();A.clipPath(path(g.buffer(-3)),True)
    if round_:
        r0=max(x1-x0,y1-y0)*.62;cy=c.y
        N=16 if n=='T4' else 12
        for k in range(N*4): t=k*math.pi*2/(N*4);A.drawLine(c.x,cy,c.x+r0*math.cos(t),cy+r0*math.sin(t),S(hx('a2adb0',150),.8))
        for f in(.25,.45,.65,.85): A.drawCircle(c.x,cy,r0*f,S(hx('a2adb0',170),1))
        for k in range(N):
            t=k*360/N
            for cv,cc in((A,hx('6aa3bc')),(E,hx('ffd694',205))):
                cv.save();cv.translate(c.x,cy);cv.rotate(t);p=skia.Path();p.moveTo(0,-r0*.2);p.quadTo(r0*.075,-r0*.5,0,-r0*.72);p.quadTo(-r0*.075,-r0*.5,0,-r0*.2);cv.drawPath(p,F(cc));cv.restore()
        A.drawCircle(c.x,cy,r0*.14,F(hx('6aa3bc')));E.drawCircle(c.x,cy,r0*.14,F(hx('ffe0ac',220)))
    else:
        for k in range(26):
            y=y0+12+k*(y1-y0-20)/26
            for cv,cc in((A,hx('6aa3bc')),(E,hx('ffd694',205))):
                p=skia.Path();p.moveTo(x0+16,y);p.quadTo(c.x,y+22,x1-16,y);p.quadTo(c.x,y+12,x0+16,y);cv.drawPath(p,F(cc))
            A.drawLine(x0,y+16,x1,y+16,S(hx('a9b5bc'),.8))
    A.restore()
# ============ AVIONS
LIV=[('ffffff','1d4f9e'),('ffffff','c4202b'),('f7f7f7','0f8a5f'),('ffffff','e07b1a'),('eef2f5','15324f'),('ffffff','6b2b8a'),('f3efe6','8a1f2d'),('ffffff','1fa3c4'),('dfe6ec','2a2f36'),('ffffff','d9ad27')]
def ac(c,ty,liv,frt=False):
    Ln,Sp,w,ne=SP[ty];l=Ln/2;b,t=liv;b=hx(b);t=hx(t);hw=w/2;s=Sp/2
    wg=hx('dadfe4');wd=hx('8b939b')
    ry=-l*.10; ch=Ln*.19 if ne==4 or Ln>55 else Ln*.17; tp=ry+s*.62
    for sx in(-1,1):
        c.save();c.scale(sx,1)
        for k in range(ne//2):
            f=[.33,.60][k] if ne==4 else .33;ex=s*f;er=(1.75 if Ln>55 else 1.15)*(1.12 if ty=='B777' else 1);el=er*3.4;ey=ry+(ex-hw)*.62-el*.62
            c.drawRoundRect(skia.Rect.MakeXYWH(ex-er,ey,2*er,el),er*.7,er*.6,F(hx('e9ecee')));c.drawRect(skia.Rect.MakeXYWH(ex-er*.92,ey,er*1.84,er*.35),F(hx('51585f')));c.drawRect(skia.Rect.MakeXYWH(ex-er*.6,ey+el*.9,er*1.2,er*.7),F(hx('5a6066')))
            c.drawRect(skia.Rect.MakeXYWH(ex-er,ey+er*.6,2*er,er*.6),F(t))
        p=skia.Path();p.moveTo(0,ry-ch*.12);p.lineTo(hw,ry);p.lineTo(s*.985,tp-1);p.quadTo(s,tp+.4,s,tp+ch*.12);p.lineTo(s*.96,tp+ch*.17);p.lineTo(s*.36,ry+ch*1.02);p.lineTo(hw,ry+ch*1.08);p.lineTo(0,ry+ch*1.1);p.close()
        c.drawPath(p,F(wg));c.drawPath(p,S(hx('7c858d'),.25))
        c.drawLine(hw,ry+1.6,s*.95,tp+.6,S(hx('eef1f3'),.5))
        for a,b_ in((.12,.34),(.37,.66),(.70,.90)):
            f=lambda u:(ry+ch*1.02 if u<.36 else ry+ch*1.02+(tp+ch*.17-ry-ch*1.02)*(u-.36)/.6)
            c.drawLine(s*a,f(a)-ch*.2,s*b_,f(b_)-ch*(.2 if b_<.5 else .08),S(wd,.35))
        if ty not in('A380','B748'): c.drawLine(s*.99,tp-.3,s*.99,tp+ch*.14,S(t,.8))
        q=skia.Path();ts=Sp*.165 if Ln>55 else Sp*.175;q.moveTo(0,l*.80);q.lineTo(hw*.5,l*.82);q.lineTo(ts,l*.80+ts*.62);q.lineTo(ts,l*.80+ts*.62+Ln*.025);q.lineTo(hw*.3,l*.80+Ln*.075);q.lineTo(0,l*.80+Ln*.08);q.close();c.drawPath(q,F(wg));c.drawPath(q,S(hx('7c858d'),.25))
        c.restore()
    p=skia.Path();p.moveTo(0,-l);p.cubicTo(hw*.75,-l+w*.25,hw,-l+w*.8,hw,-l+w*1.5);p.lineTo(hw,l*.45);p.cubicTo(hw*.95,l*.72,hw*.4,l*.92,.35,l);p.lineTo(-.35,l);p.cubicTo(-hw*.4,l*.92,-hw*.95,l*.72,-hw,l*.45);p.lineTo(-hw,-l+w*1.5);p.cubicTo(-hw,-l+w*.8,-hw*.75,-l+w*.25,0,-l);p.close()
    c.drawPath(p,F(b));c.save();c.clipPath(p,True)
    c.drawRect(skia.Rect.MakeXYWH(hw*.45,-l,hw,Ln),F(hx('20303f',50)));c.drawRect(skia.Rect.MakeXYWH(-hw*.25,-l,hw*.4,Ln),F(hx('ffffff',120)))
    c.drawRect(skia.Rect.MakeXYWH(-hw,l*.58,w,l*.5),F(t))
    for sx in(-1,1): c.drawRect(skia.Rect.MakeXYWH(sx*hw*.93-.2,-l+w*1.5,.4,Ln*.68),F(hx('2d3a46',170)))
    c.restore()
    q=skia.Path();q.moveTo(-hw*.55,-l+w*.52);q.quadTo(0,-l+w*.26,hw*.55,-l+w*.52);q.lineTo(hw*.48,-l+w*.70);q.quadTo(0,-l+w*.46,-hw*.48,-l+w*.70);q.close();c.drawPath(q,F(hx('141c24')))
    c.drawPath(path(Polygon([(0,l*.66),(.5,l*.80),(.35,l*1.0),(-.35,l*1.0),(-.5,l*.80)])),F(t));c.drawLine(0,l*.68,0,l*.99,S(hx('ffffff',140),.25))
PCS={}
for ty in SP:
    for i,lv in enumerate(LIV):
        r=skia.PictureRecorder();c=r.beginRecording(skia.Rect(-45,-45,45,45));ac(c,ty,lv);PCS[ty,i]=r.finishRecordingAsPicture()
SIL={}
for ty,(Ln,Sp,w,ne) in SP.items():
    l,s=Ln/2,Sp/2;g=unary_union([box(-w/2,-l+2,w/2,l*.7),Polygon([(-w/2,l*.7),(w/2,l*.7),(0,l)])]+[Polygon([(0,-l*.12),(k*s,-l*.1+s*.62),(k*s,-l*.1+s*.62+3),(0,l*.3)]) for k in(1,-1)]+[Polygon([(0,l*.8),(k*Sp*.17,l*.95),(k*Sp*.17,l*1.0),(0,l*.95)]) for k in(1,-1)]);SIL[ty]=path(g)
def plane(x,y,h,ty,alt=5,lights=1):
    if lights>1: glow(L,x,y,50,'fff4e4',True,.8)
    o=alt
    A.save();A.translate(x+o*.75,y+o*.55);A.rotate(h);A.drawPath(SIL[ty],B(hx('080c16',140 if alt<20 else 90),1.2+alt*.06));A.restore()
    A.save();A.translate(x,y);A.rotate(h);_l=R.randrange(len(LIV));LVR.append((x,y,_l));A.drawPicture(PCS[ty,_l]);A.restore()
    a=math.radians(h);Ln,Sp,w,_=SP[ty];l,s=Ln/2,Sp/2
    def T(u,v): return(x+math.cos(a)*u-math.sin(a)*v,y+math.sin(a)*u+math.cos(a)*v)
    if lights:
        tp=-l*.1+s*.62
        lamp(*T(-s,tp),'ff2018',5);lamp(*T(s,tp),'20ff50',5);lamp(*T(0,l),'ffffff',3.5);lamp(*T(0,0),'ff3020',6)
        if lights>1:
            for u in(-w*.7,w*.7,0): lamp(*T(u,-l*(.2 if u else .95)),'ffffff',9 if lights>2 else 5)
            k=lights*32
            for u in(-2,2):
                p=T(u,-l-k*.75);glow(L,*p,k*.75,'fff6e0',True,.8)
    return T
def veh(kind,T,u,v,rot,h):
    x,y=T(u,v);VEH.append((kind,x,y));A.save();A.translate(x,y);A.rotate(h+rot);g=lambda X,Y,w_,h_,c:A.drawRect(skia.Rect.MakeXYWH(X,Y,w_,h_),F(hx(c)))
    g(-1.2,-1.9 if kind in('tug','gpu') else -3.6,3.6,5 if kind in('tug','gpu') else 9,'14181c') if 0 else None
    if kind=='fuel': g(-1.4,-6,2.8,12,'e9ecee');A.drawRoundRect(skia.Rect.MakeXYWH(-1.2,-3,2.4,8.6),1.1,1.1,F(hx('3a9a58')));g(-1.3,-6,2.6,2.2,'f4f4f4');g(-1.1,-5.6,2.2,.8,'18222a')
    if kind=='cat': g(-1.4,-4.5,2.8,9,'f5f5f5');g(-1.3,-4.5,2.6,2,'2467a8');g(-.4,-2,.8,6,'2467a8')
    if kind=='belt': g(-1,-3.8,2,7.6,'e8c22a');g(-.5,-4.4,1,8.8,'2a2d30')
    if kind=='tug': g(-1.7,-3,3.4,6,'e8b81f');g(-1.1,-1.2,2.2,1.8,'18222a');g(-.3,-6.5,.6,3.5,'c9c9c9')
    if kind=='gpu': g(-1,-1.8,2,3.6,'e8e8e8');g(-.6,-1,1.2,1.2,'d04a2a')
    if kind=='dol':
        g(-.9,-1.6,1.8,3.2,'e8b81f')
        for k in range(4): g(-.95,2+k*3.7,1.9,3,R.choice(['c8ccd0','8c6a48','4a5a78','b04a3a','d0d4d8']));g(-.1,1.6+k*3.7,.2,.6,'333333')
    if kind=='uld': g(-1.7,-4.5,3.4,9,'e9ecee');g(-1.4,-1,2.8,5,'c6ccd2');g(-1.4,-4.2,2.8,2.6,'d8a23c')
    if kind=='bus': g(-1.5,-6.9,3,13.8,'f2f4f5');g(-1.4,-6.7,2.8,1.2,'18222a');g(-1.5,-1,3,2,'d2571f');[g(-.8,-4+k*4,1.6,1.4,'b5bcc2') for k in range(3)]
    if kind=='stairs': g(-1.1,-3.5,2.2,7,'e9ecee');[A.drawLine(-1,-3+k,1,-3+k,S(hx('6a7078'),.25)) for k in range(6)]
    if kind=='fm': g(-1,-2.3,2,4.6,'f4d21f');g(-.8,-1,1.6,.9,'18222a');g(-.9,.4,1.8,.5,'c22a1e')
    if kind=='van': g(-1,-2.6,2,5.2,R.choice(['f2f4f5','e8c22a','d9dde0']));g(-.8,-2.2,1.6,.9,'18222a')
    A.restore()
    if kind in('tug','fm','fuel','bus'): lamp(x,y,'ffa020',3.4)
gn=0
for s in stands:
    x,y,h,ty=s['x'],s['y'],s['h'],s['t'];Ln,Sp,w,_=SP[ty];l,sp=Ln/2,Sp/2;gn+=1
    A.save();A.translate(x,y);A.rotate(h)
    A.drawRect(skia.Rect.MakeXYWH(-sp-2,-l-5,Sp+4,Ln+10),S(hx('d8362a',190),.45));A.drawRect(skia.Rect.MakeXYWH(-sp-1.2,-l-4.2,Sp+2.4,Ln+8.4),S(hx('ffffff',90),.25))
    A.drawLine(0,l+42,0,-l+4,S(yl,.6));A.drawLine(-2.5,-l+6,2.5,-l+6,S(yl,.5))
    for sx in(-1,1):
        for k in range(6): A.drawLine(sx*(sp-1)-0,-l+k*2.6,sx*(sp-9),-l+k*2.6+2.6,S(hx('ffffff',130),.3))
    text(A,str(100+gn),0,l+12,5.2,yl)
    for _ in range(2): A.drawOval(skia.Rect.MakeXYWH(R.uniform(-9,5),R.uniform(-8,12),R.uniform(3,7),R.uniform(3,8)),B(hx('2a2620',60),1.5))
    if s['k']=='gate':
        n=3 if ty=='A380' else 2 if Ln>55 else 1;wl=-l-19
        for k in range(n):
            dy=-l+w*1.15+k*(11 if Ln>55 else 0);rx=-sp*.42-k*8.5;ry=wl+3+k*1.5
            ex=-w/2-1.2
            if not s['f']: ex,dy=-13-k*8,-l+4
            A.drawLine(rx,wl-7,rx,ry,S(hx('6c767e'),3.6));
            for off,cc,ww in((1.8,hx('080c16',120),3.8),(0,hx('dfe5e9'),3.6),(0,hx('7f97a5'),1.4)): A.drawLine(rx+off,ry+off,ex-1+off,dy+off,S(cc,ww))
            mxx,my=(rx*.45+ex*.55),(ry*.45+dy*.55);A.drawLine(mxx,my,ex-1,dy,S(hx('f4f7f9'),4.2));A.drawCircle(rx,ry,3.1,F(hx('cfd6db')));A.drawCircle(rx,ry,2,F(hx('8c99a2')))
            A.drawRect(skia.Rect.MakeXYWH(ex-3.6,dy-2.3,4.4,4.6),F(hx('d2dade')));A.drawRect(skia.Rect.MakeXYWH(ex-.2,dy-2.3,1,4.6),F(hx('30363c')))
            E.save();E.translate(x,y);E.rotate(h);E.drawLine(rx,ry,ex-2,dy,S(hx('ffd9a0',110),1.6));E.restore()
    A.restore()
    a=math.radians(h);T=lambda u,v:(x+math.cos(a)*u-math.sin(a)*v,y+math.sin(a)*u+math.cos(a)*v)
    if s['f']:
        plane(x,y,h,ty,5,1 if R.random()<.35 else 0)
        if s['k'] in('gate','rem'):
            big=Ln>55
            veh('tug',T,0,-l-6.5,180,h) if R.random()<.6 else None
            veh('gpu',T,4.5,-l+1,20,h)
            if R.random()<.55: veh('fuel',T,sp*.42,-l*.1+sp*.30+Ln*.21,80,h)
            if R.random()<.6: veh('cat',T,w/2+5.4,-l+w*1.4,-90,h)
            if R.random()<.7: veh('belt',T,w/2+5,l*.5,-90,h);veh('dol',T,w/2+11,l*.42,0,h)
            if R.random()<.6: veh('uld' if big else 'belt',T,w/2+6,-l*.42,-90,h);veh('dol',T,w/2+12.5,-l*.5,0,h)
            if R.random()<.5: veh('cat',T,-w/2-5.4,l*.62,90,h)
            if s['k']=='rem': veh('stairs',T,-w/2-4.3,-l+w*1.3,90,h);veh('bus',T,-w/2-13,-l+w*2.2,0,h)
            if R.random()<.6: veh('van',T,-w/2-9,-l*.1,R.randint(0,180),h)
        if s['k']=='cargo':
            for v in(-.5,.1,.5): veh('uld',T,w/2+6.4,l*v,-90,h);veh('dol',T,w/2+13,l*v,0,h)
    elif R.random()<.7: veh('van',T,R.uniform(-8,8),R.uniform(-l*.5,l*.5),R.randint(0,360),h);veh('dol',T,sp*.6,-l*.3,0,h)
    for u in(-sp-1,sp+1) if R.random()<.5 else(-sp-1,):
        p=T(u,-l-7);A.drawCircle(*p,1,F(hx('dddddd')));lamp(*p,'fff2d6',11);q=T(u,-l*.2);glow(L,*q,62,'ffdcae',True,1.0)
    glow(L,*T(0,-l*.1),max(l,30)*1.5,'fff0dc',True,.85)
    q=T(0,-l-8);glow(L,*q,30,'ffd29a',True,.6)
# voie de service au pied des terminaux
for n,g in TB.items():
    for q in getattr(g.buffer(10),'geoms',[g.buffer(10)]):
        l=LineString(q.exterior.coords).difference(landside);
        for m in getattr(l,'geoms',[l]):
            A.drawPath(path(m),S(hx('ffffff',150),.4,0,[3,2]));s_=R.uniform(5,40)
            while s_<m.length:
                p,z=m.interpolate(s_),m.interpolate(s_+1);hh=heading(z.x-p.x,z.y-p.y);T=lambda u,v,p=p:(p.x,p.y);veh(R.choice(['van','dol','bus','van','fuel','cat','dol']),T,0,0,R.choice([0,180]),hh);s_+=R.uniform(22,75)
for x,y,h,ty,st in([] if NOMOV else mov):
    T=plane(x,y,h,ty,60 if st=='air' else 5,{'air':3,'land':3,'to':3,'line':3,'taxi':2}[st])
    if st=='land':
        for k in(-1,1): glow(A,*T(k*4,14),5,'cccccc',True,.5)
    if st=='taxi' and R.random()<.12: veh('fm',T,0,-SP[ty][0]/2-26,0,h)
PA,PL,PE=[r.finishRecordingAsPicture() for r in rec]
AMB=np.array([.42,.46,.56],np.float32)
def render(x,y,w,h,k,over=None):
    ow,oh=int(w*k),int(h*k);out=np.zeros((oh,ow,3),np.uint8);T=1600
    for ty in range(0,oh,T):
        for tx in range(0,ow,T):
            tw,th=min(T,ow-tx),min(T,oh-ty);ar=[]
            for P in(PA,PL,PE):
                s=skia.Surface(tw,th);c=s.getCanvas();c.clear(skia.ColorBLACK);c.translate(-tx,-ty);c.scale(k,k);c.translate(-x,-y);c.drawPicture(P)
                ar.append(s.toarray(colorType=skia.kRGBA_8888_ColorType)[...,:3].astype(np.float32)/255)
            o=ar[0]*(AMB+ar[1]*1.25)
            o=1-np.exp(-o*1.9);o=np.clip(o/.90,0,1)**1.1
            e=ar[2];m=e.max(2,keepdims=True);o=np.clip(o*(1-m*.9)+e,0,1)
            out[ty:ty+th,tx:tx+tw]=(o*255).astype(np.uint8)
    return out
