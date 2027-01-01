import http.server,threading,functools,sys
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
h=http.server.ThreadingHTTPServer(('127.0.0.1',8799),functools.partial(Q,directory='/home/claude/atlas/app'));threading.Thread(target=h.serve_forever,daemon=True).start()
L='''capitale du Japon
population France
combien d'habitants en Inde
pays le plus pauvre
pays le plus riche
premier exportateur mondial
qui vend le plus de voitures
qui achète le plus de pétrole
qui produit le plus de café
prix du pétrole
prix de l'or
cours du blé
réfugiés syriens
ukrainiens en Pologne
algériens en France
immigration France
combien de migrants dans le monde
Chine États-Unis
commerce France Allemagne
guerre en Ukraine
guerre au Soudan
conflit Israël
taux de chômage Espagne
salaire minimum
smic France
espérance de vie Japon
mortalité infantile
alphabétisation
plus grand port du monde
port de Marseille
canal de Suez
détroit d'Ormuz
plus grand bateau
MSC
Amazon
Apple
Total
Nestlé
McDonald's
Netflix
TikTok
câbles sous-marins
Internet en Afrique
satellites Starlink
réchauffement climatique
température
niveau de la mer
CO2 par habitant
déforestation Brésil
plastique
eau potable
sécheresse Maroc
bonheur Finlande
inégalités Brésil
dette de la France
dollar
euro
yuan
bitcoin
inflation Turquie
droits de douane Trump
OMC
BRICS
Union européenne
Mercosur
ONU
FMI
Banque mondiale
route de la soie
Christophe Colomb
conteneur
qui a inventé le conteneur
smartphone
jean
chocolat
terres rares
lithium
cobalt Congo
uranium
gaz russe
pétrole Arabie saoudite
nucléaire France
charbon Chine
éolien
panneaux solaires
Shein
mode rapide
travail des enfants
Bangladesh
tourisme Espagne
pays le plus visité
Paris
New York
Dubaï
aéroport
armes
porte-avions
bombe atomique
langue la plus parlée
anglais
espagnol
religion
covid
vaccin
médicament
faim dans le monde
paradis fiscaux
Irlande
Suisse
crise de 2008
1989
Coca-Cola
football
JO
cinéma
K-pop
fuseau horaire
distance Shanghai Le Havre
ikea
droits de l'homme
corruption
démocratie
drogue
homicides
criminalité
cocaïne
baleines
pêche
poisson
riz
banane
soja
huile de palme
viande
eau virtuelle
délocalisation
made in France
balance commerciale France
déficit commercial États-Unis
Taiwan semi-conducteurs
puces
intelligence artificielle
data center'''.split('\n')
if len(sys.argv)>1:L=sys.argv[1:]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_context(viewport={'width':390,'height':800},locale='fr-FR').new_page();g.goto('http://127.0.0.1:8799/#recherche');g.wait_for_timeout(1200)
    for z in L:
        g.fill('#q',z);g.wait_for_timeout(450);a=g.inner_text('#rep').replace('\n',' ');r=g.evaluate("[...document.querySelectorAll('#res li a b')].slice(0,4).map(x=>x.textContent)")
        print(('## ' if not a.strip() and not r else '')+z,'=>',a[:110],'||',' ; '.join(r)[:130])
