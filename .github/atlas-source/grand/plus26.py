# Version 26 : frontières, indépendances, religions, drogues (CIA World Factbook), visas (Passport Index Dataset), fuseaux (base tz), football (international_results) -> g-pays.dat, g-foot.dat, i22.dat (thème 22)
import csv,gzip,json,re,html,collections as co,sys
from zoneinfo import ZoneInfo;from datetime import datetime,timezone
from fbk import F,t
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];rd=lambda f:list(csv.DictReader(open(D+f,encoding='utf-8-sig')))
cc=list(csv.DictReader(open('../../raw/country-codes.csv')))
fips={r['FIPS'].strip().lower():r['ISO3166-1-Alpha-3'] for r in cc if r['FIPS'].strip() and ',' not in r['FIPS']}
fips.update({'kv':'XKX','gz':'PSE','we':'PSE','rn':'MAF','nn':'SXM','uc':'CUW','tb':'BLM','od':'SSD','tt':'TLS','bm':'MMR','ri':'SRB'})
X={}
for k,x in F.items():
    i=fips.get(k)
    if i in C:X.setdefault(i,[]).append((k,x))
num=lambda s:float(s.replace(',',''))
# --- indépendances : année, ancienne puissance
FR=[(r'British|UK\b|Great Britain','GBR'),(r'France|French','FRA'),(r'Spain','ESP'),(r'Portugal','PRT'),(r'Belgi','BEL'),(r'Soviet Union','SUN'),(r'Yugoslavia','YUG'),(r'Ottoman','OTT'),(r'Netherlands','NLD'),(r'US\b|US-','USA'),(r'Japan','JPN'),(r'Ethiopia','ETH'),(r'Pakistan','PAK'),(r'Sudan','SDN'),(r'New Zealand','NZL'),(r'Australia','AUS'),(r'South Africa','ZAF')]
IM={'EST':(1991,'SUN'),'LVA':(1991,'SUN'),'LTU':(1991,'SUN'),'AZE':(1991,'SUN'),'RUS':None,'BTN':None,'AND':None,'AUT':None,'CHN':None,'DNK':None,'ETH':None,'FRA':None,'DEU':None,'HUN':None,'IRN':None,'ITA':None,'JPN':None,'LIE':None,'MCO':None,'OMN':None,'NPL':None,'NLD':None,'POL':None,'PRT':None,'SAU':None,'SMR':None,'ESP':None,'SWE':None,'CHE':None,'THA':None,'TUR':None,'GBR':None,'YEM':None,'COK':None,'NIU':None,'LBR':(1847,None),
'AUS':(1901,'GBR'),'CAN':(1867,'GBR'),'ZAF':(1910,'GBR'),'BGR':(1908,'OTT'),'ROU':(1877,'OTT'),'CUB':(1902,'USA'),'CZE':(1993,'TCH'),'SVK':(1993,'TCH'),'DOM':(1844,'HTI'),'FIN':(1917,'RUS'),'ISL':(1944,'DNK'),'NOR':(1905,'SWE'),'IRQ':(1932,'GBR'),'JOR':(1946,'GBR'),'ISR':(1948,'GBR'),'XKX':(2008,'SRB'),'LBY':(1951,'ONU'),'LUX':(1839,'NLD'),'MNG':(1921,'CHN'),'MNE':(2006,'SRB'),'MKD':(1991,'YUG'),'PAN':(1903,'COL'),'SGP':(1965,'MYS'),'SOM':(1960,'GBR','ITA'),'TLS':(2002,'IDN'),'TZA':(1961,'GBR'),'URY':(1825,'BRA'),'VUT':(1980,'FRA','GBR'),'PAK':(1947,'GBR'),'NRU':(1968,'AUS'),'SRB':None,'GRC':(1830,'OTT'),'GNB':(1974,'PRT'),'SDN':(1956,'GBR','EGY'),'MEX':(1821,'ESP'),'IRL':(1921,'GBR'),'BEL':(1830,'NLD'),'BIH':(1992,'YUG')}
IND={}
for i in X:
    v=t(X[i][0][1],'Government','Independence') or ''
    if i in IM:
        if IM[i]:IND[i]=list(IM[i])
        continue
    m=re.match(r'^(?:[\d-]+ )?\w* ?(\d{4}) \((?:declared independence )?from ([^)]*)\)?',v)
    if m:
        p=next((c for r,c in FR if re.search(r,m[2])),None);IND[i]=[int(m[1]),p]
        if not p:print('IND?',i,v[:90])
    elif v and not v.startswith('none'):print('IND non lu',i,v[:90])
