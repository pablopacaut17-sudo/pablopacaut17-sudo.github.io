import csv,duckdb,collections,openpyxl,warnings,json;warnings.filterwarnings('ignore')
D='/home/claude/atlas/raw/ds/';M='/home/claude/atlas/raw/mig/'
g={}
for r in csv.DictReader(open(D+'gdp-by-industry/data/gdp-by-industry.csv')):
    if r['activity']=='manufacturing' and r['value_usd']:g[r['area'],int(r['year'])]=float(r['value_usd'])
ch=[a for a in {k[0] for k in g} if 'China' in a or a=='World'];print(ch);print([(y,round(g[c,y]/g['World',y]*100,1)) for c in ch if c!='World' for y in(2000,2004,2005,2024) if (c,y) in g])
B='/home/claude/atlas/raw/big/GeorgiyKvatsbaya_mirror-flows/web/public/data/cross/*.parquet'
duckdb.sql(f"create table f as select regexp_extract(filename,'([A-Z]+).parquet',1) a,partner b,year y,exports v from read_parquet('{B}',filename=true) where hs2 is null and partner is not null")
ue="AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE".split();l=str(tuple(ue))
print('USA',duckdb.sql("select y,sum(v) filter(a='CHN')/sum(v)*100,sum(v) filter(a='MEX')/sum(v)*100,sum(v) filter(a='VNM')/sum(v)*100 from f where b='USA' and y in(2017,2024) group by y order by y").fetchall())
print('RUS-UE',duckdb.sql(f"select y,sum(v) from f where a='RUS' and b in {l} and y in(2021,2024) group by y order by y").fetchall())
print('FRA',duckdb.sql("select y,sum(v) filter(a='FRA')/sum(v)*100 from f where y in(2000,2024) group by y order by y").fetchall())
C=json.load(open('/home/claude/atlas/src/pays.json'))['C']
ws=openpyxl.load_workbook(M+'commodity-common-factor-prices/data/raw/CMO-Historical-Data-Monthly.xlsx',data_only=True)['Monthly Prices'];R=list(ws.iter_rows(values_only=True));h=next(r for r in R if r[1]=='Crude oil, average')
for n in('Natural gas, Europe','Crude oil, average','Cocoa','Iron ore, cfr spot','Coffee, Arabica'):
    j=[str(x or '').replace('*','').strip() for x in h].index(n);a=[r[j] for r in R if r[0] and str(r[0]).startswith('2019M')];z=[r[j] for r in R if r[0]=='2026M11'][0];print(n,round((z/(sum(a)/12)-1)*100))
