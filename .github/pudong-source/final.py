from draw import *
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
BH=900
ntot=sum(s['f'] for s in stands)+len(mov);npost=len(stands)
def overlay(k,ty,th):
    s=skia.Surface(int(W*k),th);c=s.getCanvas();c.clear(0);c.translate(0,-ty);c.scale(k,k)
    def pill(t,x,y,sz,sub=None,bg='0b1626',fg='ffffff',rot=0):
        f=skia.Font(FB,sz);w=f.measureText(t);g=skia.Font(FM,sz*.5);w2=g.measureText(sub) if sub else 0;ww=max(w,w2)+sz*.8;hh=sz*(1.95 if sub else 1.3)
        c.save();c.translate(x,y);c.rotate(rot);c.drawRoundRect(skia.Rect.MakeXYWH(-ww/2,-hh/2,ww,hh),sz*.25,sz*.25,F(hx(bg,215)))
        text(c,t,0,-sz*.3 if sub else 0,sz,hx(fg));
        if sub:text(c,sub,0,sz*.52,sz*.5,hx('ffd694'))
        c.restore()
    g=lambda n:sum(1 for s in stands if s['k']=='gate' and TB[n].distance(Point(s['x'],s['y']))<75)
    for n,x,y in(('T1',5485,1910),('T2',6375,1910),('T3',5930,4950),('T4',3160,2250),('T5',8700,2700),('S1',5475,3385),('S2',6385,3385),('S3',3160,4330),('T6',11320,2900)):
        pill(n,x,y,105 if n[0]=='T' else 82,'%d portes'%g(n))
    pill('GARE MAGLEV',5930,1705,40);pill('FRET',990,1080,95,'%d postes cargo'%cnt['cargo']);pill('MAINTENANCE',10870+DX,1100,80,'hangars + assemblage')
    pill('DÉPÔT CARBURANT',10870+DX,4940,52);[pill('TOUR %d m'%h,x,y+62,38) for h,x,y in((140,5930,2200),(60,2460,3180),(60,9420,3660),(60,10620,3000),(75,820,1120),(75,13320,1120))]
    for i,x in enumerate(RX):
        pill(RN[i],x,150,58,'%d %03d m'%(RL[i]//1000,RL[i]%1000),bg='a81f1f');pill(RS[i],x,5985,58,bg='a81f1f')
    pill('MER',12130+DX,3300,70,bg='14405a',rot=90)
    # bandeau
    c.drawRect(skia.Rect.MakeXYWH(0,H,W,BH),F(hx('0b1626')));c.drawRect(skia.Rect.MakeXYWH(0,H,W,8),F(hx('ffc87a')))
    text(c,'MÉGA AÉROPORT MONDIAL',160,H+190,215,hx('ffffff'),al='l')
    text(c,'Conçu pour 500 millions de passagers par an · aéroport imaginaire inspiré de Shanghai Pudong · plan à l’échelle',165,H+370,76,hx('b9c8d8'),al='l')
    X=165
    for v,t in(('12','pistes de 4 500 m'),(str(cnt['gates']),'portes au contact'),(f'{npost:,}'.replace(',',' '),'postes avion'),(f'{ntot:,}'.replace(',',' '),'avions dessinés'),('%d km'%cnt['twykm'],'de taxiways')):
        text(c,v,X,H+580,170,hx('ffd694'),al='l');text(c,t,X,H+735,66,hx('dbe4ec'),al='l');X+=1150
    for i,(col,t) in enumerate((('28e070','Axe de taxiway'),('3a78ff','Bord de taxiway'),('ffffff','Axe et bord de piste, rampe d’approche'),('ff3020','Barre d’arrêt, fin de piste, PAPI'),('ffc87a','Façades et passerelles éclairées'))):
        y=H+150+i*135
        for r,a in((40,60),(26,130),(15,255)): c.drawCircle(8100,y,r,F(hx(col,a)))
        text(c,t,8190,y,76,hx('ffffff'),al='l')
    x=11600;c.drawRect(skia.Rect.MakeXYWH(x,H+560,1000,26),F(hx('ffffff')));c.drawRect(skia.Rect.MakeXYWH(x+1000,H+560,1000,26),S(hx('ffffff'),6))
    for q,t in((0,'0'),(1000,'1 km'),(2000,'2 km')): text(c,t,x+q,H+660,72,hx('ffffff'))
    text(c,'Emprise : 15 × 6,7 km',x,H+430,76,hx('b9c8d8'),al='l')
    c.save();c.translate(14500,H+440);c.rotate(13);p=skia.Path();p.moveTo(0,-230);p.lineTo(85,170);p.lineTo(0,100);p.lineTo(-85,170);p.close();c.drawPath(p,F(hx('ffd694')));text(c,'N',0,-300,110,hx('ffffff'));c.restore()
    return s.toarray(colorType=skia.kRGBA_8888_ColorType)
def make(k,fn,q):
    a=np.zeros((int((H+BH)*k),int(W*k),3),np.uint8);r=render(0,0,W,H,k);a[:r.shape[0]]=r;del r
    for y in range(0,a.shape[0],1000):
        t=min(1000,a.shape[0]-y);o=overlay(k,y,t).astype(np.float32);al=o[...,3:]/255;a[y:y+t]=(a[y:y+t]*(1-al)+o[...,:3]*al).astype(np.uint8)
    im=Image.fromarray(a);im.save(fn,quality=q,subsampling=0 if k<1 else 2);return im
if __name__=='__main__':
    im=make(.35,'ens.png',90) if 0 else make(.35,'ens.jpg',93);im.resize((4400,int(4400*im.height/im.width)),Image.LANCZOS).save('app/p/ensemble.webp',quality=80)
    make(.5,'/home/claude/Mega Aeroport Mondial - plan.jpg',88)