# --- frontières et côtes
EN={}
for r in cc:
    for k in('official_name_en','CLDR display name'):
        if r.get(k):EN[r[k]]=r['ISO3166-1-Alpha-3']
for i in X:
    n=t(X[i][0][1],'Government','Country name','conventional short form')
    if n and n!='none':EN[html.unescape(n)]=i
EN.update({'US':'USA','UK':'GBR','Burma':'MMR','Cabo Verde':'CPV','Republic of the Congo':'COG','Democratic Republic of the Congo':'COD','DRC':'COD','Cote d\'Ivoire':'CIV','Turkey':'TUR','Turkey (Turkiye)':'TUR','Gaza Strip':'PSE','West Bank':'PSE','Gambia':'GMB','The Gambia':'GMB','Holy See':'VAT','Holy See (Vatican City)':'VAT','Vatican City':'VAT','Laos':'LAO','North Korea':'PRK','South Korea':'KOR','Russia':'RUS','Macedonia':'MKD','Sint Maarten':'SXM','Saint Martin':'MAF','Czechia':'CZE','Swaziland':'SWZ','Western Sahara':'ESH','French Guiana':'GUF','Congo':'COG','Republic of Congo':'COG','Akrotiri':'XX','Dhekelia':'XX','Gibraltar':'GIB','Timor-Leste':'TLS','Brunei':'BRN','UAE':'ARE','Czech Republic':'CZE','US Naval Base at Guantanamo Bay':'XX'})
BOR={};COT={};mq=co.Counter()
for i,L in X.items():
    o={};c=0;cn=0
    for k,x in L:
        g=x.get('Geography',{});b=t(g,'Land boundaries','border countries') or ''
        b=re.sub(r'<[^>]+>|&nbsp;',' ',html.unescape(b))
        b=re.sub(r'^\s*\(?\d+\)?:? ','',b)
        for p in re.split(r';|,(?= [A-Z])',b):
            m=re.match(r'\s*(?:and )?(.+?)\s*(?:\([^)]*\)\s*)?([\d,]*\.?\d+)\s*km',p)
            if not m:
                if p.strip():mq[i+':'+p.strip()[:50]]+=1
                continue
            n=m[1].strip();j=EN.get(n) or EN.get(re.sub(r'\s*\(.*','',n))
            if not j:mq[i+'?'+n]+=1;continue
            if j!=i and j!='XX':o[j]=round(o.get(j,0)+num(m[2]),2)
        q=t(g,'Coastline') or '';m=re.search(r'([\d,]*\.?\d+) ?km',q)
        if m:c+=num(m[1]);cn=1
    BOR[i]=sorted(o.items(),key=lambda a:-a[1])
    if cn:COT[i]=c
