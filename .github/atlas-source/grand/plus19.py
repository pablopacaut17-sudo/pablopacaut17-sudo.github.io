# Version 19 : gaz de l'UE, vetos, sanctions américaines, satellites, migrants disparus (grille), terres -> g-liens.dat
import csv,gzip,json,re,os,collections as co,datetime,sys
D='../../raw/ds/';OUT='../../app/chiffres2/';csv.field_size_limit(10**9)
C=json.load(open('../pays.json'))['C'];rd=lambda f,**k:list(csv.DictReader(open(D+f,encoding='utf-8-sig'),**k))
en={}
for r in csv.DictReader(open('../../raw/country-codes.csv')):
    for k in('official_name_en','CLDR display name','UNTERM English Short'):
        if r.get(k):en[r[k]]=r['ISO3166-1-Alpha-3']
en.update({'Russia':'RUS','Russian Federation':'RUS','Türkiye':'TUR','Turkey':'TUR','Czechia':'CZE','Czech Republic':'CZE','Iran':'IRN','Iran, Islamic Rep.':'IRN','Hong Kong':'HKG','China, Hong Kong Special Administrative Region':'HKG','Congo, Dem. Rep.':'COD','Democratic Republic of the Congo':'COD','Congo, Rep.':'COG','Congo':'COG','Egypt, Arab Rep.':'EGY',"Côte d'Ivoire":'CIV','Gambia, The':'GMB','Gambia':'GMB',"Korea, Dem. People's Rep.":'PRK','North Korea':'PRK','South Korea':'KOR','Republic of Korea':'KOR','Kyrgyz Republic':'KGZ','Lao PDR':'LAO','Laos':'LAO','Cape Verde':'CPV','Swaziland':'SWZ','Syrian Arab Republic':'SYR','Syria':'SYR','São Tomé and Principe':'STP','Sao Tome and Principe':'STP','Venezuela, RB':'VEN','Venezuela':'VEN','Vietnam':'VNM','Tanzania':'TZA','Bolivia':'BOL','Taiwan':'TWN','United States':'USA','United States of America':'USA','United Kingdom':'GBR','Moldova':'MDA','Netherlands':'NLD','Réunion':'REU','Myanmar':'MMR','North Macedonia':'MKD','Brunei Darussalam':'BRN','British Virgin Islands':'VGB','St Kitts and Nevis':'KNA','St Vincent and the Grenadines':'VCT','Curacao':'CUW'})
miss=co.Counter()
def iso(n,q):
    i=en.get(n)
    if not i:miss[q+':'+n]+=1
    return i
O={};N={}
# gaz
AN=list(range(1990,2025));g={};G={};tot={}
for r in rd('eu-gas-imports/data/eu-imports-by-origin.csv'):
    k='XX' if r['partner']=='Not specified' else 'YY' if r['partner'].startswith('Other ') else iso(r['partner'],'gaz')
    a=g.setdefault(k,[0]*35);a[int(r['year'])-1990]+=float(r['imports_mcm'])
for r in rd('eu-gas-imports/data/member-state-imports.csv'):
    i=iso(r['importer'],'gaz');p=r['partner'];k='T' if p=='Total' else 'XX' if p=='Not specified' else 'YY' if p.startswith('Other ') else iso(p,'gaz')
    a=G.setdefault(i,{}).setdefault(k,[0]*35);a[int(r['year'])-1990]+=float(r['imports_mcm'])
