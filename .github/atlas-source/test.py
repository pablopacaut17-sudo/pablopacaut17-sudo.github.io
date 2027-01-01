import sys,threading,http.server,functools
from playwright.sync_api import sync_playwright
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='../app');H.log_message=lambda *a:None
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory='../app',**k)
  def log_message(s,*a):pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8123),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
pages='france parcours parcours-dix parcours-conteneur parcours-fragile parcours-gagne parcours-france reglages transports-trajet villes environnement environnement-forets travail culture culture-ecrans culture-marques numerique numerique-puces sante armes armes-faux objet-puce objet-medicament objet-saumon objet-jus debat-travail transports-navires transports-compagnies transports-avions transports-carte transports-co2 produits produit-cacao produit-cobalt produit-petrole accords accords-organisations accords-monnaies records objet-voiture objet-banane objet-chocolat objet-baskets objet-solaire objet-avion objet-rose objet-tartiner objet-the lieu-w5 lieu-a40 accueil transports transports-ports transports-aeroports transports-passages transports-routes transports-flotte commerce commerce-classements commerce-pays commerce-flux recherche sources lexique port-shanghai port-balboa aeroport-cdg aeroport-dvt canal-suez canal-panama canal-kiel passage-ormuz pays-fra pays-chn objets objet-jean objet-smartphone objet-cafe multinationales multinationales-classements multinationales-investissements gens gens-migrations gens-refugies gens-argent gens-etudiants reseaux reseaux-internet reseaux-energie reseaux-electricite reseaux-climat histoire debats debat-climat debat-emploi pays comparer comparer-fra-ind comparer-tuv-usa pays-tuv pays-prk pays-twn'.split()
with sync_playwright() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
  c=b.new_context(viewport={'width':390,'height':780},device_scale_factor=1.5,has_touch=True,is_mobile=True,locale='fr-FR');g=c.new_page();err=[]
  g.on('pageerror',lambda e:err.append(str(e)));g.on('console',lambda m:m.type=='error' and err.append(m.text))
  g.goto('http://127.0.0.1:8123/');g.wait_for_timeout(1200)
  for h in pages:
    g.goto('http://127.0.0.1:8123/#'+h);g.wait_for_timeout(250)
    w=g.evaluate('document.documentElement.scrollWidth');t=g.inner_text('main')
    bad=[x for x in('undefined','NaN','[object','Infinity','introuvable') if x in t]
    if w>390 or bad:print('!!',h,w,bad)
    g.screenshot(path=f'../raw/s-{h}.png',full_page=True)
  # toutes les fiches
  bad=g.evaluate('''async()=>{const r=[];const L=[...Object.keys(D.C).map(i=>'pays-'+i.toLowerCase()),...D.ports.map(p=>'port-'+p.id),...Object.keys(D.air).map(a=>'aeroport-'+a.toLowerCase()),...D.st.map(s=>'passage-'+s.id),...window.PROD.map(p=>'produit-'+p.id),...window.LIEUX.W.map((a,i)=>'lieu-w'+i).filter((a,i)=>i%90==0),...window.LIEUX.A.map((a,i)=>'lieu-a'+i).filter((a,i)=>i%90==0),...window.D.obj.map(o=>'objet-'+o.id),...window.R2.deb.map(d=>'debat-'+d.id)];for(const h of L){location.hash=h;await new Promise(r=>setTimeout(r,12));const t=document.querySelector('main').innerText;if(/undefined|NaN|\\[object|introuvable/.test(t)||document.documentElement.scrollWidth>390)r.push(h)}return[L.length,r]}''');print(bad)
  c.set_offline(True);sv.shutdown();g.goto('http://127.0.0.1:8123/#commerce');g.wait_for_timeout(500);print('hors ligne:',g.inner_text('h1'));print(err[:5]);b.close()