print('frontières non lues',dict(mq))
# --- religions
GR=[('n',r'\bnone\b|no religion|atheis|agnost|non-?believ|nonreligious|unaffiliated|non-religious|no denomination|not religious'),('u',r'unspecif|not stated|unknown|no answer|undeclared|don.t know|no response|not specified|refus|did not answer'),('m',r'muslim|islam|sunni|shia|ahmad'),('h',r'hindu'),('b',r'buddh|lamais'),('j',r'jewish|judaism|^\s*jew'),('s',r'sikh'),('t',r'animis|folk|tradition|ethnic relig|indigenous|vodou|badimo|shaman|shinto|tao|confuc|pagan|maori|winti|modekngei|kirat|spirit|umbanda'),('c',r'christ|catholic|protestant|orthodox|evangel|anglican|luther|pentecost|adventist|methodist|baptist|jehovah|church|apostolic|mormon|latter.day|calvinis|reform|assembl|kimbangu|awakening|salut|nazaren|moravian|zion|ekalesia|presbyter|congregation|brethren|old believer|maronite|salvation')]
REL={};rk={}
for i,L in X.items():
    s=html.unescape(t(L[0][1],'People and Society','Religions') or '').replace('\xa0',' ')
    if not s or i=='PSE':continue
    s=s.replace('93/1','93.1');ym=re.search(r'\((\d{4})(?:-(\d{2,4}))? est\.?\)?|\((\d{4})\)',s);y=None
    if ym:y=int(ym[1] or ym[3]);y=int(str(y)[:2]+ym[2][-2:]) if ym[2] else y
    s=re.split(r'less than 1 ?(?:%|percent)|note -',s)[0]
    while re.search(r'[\(\[][^()\[\]]*[\)\]]',s):s=re.sub(r'[\(\[][^()\[\]]*[\)\]]',' ',s)
    o=co.Counter();ap=0
    for m in re.finditer(r'([^%\d<>]*?)(?:more than |over |about )?[<>]?\s*(\d*\.?\d+)\s*%?(?:\s*-\s*(\d+\.?\d*))?\s*%?',s):
        n=m[1].lower();v=(float(m[2])+float(m[3]))/2 if m[3] else float(m[2]);ap|=bool(m[3]) or '<' in m[0]
        if 'belie' in n and 'unaffiliated' in n or re.search(r'other[^,]* (or|/|and)[^,]*',n) or 'other/' in n or re.search(r'other, unaff',n):g='o'
        else:g=next((g for g,r in GR if re.search(r,n)),'o')
        if '<' in m[0] and not m[3]:continue
        o[g]+=v
    T=sum(o.values());rk[i]=T
    if 96<=T<=104.8:REL[i]=[y,{k:round(v,1) for k,v in o.most_common()},ap and 1 or 0]
    elif '-v' in sys.argv:print('REL écarté',i,round(T,1),y,s[:110])
# --- drogues : listes du gouvernement américain
DRO={}
for i,L in X.items():
    s=t(L[0][1],'Transnational Issues','Illicit drugs','USG identification')
    if s:DRO[i]=(1 if 'drug-producing' in s else 0)|(2 if 'precursor' in s else 0)
# --- visas
V=rd('passport-index-dataset/passport-index-tidy-iso3.csv');I3=sorted({r['Passport'] for r in V if r['Passport'] in C});ix={i:n for n,i in enumerate(I3)};M=[['0']*len(I3) for _ in I3]
hv={r['Passport'] for r in V}-set(C);cv={'visa free':'1','visa on arrival':'2','eta':'3','e-visa':'4','visa required':'5','no admission':'6','-1':'0'}
for r in V:
    if r['Passport'] in ix and r['Destination'] in ix:M[ix[r['Passport']]][ix[r['Destination']]]=cv.get(r['Requirement'],'1')
VIS={'i':I3,'m':[''.join(a) for a in M]};print('visas hors atlas',hv,len(I3))
# --- fuseaux horaires
a2={r['ISO3166-1-Alpha-2']:r['ISO3166-1-Alpha-3'] for r in cc}
PZ={'USA':'America/New_York','RUS':'Europe/Moscow','CAN':'America/Toronto','AUS':'Australia/Sydney','BRA':'America/Sao_Paulo','MEX':'America/Mexico_City','IDN':'Asia/Jakarta','KAZ':'Asia/Almaty','MNG':'Asia/Ulaanbaatar','COD':'Africa/Kinshasa','CHL':'America/Santiago','ARG':'America/Argentina/Buenos_Aires','ESP':'Europe/Madrid','PRT':'Europe/Lisbon','ECU':'America/Guayaquil','KIR':'Pacific/Tarawa','FSM':'Pacific/Pohnpei','PNG':'Pacific/Port_Moresby','UKR':'Europe/Kyiv','CHN':'Asia/Shanghai','CYP':'Asia/Nicosia','NZL':'Pacific/Auckland','GRL':'America/Nuuk','PYF':'Pacific/Tahiti','UZB':'Asia/Tashkent','MHL':'Pacific/Majuro'}
TZ={};Z0=co.defaultdict(list)
for l in open(D+'tz/zone.tab'):
    if l[0]!='#':
        a=l.rstrip('\n').split('\t');Z0[a2.get(a[0],a[0])].append(a[2])
