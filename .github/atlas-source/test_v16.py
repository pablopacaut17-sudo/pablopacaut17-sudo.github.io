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
    for x in 'accueil objets chaines chaine-tshirt chaine-telephone chaine-chocolat lexique hs-5201'.split():w(x)
    if len(sys.argv)>1:
        L=['chaine-chocolat', 'chaine-cafe', 'chaine-pates', 'chaine-pain', 'chaine-biere', 'chaine-vin', 'chaine-jus', 'chaine-poulet', 'chaine-poisson', 'chaine-ketchup', 'chaine-bonbons', 'chaine-fromage', 'chaine-tshirt', 'chaine-jean', 'chaine-robe', 'chaine-pull', 'chaine-cuir', 'chaine-baskets', 'chaine-lunettes', 'chaine-montre', 'chaine-bijou', 'chaine-parfum', 'chaine-meuble', 'chaine-livre', 'chaine-savon', 'chaine-frigo', 'chaine-jouet', 'chaine-emballage', 'chaine-canette', 'chaine-fleurs', 'chaine-medicament', 'chaine-telephone', 'chaine-ordinateur', 'chaine-tele', 'chaine-solaire', 'chaine-cable', 'chaine-eolienne', 'chaine-voiture', 'chaine-batterie', 'chaine-pneu', 'chaine-velo', 'chaine-avion', 'chaine-bateau', 'chaine-acier', 'chaine-essence', 'chaine-engrais', 'chaine-nucleaire', 'chaine-diamant', 'hs-4101','hs-9013','hs-2709', 'hs-7108', 'questions']
        r=g.evaluate('''async L=>{const o=[];const er=[];for(const h of L){location.hash=h;await new Promise(r=>setTimeout(r,12));let n=0;while(document.querySelector('#att')&&n++<60)await new Promise(r=>setTimeout(r,25));const t=document.querySelector('main').innerText;const m=t.match(/undefined|NaN|introuvable|Infinity|\\[object/);if(m||!document.querySelector('h1')||t.length<150||document.documentElement.scrollWidth>390||document.querySelector('#att'))o.push([h,m&&m[0],document.documentElement.scrollWidth])}return[L.length,o.slice(0,30),o.length]}''',L);print(r)
    for z in ['dollar','vin France','coton']:
        g.evaluate("location.hash='recherche'");g.wait_for_timeout(60);g.fill('#q',z);g.wait_for_timeout(900);print('Q',z,'=>',g.inner_text('#rep').replace('\n',' ').replace('Ouvrir','|')[:330])
    g.screenshot(path='/tmp/w-rech.png')
    g.evaluate("location.hash='refu-afg'");g.wait_for_timeout(900);a=g.inner_text('#ryv');g.click('[data-lire]');g.wait_for_timeout(4000);b2=g.inner_text('#ryv');y1=g.evaluate('scrollY');g.click('[data-lire]');g.wait_for_timeout(1500);print('lecture',a,b2,g.inner_text('#ryv'))
    g.click('[data-lire]');g.wait_for_timeout(900);g.evaluate("location.hash='accueil'");g.wait_for_timeout(1800);print('quitte',g.evaluate('location.hash'),g.inner_text('h1'))
    print('ERR',er[:6])