rr=lambda a:[round(x) for x in a]
O['gaz']={'u':{k:rr(v) for k,v in g.items()},'p':{i:{k:rr(v) for k,v in o.items() if sum(v)>.5} for i,o in G.items()}};N['gaz']=499+4046
# vetos
M={'Russia/USSR':'RUS','United States':'USA','United Kingdom':'GBR','China':'CHN','France':'FRA'}
TP={'1990 Letter from Nicaragua (Panama)':'Panama','Occupied Arab territories':'Territoires arabes occupés','Cyprus':'Chypre','Bosnia and Herzegovina':'Bosnie-Herzégovine','Appointment of Secretary-General':'Nomination du secrétaire général','Central America':'Amérique centrale (Guatemala)','FYR Macedonia':'Macédoine du Nord','Middle East, including Palestinian question':'Proche-Orient et question palestinienne','Myanmar':'Birmanie (Myanmar)','Peace and security in Africa (Zimbabwe)':'Zimbabwe','Georgia':'Géorgie','Middle East (Syria)':'Syrie','2014 Letter from Ukraine (Ukraine)':'Ukraine','Middle East (Yemen)':'Yémen','Venezuela':'Venezuela','Threats to international peace and security caused by terrorist acts':'Terrorisme','Maintenance of international peace and security':'Maintien de la paix et de la sécurité','Non-proliferation/DPRK':'Corée du Nord, armes nucléaires','Ukraine':'Ukraine','Mali':'Mali','Admission of new Members':'Admission de nouveaux membres','Non-proliferation':'Non-prolifération','Sudan and South Sudan':'Soudan et Soudan du Sud','Middle East (Strait of Hormuz)':'Détroit d\'Ormuz','Western Sahara':'Sahara occidental'}
TP['Central America']='Amérique centrale'
vy={}
for r in rd('un-security-council-vetoes/data/vetoes-by-year.csv'):
    if int(r['vetoes']):vy.setdefault(M[r['member']],[]).append([int(r['year']),int(r['vetoes'])])
vl=[]
for r in rd('un-security-council-vetoes/data/vetoes.csv'):
    if r['date']<'1990':continue
    vl.append([r['date'],[M[x] for x in r['members'].split('; ')],TP[r['topic']],*[int(r[k]) if r[k] else None for k in('votes_for','votes_against','abstentions')],r['draft_symbol'],r['draft_url']])
