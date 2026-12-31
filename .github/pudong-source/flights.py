# itinéraires de roulage et horaires sans conflit
import os;os.environ['NOMOV']='1'
import math,random,heapq,numpy as np
from collections import defaultdict
from geo import *
R=random.Random(91);P=3600
def build(z,a,b,xa,xd):
    lo,hi=xa+120,xd-20
    clip=box(lo,620,hi,5760)
    ls=[]
    for l in twy+lanes:
        g=l.intersection(clip)
        ls+=[q for q in getattr(g,'geoms',[g]) if q.geom_type=='LineString' and q.length>1]
    U=unary_union([l.simplify(2) for l in ls])
    # postes libres
    cand=[]
    T=STRtree([s['env'] for s in stands])
    for i,s in enumerate(stands):
        if s['f'] or not(a-20<s['x']<b+20): continue
        h=math.radians(s['h']);d=(-math.sin(h),math.cos(h))
        ray=LineString([(s['x']+d[0]*20,s['y']+d[1]*20),(s['x']+d[0]*260,s['y']+d[1]*260)])
        it=ray.intersection(U)
        if it.is_empty: continue
        pts=[q for q in getattr(it,'geoms',[it]) if q.geom_type=='Point']
        if not pts: continue
        q=min(pts,key=lambda q:math.hypot(q.x-s['x'],q.y-s['y']))
        seg=LineString([(s['x'],s['y']),(q.x,q.y)])
        if seg.length<SP[s['t']][0]/2+12: continue
        if any(j!=i and stands[j]['f'] and stands[j]['env'].intersects(seg.buffer(SP[s['t']][1]/2-3)) for j in T.query(seg.buffer(40))): continue
        if seg.buffer(8).intersects(builds): continue
        cand.append((i,(q.x,q.y)))
    cuts=unary_union([LineString([(q[0]-.6,q[1]-.6),(q[0]+.6,q[1]+.6)]) for _,q in cand]+[LineString([(q[0]-.6,q[1]+.6),(q[0]+.6,q[1]-.6)]) for _,q in cand])
    U=unary_union([U,cuts])
    adj=defaultdict(set);k=lambda p:(round(p[0],1),round(p[1],1))
    for l in getattr(U,'geoms',[U]):
        c=[k(p) for p in l.coords]
        for p,q in zip(c,c[1:]):
            if p!=q: adj[p].add(q);adj[q].add(p)
    return adj,cand
def near(adj,p): return min(adj,key=lambda q:(q[0]-p[0])**2+(q[1]-p[1])**2)
def ang(p,q): return math.atan2(q[1]-p[1],q[0]-p[0])
def dij(adj,s,hd,goal):
    """états orientés, virages > 125° interdits"""
    pq=[(0,0,s,hd,None)];best={};n=0;par={}
    while pq:
        c,_,u,h,pr=heapq.heappop(pq)
        key=(u,round(h,1) if h is not None else None)
        if key in best: continue
        best[key]=c;par[key]=pr
        if u==goal:
            o=[];kk=key
            while kk: o.append(kk[0]);kk=par[kk]
            return o[::-1]
        for v in adj[u]:
            d=math.hypot(v[0]-u[0],v[1]-u[1]);h2=ang(u,v)
            t=0 if h is None else abs((h2-h+math.pi)%(2*math.pi)-math.pi)
            if t>2.2 and d>2: continue
            n+=1;heapq.heappush(pq,(c+d+(70*t if t>.3 else 0),n,v,h2,key))
    return None
def clean(p):
    o=[p[0]]
    for q in p[1:]:
        if math.hypot(q[0]-o[-1][0],q[1]-o[-1][1])>2.5:o.append(q)
    if o[-1]!=p[-1]: o[-1]=p[-1]
    return list(LineString(o).simplify(1.2).coords)
def rnd(p,r=38):
    o=[p[0]]
    for a,b,c in zip(p,p[1:],p[2:]):
        la,lc=math.dist(a,b),math.dist(b,c);t=abs((ang(b,c)-ang(a,b)+math.pi)%(2*math.pi)-math.pi)
        if t<.1: o.append(b);continue
        d=min(r,la*.48,lc*.48);A=(b[0]+(a[0]-b[0])*d/la,b[1]+(a[1]-b[1])*d/la);C=(b[0]+(c[0]-b[0])*d/lc,b[1]+(c[1]-b[1])*d/lc)
        for i in range(7): u=i/6;o.append(tuple((1-u)**2*A[j]+2*u*(1-u)*b[j]+u*u*C[j] for j in(0,1)))
    return o+[p[-1]]
