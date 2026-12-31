import time;_t=time.time()
import flights as FL
from geo import *
import json,sys,collections
# postes vidés sans vol : on remet l'avion si aucun itinéraire ne passe dessus
used={f['s'] for f in FL.flights}
from shapely.strtree import STRtree
paths=[(f['s'],LineString([p[:2] for p in f['arr'][-60:]]).buffer(34)) for f in FL.flights]+[(f['s'],LineString([p[:2] for p in f['dep'][:60]]).buffer(34)) for f in FL.flights]
T=STRtree([p[1] for p in paths])
import random as _rr;_q=_rr.Random(8)
for i,s in enumerate(stands):
    if i in used or s['f']: continue
    if any(paths[j][1].intersects(s['env']) and paths[j][0]!=i for j in T.query(s['env'])): continue
    if _q.random()<.6: s['f']=True
import draw as D
from PIL import Image
print('dessin',time.time()-_t,sum(s['f'] for s in stands),len(FL.flights),flush=True)
KEYS=list(SP);LV={(a,b):c for a,b,c in D.LVR};KS=['gate','rem','cargo','mro'];TN=list(TB)
out=dict(W=W,H=H,P=FL.P,types=KEYS,terms=TN)
def term(s):
    if s['k']!='gate':return -1
    return min(range(len(TN)),key=lambda i:TB[TN[i]].distance(Point(s['x'],s['y'])))
rr=lambda v:round(v,1)
out['stands']=[[rr(s['x']),rr(s['y']),round(s['h'])%360,KEYS.index(s['t']),KS.index(s['k']),LV.get((s['x'],s['y']),-1),term(s)] for s in stands]
rf=random.Random(4)
out['flights']=[dict(s=f['s'],l=rf.randrange(10),ra=f['ra'],rd=f['rd'],t0=round(f['t0']),t1=round(f['t1']),**{k:[[round(p[0]),round(p[1]),rr(p[2]),round(p[3])] if 0 else [rr(p[0]),rr(p[1]),rr(p[2]),round(p[3])%360] for p in f[k]] for k in('arr','dep')}) for f in FL.flights]
out['bld']=[[k,n,round(x),round(y),round(w),round(h)] for k,x,y,w,h,n in D.REC]+[['cargo','%d'%(i+1)]+[round(v) for v in(w.bounds[0],w.bounds[1],60,520)] for i,w in enumerate(wh)]+[['hangar' if i<4 else 'assemblage','%d'%(i+1 if i<4 else i-3)]+[round(v) for v in(h.bounds[0],h.bounds[1],h.bounds[2]-h.bounds[0],h.bounds[3]-h.bounds[1])] for i,h in enumerate(hang)]
out['tpoly']=[[[[round(c) for c in p] for p in q.exterior.coords] for q in getattr(TB[n].simplify(2),'geoms',[TB[n].simplify(2)])] for n in TN]
out['tarea']=[round(TB[n].area) for n in TN]
VK=sorted({v[0] for v in D.VEH});out['vk']=VK;out['veh']=[[VK.index(k),round(x),round(y)] for k,x,y in D.VEH]
mains=D.mains;tw=[]
for i,x in enumerate(mains): tw.append([D.LET[i%22]+str(1+i//22),[[x,EATN],[x,EATS]]])
for j,i in enumerate((1,3,5,7,9)): tw.append(['M%d'%(j+1),[[RX[i]+220,Y0],[RX[i]+220,max(RY[i],RY[i+1])]]])
tw+= [['Z1',[[540,EATN],[11320+DX,EATN]]],['Z2',[[540,EATS],[11320+DX,EATS]]]]
used_=0
for l in twy:
    c=list(l.coords)
    if len(c)>5: tw.append(['Sortie rapide',[[round(p[0]),round(p[1])] for p in l.simplify(1).coords]])
    elif abs(c[0][0]-c[-1][0])>1 and abs(c[0][1]-c[-1][1])<1 and l.length<5000: tw.append(['Bretelle',[[round(p[0]),round(p[1])] for p in c]])
    elif abs(c[0][0]-c[-1][0])<1 and l.length<900: tw.append(['Bretelle',[[round(p[0]),round(p[1])] for p in c]])
for l in rings: tw.append(['Voie de tablier',[[round(p[0]),round(p[1])] for p in l.simplify(2).coords]])
out['twy']=tw;out['holds']=[[round(h[0]),round(h[1]),RX.index(h[3])] for h in holds]
out['rw']=[[RN[i],RS[i],RX[i],Y0,RY[i]] for i in range(len(RX))]
out['n']=dict(cnt,static=sum(s['f'] for s in stands),cars=len(D.cars),veh=len(D.VEH),lamps=D.NL[0])
json.dump(out,open('app/data.json','w'),separators=(',',':'),ensure_ascii=False)
print({k:len(json.dumps(v)) for k,v in out.items()},out['n'],flush=True)
if 'data' in sys.argv: sys.exit()
import skia
# planche d'avions
CL=258;at=np.zeros((CL*9,CL*10,4),np.uint8) if 0 else None
import numpy as np
s=skia.Surface(CL*10,CL*9);c=s.getCanvas();c.clear(0)
for r,t in enumerate(KEYS):
    for l in range(10): c.save();c.translate(CL*(l+.5),CL*(r+.5));c.scale(3,3);c.drawPicture(D.PCS[t,l]);c.restore()
def lit(a,g=1.15):
    al=a[...,3:].astype(np.float32)/255;rgb=np.where(al>0,a[...,:3]/255/np.maximum(al,1e-3),0);o=1-np.exp(-rgb*(D.AMB+np.array([.40,.37,.31])*g/1.15)*1.9);o=np.clip(o/.9,0,1)**1.1;return np.dstack([(o*255).astype(np.uint8),a[...,3]])
Image.fromarray(lit(s.toarray(colorType=skia.kRGBA_8888_ColorType))).save('app/avions.webp',quality=88,alpha_quality=90)
# planche véhicules
n=len(VK);s=skia.Surface(240*n,240);c=s.getCanvas();c.clear(0);D.A=c;dm=skia.Surface(8,8);D.E=dm.getCanvas()
D.R.seed(3)
for i,k in enumerate(VK):
    c.save();c.translate(240*(i+.5),120-(40 if k=='dol' else 0));z={'dol':10,'bus':14,'fuel':15}.get(k,18);c.scale(z,z);D.veh(k,lambda u,v:(0,0),0,0,0,0);c.restore()
Image.fromarray(lit(s.toarray(colorType=skia.kRGBA_8888_ColorType),1.5)).save('app/vehicules.webp',quality=90)
if 'at' in sys.argv: sys.exit()
tot=0;import os
from io import BytesIO
for z,k in enumerate((.375,.75,1.5,3)):
    T=2048/k
    for j in range(math.ceil(H/T)):
        for i in range(math.ceil(W/T)):
            w=min(T,W-i*T);h=min(T,H-j*T);f='app/t/%d_%d_%d.webp'%(z,i,j)
            Image.fromarray(D.render(i*T,j*T,w,h,k)).save(f,quality=73 if z==3 else 84,method=4);tot+=os.path.getsize(f)
    print(z,tot/1e6,time.time()-_t,flush=True)
