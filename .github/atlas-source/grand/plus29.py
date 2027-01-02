# Version 29 : niveau de vie et puissance -> g-niveau.dat (dernier chiffre connu depuis 2012 pour une centaine d'indicateurs, pauvreté par région, têtes nucléaires depuis 1945)
import csv,gzip,json,re,collections as co
D='../../raw/ds/';OUT='../../app/chiffres2/';C=json.load(open('../pays.json'))['C'];p='../../app/grand.js';s=open(p).read();J=json.loads(s[s.index('=')+1:].strip().rstrip(';'));TH={c[0]:k for k,t in enumerate(J['th']) for c in t[1]}
K='''ny_gdp_mktp_cd ny_gdp_mktp_pp_cd ny_gdp_pcap_cd ny_gdp_pcap_pp_cd ny_gdp_mktp_kd_zg ny_gnp_pcap_cd fp_cpi_totl_zg sl_uem_totl_zs d:general
si_pov_dday si_pov_lmic si_pov_umic si_pov_nahc si_pov_mpwb si_pov_gini si_dst_10th_10 si_dst_05th_20 si_dst_frst_20 si_dst_02nd_20 si_dst_03rd_20 si_dst_04th_20 si_dst_frst_10
sn_itk_defc_zs en_pop_slum_ur_zs eg_elc_accs_zs sh_h2o_basw_zs sh_sta_bass_zs sh_sta_odfc_zs
h:hdi h:ihdi h:gdi h:gii h:phdi h:mean_years_schooling h:expected_years_schooling h:gni_per_capita q:bonheur
sp_dyn_le00_in sh_dyn_mort sh_sta_mmrt sh_med_phys_zs sh_med_numw_p3 sh_med_beds_zs sh_xpd_chex_pc_cd sh_xpd_chex_gd_zs sh_xpd_oopc_ch_zs sh_uhc_sci sh_imm_meas sh_sta_diab_zs w:obesity sh_prv_smok sh_sta_stnt_me_zs sh_tbs_incd sh_mlr_incd_p3 sh_dyn_aids_zs
se_adt_litr_zs se_adt_litr_fe_zs se_prm_cmpt_zs se_sec_cmpt_lo_zs se_sec_uner_lo_zs se_ter_enrr se_xpd_totl_gd_zs se_lpv_prim hd_hcip_ovrl_to gb_xpd_rsdv_gd_zs sp_pop_scie_rd_p6
gov_wgi_va_sc gov_wgi_cc_sc gov_wgi_rl_sc gov_wgi_ge_sc gov_wgi_pv_sc sg_gen_parl_zs vc_ihr_psrc_p5
ms_mil_xpnd_cd ms_mil_xpnd_gd_zs ms_mil_xpnd_zs ms_mil_totl_p1 ms_mil_xprt_kd ms_mil_mprt_kd vc_btl_deth n:tetes k:casques x:fusees q:sat u:v_manufacturing
o:touristes o:apd o:apdpct sm_pop_totl bx_gsr_royl_cd ip_jrn_artc_sc p:visa p:ouvert sp_pop_totl it_net_user_zs'''.split()
dec=lambda k:json.loads(re.sub(r'(?<=[\[,])(?=[,\]])','null',gzip.open(OUT+f'i{k}.dat').read().decode()))
T={};I={};n=0
miss=[k for k in K if k not in TH];print('absents',miss)
for k in K:
    if k in miss:continue
    if TH[k] not in T:T[TH[k]]=dec(TH[k])
    S=T[TH[k]][k];o={}
    for i,a in S.items():
        if i not in C and i!='WLD':continue
        for j in range(len(a)-1,0,-1):
            if a[j] is not None:
                y=a[0]+j-1
                if y>=2012:
                    z=j-10;o[i]=[a[j],y]+([a[z]] if z>0 and a[z] is not None else [])
                break
    I[k]=o;n+=sum(len(v)//2+ (len(v)>2) for v in o.values())
# pauvreté par région
R=co.defaultdict(dict);est={}
for r in csv.DictReader(open(D+'extreme-poverty/data/aggregates.csv')):
    if r['region_type'] not in('world','region'):continue
    L={'3':0,'3.0':0,'4.2':1,'8.3':2}.get(r['poverty_line'])
    if L is None or r['estimate_type']=='projection':continue
    R[r['region_code']].setdefault(int(r['year']),[None]*6)[L*2:L*2+2]=[round(float(r['headcount_ratio'])*100,1),round(float(r['pop_in_poverty'])/1e6,1)]
    est[int(r['year'])]=r['estimate_type']
PR={k:[[y]+v for y,v in sorted(d.items())] for k,d in R.items()};print({k:(v[0],v[-1],len(v)) for k,v in PR.items()},[y for y in est if est[y]!='actual'])
# têtes nucléaires
NU=co.defaultdict(list)
for r in csv.DictReader(open(D+'nuclear-warheads/data/stockpiles-by-country.csv')):NU[r['iso3']].append([int(r['year']),int(float(r['warheads']))]) if r['warheads'] else None
NW=[[int(r['year']),int(float(r['total_inventory']))] for r in csv.DictReader(open(D+'nuclear-warheads/data/world-total.csv'))]
# prix Nobel : personnes, selon le pays de naissance (frontières actuelles)
EN={r[k]:r['ISO3166-1-Alpha-3'] for r in csv.DictReader(open('../../raw/country-codes.csv')) for k in('official_name_en','CLDR display name') if r.get(k)}
EN.update({'United States':'USA','USA':'USA','the Netherlands':'NLD','Czech Republic':'CZE','Russia':'RUS','Turkey':'TUR','Scotland':'GBR','Northern Ireland':'GBR','Wales':'GBR','United Kingdom':'GBR','East Timor':'TLS','Faroe Islands (Denmark)':'FRO','Guadeloupe, France':'FRA','Trinidad and Tobago':'TTO','Bosnia and Herzegovina':'BIH','Saint Lucia':'LCA','Myanmar':'MMR','North Macedonia':'MKD','Taiwan':'TWN','Vietnam':'VNM','South Korea':'KOR','Iran':'IRN','Venezuela':'VEN','Democratic Republic of the Congo':'COD','Tanzania':'TZA'})
NB=co.Counter();nz=0
for r in csv.DictReader(open(D+'nobel-prizes/data/nobel-laureates.csv')):
    if r['type']!='person':continue
    i=EN.get(r['birth_country_now'])
    if i:NB[i]+=1
    else:nz+=1;print('Nobel sans pays',r['name'],r['birth_country_now'])
print(sum(NB.values()),nz,NB.most_common(12));n+=len(NB)
O={'i':I,'pr':PR,'nu':NU,'nw':NW,'nb':NB,'nbt':[sum(NB.values())+nz,nz]};n+=sum(len(v)*6 for v in PR.values())+sum(map(len,NU.values()))+len(NW)
b=gzip.compress(json.dumps(O,separators=(',',':')).encode(),9,mtime=0);open(OUT+'g-niveau.dat','wb').write(b)
add=sum(len(v)*6 for v in PR.values())+sum(map(len,NU.values()))+len(NW)+len(NB);old=J['d'].get('v29',0);J['d']['v29']=add;J['n']+=add-old
J['f']=[f for f in J['f'] if f[0]!='g-niveau.dat']+[['g-niveau.dat',len(b)]];open(p,'w').write('window.GD='+json.dumps(J,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(I),n,add,J['n'],len(b),list(NU));print('FRA',{k:v.get('FRA') for k,v in I.items()});print('WLD',{k:v['WLD'] for k,v in I.items() if 'WLD' in v})
