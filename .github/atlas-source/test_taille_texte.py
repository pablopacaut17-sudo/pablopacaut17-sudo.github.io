import http.server,threading,functools,sys,time
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8793),functools.partial(Q,directory='/home/claude/atlas/app'));threading.Thread(target=h.serve_forever,daemon=True).start()
U='http://127.0.0.1:8793/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':390,'height':800},device_scale_factor=1.3,has_touch=True,is_mobile=True,locale='fr-FR');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto(U);g.wait_for_timeout(900)
    def w(x,s=1,big=3000):
        g.evaluate("h=>location.hash=h",x);t0=time.time()
        g.wait_for_timeout(60)
        try:g.wait_for_function("!document.querySelector('#att')",timeout=15000)
        except Exception:print('ATTENTE',x)
        dt=time.time()-t0;g.wait_for_timeout(120);t=g.inner_text('main');q=g.evaluate('document.documentElement.scrollWidth')
        bad=[k for k in('undefined','NaN','introuvable','Infinity','[object') if k in t]
        if q>390 or bad:print('!!',x,q,bad,[l for l in t.split('\n') if any(k in l for k in bad)][:3])
        if s:print('%-26s %.1fs %6d car.'%(x,dt,len(t)));g.screenshot(path=f'/tmp/w-{x.replace(":","_")}.png',full_page=True,clip={'x':0,'y':0,'width':390,'height':min(big,g.evaluate('document.documentElement.scrollHeight'))})
        return t
    V=g.evaluate("Object.keys(C0())".replace("Object.keys(C0())","1"))
    import re
    s=open('/home/claude/atlas/app/app.js').read();P=sorted(set(re.findall(r"PG\.([a-z]+)=",s))|set(re.findall(r"PG\['([a-z0-9-]+)'\]=",s)))
    P+='pays-fra pays-tuv comparer-fra-deu duel-fra-chn migr-usa refu-deu prix-or mine-lithium detroit-0 indic-sp_pop_totl indic-ny_gdp_mktp_cd ech-fra duo-fra-chn fil-fra-2204 hs-8542 chap-84 tout-fra dep-fra forces-fra bloc-ue avant-2008-2009 change-fra annee-1990 objet-jean debat-emploi port-rotterdam canal-suez passage-ormuz produit-ble recolte-10 theme-3 ocde-fra paire-fra-deu pavillon-pan croiser'.split()
    bad=0
    for z in (1,1.3,1.5):
        g.evaluate("z=>document.documentElement.style.setProperty('--t',z)",z)
        for x in P:
            g.evaluate("h=>location.hash=h",x)
            try:g.wait_for_function("!document.querySelector('#att')",timeout=15000)
            except Exception:print('ATT',x)
            g.wait_for_timeout(130);q=g.evaluate("[document.documentElement.scrollWidth,[...document.querySelectorAll('main *')].filter(e=>!e.closest('.scroll,.onglets,svg,.carte')&&e.getBoundingClientRect().right>391&&e.children.length===0).slice(0,2).map(e=>e.tagName+':'+e.textContent.slice(0,40))]")
            if q[0]>390 or q[1]:bad+=1;print(z,x,q)
    print('pages',len(P),'soucis',bad,er[:3])
