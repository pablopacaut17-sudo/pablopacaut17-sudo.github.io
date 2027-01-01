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
    for x in 'accueil blocs bloc-ue bloc-brics bloc-africa duel-fra-ind comparer-fra-deu accords recherche'.split():w(x)
    if len(sys.argv)>1:
        L=g.evaluate("[...ids()].concat(Object.keys(D.C).map((i,n,a)=>'duel-'+i.toLowerCase()+'-'+a[(n*7+3)%a.length].toLowerCase()),['indic-sp_pop_totl','transports-pavillons','hs-8542','duo-fra-chn','fil-fra-2204','croiser','dep-fra','ech-fra'])".replace('[...ids()]',"'ue euro aceum mercosur ueinde asean rcep ptpgp zlecaf brics g7 africa europe north-america central-america-n-caribbean south-america middle-east central-asia south-asia east-n-southeast-asia australia-oceania'.split(' ').map(x=>'bloc-'+x)"))
        r=g.evaluate('''async L=>{const o=[];const er=[];for(const h of L){location.hash=h;await new Promise(r=>setTimeout(r,12));let n=0;while(document.querySelector('#att')&&n++<60)await new Promise(r=>setTimeout(r,25));const t=document.querySelector('main').innerText;const m=t.match(/undefined|NaN|introuvable|Infinity|\\[object/);if(m||!document.querySelector('h1')||t.length<150||document.documentElement.scrollWidth>390||document.querySelector('#att'))o.push([h,m&&m[0],document.documentElement.scrollWidth])}return[L.length,o.slice(0,30),o.length]}''',L);print(r)
    for z in ['vin France','France Chine','qui vend le plus de riz','qui achète le plus de riz ?','population Inde','fromage Italie Japon','CO2 par habitant','or','thé kenya','Qui est le plus riche ?','chomage espagne france','voitures allemandes','pétrole arabie saoudite','Niger','Nigeria','Guinée équatoriale','espérance de vie japon','puces taiwan','bananes','bateaux','Corée du Sud','je veux savoir combien la France achète de café','xyzabc','eau','les usa','médecins','table','dominique']:
        g.evaluate("location.hash='recherche'");g.wait_for_timeout(60);g.fill('#q',z);g.wait_for_timeout(900);print('Q',z,'=>',g.inner_text('#rep').replace('\n',' ').replace('Ouvrir','|')[:330])
    g.screenshot(path='/tmp/w-rech.png')
    g.evaluate("location.hash='indic-it_net_user_zs'");g.wait_for_timeout(900);a=g.inner_text('#iyv');g.click('[data-lire]');g.wait_for_timeout(4000);b2=g.inner_text('#iyv');y1=g.evaluate('scrollY');g.click('[data-lire]');g.wait_for_timeout(1500);print('lecture',a,b2,g.inner_text('#iyv'))
    g.click('[data-lire]');g.wait_for_timeout(900);g.evaluate("location.hash='accueil'");g.wait_for_timeout(1800);print('quitte',g.evaluate('location.hash'),g.inner_text('h1'))
    print('ERR',er[:6])
