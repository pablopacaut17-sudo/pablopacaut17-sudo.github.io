# python3 ajoute.py nouveaux_fr.txt traductions.txt : ajoute les mêmes lignes à fr.txt et à chaque langue
import re,sys
nv=open(sys.argv[1]).read().rstrip('\n').split('\n');fr=open('fr.txt').read().rstrip('\n').split('\n');n0=len(fr);B={}
for x in open(sys.argv[2]).read().rstrip('\n').split('\n'):
    if x[0]=='@':k=x[1:];B[k]=[]
    else:B[k].append(x)
bad=[(l,len(L)) for l,L in B.items() if len(L)!=len(nv)];print(n0,len(nv),len(B),bad);assert not bad and len(B)==14
g=lambda s:sorted(re.findall(r'\{\d\}|<[^>]+>',s))
for l,L in B.items():
    for i,(a,b) in enumerate(zip(nv,L)):
        if g(a)!=g(b):print('!!',l,i+1,a,'=>',b)
open('fr.txt','a').write('\n'.join(nv)+'\n')
for l,L in B.items():
    t=open(f'{l}.src').read().rstrip('\n').split('\n');assert sum(not re.fullmatch(r'#\d+',x) for x in t)==n0,l
    for i,x in enumerate(L):
        if (n0+i)%40==0:t.append(f'#{n0+i}')
        t.append(x)
    open(f'{l}.src','w').write('\n'.join(t)+'\n')
