# Essai v19 : toutes les pages gaz-, terre-, un échantillon de lien-, en taille normale et en grand
import http.server,threading,functools,random,json
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8796),functools.partial(Q,directory='/home/claude/atlas/app'));threading.Thread(target=h.serve_forever,daemon=True).start()
J='''async L=>{const o=[];for(const h of L){location.hash=h;await new Promise(r=>setTimeout(r,15));let n=0;while(document.querySelector('#att')&&n++<200)await new Promise(r=>setTimeout(r,25));const t=document.querySelector('main').innerText;const m=t.match(/undefined|NaN|introuvable|Infinity|\\[object|null/);if(m||!document.querySelector('h1')||t.length<150||document.documentElement.scrollWidth>390||document.querySelector('#att'))o.push([h,m&&m[0],document.documentElement.scrollWidth])}return[L.length,o.slice(0,20),o.length]}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':390,'height':800},is_mobile=True,has_touch=True,locale='fr-FR');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('http://127.0.0.1:8796/');g.wait_for_timeout(1500)
    C=g.evaluate("Object.keys(D.C)");random.seed(19)
    L=['accueil','plan','questions','inventions']+['invention-'+k for k in 'rail telg mail tel elec car radio tv mob'.split()]+['question-'+q for q in g.evaluate("async()=>{location.hash='questions';await new Promise(r=>setTimeout(r,500));return [...document.querySelectorAll('a[href^=\"#question-\"]')].map(a=>a.hash.slice(10))}")]+['lien-fra-dza','gaz','terres']
    print('normal',g.evaluate(J,L))
    g.evaluate("location.hash='invention-tv'");g.wait_for_timeout(600);g.click('[data-pas="1"]');g.wait_for_timeout(300);print(g.inner_text('#ivv'));g.click('[data-lire]');g.wait_for_timeout(2600);print('lecture',g.inner_text('#ivv'));g.click('[data-lire]');g.select_option('#tp','mail');g.wait_for_timeout(500);print(g.evaluate('location.hash'))
    for z in ['télégramme','inventions','les pays riches aident ils moins','inégalités','droits de douane']:
        g.evaluate("location.hash='recherche'");g.wait_for_timeout(80);g.fill('#q',z);g.wait_for_timeout(900);print('Q',z,'=>',g.inner_text('#rep').replace('\n',' ')[:150],'||',g.inner_text('#res').replace('\n',' ')[:150])
    for m in ['dark']:
        g.emulate_media(color_scheme=m)
    g.evaluate("document.documentElement.style.setProperty('--t','1.3')")
    print('grand',g.evaluate(J,L))
    g.screenshot(path='/tmp/w19.png')
    print('ERR',er[:5])
