# Version 21 : guerres (UCDP), eau (WRI Aqueduct) -> g-monde.dat ; bonheur, risques d'eau, Ukrainiens protégés, satellites, terres -> i21.dat (thème 21)
import csv,gzip,json,re,os,collections as co
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
en={}
for r in csv.DictReader(open('../../raw/country-codes.csv')):
    for k in('official_name_en','CLDR display name'):
        if r.get(k):en[r[k]]=r['ISO3166-1-Alpha-3']
en.update({'Russia':'RUS','Turkey':'TUR','Türkiye':'TUR','Turkiye':'TUR','Yemen':'YEM','Myanmar':'MMR','Cambodia':'KHM','DR Congo':'COD','Congo (Kinshasa)':'COD','Congo (Brazzaville)':'COG','Congo':'COG','Bosnia-Herzegovina':'BIH','Serbia':'SRB','Zimbabwe':'ZWE','Vietnam':'VNM','Viet Nam':'VNM','Iran':'IRN','Syria':'SYR','Ivory Coast':'CIV','Côte d’Ivoire':'CIV',"Côte d'Ivoire":'CIV','United States of America':'USA','United States':'USA','United Kingdom':'GBR','Tanzania':'TZA','Venezuela':'VEN','Bolivia':'BOL','Laos':'LAO','Lao PDR':'LAO','Lao':'LAO','Moldova':'MDA','Republic of Moldova':'MDA','South Korea':'KOR','Republic of Korea':'KOR','North Korea':'PRK','Kosovo':'XKX','Taiwan':'TWN','Taiwan Province of China':'TWN','Palestine':'PSE','State of Palestine':'PSE','Hong Kong':'HKG','Hong Kong SAR of China':'HKG','Hong Kong S.A.R. of China':'HKG','Czechia':'CZE','Czech Republic':'CZE','Gambia':'GMB','North Macedonia':'MKD','Eswatini':'SWZ','Swaziland':'SWZ','Netherlands':'NLD','Somaliland Region':None,'Somaliland region':None,'North Cyprus':None,'Russian Federation':'RUS','Cabo Verde':'CPV'})
miss=co.Counter()
def iso(n,q=''):
    n=re.sub(r' \((?!Kin|Bra)[^)]*\)','',n.strip())
    if n not in en:miss[q+n]+=1
    return en.get(n)
fr=lambda i:C[i]['n']
GN={'IS':'État islamique','Taleban':'talibans','Syrian insurgents':'rebelles syriens','RSF':'FSR','SFA':'SFA (alliance menée par les FSR)','Military faction':'faction de l\'armée','al-Qaida':'Al-Qaïda','Al-Shabaab':'Al-Chabab','Hezbollah':'Hezbollah','JAS':'Boko Haram (JAS)','LTTE':'Tigres tamouls (LTTE)','Ansarallah':'Houthis (Ansarallah)','Forces of the Presidential Leadership Council':'forces du Conseil présidentiel'}
def camp(s,n=4):
    L=[]
    for x in [z.strip() for z in s.split(', ') if z.strip()]:
        m=re.match(r'Government of (.+)',x)
        if m:i=iso(m[1],'camp:');L.append(fr(i) if i in C else m[1])
        elif re.match('Civilians',x):L.append('civils')
        else:L.append(GN.get(x,x))
    return ', '.join(L[:n])+(' et '+str(len(L)-n)+(' autres' if len(L)-n>1 else ' autre') if len(L)>n else '')
K={};TY={'interstate':1,'intrastate':2,'internationalized intrastate':3,'extrasystemic':4}
RG={'Africa':'Afrique','Americas':'Amériques','Asia':'Asie','Europe':'Europe','Middle East':'Moyen-Orient','Multiple regions':'Plusieurs régions'}
for r in sorted(rd('battle-deaths/data/state-based-conflicts.csv'),key=lambda r:int(r['year'])):
    k=K.setdefault(int(r['conflict_id']),{'y':{}});k['y'][int(r['year'])]=[int(r[x]) for x in('deaths_best','deaths_low','deaths_high')]+[camp(r['side_b'],3),camp(r['side_b_2nd'],3),camp(r['side_a_2nd'],3)]
    k['l']=[iso(x,'lieu:') for x in r['location'].split(', ')];
    if int(r['deaths_best'])>=k.get('mx',-1):k['mx']=int(r['deaths_best']);k['a']=camp(r['side_a']);k['b']=camp(r['side_b'],3)
    k['t']=TY[r['type_of_conflict']];k['e']=r['incompatibility']
G=[[i,k['l'],k['a'],k['b'],k['t'],{'territory':1,'government':2}.get(k['e'],3),(lambda N:(N,[[y,*v[:3],*[N.index(z) for z in v[3:]]] for y,v in k['y'].items()]))(list(dict.fromkeys(z for v in k['y'].values() for z in v[3:])))] for i,k in K.items()]
G=[[*g[:6],g[6][0],g[6][1]] for g in G]
Z={}
for r in sorted(rd('battle-deaths/data/one-sided-violence.csv'),key=lambda r:int(r['year'])):
    z=Z.setdefault(r['actor_id'],[camp(r['actor_name'] if not r['actor_name'].startswith('Gov') else r['actor_name']),0,{}]);z[1]=int(r['is_government']=='true');z[2][int(r['year'])]=z[2].get(int(r['year']),0)+int(r['deaths_best'])
