import http.server,threading,functools
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8788),functools.partial(Q,directory='/home/claude/atlas/app'));threading.Thread(target=h.serve_forever,daemon=True).start()
J='''async()=>{const o={};for(const i of Object.keys(D.C)){location.hash='pays-'+i.toLowerCase();await new Promise(r=>setTimeout(r,20));let n=0;while(document.querySelector('#att')&&n++<400)await new Promise(r=>setTimeout(r,25));o[i]=document.querySelector('main').innerText+[...document.querySelectorAll('main a')].map(a=>a.getAttribute('href')).join(' ')}return o}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);R=[]
    for k in(1,0):
        g=b.new_context(locale='fr-FR',service_workers='block').new_page();g.on('pageerror',lambda e:print('ERR',e))
        if k:g.add_init_script('window.SANSFICHES=1')
        g.goto('http://127.0.0.1:8788/');g.wait_for_timeout(1200);R.append(g.evaluate(J))
    d=[i for i in R[0] if R[0][i]!=R[1][i]];print('fiches',len(R[0]),'différentes',len(d),d[:10])
    for i in d[:2]:
        a,c=R[0][i],R[1][i];k=next((n for n in range(min(len(a),len(c))) if a[n]!=c[n]),0);print(repr(a[k-60:k+60]),repr(c[k-60:k+60]))
