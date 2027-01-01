# Pistes réelles (OurAirports), côtes et villes (Natural Earth 10m), relief (GEBCO/NASA) autour de chaque aéroport du jeu
import csv,json,math,re,collections,numpy as np
from shapely.geometry import shape,box,Point
from shapely.strtree import STRtree
from shapely import prepare,contains_xy
G='/tmp/geo/'
V={}
for l in re.search(r'const VILLES=\{\};\s*`(.*?)`',open('/home/claude/jeu3/aeroports.js').read(),re.S)[1].split('\n'):
    p=l.split('|');V[p[0]]=(float(p[2]),float(p[3]),int(p[9] or 0),int(p[10] or 0),p[8])
idn={}
for r in csv.DictReader(open('/home/claude/data/airports.csv')):
    if r['iata_code'] in V and r['type']!='closed' and (r['iata_code'] not in idn or r['scheduled_service']=='yes'):idn[r['iata_code']]=(r['id'],float(r['latitude_deg']),float(r['longitude_deg']))
R=collections.defaultdict(list)
for r in csv.DictReader(open('/home/claude/data/runways.csv')):R[r['airport_ref']].append(r)
f=lambda s:float(s) if s else None
def surf(s):
    s=s.upper();return 'd' if re.search(r'GRASS|GRS|TURF|GRE',s) else 's' if re.search(r'SAND|CORAL|SALT',s) else 'g' if re.search(r'GRAV|GVL|GRVL|DIRT|EARTH|CLA|LATER|SOIL|UNPAV|ROCK|MURRAM',s) else 'n' if re.search(r'SNOW|ICE',s) else 'w' if 'WAT' in s else 'c' if re.search(r'CON|PEM',s) else 'a'
def pistes(c):
    la0,lo0,al,lg,_=V[c];k=math.cos(math.radians(la0));O=[]
    if c not in idn:return O
    for r in R[idn[c][0]]:
        L=f(r['length_ft'])
        if r['closed']=='1' or not L or L<800 or r['le_ident'].startswith('H') or surf(r['surface'])=='w':continue
        L*=.3048;w=(f(r['width_ft']) or 0)*.3048 or (45 if L>1800 else 30 if L>1100 else 20)
        A=[f(r[x]) for x in('le_latitude_deg','le_longitude_deg','he_latitude_deg','he_longitude_deg')];le,he=r['le_ident'] or '',r['he_ident'] or '';h=None;cx=cy=0
        if all(v is not None for v in A):
            dx=(A[3]-A[1])*k*111320;dy=(A[2]-A[0])*110574;d=math.hypot(dx,dy)
            if abs(d-L)<max(250,.2*L):
                h=math.degrees(math.atan2(dx,dy))%360;cx=((A[1]+A[3])/2-lo0)*k*111320;cy=((A[0]+A[2])/2-la0)*110574
                if math.hypot(cx,cy)>12000:cx=cy=0
        if h is None:h=f(r['le_heading_degT'])
        m=re.match(r'(\d\d?)',le)
        if h is None and m:h=int(m[1])*10%360
        if h is None:continue
        if m and abs((h-int(m[1])*10+180)%360-180)>75:continue
        pe=0
        a,b=f(r['le_elevation_ft']),f(r['he_elevation_ft'])
        if a is not None and b is not None and abs(b-a)*.3048/L<.03:pe=(b-a)*.3048/L*1000
        O.append([le,he,round(h,1),round(L),round(w),surf(r['surface']),int(r['lighted']=='1'),round(cx),round(cy),round((f(r['le_displaced_threshold_ft']) or 0)*.3048),round((f(r['he_displaced_threshold_ft']) or 0)*.3048),round(pe)])
    O.sort(key=lambda o:-o[3]);O=O[:6]
    return O
P={c:pistes(c) for c in V};print('sans piste',sum(not p for p in P.values()),len(P))
def polys(n):
    o=[]
    for g in json.load(open(G+n+'.geojson'))['features']:
        if not g['geometry']:continue
        s=shape(g['geometry'])
        for q in(s.geoms if hasattr(s,'geoms') else[s]):o.append(q if q.is_valid else q.buffer(0))
    return o
