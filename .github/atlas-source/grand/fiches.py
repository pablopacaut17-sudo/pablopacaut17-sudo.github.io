# À lancer en tout dernier, après chaque changement de données : prépare e-fiches.dat (résumé « En bref », clients, fournisseurs, produits 2024 de chaque pays)
# Le résumé est celui que l'application calcule elle-même (page ouverte avec window.SANSFICHES)
import http.server,threading,functools,json,gzip,re
from playwright.sync_api import sync_playwright
A='/home/claude/atlas/app'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8789),functools.partial(Q,directory=A));threading.Thread(target=h.serve_forever,daemon=True).start()
with sync_playwright() as p:
    c=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']).new_context(locale='fr-FR',service_workers='block');g=c.new_page();g.add_init_script('window.SANSFICHES=1');g.goto('http://127.0.0.1:8789/');g.wait_for_timeout(1500)
    B=g.evaluate('''async()=>{const o={};for(const i of Object.keys(D.C)){location.hash='pays-'+i.toLowerCase();await new Promise(r=>setTimeout(r,20));let n=0;while(document.querySelector('#att')&&n++<400)await new Promise(r=>setTimeout(r,25));const s=[...document.querySelectorAll('main section')].find(s=>s.querySelector('h2')?.textContent==='En bref');o[i]=s?s.outerHTML:''}return o}''')
L=lambda f:json.loads(re.sub(r',(?=[,\]])',',null',gzip.open(A+'/chiffres2/'+f).read().decode().replace('[,','[null,')).replace(',.',',0.').replace('[.','[0.'))
F=L('b-flux.dat');P=L('b-prod.dat');v=lambda s:(s[1+29-s[0]] if s and 0<=29-s[0]<len(s)-1 else 0) or 0;R={}
for i in B:
    if not F.get(i) or not P.get(i):continue
    cl=[[k,v(s)] for k,s in F[i].items()];fo=[[k,v(o[i])] for k,o in F.items() if o.get(i)];x=[];m=[];z=0
    for n in range(0,len(P[i]),4):
        z+=P[i][n]
        if z==9999:continue
        if P[i][n+1]:x.append([z,P[i][n+1]])
        if P[i][n+2]:m.append([z,P[i][n+2]])
    s=lambda l:sorted([a for a in l if a[1]>0],key=lambda a:-a[1]);cl,fo,x,m=s(cl),s(fo),s(x),s(m)
    if not cl or not fo:continue
    R[i]=[sum(a[1] for a in cl),sum(a[1] for a in fo)]+[[y for a in l[:60] for y in a] for l in(cl,fo,x,m)]
assert all(B[i].startswith('<section') for i in('FRA','IND','TUV')) and 'Préparation' not in ''.join(B.values())
b=gzip.compress(json.dumps({'b':B,'r':R},ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0);import hashlib,glob,os;[os.remove(f) for f in glob.glob(A+'/chiffres2/e-fiches*')];N='e-fiches-'+hashlib.md5(b).hexdigest()[:8]+'.dat';open(A+'/chiffres2/'+N,'wb').write(b)
s=open(A+'/grand.js').read();G=json.loads(s[s.index('=')+1:].strip().rstrip(';'));G['fi']=N;G['f']=[[N,len(b)]]+[f for f in G['f'] if not f[0].startswith('e-fiches')];open(A+'/grand.js','w').write('window.GD='+json.dumps(G,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(B),sum(1 for x in B.values() if x),len(R),len(b),B['FRA'][:300])
