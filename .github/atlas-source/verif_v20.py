# Recalcule à part des réponses de la version 20, depuis les fichiers d'origine quand ils sont là
import csv,glob
B='../raw/ds/';R=list(csv.DictReader(open(B+'historical-adoption-of-technology/data/historical-adoption-of-technology.csv')))
def s(n,c,m=1):
    return {int(r['year']):float(r[c])*m/(float(r['xlpopulation'])*1e3)*100 for r in R if r['country_name']==n and r[c].strip() and r['xlpopulation'].strip()}
for c in('telephone','vehicle_car','tv','cellphone'):
    u=s('United States',c);f=s('France',c);g=lambda q,z:next((y for y in sorted(q) if q[y]>=z),None);print(c,'USA 10:',g(u,10),'40:',g(u,40),'France 10:',g(f,10))
f=s('France','vehicle_car');print('France 1958',f.get(1957),f.get(1958))
O=[r for r in csv.DictReader(open(B+'oda-by-donor/data/oda-by-donor.csv')) if r['donor_code'] in('USA','FRA','DEU') and r['year'] in('2024','2025')];print([(r['donor'],r['year'],r['oda_usd_m'],r['oda_pct_gni']) for r in O])
