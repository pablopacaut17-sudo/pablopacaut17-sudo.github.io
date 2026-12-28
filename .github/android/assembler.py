"""Prépare le contenu de l'application à partir du site du jeu.
Différences avec le site : image d'accueil sans marque, données de lignes sous licence libre, pas de service worker."""
import pathlib,re,shutil,sys
ici=pathlib.Path(__file__).resolve().parent
jeu=pathlib.Path(sys.argv[1]).resolve();sortie=pathlib.Path(sys.argv[2]) if len(sys.argv)>2 else ici/'app/src/main/assets'
shutil.rmtree(sortie,ignore_errors=True);shutil.copytree(jeu,sortie,ignore=shutil.ignore_patterns('sw.js','manifest.webmanifest','icone-512.png'))
for f in (ici/'surcharge').iterdir():shutil.copy(f,sortie/f.name)
def change(nom,*regles):
    p=sortie/nom;t=p.read_text('utf8')
    for a,b in regles:
        t,n=re.subn(a,lambda m:b,t,flags=re.S);assert n,(nom,a)
    p.write_text(t,'utf8')
change('edition.js',(r'boutique:false','boutique:true'))
change('index.html',(r'<link rel="manifest"[^>]*>',''),(r'alt="Airbus A350-900 de Turkish[^"]*"','alt="Avion de ligne en vol au-dessus des Alpes"'))
change('mentions-legales.html',
 (r'<!--IMAGE-->.*?<!--/IMAGE-->','<li>Image d’accueil : montage à partir d’une <a href="https://commons.wikimedia.org/wiki/File:Turkish_Airlines_Airbus_A350-900_TC-LGR_on_final_approach_to_Boston_June_2026_1.jpg">photo d’avion</a> de 4300streetcar (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), dont les couleurs et les marques ont été retirées, et d’une <a href="https://commons.wikimedia.org/wiki/File:Interlaken20250510_3.jpg">vue des Alpes suisses</a> de Xonqnopp (<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>), retouchée. Le montage est sous licence CC BY-SA 4.0.</li>'),
 (r'<!--LIGNES-->.*?<!--/LIGNES-->','<li>Lignes des compagnies et importance des aéroports : contient des informations d’<a href="https://openflights.org/data">OpenFlights</a>, mises à disposition sous <a href="https://opendatacommons.org/licenses/odbl/1-0/">Open Database License (ODbL)</a>. Relevé de 2014. La <a href="https://github.com/pablopacaut17-sudo/pablopacaut17-sudo.github.io/tree/main/.github/android/surcharge">base adaptée pour le jeu</a> est disponible sous la même licence.</li>'))
reste=[p.name for p in sortie.glob('*.html') if 'Turkish Airlines' in p.read_text('utf8')];assert not reste,reste
print('Contenu prêt :',sum(f.stat().st_size for f in sortie.rglob('*') if f.is_file())//1024,'ko')
