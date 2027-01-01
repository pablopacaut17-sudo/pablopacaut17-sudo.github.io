# Assemble app/grand.js (noms, liste des fichiers, total)
import json,os
I=json.load(open('indic.json'));T=json.load(open('commerce.json'));A=json.load(open('autres.json'));ch=[];hs={}
en={}
import csv
for r in csv.DictReader(open('../../raw/big/tzornig_trade-globe/pipeline/hs4_names.csv')):en.setdefault(r['hs4'][:2],[]).append(r['hs4'][2:])
for l in open('hs_fr.txt'):
    a,b=l.rstrip('\n').split(':',1);k=a[:2];ch.append([k,a[3:],[[c,n] for c,n in zip(en[k],b.split('|'))]])
O='../../app/chiffres2/';D=json.load(open('detail.json'));Z=json.load(open('icio.json'));al=sorted(os.listdir(O));F=[[f,os.path.getsize(O+f)] for f in al if f[0]!='x'];X=[[f,os.path.getsize(O+f)] for f in al if f[0]=='x']
det=D['c']+D['r'];n=I['tot']+sum(T.values())+A['recoltes']+A['centrales']+A['flotte']+det+Z['n']
G={'th':I['th'],'ch':ch,'f':F,'x':X,'n':n,'d':dict(ind=I['tot'],com=sum(T.values())+det,rec=A['recoltes'],cen=A['centrales']//4,flo=A['flotte'],ocde=Z['n']),'sec':Z['s'],'hx':{'ANT':'Antilles néerlandaises (jusqu\'en 2010)','ATF':'Terres australes françaises','BES':'Bonaire, Saint-Eustache et Saba','BLX':'Belgique et Luxembourg (jusqu\'en 1998)','MYT':'Mayotte','PUS':'Îles mineures des États-Unis','SCG':'Serbie et Monténégro (jusqu\'en 2005)','XSA':'Union douanière d\'Afrique australe (jusqu\'en 1999)','XSD':'Soudan (jusqu\'en 2011)','GUF':'Guyane','ESH':'Sahara occidental','ATA':'Antarctique','RDM':'Autres pays'},'rec':A['items']}
open('../../app/grand.js','w').write('window.GD='+json.dumps(G,ensure_ascii=False,separators=(',',':'))+';\n')
print(n,G['d'],'base',sum(f[1] for f in F)/1e6,'détail',sum(f[1] for f in X)/1e6,os.path.getsize('../../app/grand.js'))
