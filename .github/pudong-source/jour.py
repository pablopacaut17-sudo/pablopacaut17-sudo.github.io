# rendu de jour : mêmes tuiles, lumière du soleil, feux presque éteints
import sys
src=open('build.py').read().split("if 'data' in sys.argv")[0].replace("json.dump(out,","0 and json.dump(out,")
exec(src)
import skia,os,numpy as np
def day(x,y,w,h,k):
    ow,oh=int(w*k),int(h*k);out=np.zeros((oh,ow,3),np.uint8);T=1600
    for ty in range(0,oh,T):
        for tx in range(0,ow,T):
            tw,th=min(T,ow-tx),min(T,oh-ty);ar=[]
            for P in(D.PA,D.PE):
                s=skia.Surface(tw,th);c=s.getCanvas();c.clear(skia.ColorBLACK);c.translate(-tx,-ty);c.scale(k,k);c.translate(-x,-y);c.drawPicture(P)
                ar.append(s.toarray(colorType=skia.kRGBA_8888_ColorType)[...,:3].astype(np.float32)/255)
            o=ar[0]*np.array([1.05,1.02,.95],np.float32);o=np.clip(o,0,1)**.88
            e=ar[1]*.45;m=e.max(2,keepdims=True);o=np.clip(o*(1-m*.6)+e*.8,0,1)
            out[ty:ty+th,tx:tx+tw]=(o*255).astype(np.uint8)
    return out
if 'essai' in sys.argv:
    for n,a in dict(j1=(0,0,W,H,.13),j2=(5130,3020,640,480,2),j3=(4120,1000,800,600,1.5)).items(): Image.fromarray(day(*a)).save(n+'.png')
    sys.exit()
os.makedirs('app/j',exist_ok=True);tot=0
for z,k in enumerate((.375,.75,1.5,3)):
    T=2048/k
    for j in range(math.ceil(H/T)):
        for i in range(math.ceil(W/T)):
            if i>={2:9,3:17}.get(z,99): continue
            f='app/j/%d_%d_%d.webp'%(z,i,j);Image.fromarray(day(i*T,j*T,min(T,W-i*T),min(T,H-j*T),k)).save(f,quality=74 if z==3 else 82,method=4);tot+=os.path.getsize(f)
    print(z,tot/1e6,flush=True)