def samp(p,step=8):
    l=LineString(p);n=max(2,int(l.length/step)+1);return [(q.x,q.y) for q in(l.interpolate(i/(n-1),normalized=True) for i in range(n))]
def timed(p,v0,v1,vmax,t0,acc=.9,rev=False):
    """points -> (x,y,t,h) ; vitesse limitée dans les virages"""
    n=len(p);v=[vmax]*n;hs=[0]*n
    for i in range(n):
        a,b=p[max(i-1,0)],p[min(i+1,n-1)];hs[i]=ang(a,b)
    for i in range(1,n-1):
        t=abs((hs[i+1]-hs[i-1]+math.pi)%(2*math.pi)-math.pi)
        if t>.25: v[i]=min(v[i],max(6,vmax*.5))
    v[0]=min(v[0],v0) if v0<=vmax else v0;v[-1]=v1
    for i in range(1,n): d=math.dist(p[i-1],p[i]);v[i]=min(v[i],math.sqrt(v[i-1]**2+2*acc*d))
    for i in range(n-2,-1,-1): d=math.dist(p[i+1],p[i]);v[i]=min(v[i],math.sqrt(v[i+1]**2+2*acc*d)) if i or v0<=vmax else v[i]
    o=[];t=t0
    for i in range(n):
        if i: t+=math.dist(p[i-1],p[i])/max(.6,(v[i]+v[i-1])/2)
        o.append((p[i][0],p[i][1],t,(math.degrees(hs[i])+90+(180 if rev else 0))%360))
    return o
ZR={'cargo':(0,1),'W':(2,3),'C':(4,5),'E':(6,7),'X':(8,9),'mro':(10,11)}
flights=[]
for z,a,b in ZONES:
    ia,idp=ZR[z];xa,xd=RX[ia],RX[idp];adj,cand=build(z,a,b,xa,xd)
    xt=xa+190;L=190/math.tan(math.radians(32));xq=xd-190
    ok=0
    for i,hit in cand:
        s=stands[i];H0=near(adj,hit)
        ex=R.choice([1650,2350]);ye=Y0+ex
        # arrivée
        S=near(adj,(xt,ye+L+110))
        g=dij(adj,S,math.pi/2,H0)
        D=near(adj,(xq,Y0+32))
        if g is None: continue
        # départ : deux sens possibles sur la voie
        best=None
        for v in adj[H0]:
            if math.dist(v,H0)<.9:continue
            q=dij(adj,H0,ang(H0,v),D)
            if q:
                ln=LineString(q).length
                if best is None or ln<best[0]:best=(ln,q)
        if not best: continue
        q=clean(best[1]);
        rap=chaikin([(xa,ye-110),(xa,ye),(xt,ye+L),(xt,ye+L+110)])
        st=(s['x'],s['y'])
        air=[(xa,-2600,0,180)];t=0;V=72
        td=Y0+380;t=(td+2600)/V;air.append((xa,td,t,180))
        y=td;v=V;ds=(ye-110)-td;dec=(V*V-24*24)/(2*ds)
        while y<ye-110-1:
            st_=min(40,ye-110-y);v2=math.sqrt(max(24*24,v*v-2*dec*st_));t+=st_/((v+v2)/2);y+=st_;v=v2;air.append((xa,y,t,180))
        pr=samp(rap,12);tr=timed(pr,24,13,24,t,1.2)
        pt=samp(rnd(clean(list(g)+[st]) if 0 else clean([rap[-1]]+list(g)[1:]+[st])),8)
        ta=timed(pt,13,.5,13,tr[-1][2],.7)
        arr=air+tr[1:]+ta[1:]
        e0=ang(q[0],q[1]);m0=min(75,1e9);pb=(q[0][0]-math.cos(e0)*m0,q[0][1]-math.sin(e0)*m0)
        pu=timed(samp(rnd([st,q[0],pb],45),6),.5,.5,2.2,0,.3,True)
        t=pu[-1][2]+25
        out=samp(rnd(clean([pb]+q+[(xd,Y0+32),(xd,Y0+130)]),40),8)
        tt=timed(out,.5,4,13,t,.7)
        dep=pu+tt;t=dep[-1][2]+6;y=Y0+130;v=4
        dep.append((xd,y,t,180))
        while y<H+2300:
            v=min(88,math.sqrt(v*v+2*2.4*40));t+=40/max(v-1,3);y+=40;dep.append((xd,y,t,180))
        flights.append(dict(s=i,z=z,ra=ia,rd=idp,arr=arr,dep=dep));ok+=1
    print(z,'libres valides',len(cand),'ok',ok)
