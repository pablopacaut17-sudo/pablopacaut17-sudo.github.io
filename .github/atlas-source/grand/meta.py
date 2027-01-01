# Assemble app/grand.js (noms, liste des fichiers, total)
import json,os
I=json.load(open('indic.json'));T=json.load(open('commerce.json'));A=json.load(open('autres.json'));ch=[];hs={}
en={}
import csv
for r in csv.DictReader(open('../../raw/big/tzornig_trade-globe/pipeline/hs4_names.csv')):en.setdefault(r['hs4'][:2],[]).append(r['hs4'][2:])
for l in open('hs_fr.txt'):
    a,b=l.rstrip('\n').split(':',1);k=a[:2];ch.append([k,a[3:],[[c,n] for c,n in zip(en[k],b.split('|'))]])
O='../../app/chiffres1/';F=[[f,os.path.getsize(O+f)] for f in sorted(os.listdir(O))]
n=I['tot']+sum(T.values())+A['recoltes']+A['centrales']+A['lignes']
G={'th':I['th'],'ch':ch,'f':F,'n':n,'d':dict(ind=I['tot'],com=sum(T.values()),rec=A['recoltes'],cen=A['centrales']//4,lig=A['lignes'],aer=A['aero'],cie=A['cies']),'hx':{'ANT':'Antilles néerlandaises (jusqu\'en 2010)','ATF':'Terres australes françaises','BES':'Bonaire, Saint-Eustache et Saba','BLX':'Belgique et Luxembourg (jusqu\'en 1998)','MYT':'Mayotte','PUS':'Îles mineures des États-Unis','SCG':'Serbie et Monténégro (jusqu\'en 2005)','XSA':'Union douanière d\'Afrique australe (jusqu\'en 1999)','XSD':'Soudan (jusqu\'en 2011)','GUF':'Guyane','ESH':'Sahara occidental','ATA':'Antarctique'},'rec':A['items']}
open('../../app/grand.js','w').write('window.GD='+json.dumps(G,ensure_ascii=False,separators=(',',':'))+';\n')
print(n,G['d'],sum(f[1] for f in F)/1e6,'Mo',os.path.getsize('../../app/grand.js'))