terre=polys('ne_10m_land')+polys('ne_10m_minor_islands');lac=polys('ne_10m_lakes');urb=polys('ne_10m_urban_areas')
# découpe les très grands polygones pour aller vite
def coupe(L,lim=3000):
    o=[]
    for p in L:
        st=[p]
        while st:
            q=st.pop()
            if q.is_empty:continue
            if hasattr(q,'geoms'):st+=[g for g in q.geoms if g.geom_type in('Polygon','MultiPolygon')];continue
            x0,y0,x1,y1=q.bounds
            if len(q.exterior.coords)>lim:
                if x1-x0>y1-y0:m=(x0+x1)/2;st+=[q.intersection(box(x0,y0,m,y1)),q.intersection(box(m,y0,x1,y1))]
                else:m=(y0+y1)/2;st+=[q.intersection(box(x0,y0,x1,m)),q.intersection(box(x0,m,x1,y1))]
            else:o.append(q)
    return o
T,Lc,U=map(coupe,(terre,lac,urb));tt,tl,tu=STRtree(T),STRtree(Lc),STRtree(U);dem=np.load(G+'dem.npy').astype(float)
N=40;D=1000;M=24;E_=2700 # masque 40 km au pas de 1 km ; relief 65 km au pas de 2,7 km
B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
def rle(v):
    o='';i=0
    while i<len(v):
        j=i
        while j<len(v) and v[j]==v[i] and j-i<62:j+=1
        o+='0123'[v[i]]+B64[j-i];i=j
    return o
def masque(c):
    la,lo,*_=V[c];k=math.cos(math.radians(la)) or .01;h=N*D/2;bx=box(lo-h/(111320*k),la-h/110574,lo+h/(111320*k),la+h/110574)
    X,Y=np.meshgrid(lo+((np.arange(N)+.5)*D-h)/(111320*k),la+((np.arange(N)+.5)*D-h)/110574)
    def r(ar,t):
        m=np.zeros(X.shape,bool)
        for i in t.query(bx):m|=contains_xy(ar[i],X,Y)
        return m
    s=r(T,tt)&~r(Lc,tl);u=r(U,tu)&s;v=np.where(u,2,np.where(s,1,0));return rle(v.ravel().tolist()) if not (v==1).all() else ''
def relief(c):
    la,lo,al,*_=V[c];k=math.cos(math.radians(la)) or .01;h=(M-1)*E_/2;z=[]
    for j in range(M):
        for i in range(M):
            y=(90-(la+(j*E_-h)/110574))*60-.5;x=((lo+(i*E_-h)/(111320*k)+180)%360)*60-.5;y=max(0,min(10798,y));x0=int(math.floor(x));y0=int(y);fx,fy=x-x0,y-y0
            g=lambda a,b:dem[min(10799,b),a%21600];z.append(((g(x0,y0)*(1-fx)+g(x0+1,y0)*fx)*(1-fy)+(g(x0,y0+1)*(1-fx)+g(x0+1,y0+1)*fx)*fy)*27.3)
    z=np.array(z);lo_,hi=z.min(),z.max()
    if hi-max(lo_,0)<130:return ''
    q=np.round((z-lo_)/(hi-lo_)*63).astype(int);return f'{round(lo_)},{round(hi)},'+''.join(B64[i] for i in q)
if __name__=='__main__':
    o=[];
    for n,c in enumerate(V):
        ps=';'.join(','.join(str(x).rstrip('0').rstrip('.') if isinstance(x,float) else str(x) for x in p) for p in P[c]);o.append('|'.join([c,ps,masque(c),relief(c)]))
    s='\n'.join(o);open('/home/claude/jeu3/pistes.js','w').write('// Pistes réelles : OurAirports (domaine public). Côtes, lacs et villes : Natural Earth (domaine public). Relief : GEBCO 2008 mis en image par la NASA.\n// Code|pistes : numéro, numéro opposé, cap vrai, longueur, largeur, revêtement, éclairée, décalage est, nord, seuils décalés, pente ‰|terre/eau/ville sur 40 km|relief sur 62 km\nwindow.PISTES=Object.fromEntries(`'+s+'`.split("\\n").map(l=>{const i=l.indexOf("|");return[l.slice(0,i),l.slice(i+1)]}));\n')
    print(len(s),[l[:200] for l in o if l[:3] in('NCE','LUA','LYS')])
