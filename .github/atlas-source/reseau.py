# Réseau maritime réduit pour le calculateur de trajet (searoute / Marnet, licence Apache-2.0)
import searoute as s,networkx as nx,json,math,itertools
cur=json.load(open('cur.json'))
X='''Le Havre FRA 0.1 49.47;Marseille-Fos FRA 4.9 43.35;Dunkerque FRA 2.2 51.05;Nantes Saint-Nazaire FRA -2.2 47.25;La Rochelle FRA -1.25 46.15;Port Réunion REU 55.28 -20.92;Fort-de-France MTQ -61.06 14.6;Pointe-à-Pitre GLP -61.55 16.22;Nouméa NCL 166.42 -22.27;Papeete PYF -149.57 -17.53;
Casablanca MAR -7.6 33.62;Dakar SEN -17.42 14.68;Abidjan CIV -4.02 5.25;Tema GHA 0.02 5.63;Lomé TGO 1.28 6.13;Lagos NGA 3.4 6.4;Douala CMR 9.5 3.9;Pointe-Noire COG 11.83 -4.78;Luanda AGO 13.22 -8.78;Le Cap ZAF 18.43 -33.9;Durban ZAF 31.05 -29.88;Mombasa KEN 39.65 -4.07;Dar es Salaam TZA 39.3 -6.83;Djibouti DJI 43.12 11.6;Tamatave MDG 49.42 -18.15;Port-Louis MUS 57.48 -20.15;Alger DZA 3.07 36.77;Alexandrie EGY 29.87 31.18;Port-Saïd EGY 32.35 31.25;
Djeddah SAU 39.15 21.47;Ras Tanura SAU 50.17 26.65;Salalah OMN 54.0 16.93;Koweït KWT 47.92 29.37;Bandar Abbas IRN 56.07 27.1;Haïfa ISR 35.0 32.83;
Istanbul TUR 28.7 40.97;Odessa UKR 30.75 46.5;Constanta ROU 28.65 44.15;Novorossiïsk RUS 37.8 44.7;Gênes ITA 8.9 44.4;Barcelone ESP 2.17 41.35;Lisbonne PRT -9.15 38.7;Bilbao ESP -3.05 43.35;Felixstowe GBR 1.32 51.95;Southampton GBR -1.4 50.9;Dublin IRL -6.2 53.35;Oslo NOR 10.72 59.9;Göteborg SWE 11.85 57.69;Copenhague DNK 12.6 55.7;Gdansk POL 18.7 54.4;Helsinki FIN 25.0 60.13;Saint-Pétersbourg RUS 30.2 59.9;Reykjavik ISL -21.85 64.15;
Montréal CAN -73.55 45.5;Halifax CAN -63.57 44.65;Vancouver CAN -123.1 49.3;Seattle USA -122.35 47.6;Oakland USA -122.3 37.8;La Nouvelle-Orléans USA -90.06 29.95;Miami USA -80.17 25.77;Veracruz MEX -96.13 19.2;Manzanillo MEX -104.3 19.05;Kingston JAM -76.8 17.97;Saint-Domingue DOM -69.88 18.47;Carthagène COL -75.53 10.4;Guayaquil ECU -79.9 -2.28;Callao PER -77.15 -12.05;San Antonio CHL -71.62 -33.58;Buenos Aires ARG -58.37 -34.6;Montevideo URY -56.2 -34.9;Rio de Janeiro BRA -43.18 -22.9;
Sydney AUS 151.2 -33.97;Melbourne AUS 144.92 -37.83;Fremantle AUS 115.74 -32.05;Port Hedland AUS 118.58 -20.31;Auckland NZL 174.78 -36.84;Karachi PAK 66.98 24.83;Chennai IND 80.3 13.1;Calcutta IND 88.3 22.55;Chittagong BGD 91.8 22.3;Rangoun MMR 96.2 16.77;Yokohama JPN 139.65 35.45;Kobe JPN 135.2 34.68;Nagoya JPN 136.85 35.05;Vladivostok RUS 131.88 43.1'''
P=[(p['n'].split(' (')[0],p['c'],p['ll']) for p in cur['ports']]
for l in X.replace('\n','').split(';'):
    *n,c,x,y=l.split();P.append((' '.join(n),c,[float(x),float(y)]))
def hv(a,b):
    a,b=[[math.radians(v) for v in q] for q in(a,b)];h=math.sin((b[1]-a[1])/2)**2+math.cos(a[1])*math.cos(b[1])*math.sin((b[0]-a[0])/2)**2;return 12742*math.asin(min(1,math.sqrt(h)))
M=s.setup_M(backend='networkx');G=nx.Graph()
MAP={'suez':'s','babalmandab':'b','panama':'p','malacca':'m','ormuz':'o','gibraltar':'g'}
for a,b,d in M.edges(data=True):
    q=d.get('passage')
    if q in('don-volga','northwest','bering'):continue
    G.add_edge(a,b,w=d['weight'],q=MAP.get(q,''))
G=G.subgraph(max(nx.connected_components(G),key=len)).copy()
print(G.number_of_nodes(),G.number_of_edges())
nd=[]
for n,c,ll in P:
    k=min(G,key=lambda v:hv(v,ll));d=hv(k,ll);nd.append((k,d))
    if d>45:print('loin',n,round(d),k)
used=set();T=sorted(set(k for k,_ in nd))
for cl in ['','s','p','m','o','g','sp','spm','sg','pg','spmg']:
    H=nx.subgraph_view(G,filter_edge=lambda a,b:G[a][b]['q'] not in cl or G[a][b]['q']=='')
    for t in T:
        pr,_=nx.dijkstra_predecessor_and_distance(H,t,weight='w')
        for u in T:
            v=u
            while v in pr and pr[v]:
                w=pr[v][0];e=(min(v,w),max(v,w))
                used.add(e);v=w
    print(cl,len(used),flush=True)
R=nx.Graph()
for a,b in used:R.add_edge(a,b,w=G[a][b]['w'],q=G[a][b]['q'])
# contraction des chaînes
E=[];keep={v for v in R if R.degree(v)!=2 or v in T}
for v in list(R):
    if v in keep:continue
    a,b=R[v]
    if R[v][a]['q']!=R[v][b]['q']:keep.add(v)
seen=set()
for v in keep:
    for n in R[v]:
        if (v,n) in seen:continue
        path=[v,n];seen.add((v,n));w=R[v][n]['w'];q=R[v][n]['q'];c=n;p=v
        while c not in keep:
            x=[z for z in R[c] if z!=p][0];w+=R[c][x]['w'];p,c=c,x;path.append(c)
        seen.add((c,p));E.append((v,c,w,q,path[1:-1]))
ix={v:i for i,v in enumerate(sorted(keep))}
f=lambda p:[round(p[0],1),round(p[1],1)]
out={'n':[f(v) for v in sorted(keep)],'e':[[ix[a],ix[b],round(w),q,[c for p in m for c in f(p)]] for a,b,w,q,m in E],'p':[[n,c,f(ll),ix[k],round(d)] for (n,c,ll),(k,d) in zip(P,nd)]}
json.dump(out,open('reseau.json','w'),ensure_ascii=False,separators=(',',':'))
import os;print(len(ix),len(E),len(P),os.path.getsize('reseau.json'))
