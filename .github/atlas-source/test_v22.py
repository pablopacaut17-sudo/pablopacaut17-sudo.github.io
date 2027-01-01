# Essai v22 : toutes les sortes de pages, en clair, en sombre et en grand texte ; contraste ; recherche
import http.server,threading,functools,sys,random
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8794),functools.partial(Q,directory='/home/claude/atlas/app'));threading.Thread(target=h.serve_forever,daemon=True).start()
J='''async L=>{const o=[];const lum=c=>{const v=c.map(x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};const cv=document.createElement('canvas').getContext('2d',{willReadFrequently:true});const rgb=s=>{cv.clearRect(0,0,1,1);cv.fillStyle=s;cv.fillRect(0,0,1,1);return[...cv.getImageData(0,0,1,1).data]};
for(const h of L){location.hash=h;await new Promise(r=>setTimeout(r,15));let n=0;while(document.querySelector('#att')&&n++<200)await new Promise(r=>setTimeout(r,25));const M=document.querySelector('main'),t=M.innerText;const m=t.match(/undefined|NaN|introuvable|Infinity|\\[object/);if(m&&!/Infinity (Energy|Power)/.test(t)||!document.querySelector('h1')||t.length<120||document.documentElement.scrollWidth>390||document.querySelector('#att'))o.push([h,m&&m[0],document.documentElement.scrollWidth]);
if(window.CTR){let b=0,ex='';for(const e of M.querySelectorAll('p,small,b,a,dt,dd,h1,h2,h3,li,button,td,th,span')){if(!e.childNodes.length||![...e.childNodes].some(c=>c.nodeType===3&&c.data.trim())||!e.offsetParent||e.disabled)continue;let p=e,bg=null;while(p&&p!==document.documentElement){const c=rgb(getComputedStyle(p).backgroundColor);if(c[3]>250){bg=c;break}p=p.parentElement}bg=bg||rgb(getComputedStyle(document.body).backgroundColor);if(bg[3]<250)bg=rgb(getComputedStyle(document.documentElement).backgroundColor);const a=lum(rgb(getComputedStyle(e).color)),z=lum(bg),r=(Math.max(a,z)+.05)/(Math.min(a,z)+.05);if(r<4.4){b++;ex=ex||e.textContent.slice(0,40)+' '+r.toFixed(2)}}if(b)o.push([h,'contraste',b,ex])}
}return[L.length,o.slice(0,25),o.length]}'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':390,'height':800},is_mobile=True,has_touch=True,locale='fr-FR');g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:300]))
    g.goto('http://127.0.0.1:8794/');g.wait_for_timeout(1500);random.seed(22)
    S=g.evaluate('''async()=>{const vu=new Set(['accueil']),q=['accueil'],k={};while(q.length&&vu.size<4000){const h=q.shift();const f=h.split('-')[0];k[f]=(k[f]||0)+1;if(k[f]>6)continue;location.hash=h;await new Promise(r=>setTimeout(r,15));let n=0;while(document.querySelector('#att')&&n++<200)await new Promise(r=>setTimeout(r,25));for(const a of document.querySelectorAll('main a[href^="#"]')){const x=decodeURIComponent(a.getAttribute('href').slice(1));if(!vu.has(x)){vu.add(x);q.push(x)}}}return[...vu]}''')
    by={}
    for x in S:by.setdefault(x.split('-')[0],[]).append(x)
    L=[x for f in by.values() for x in random.sample(f,min(5,len(f)))];print('pages atteintes',len(S),'genres',len(by),'essayées',len(L))
    print('clair',g.evaluate(J,L));g.evaluate("window.CTR=1");print('contraste clair',g.evaluate(J,L))
    g.emulate_media(color_scheme='dark');print('contraste sombre',g.evaluate(J,L));g.evaluate("window.CTR=0")
    g.evaluate("document.documentElement.style.setProperty('--t','1.3')");print('grand',g.evaluate(J,L));g.evaluate("document.documentElement.style.removeProperty('--t')")
    g.evaluate("location.hash='accueil'");g.wait_for_timeout(500);g.click('[data-grp="3"]');g.wait_for_timeout(300);print('saut',g.evaluate("scrollY"),g.evaluate("document.activeElement.textContent"));g.emulate_media(color_scheme='light');g.evaluate("scrollTo(0,0)");g.screenshot(path='/tmp/h22.png')
    print('ERR',er[:6])
