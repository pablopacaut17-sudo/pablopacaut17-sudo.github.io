# OCDE ICIO 2026 (2020-2024) : flux par pays et secteur, services compris ; origine de la valeur -> chiffres2/o-ocde.dat (millions de dollars)
import pandas as pd,numpy as np,json,gzip,glob,os
SEC='''A01 Agriculture|A02 Forêt et bois brut|A03 Pêche et élevage de poissons|B05 Charbon|B06 Pétrole et gaz bruts|B07 Minerais métalliques|B08 Autres minéraux|B09 Services aux mines|C10T12 Aliments, boissons, tabac|C13T15 Textile, vêtements, cuir|C16 Bois|C17_18 Papier et imprimerie|C19 Carburants raffinés|C20 Chimie|C21 Médicaments|C22 Caoutchouc et plastique|C23 Verre, ciment, céramique|C24A Fer et acier|C24B Autres métaux|C25 Produits en métal|C26 Électronique et optique|C27 Équipements électriques|C28 Machines|C29 Automobile|C301 Navires|C302T309 Avions, trains, motos|C31T33 Meubles, jouets, réparation|D Électricité et gaz|E Eau et déchets|F Construction|G Commerce et magasins|H49 Transport par terre|H50 Transport par mer|H51 Transport aérien|H52 Entrepôts et logistique|H53 Poste et courrier|I Hôtels et restaurants|J58T60 Édition, film, télévision|J61 Télécoms|J62_63 Informatique|K Banque et assurance|L Immobilier|M Conseil, droit, recherche|N Services aux entreprises|O Administration|P Éducation|Q Santé|R Arts, sport, loisirs|S Autres services|T Travail à domicile'''.split('|')
SC=[s.split(' ',1)[0] for s in SEC];SN=[s.split(' ',1)[1] for s in SEC];MP={'CN1':'CHN','CN2':'CHN','MX1':'MEX','MX2':'MEX'}
T={};V={};X={};O={};n=0
for k,y in enumerate(range(2020,2025)):
    d=pd.read_csv(f'../../raw/big/icio/{y}.csv',index_col=0);sp=lambda r:next(((r[:-len(s)-1],s) for s in sorted(SC,key=len,reverse=True) if r.endswith('_'+s)),None);rows=[r for r in d.index if sp(r)];zc=[c for c in d.columns if sp(c)];assert set(rows)==set(zc)
    fc=[c for c in d.columns if c not in zc and c not in('OUT','TOTAL') and '_' in c]
    Z=d.loc[rows,rows].to_numpy(float);F=d.loc[rows,fc].to_numpy(float);x=d.loc[rows,'OUT'].to_numpy(float);va=d.loc['VA',rows].to_numpy(float)
    cc=lambda c:MP.get(c,c) if len(c)==3 and c.isalnum() and c!='ROW' else 'RDM';ctr=[cc(sp(r)[0]) for r in rows];sec=[SC.index(sp(r)[1]) for r in rows];fct=[cc(c.rsplit('_',1)[0]) for c in fc];K=sorted(set(ctr));J={c:i for i,c in enumerate(K)};m=len(K)
    R=np.zeros((m,len(rows)));R[[J[c] for c in ctr],range(len(rows))]=1;Q=np.zeros((len(fc),m));Q[range(len(fc)),[J[c] for c in fct]]=1
    fd=F@Q;tr=Z@R.T+fd # ventes de chaque branche à chaque pays
    print(y,len(rows),m,'solde comptable max',np.abs(Z.sum(1)+F.sum(1)-x).max(),flush=True)
    xi=np.where(x>0,1/np.where(x>0,x,1),0);A=Z*xi;v=va*xi;L=np.eye(len(x))-A
    ci=np.array([J[c] for c in ctr]);si=np.array(sec)
    G=np.linalg.solve(L,fd);vd=v[:,None]*G # valeur ajoutée par branche d'origine, par pays de demande finale
    ex=tr.copy();ex[range(len(ci)),ci]=0;e=ex.sum(1);E=np.zeros((len(x),m));E[range(len(ci)),ci]=e;vx=v[:,None]*np.linalg.solve(L,E) # origine de la valeur des exportations
    mult=np.linalg.solve(L.T,(v*R).T).T # [pays d'origine, branche] part de la valeur d'une unité
    print('  part étrangère FRA',1-(vx[ci==J['FRA'],J['FRA']].sum()/e[ci==J['FRA']].sum()),'exports FRA',e[ci==J['FRA']].sum(),'somme VA/demande',vd.sum()/fd.sum())
    for a in range(m):
        for s in range(len(SC)):
            w=(ci==a)&(si==s)
            if not w.any():continue
            t=tr[w].sum(0);u=vd[w].sum(0);es=e[w].sum()
            for b in range(m):
                if b!=a and t[b]>=.5:T.setdefault(K[a],{}).setdefault(K[b],{}).setdefault(s,[None]*5)[k]=float('%.3g'%t[b]);n+=1
                if b!=a and u[b]>=.5:V.setdefault(K[a],{}).setdefault(K[b],{}).setdefault(s,[None]*5)[k]=float('%.3g'%u[b]);n+=1
            if es>1:
                ms=mult[:,w].sum(0);dm=(np.where(ms>0,mult[a][w]/np.where(ms>0,ms,1),0)*e[w]).sum()/es;X.setdefault(K[a],{}).setdefault(s,[None]*10);X[K[a]][s][k]=float('%.3g'%es);X[K[a]][s][5+k]=None if dm!=dm else round(100*(1-dm),1);n+=2
        for b in range(m):O.setdefault(K[a],{}).setdefault(K[b],[None]*5)[k]=float('%.3g'%vx[ci==b,a].sum());n+=1
def w(f,o):
    t=json.dumps(o,allow_nan=False,separators=(',',':'),ensure_ascii=False).replace('null','').replace('.0,',',').replace('.0]',']');b=gzip.compress(t.encode(),9,mtime=0);open('../../app/chiffres2/'+f,'wb').write(b);print(f,len(b)//1024,'Ko')
w('o-flux.dat',T);w('o-valeur.dat',V);w('o-origine.dat',{'x':X,'o':O});json.dump({'n':n,'s':SN},open('icio.json','w'),ensure_ascii=False);print(n)