Z0['XKX']=['Europe/Belgrade'];of=lambda z,m:ZoneInfo(z).utcoffset(datetime(2027,m,15,12)).total_seconds()/3600
for i,L in Z0.items():
    L.sort(key=lambda z:z!=PZ.get(i));s={}
    for z in L:s.setdefault((of(z,1),of(z,7)),z)
    TZ[i]=list(s.values())
TZ={i:z for i,z in TZ.items() if i in C or i in('GUF','GLP','MTQ','REU','MYT','ATF')}
TZ['CHN']=TZ['CHN'][:1];TZ['UKR']=TZ['UKR'][:1]
print('sans fuseau',[i for i in C if i not in TZ])
P={'ind':IND,'bor':{i:b for i,b in BOR.items()},'cote':COT,'rel':REL,'dro':DRO,'vis':VIS,'tz':TZ}
b=gzip.compress(json.dumps(P,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0);open(OUT+'g-pays.dat','wb').write(b)
n1=len(IND)+sum(map(len,BOR.values()))+len(COT)+sum(len(r[1]) for r in REL.values())+len(DRO)+len(I3)*(len(I3)-1)+sum(map(len,TZ.values()))
# --- football
R=[r for r in rd('international_results/results.csv') if r['home_score'] not in('','NA')];SH={(r['date'],r['home_team'],r['away_team']):r['winner'] for r in rd('international_results/shootouts.csv')}
EN2=dict(EN);EN2.update({'United States':'USA','Republic of Ireland':'IRL','DR Congo':'COD','Czech Republic':'CZE','Tahiti':'PYF','Macau':'MAC','Kosovo':'XKX','São Tomé and Príncipe':'STP','Saint Martin':'MAF','Turkey':'TUR','England':'ENG','Scotland':'SCO','Wales':'WAL','Northern Ireland':'NIR','Vietnam':'VNM','Wallis and Futuna':'WLF','Yugoslavia':'YUG','Czechoslovakia':'TCH','German DR':'DDR'})
id2=lambda n:EN2.get(n);rg=lambda i:{'ENG':C['GBR']['r'],'SCO':C['GBR']['r'],'WAL':C['GBR']['r'],'NIR':C['GBR']['r'],'YUG':'europe','TCH':'europe','DDR':'europe'}.get(i) or (C[i]['r'] if i in C else None)
A={};dec=co.defaultdict(lambda:[0,0]);AN=co.Counter();AE=co.defaultdict(set);WC={}
for r in R:
    h,a=id2(r['home_team']),id2(r['away_team']);y=int(r['date'][:4]);hs,as_=int(r['home_score']),int(r['away_score'])
    if h and a:
        AN[y]+=1;AE[y]|={h,a};d=y//10*10
        if rg(h) and rg(a):dec[d][0]+=1;dec[d][1]+=rg(h)!=rg(a)
    for me,ad,p,c in((h,a,hs,as_),(a,h,as_,hs)):
        if not me:continue
        e=A.setdefault(me,{'r':[0,0,0],'b':[0,0],'o':{},'w':None,'cm':set(),'p':y,'c':0});e['r'][0 if p>c else 1 if p==c else 2]+=1;e['b'][0]+=p;e['b'][1]+=c
        if ad:
            q=e['o'].setdefault(ad,[0,0,0]);q[0 if p>c else 1 if p==c else 2]+=1
            if p>c and (not e['w'] or (p-c,p)>(e['w'][2]-e['w'][3],e['w'][2])):e['w']=[r['date'],ad,p,c]
        if r['tournament']=='FIFA World Cup':e['cm'].add(y)
    if r['tournament']=='FIFA World Cup':
        w=WC.setdefault(y,{'h':co.Counter(),'t':set(),'m':0,'g':0,'f':None});w['h'][r['country']]+=1;w['t']|={h,a};w['m']+=1;w['g']+=hs+as_
        assert h and a,r
        k=(r['date'],r['home_team'],r['away_team'])
        if y!=1950 or {h,a}=={'URY','BRA'}:
            g=h if hs>as_ else a if as_>hs else id2(SH[k]) if k in SH else None;w['f']=[h,hs,a,as_,g,1 if k in SH else 0]
CM=[[y,[id2(n) for n,_ in w['h'].most_common()],len(w['t']),w['m'],w['g'],w['f']] for y,w in sorted(WC.items())];TI=co.Counter(c[5][4] for c in CM)
for e in A.values():e['o']=sorted(([k]+v for k,v in e['o'].items()),key=lambda q:-sum(q[1:]))[:15];e['cm']=sorted(e['cm'])
A={i:[e['r'],e['b'],e['o'],e['w'],e['cm'],e['p']] for i,e in A.items() if sum(e['r'])>=10}
FO={'a':A,'cm':CM,'an':[[y,AN[y],len(AE[y])] for y in sorted(AN)],'d':[[d,*v] for d,v in sorted(dec.items())],'f':max(r['date'] for r in R)}
b2=gzip.compress(json.dumps(FO,separators=(',',':')).encode(),9,mtime=0);open(OUT+'g-foot.dat','wb').write(b2)
n2=sum(5+len(a[2])*3+len(a[4]) for a in A.values())+len(CM)*6+len(FO['an'])*2
# --- indicateurs
su=lambda i,k:sum(c in k for c in VIS['m'][ix[i]]);ou=lambda i:sum(VIS['m'][j][ix[i]] in '123' for j in range(len(I3)))
med={};rail={}
for i,L in X.items():
    s=t(L[0][1],'People and Society','Median age','total') or '';m=re.match(r'([\d.]+) years \((\d{4})',s)
    if m and i!='PSE':med[i]={int(m[2]):float(m[1])}
on=lambda k:{i:{2026:r[1][k]} for i,r in REL.items() if k in r[1]}
LI=[('p:visa','Pays accessibles sans demander de visa avant','',{i:{2025:su(i,'123')} for i in I3}),('p:ouvert','Passeports acceptés sans visa demandé avant','',{i:{2025:ou(i)} for i in I3}),('p:voisins','Pays voisins (frontière terrestre)','',{i:{2026:len(b)} for i,b in BOR.items()}),('p:front','Longueur des frontières terrestres','km',{i:{2026:round(sum(a[1] for a in b))} for i,b in BOR.items()}),('p:cotes','Longueur des côtes','km',{i:{2026:v} for i,v in COT.items()}),('p:age','Âge médian','ans',med),('p:chret','Chrétiens (dernier chiffre connu)','%',on('c')),('p:musul','Musulmans (dernier chiffre connu)','%',on('m')),('p:hind','Hindous (dernier chiffre connu)','%',on('h')),('p:boud','Bouddhistes (dernier chiffre connu)','%',on('b')),('p:sans','Sans religion (dernier chiffre connu)','%',on('n')),('p:foot','Matchs de l\'équipe nationale de football depuis 1872','',{i:{2026:sum(a[0])} for i,a in A.items() if i in C}),('p:footv','Matchs de football gagnés','%',{i:{2026:round(a[0][0]/sum(a[0])*100,1)} for i,a in A.items() if i in C and sum(a[0])>=50})]
th=[];dat={};ni=0
for c,nom,u,H in LI:
    nb=sum(map(len,H.values()));ni+=nb;th.append([c,nom,u,nb,len(H),min(min(d) for d in H.values()),max(max(d) for d in H.values())]);dat[c]={i:[min(d)]+[d.get(y) for y in range(min(d),max(d)+1)] for i,d in H.items()}
b3=gzip.compress(json.dumps(dat,separators=(',',':')).replace('null','').encode(),9,mtime=0);open(OUT+'i22.dat','wb').write(b3)
p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));J['th']=J['th'][:22]+[['Frontières, visas, religions, football',th]];o1,oi=J['d'].get('v26',0),J['d'].get('i22',0);J['d'].update({'v26':n1+n2,'i22':ni});J['d']['ind']+=ni-oi;J['n']+=n1+n2+ni-o1-oi
J['f']=[f for f in J['f'] if f[0] not in('g-pays.dat','g-foot.dat','i22.dat')]+[['g-pays.dat',len(b)],['g-foot.dat',len(b2)],['i22.dat',len(b3)]];open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n')
print(n1,n2,ni,J['n'],len(b),len(b2),len(b3));json.dump([P,FO,rk],open('/tmp/p26.json','w'))