def interp(tr,ts):
    A=np.array([(p[2],p[0],p[1]) for p in tr]);return np.stack([np.interp(ts,A[:,0],A[:,1]),np.interp(ts,A[:,0],A[:,2])],1)
Q=4;N=P//Q;pos=[[] for _ in range(N)];LT=defaultdict(list);TT=defaultdict(list)
def cyc(a,b): d=abs(a-b)%P;return min(d,P-d)
R.shuffle(flights);keep_=[]
for f in flights:
    da,dd=f['arr'][-1][2],f['dep'][-1][2];best=None
    ia=np.arange(0,da,Q);idd=np.arange(0,dd,Q);pa,pdp=interp(f['arr'],ia),interp(f['dep'],idd)
    tof=f['dep'][-1][2]-75
    for _ in range(420):
        t0=R.uniform(0,P);dw=R.uniform(700,max(720,P-da-dd-60))
        if da+dd+dw>P-20: dw=P-20-da-dd
        if dw<240: break
        t1=t0+da+dw
        if any(cyc(t0,x)<80 for x in LT[f['ra']]) or any(cyc(t1+tof,x)<74 for x in TT[f['rd']]): continue
        bad=0
        for T0,p in((t0,pa),(t1,pdp)):
            for k in range(0,len(p)):
                if -200<p[k][1]<H+200:
                    n=int((T0+k*Q)//Q)%N
                    for x,y in pos[n]:
                        if abs(x-p[k][0])<82 and abs(y-p[k][1])<82: bad=1;break
                if bad:break
            if bad:break
        if not bad: best=(t0,t1);break
    if not best: continue
    t0,t1=best;LT[f['ra']].append(t0);TT[f['rd']].append(t1+tof)
    for T0,p in((t0,pa),(t1,pdp)):
        for k in range(len(p)): pos[int((T0+k*Q)//Q)%N].append(tuple(p[k]))
    f['t0'],f['t1']=t0,t1;keep_.append(f)
def thin(tr):
    o=[tr[0]]
    for i in range(1,len(tr)-1):
        a,b,c=o[-1],tr[i],tr[i+1];u=(b[2]-a[2])/max(1e-6,c[2]-a[2]);ex=math.hypot(a[0]+(c[0]-a[0])*u-b[0],a[1]+(c[1]-a[1])*u-b[1]);dh=abs((c[3]-a[3]+180)%360-180)
        if ex>1.6 or dh>9: o.append(b)
    return o+[tr[-1]]
for f in keep_: f['arr'],f['dep']=thin(f['arr']),thin(f['dep'])
flights=keep_
if __name__=='__main__':
    print(len(flights),sum(len(f['arr'])+len(f['dep']) for f in flights),'en mouvement moyen',sum(f['arr'][-1][2]+f['dep'][-1][2] for f in flights)/P)
    import skia
    sf=skia.Surface(3004,1340);c=sf.getCanvas();c.clear(0xFFFFFFFF);c.scale(.2,.2)
    for f in flights:
        for tr,co in((f['arr'],0x6000AA00),(f['dep'],0x60CC0000)):
            p=skia.Path();p.addPoly([skia.Point(q[0],q[1]) for q in tr],False);c.drawPath(p,skia.Paint(Color=co,StrokeWidth=9,Style=skia.Paint.kStroke_Style,AntiAlias=True))
    for b in getattr(builds,'geoms',[builds]): 
        p=skia.Path();p.addPoly([skia.Point(*q[:2]) for q in b.exterior.coords],True);c.drawPath(p,skia.Paint(Color=0x55000000))
    sf.makeImageSnapshot().save('fl.png')
