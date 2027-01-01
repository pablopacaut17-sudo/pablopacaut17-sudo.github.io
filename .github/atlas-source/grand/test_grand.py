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
    for x in 'chiffres theme-0 indic-sp_pop_totl indic-sp_pop_80up_fe_5y tout-fra ech-fra duo-fra-chn duo-ind-fra fil-fra-8802 fil-chn-85 ocde-fra paire-fra-ind transports-pavillons pavillon-pan transports-aviation transports transports-routes transports-carte aeroport-cdg vol-del hs-8542 centrales central-usa pays-fra villes accueil sources records'.split():w(x)
    if len(sys.argv)>1:
        L=g.evaluate("[...Object.values(GD.th).flatMap(t=>t[1].map(i=>'indic-'+i[0])),...GD.ch.map(c=>'chap-'+c[0]),...GD.ch.flatMap(c=>c[2].filter((_,i)=>i%6==0).map(p=>'hs-'+c[0]+p[0])),...Object.keys(D.C).flatMap(i=>['tout-','ech-','champs-','central-','ocde-','pavillon-'].map(a=>a+i.toLowerCase())),'duo-usa-chn','duo-bel-lux','duo-zaf-nam','duo-prk-chn','duo-nru-tuv','paire-fra-chn','paire-usa-ind','paire-lao-fra','fil-fra-27','fil-deu-8703','fil-bra-1201','fil-ken-0902','duo-cub-usa',...GD.rec.map((_,i)=>'recolte-'+i)]")
        r=g.evaluate('''async L=>{const o=[];const er=[];for(const h of L){location.hash=h;await new Promise(r=>setTimeout(r,12));let n=0;while(document.querySelector('#att')&&n++<60)await new Promise(r=>setTimeout(r,25));const t=document.querySelector('main').innerText;const m=t.match(/undefined|NaN|introuvable|Infinity|\\[object/);if(m||document.documentElement.scrollWidth>390||document.querySelector('#att'))o.push([h,m&&m[0],document.documentElement.scrollWidth])}return[L.length,o.slice(0,30),o.length]}''',L);print(r)
    for z in('fromage','batterie','coton','dette','centrale nucleaire','inde','vol'):
        g.evaluate("location.hash='recherche'");g.wait_for_timeout(100);g.fill('#q',z);g.wait_for_timeout(150);print(z,'|',g.inner_text('#res').replace('\n',' ')[:170])
    g.evaluate("location.hash='chiffres'");g.wait_for_timeout(1500);g.click('#px');g.wait_for_timeout(9000);print(g.inner_text('#pack'))
    print('ERR',er[:6])
    c.set_offline(True);g.evaluate("location.hash='hs-8703'");g.wait_for_timeout(1500);print('hors ligne',g.inner_text('main')[:120].replace('\n',' '))
