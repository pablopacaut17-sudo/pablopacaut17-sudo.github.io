import skia,sys
src=open('build.py').read()
import draw as D,numpy as np
from geo import SP;from PIL import Image
CL=258;s=skia.Surface(CL*10,CL*9);c=s.getCanvas();c.clear(0)
for r,t in enumerate(SP):
    for l in range(10): c.save();c.translate(CL*(l+.5),CL*(r+.5));c.scale(3,3);c.drawPicture(D.PCS[t,l]);c.restore()
a=s.toarray(colorType=skia.kRGBA_8888_ColorType);al=a[...,3:].astype(np.float32)/255
o=np.where(al>0,a[...,:3]/255/np.maximum(al,1e-3),0);o=np.clip(o*np.array([1.05,1.02,.95]),0,1)**.88
Image.fromarray(np.dstack([(o*255).astype(np.uint8),a[...,3]])).save('app/avions-jour.webp',quality=88,alpha_quality=90)
# icône : une piste, un avion
def icon(n,f):
    s=skia.Surface(n,n);c=s.getCanvas();k=n/100;c.scale(k,k);F=D.F;hx=D.hx
    c.drawRect(skia.Rect(0,0,100,100),F(hx('ffd21f')))
    c.save();c.translate(50,50);c.rotate(35);c.drawRect(skia.Rect.MakeXYWH(-21,-90,42,180),F(hx('24272b')))
    for y in range(-90,90,18): c.drawRect(skia.Rect.MakeXYWH(-1.2,y,2.4,10),F(hx('ffffff')))
    for x in(-18.5,17): c.drawRect(skia.Rect.MakeXYWH(x,-90,1.5,180),F(hx('ffffff')))
    c.scale(.76,.76);c.save();c.translate(3,3);c.drawPath(D.SIL['A350'],D.B(hx('000000',150),1.5));c.restore();c.drawPicture(D.PCS['A350',1]);c.restore()
    Image.fromarray(s.toarray(colorType=skia.kRGBA_8888_ColorType)).convert('RGB').save(f)
icon(192,'app/icone-192.png');icon(512,'app/icone-512.png')
