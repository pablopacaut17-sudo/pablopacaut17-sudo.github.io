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
    for x in 'accueil pays-fra pays-ken pays-vut dependances dep-fra dep-ind forces-fra forces-ita croiser chiffres'.split():w(x)
    if len(sys.argv)>1:
        L=g.evaluate("Object.keys(D.C).flatMap(i=>['pays-','dep-','forces-','ech-','tout-'].map(a=>a+i.toLowerCase())).concat(['indic-sp_pop_totl','transports-pavillons','hs-8542','duo-fra-chn','fil-fra-2204','transports-trajet'])")
        r=g.evaluate('''async L=>{const o=[];const er=[];for(const h of L){location.hash=h;await new Promise(r=>setTimeout(r,12));let n=0;while(document.querySelector('#att')&&n++<60)await new Promise(r=>setTimeout(r,25));const t=document.querySelector('main').innerText;const m=t.match(/undefined|NaN|introuvable|Infinity|\\[object/);if(m||document.documentElement.scrollWidth>390||document.querySelector('#att'))o.push([h,m&&m[0],document.documentElement.scrollWidth])}return[L.length,o.slice(0,30),o.length]}''',L);print(r)
    g.evaluate("location.hash='dep-fra'");g.wait_for_timeout(900)
    g.click('[data-dw="v"]');g.wait_for_timeout(200);print('inverse',g.inner_text('main')[260:620].replace('\n',' '));g.screenshot(path='/tmp/w-inv.png');g.click('[data-dw="m"]');g.wait_for_timeout(100);g.click('[data-ds="90"]');g.wait_for_timeout(100);g.select_option('#dq',index=1);g.wait_for_timeout(100)
    with g.expect_download() as d:g.click('#ot')
    d.value.save_as('/tmp/x.csv');print(d.value.suggested_filename,open('/tmp/x.csv',encoding='utf-8-sig').read()[:700])
    g.evaluate("location.hash='croiser'");g.wait_for_timeout(900)
    for k in range(6):g.evaluate("k=>document.querySelector(`[data-cz='${k}']`).click()",k);g.wait_for_timeout(700);s=g.inner_text('main');print(k,s[s.find("Ce qu'on voit")+13:][:190].replace('\n',' '),'NaN' in g.inner_html('main'));g.screenshot(path=f'/tmp/w-cz{k}.png',full_page=True)
    g.click('#nu',position={'x':200,'y':150});print('point',g.inner_text('#ni').replace('\n',' '))
    r=g.evaluate('''async()=>{const k=Object.keys(IN2=Object.fromEntries(GD.th.flatMap(t=>t[1].map(i=>[i[0],1]))));const o=[];for(let n=0;n<80;n++){const e=document.querySelector('#c1'),f=document.querySelector('#c2');e.value=k[(n*37)%k.length];e.onchange({target:e});await new Promise(r=>setTimeout(r,30));let z=0;while(document.querySelector('#att')&&z++<80)await new Promise(r=>setTimeout(r,25));const f2=document.querySelector('#c2');f2.value=k[(n*101+5)%k.length];f2.onchange({target:f2});await new Promise(r=>setTimeout(r,30));z=0;while(document.querySelector('#att')&&z++<80)await new Promise(r=>setTimeout(r,25));if(/NaN|undefined|Infinity/.test(document.querySelector('main').innerHTML)||document.documentElement.scrollWidth>390)o.push([document.querySelector('#c1').value,document.querySelector('#c2').value])}return o}''');print('croisements',r)
    print('ERR',er[:6])