Z=[[n,g,[[y,v] for y,v in d.items()]] for n,g,d in Z.values()]
YR=list(range(1989,2026));T={k:{} for k in('state-based','non-state','one-sided')};N={k:[0]*37 for k in T}
for r in rd('battle-deaths/data/deaths-by-region.csv'):
    T[r['violence_type']].setdefault(RG[r['region']],[0]*37)[int(r['year'])-1989]=int(r['deaths_best']);N[r['violence_type']][int(r['year'])-1989]+=int(r['count'])
E={'b':{},'f':{}}
SC={'optimistic':0,'business_as_usual':1,'pessimistic':2}
W={'water_stress':{},'drought_risk':{},'riverine_flood_risk':{}}
for r in rd('water-risk-by-country/data/baseline.csv'):
    if r['score'] and r['country_code'] in C and r['weight']==('population' if r['indicator']=='riverine_flood_risk' else 'total'):W[r['indicator']][r['country_code']]=round(float(r['score']),4)
E['b']=W['water_stress'];us={}
for r in rd('water-risk-by-country/data/baseline.csv'):
    if r['score'] and r['country_code'] in C and r['indicator']=='water_stress' and r['weight'] in('domestic','industrial','irrigation','livestock'):us.setdefault(r['country_code'],[None]*4)[('domestic','industrial','irrigation','livestock').index(r['weight'])]=round(float(r['score']),2)
E['u']=us
for r in rd('water-risk-by-country/data/future-water-stress.csv'):
    if r['score'] and r['weight']=='total' and r['country_code'] in C:E['f'].setdefault(r['country_code'],[[None]*3 for _ in range(3)])[SC[r['scenario']]][(2030,2050,2080).index(int(r['year']))]=round(float(r['score']),2)
b=gzip.compress(json.dumps({'g':G,'z':Z,'t':T,'n':N,'e':E},ensure_ascii=False,separators=(',',':')).replace('null','').encode(),9,mtime=0);open(OUT+'g-monde.dat','wb').write(b)
n=sum(len(g[7])*3 for g in G)+sum(len(z[2]) for z in Z)+666+len(E['b'])+len(E['f'])*9+len(us)*4
# ---- indicateurs
H={}
for r in rd('world-happiness-report/data/happiness.csv'):
    i=iso(r['country'],'bonheur:')
    if i in C:H.setdefault(i,{})[int(r['year'])]=round(float(r['life_evaluation']),3)
def an(f,d):return {i:d[i] for i in d}
UA={}
for r in rd('ukraine-temporary-protection/data/monthly.csv'):
    i='GRC' if r['geo']=='EL' else iso(r['country'],'ukr:') if not r['geo'].startswith('EU') else None
    if i in C and r['ukrainians']:
        y,m=map(int,r['month'].split('-'))
        if m==12 or (y==2026 and m==10):UA.setdefault(i,{})[y]=int(float(r['ukrainians']))
L=json.loads(gzip.open(OUT+'g-liens.dat').read());SA={c:{2026:v} for c,v in L['sat']['c'] if c in C};TE={}
for t in L['ter']:
    if t[1] in C:TE.setdefault(t[1],{}).setdefault(2026,0);TE[t[1]][2026]+=t[3]
I=[('q:bonheur','Satisfaction de vie déclarée (bonheur)','note sur 10',H),('q:eau','Manque d\'eau (pression sur l\'eau)','note de 0 à 5',{i:{2019:v} for i,v in W['water_stress'].items()}),('q:sech','Risque de sécheresse','note de 0 à 5',{i:{2014:v} for i,v in W['drought_risk'].items()}),('q:inond','Risque de crue des rivières','note de 0 à 5',{i:{2010:v} for i,v in W['riverine_flood_risk'].items()}),('q:ukr','Ukrainiens protégés (fin d\'année)','',UA),('q:sat','Satellites en service','',SA),('q:terre','Terres sous contrat avec des étrangers','ha',TE)]
th=[];dat={};ni=0
for c,nom,u,X in I:
    nb=sum(map(len,X.values()));ni+=nb;th.append([c,nom,u,nb,len(X),min(min(d) for d in X.values()),max(max(d) for d in X.values())]);dat[c]={i:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] for i,d in X.items()}
b2=gzip.compress(json.dumps(dat,separators=(',',':')).replace('null','').encode(),9,mtime=0);open(OUT+'i21.dat','wb').write(b2)
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));J['th']=J['th'][:21]+[['Bonheur, eau et espace',th]];old=J['d'].get('v21',0);oi=J['d'].get('i21',0);J['d']['v21']=n;J['d']['i21']=ni;J['d']['ind']+=ni-oi;J['n']+=n+ni-old-oi
J['f']=[f for f in J['f'] if f[0] not in('g-monde.dat','i21.dat')]+[['g-monde.dat',len(b)],['i21.dat',len(b2)]];open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n')
print('inconnus',miss);print(len(G),len(Z),n,ni,J['n'],len(b),len(b2),th)
print('lieux hors',{x for g in G for x in g[1] if x not in C});print([ (g[1],g[2],g[3],sum(y[1] for y in g[7])) for g in sorted(G,key=lambda g:-sum(y[1] for y in g[7]))[:12]]);print(sorted(Z,key=lambda z:-sum(v for _,v in z[2]))[:6])
