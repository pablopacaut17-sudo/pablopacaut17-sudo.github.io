import threading,http.server
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory='../app',**k)
  def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8124),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.5,has_touch=True,is_mobile=True,locale='fr-FR',service_workers='block');g=c.new_page()
  for h in ('accueil','transports-ports','pays-fra','transports-routes'):
    g.goto('http://127.0.0.1:8124/#'+h);g.wait_for_timeout(500)
    print(h,g.evaluate("[document.querySelector('.carte g').getAttribute('transform'),document.querySelector('.carte').clientHeight]"))
  g.goto('http://127.0.0.1:8124/#transports-ports');g.wait_for_timeout(300)
  g.screenshot(path='../raw/t1.png')
  for _ in range(3):g.click('.carte .z button');
  g.wait_for_timeout(200);bb=g.query_selector('.carte').bounding_box();g.screenshot(path='../raw/t2.png')
  g.mouse.move(bb['x']+100,bb['y']+100);g.mouse.down();g.mouse.move(bb['x']+130,bb['y']+90,steps=4);g.mouse.up()
  # touche Shanghai
  xy=g.evaluate("(()=>{const r=document.querySelector('.carte .pt').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()");g.touchscreen.tap(*xy);g.wait_for_timeout(200);print(g.inner_text('.info'));g.click('.info a');g.wait_for_timeout(300);print(g.inner_text('h1'));g.click('[data-ret]');g.wait_for_timeout(300);print(g.inner_text('h1'))
  g.goto('http://127.0.0.1:8124/#recherche');g.fill('#q','café');g.wait_for_timeout(200);print(g.inner_text('#res')[:300]);g.fill('#q','ormuz');print(g.inner_text('#res')[:200])
  g.goto('http://127.0.0.1:8124/#commerce-classements');g.click('[data-s=s]');g.wait_for_timeout(200);g.screenshot(path='../raw/t3.png')
  g.goto('http://127.0.0.1:8124/#commerce');g.wait_for_timeout(200);g.evaluate("document.querySelectorAll('.gr')[2].scrollIntoView({block:'center'})");bb=g.query_selector_all('.gr')[2].bounding_box();g.touchscreen.tap(bb['x']+150,bb['y']+80);g.wait_for_timeout(200);g.screenshot(path='../raw/t4.png')
  g.goto('http://127.0.0.1:8124/#pays');g.select_option('#mes','ch');g.wait_for_timeout(200);print(g.inner_text('#lp')[:80])
  g.goto('http://127.0.0.1:8124/#comparer');g.select_option('#cb','IND');g.wait_for_timeout(200);print(g.url,g.inner_text('.cmp')[:60]);g.click('#inv');print(g.url)
  for h,q in(('multinationales-classements','[data-em=bo]'),('gens','[data-to=r]'),('gens-migrations','[data-mi=o]'),('reseaux-energie','[data-fo=gaz]'),('histoire','[data-hi=repli]'),('produits','[data-cp=mine]'),('produits','[data-cp=autre]'),('accords','[data-ac=zlecaf]'),('accords','[data-ac=opep]'),('villes','[data-vi=g]'),('villes','[data-vi=f]'),('culture','[data-la=m]'),('armes','[data-ar=m]'),('transports-compagnies','[data-co=c]'),('transports-carte','[data-lt=a]')):
    g.goto('http://127.0.0.1:8124/#'+h);g.click(q);g.wait_for_timeout(200);print(h,[x for x in('undefined','NaN') if x in g.inner_text('main')],g.evaluate('document.documentElement.scrollWidth'));g.screenshot(path='../raw/u-'+h+'.png')
  g.goto('http://127.0.0.1:8124/#pays-fra');g.click('[data-lc=p]');g.wait_for_timeout(400);print(g.inner_text('h2'));g.screenshot(path='../raw/u-carte-fra.png')
  g.goto('http://127.0.0.1:8124/#recherche')
  for q in('jakarta','swahili','vaccin','tiktok','sipri','plastique','paracetamol','antonov','msc','marseille','cdg','cobalt','chocolat','mercosur','methanier','incoterms','toyota','refugies','climat','1492','co2'):g.fill('#q',q);print(q,'|',g.inner_text('#res')[:110].replace('\n',' '))
  c2=b.new_context(viewport={'width':1200,'height':850},color_scheme='dark',service_workers='block');g=c2.new_page();g.goto('http://127.0.0.1:8124/#commerce-pays');g.wait_for_timeout(500);g.screenshot(path='../raw/t5.png');g.goto('http://127.0.0.1:8124/#accueil');g.wait_for_timeout(500);g.screenshot(path='../raw/t6.png')
  b.close()
