import sys,re
fr=open('fr.txt').read().rstrip('\n').split('\n')
for l in sys.argv[1:]:
    B={};k=None
    for x in open(l+'.src').read().rstrip('\n').split('\n'):
        if re.fullmatch(r'#\d+',x):k=int(x[1:]);B[k]=[];continue
        B[k].append(x)
    ok=1
    for i in range(0,len(fr),40):
        n=min(40,len(fr)-i)
        if len(B.get(i,[]))!=n:print(l,'bloc',i,len(B.get(i,[])),'/',n);ok=0
    if ok:open(l+'.txt','w').write('\n'.join(sum((B[i] for i in sorted(B)),[]))+'\n');print(l,'ok')
