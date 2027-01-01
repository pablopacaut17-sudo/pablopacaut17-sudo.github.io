import http.server,threading,functools,sys,time as T
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8790),functools.partial(Q,directory='/home/claude/atlas/app'));threading.Thread(target=h.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':390,'height':800},is_mobile=True,locale='fr-FR',service_workers='block');g=c.new_page();cd=c.new_cdp_session(g);cd.send('Emulation.setCPUThrottlingRate',{'rate':6})
    g.add_init_script("const o=JSON.parse;window.PT=[];JSON.parse=s=>{const t=performance.now(),r=o(s);if(s.length>50000)PT.push([s.length,Math.round(performance.now()-t)]);return r};const f0=fetch;window.FF=[];window.fetch=(...a)=>{FF.push(String(a[0]).split('/').pop());return f0(...a)}")
    for x in sys.argv[1:]:
        g.goto('about:blank');t=T.time();g.goto('http://127.0.0.1:8790/#'+x);g.wait_for_selector('h1');t1=T.time()-t;g.wait_for_function("!document.querySelector('#att')&&document.querySelector('h1')",timeout=60000);g.wait_for_function("(()=>{const n=document.querySelector('main').innerText.length;const k=window.__n===n;window.__n=n;return k})()",polling=400,timeout=60000);print(x,'titre',round(t1,2),'complet',round(T.time()-t,2),g.evaluate('FF.slice(0,14)'),g.evaluate('PT'))