O['veto']={'y':vy,'l':vl};N['veto']=sum(len(v) for v in vy.values())+len(vl)*4
# sanctions
RS={'Russia':'Russie','Iran':'Iran','Terrorism':'Terrorisme','Drugs':'Drogue','Banned weapons':'Armes interdites','Abuse, corruption':'Abus et corruption','North Korea':'Corée du Nord','Organised crime':'Crime organisé','Venezuela':'Venezuela','Cyberattacks':'Cyberattaques','Belarus':'Biélorussie','Cuba':'Cuba','Balkans':'Balkans','Syria under Assad':'Syrie sous Assad','Myanmar':'Birmanie (Myanmar)','Iraq':'Irak','Election interference':'Ingérence électorale','DR Congo':'RD Congo','Nicaragua':'Nicaragua','Libya':'Libye','Sudan':'Soudan','Central African Republic':'République centrafricaine','Somalia':'Somalie','South Sudan':'Soudan du Sud','Hostages':'Prises d\'otages','International Criminal Court':'Cour pénale internationale','Lebanon':'Liban','Yemen':'Yémen','Mali':'Mali'}
h=rd('us-sanctions-list/data/history.csv')[-1];S=rd('us-sanctions-list/data/ships.csv');fl=co.Counter();ft=co.Counter();yb=co.Counter()
for r in S:
    k='XX' if r['flag'] in('','Unknown') else iso(r['flag'],'pavillon') or 'XX';fl[k]+=1
    if r['is_tanker']=='yes':
        ft[k]+=1
        if r['year_built']:yb[int(r['year_built'])//5*5]+=1
O['sanc']={'h':[h['date']]+[int(h[k]) for k in('entries','people','organisations','ships','tankers','aircraft')],'r':[[RS[r['sanctioned_over']]]+[int(r[k]) for k in('entries','people','organisations','ships','aircraft')] for r in rd('us-sanctions-list/data/reasons.csv')],'f':{k:[v,ft[k]] for k,v in fl.items()},'a':sorted(yb.items())}
assert sum(fl.values())==int(h['ships']) and sum(ft.values())==int(h['tankers']);N['sanc']=6+29*5+len(fl)*2+len(yb)
# satellites
GR={'European Union':'Union européenne','European Space Agency':'Agence spatiale européenne','Eumetsat (several countries)':'Eumetsat (plusieurs pays)','Arabsat (several countries)':'Arabsat (plusieurs pays)','Inmarsat (several countries)':'Inmarsat (plusieurs pays)','Rascom (several countries)':'Rascom (plusieurs pays)'}
US={'Communications':'Communications','Taking pictures':'Photos de la Terre','Testing technology':'Essais techniques','Radar images':'Images radar','Navigation':'Navigation (GPS et autres)','Listening in':'Écoute de signaux','Weather':'Météo','Science':'Science','Earth science':'Étude de la Terre','Astronomy':'Astronomie','Missile warning':'Alerte antimissile','Deep space':'Espace lointain','Human spaceflight':'Vols habités'}
q=[r for r in rd('working-satellites/data/satellites.csv') if r['status']!='zombie'];us=co.Counter(US.get(r['purpose'].replace(' (uncertain)',''),'Autres') for r in q);ly=co.Counter(int(r['launch_year']) for r in q)
cy=[[iso(r['owner_country'],'sat') if r['owner_country'] not in GR else GR[r['owner_country']],int(r['satellites'])] for r in rd('working-satellites/data/countries.csv')]
ow=[[r['owner'],iso(r['owner_country'],'sat') or '',int(r['satellites'])] for r in rd('working-satellites/data/owners.csv') if r['owner_country'] not in GR][:30]
sh=rd('working-satellites/data/history.csv')[-1];O['sat']={'d':sh['date'],'t':int(sh['working']),'c':cy,'o':ow,'u':us.most_common(),'y':sorted(ly.items())};print('satellites',len(q),sh)
N['sat']=len(cy)+len(ow)+len(us)+len(ly)
# migrants disparus : total par case de 1 degré, et par voie et par an
gd={};nc=0
for r in rd('missing-migrants/data/incidents.csv'):
    n=int(r['dead_and_missing'] or 0)
    if r['latitude'] and n:
        k=(round(float(r['longitude'])),round(float(r['latitude'])));a=gd.setdefault(k,[0,0]);a[0]+=n;a[1]+=1
    elif n:nc+=n
RT={'Central Mediterranean':'Méditerranée centrale','No route recorded':'Voie non précisée','Western Africa / Atlantic route to the Canary Islands':'Atlantique, vers les Canaries','Sahara Desert crossing':'Sahara','US-Mexico border crossing':'Frontière Mexique - États-Unis','Afghanistan to Iran':'Afghanistan vers Iran','Western Mediterranean':'Méditerranée occidentale','Eastern Route to/from EHOA':'Corne de l\'Afrique vers la péninsule Arabique','Bay of Bengal/Andaman Sea':'Golfe du Bengale et mer d\'Andaman','Eastern Mediterranean':'Méditerranée orientale','Caribbean to US':'Caraïbes vers États-Unis','Naf River crossing':'Fleuve Naf (Birmanie - Bangladesh)','Darien':'Jungle du Darién (Colombie - Panama)','Route to Southern Africa':'Vers l\'Afrique australe','Dominican Republic to Puerto Rico':'République dominicaine vers Porto Rico','Western Balkans':'Balkans occidentaux','Sea crossings to Mayotte':'Mer vers Mayotte','Iran to Türkiye':'Iran vers Turquie','Mainland Europe to the UK':'Manche et mer du Nord, vers le Royaume-Uni','Türkiye-Europe land route':'Turquie vers Europe, par la terre','Syria to Türkiye':'Syrie vers Turquie','Venezuela to Caribbean':'Venezuela vers Caraïbes','Belarus-EU border':'Biélorussie vers Union européenne','Ukraine to Europe':'Ukraine vers Europe','Northern Route from EHOA':'Corne de l\'Afrique vers le nord','Horn of Africa Route':'Dans la Corne de l\'Afrique','Haiti to Dominican Republic':'Haïti vers République dominicaine','Caribbean to Central America':'Caraïbes vers Amérique centrale','Italy to France':'Italie vers France','DRC to Uganda':'RD Congo vers Ouganda'}
CZ={'Accidental death':'Mort accidentelle','Drowning':'Noyade','Harsh environmental conditions / lack of adequate shelter, food, water':'Froid, chaleur, faim ou soif','Mixed or unknown':'Cause mêlée ou inconnue','Sickness / lack of access to adequate healthcare':'Maladie, manque de soins','Vehicle accident / death linked to hazardous transport':'Accident de véhicule ou transport dangereux','Violence':'Violence'}
ro={};ca=co.Counter()
for r in rd('missing-migrants/data/yearly-by-route.csv'):ro.setdefault(RT[r['route']],[0]*13)[int(r['year'])-2014]=int(r['dead_and_missing'])
for r in rd('missing-migrants/data/yearly-by-cause.csv'):ca[CZ[r['cause']]]+=int(r['dead_and_missing'])
yt=[int(r['dead_and_missing']) for r in rd('missing-migrants/data/yearly-totals.csv')]
assert sum(yt)==sum(map(sum,ro.values()))==sum(ca.values()),(sum(yt),sum(map(sum,ro.values())),sum(ca.values()))
print('disparus',sum(yt),'sur la carte',sum(a[0] for a in gd.values()),'sans lieu',nc)
import subprocess
K=list(gd);XY=json.loads(subprocess.run(['node','--input-type=module','-e',"import{geoNaturalEarth1}from'd3-geo';import fs from'fs';const t=fs.readFileSync('../../app/reseau.js','utf8'),R=JSON.parse(t.slice(t.indexOf('=')+1).trim().replace(/;$/,''));const p=geoNaturalEarth1().rotate([-11,0]).scale(R.k).translate(R.t);console.log(JSON.stringify(JSON.parse(fs.readFileSync(0,'utf8')).map(a=>p(a).map(v=>+v.toFixed(1)))))"],input=json.dumps(K),capture_output=True,text=True,check=True).stdout)
O['dis']={'t':yt,'r':ro,'c':ca.most_common(),'g':[[*XY[j],*gd[k]] for j,k in enumerate(K)]};N['dis']=13+len(ro)*13+7+len(gd)*2
# terres
IT={'Food crops':'n','Fodder':'n','Livestock':'e','Non-food agricultural commodities':'a','Agriculture unspecified':'a','Biomass for biofuels':'b','Biomass for energy generation (agriculture)':'b','Biomass for energy generation (forestry)':'b','Forest logging / management for wood and fiber':'f','Timber plantation for wood and fiber':'f','Forestry unspecified':'f','Wind farm':'r','Solar park':'r','Renewable energy unspecified':'r','For carbon sequestration/REDD':'c','Conservation':'c','Tourism':'t','Industry':'i','Mining':'i','Land speculation':'s','Other':'z'}
T=[];ab=0
for r in rd('land-matrix/temp/deals.csv',delimiter=';'):
    assert r['Deal scope']=='transnational' and r['Current negotiation status'].startswith('Concluded')
    if r['Current implementation status']=='Project abandoned':ab+=1;continue
    ha=float(r['Current size under contract'] or 0)
    if ha<=0:continue
    t=iso(r['Target country'],'terre');I=[];W=[]
    for z in r['Top parent companies'].split('|'):
        p=z.split('#')
        if len(p)<3:continue
        i=iso(p[-1],'terre') if p[-1] else None
        W.append([p[0],i or ''])
        if i and i!=t and i not in I:I.append(i)
    L=r['Intention of investment'].split('|');u=[]
    for z in L:
        p=z.split('#')
        if len(L)==1 or 'current' in p:u+=[IT[x.strip()] for x in p[-1].split(',') if x.strip()]
    ys=[int(x[:4]) for z in r['Negotiation status'].split('|') if 'Concluded' in z for x in[z] if re.match(r'\d{4}',x)]
    T.append([int(r['Deal ID']),t,I,round(ha),min(ys) if ys else None,''.join(dict.fromkeys(u)),{'In operation (production)':1,'Startup phase (no production)':2,'Project not started':3,'On hold':4}.get(r['Current implementation status'],0),W[:4]])
O['ter']=T;N['ter']=len(T)*4;print('terres',len(T),sum(t[3] for t in T)/1e6,'Mha ; abandonnés',ab,'sans pays',sum(1 for t in T if not t[2]))
print('noms inconnus',miss);bad=[i for i in {t[1] for t in T}|{i for t in T for i in t[2]}|set(fl)|set(g) if i not in C];print('hors atlas',bad)
b=gzip.compress(json.dumps(O,ensure_ascii=False,separators=(',',':')).encode(),9,mtime=0);open(OUT+'g-liens.dat','wb').write(b)
p='../../app/grand.js';s=open(p).read();G=json.loads(s[s.index('=')+1:].strip().rstrip(';'));old=G['d'].get('v19',0);G['d']['v19']=sum(N.values());G['n']+=G['d']['v19']-old
G['f']=[f for f in G['f'] if f[0]!='g-liens.dat']+[['g-liens.dat',len(b)]];open(p,'w').write('window.GD='+json.dumps(G,ensure_ascii=False,separators=(',',':'))+';\n');print(N,G['n'],len(b))
