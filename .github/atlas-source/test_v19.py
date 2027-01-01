# Essai v19 : toutes les pages gaz-, terre-, un échantillon de lien-, en taille normale et en grand
import http.server,threading,functools,random,json
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8797),functools.partial(Q,directory='/home/claude/atlas/app'));threading.Thread(target=h.serve_forever,daemon=True).start()
J='''async L=>{const o=[];for(const h of L){location.hash=h;await new Promise(r=>setTimeout(r,15));let n=0;while(document.querySelector('#att')&&n++<200)await new Promise(r=>setTimeout(r,25));const t=document.querySelector('main').innerText;const m=t.match(/undefined|NaN|introuvable|Infinity|\\[object|null/);if(m||!document.querySelector('h1')||t.length<150||document.documentElement.scrollWidth>390||document.querySelector('#att'))o.push([h,m&&m[0],document.documentElement.scrollWidth])}return[L.length,o.slice(0,20),o.length]}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':390,'height':800},is_mobile=True,has_touch=True,locale='fr-FR');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('http://127.0.0.1:8797/');g.wait_for_timeout(1500)
    C=g.evaluate("Object.keys(D.C)");random.seed(19)
    L=['accueil','plan','gaz','terres','sanctions','vetos','satellites','disparus']+['terre-'+i.lower() for i in C]+['gaz-'+i.lower() for i in C if i in 'AUT BEL FRA DEU ITA POL ESP MLT CYP HUN USA'.split()]+['lien-%s-%s'%tuple(x.lower() for x in random.sample(C,2)) for _ in range(350)]+['lien-fra-'+i.lower() for i in C if i!='FRA'][:120]
    print('normal',g.evaluate(J,L))
    # boutons
    g.evaluate("location.hash='terres'");g.wait_for_timeout(700);g.click('[data-tv9=o]');g.select_option('#tu','n');g.wait_for_timeout(400);print(g.inner_text('dl.cles').replace('\n',' '));g.select_option('#tu','')
    g.evaluate("location.hash='vetos'");g.wait_for_timeout(500);g.click('#vtb');print('vetos',g.eval_on_selector_all('#vt li','l=>l.length'))
    g.evaluate("location.hash='lien-fra-ind'");g.wait_for_timeout(900);g.select_option('#db','BRA');g.wait_for_timeout(900);print(g.evaluate('location.hash'),g.inner_text('h1'));g.click('[data-ret]')
    for z in ['satellites','gaz russe','veto','accaparement des terres','sanctions','liens']:
        g.evaluate("location.hash='recherche'");g.wait_for_timeout(80);g.fill('#q',z);g.wait_for_timeout(900);print('Q',z,'=>',g.inner_text('main').replace('\n',' ')[60:330])
    g.evaluate("document.documentElement.style.setProperty('--t','1.3')")
    print('grand',g.evaluate(J,L[:8]+['lien-fra-dza','lien-usa-chn','terre-rus','gaz-deu','lien-caf-vct']))
    g.screenshot(path='/tmp/w19.png')
    print('ERR',er[:5])
