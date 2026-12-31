from draw import *
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
L=dict(portes=(5130,3020,640,480),seuils=(4120,1000,800,600),t4=(2560,1900,1200,900),coeur=(5200,1350,1460,1095),
 fret=(760,1800,480,360),hangars=(10640+DX,1250,520,390),assemblage=(10620+DX,2260,520,390),t5=(8000,2280,1400,1050),t5hall=(8380,4380,640,480),
 t3=(5230,4150,1400,1050),s3=(2620,3790,1080,810),gare=(5760,1480,340,255),pont=(5820,560,400,300),file=(2150,1090,360,270),
 toucher=(1920,1480,300,225),sorties=(1560,2560,900,675),large=(2480,3240,640,480),carburant=(10560+DX,4080,480,360),cote=(11440+DX,2300,960,720),t6=(10620,2500,1400,1050),t6hall=(11000,4400,640,480),approche=(1820,330,500,375))
for n,(x,y,w,h) in L.items():
    k=2400/w;Image.fromarray(render(x,y,w,h,k)).save('app/p/%s.webp'%n,quality=76)
th=Image.new('RGB',(400*7,300*4))
for i,n in enumerate(['ensemble']+list(L)):
    a=Image.open('app/p/%s.webp'%n).convert('RGB');
    if n=='ensemble': a=a.crop((700,100,3300,2050))
    th.paste(a.resize((400,300),Image.LANCZOS),(400*(i%7),300*(i//7)))
th.save('app/p/vignettes.webp',quality=76)
