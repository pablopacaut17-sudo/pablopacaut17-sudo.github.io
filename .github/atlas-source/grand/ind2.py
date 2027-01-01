# Ajoute des indicateurs à ind_fr.txt -> ind_tout.txt
L={};cur=None;have=set()
for l in open('ind_fr.txt'):
    l=l.rstrip('\n')
    if not l:continue
    if l[0]=='#':cur=l[2:];L[cur]=[];continue
    L[cur].append(l);have.add(l.split('|')[0])
# aviation civile : seulement les trois grands indicateurs déjà présents dans Transports
def A(t,x):
    for l in x.strip().split('\n'):
        if l.split('|')[0] not in have:L.setdefault(t,[]).append(l);have.add(l.split('|')[0])
A('Commerce','''bx_gsr_mrch_cd|Ventes de biens (balance des paiements)|$
bm_gsr_mrch_cd|Achats de biens (balance des paiements)|$
bn_gsr_mrch_cd|Solde des biens|$
bn_gsr_gnfs_cd|Solde des biens et services|$
bx_gsr_gnfs_cd|Ventes de biens et services (balance des paiements)|$
bm_gsr_gnfs_cd|Achats de biens et services (balance des paiements)|$
bx_gsr_ccis_zs|Part de l'informatique et des télécoms dans les services vendus|%
bx_gsr_cmcp_zs|Part des services numériques et autres dans les services vendus|%
bm_gsr_tran_zs|Part du transport dans les services achetés|%
bm_gsr_trvl_zs|Part des voyages dans les services achetés|%
bm_gsr_insf_zs|Part de la finance et de l'assurance dans les services achetés|%
bm_gsr_cmcp_zs|Part des services numériques et autres dans les services achetés|%
ne_exp_gnfs_kd|Exportations sans l'effet des prix|$ de 2015
ne_imp_gnfs_kd|Importations sans l'effet des prix|$ de 2015
gc_tax_intt_rv_zs|Part des taxes sur le commerce dans les recettes de l'État|%
gc_tax_expt_zs|Part des taxes à l'exportation dans les impôts|%
tm_val_agri_zs_un|Part des matières agricoles brutes dans les importations|% des marchandises
tm_val_mmtl_zs_un|Part des minerais et métaux dans les importations|% des marchandises
tx_val_mrch_hi_zs|Part des ventes vers les pays riches|%
tm_val_mrch_hi_zs|Part des achats venant des pays riches|%
tx_val_mrch_r1_zs|Ventes vers les pays en développement d'Asie de l'Est et du Pacifique|%
tx_val_mrch_r2_zs|Ventes vers les pays en développement d'Europe et d'Asie centrale|%
tx_val_mrch_r3_zs|Ventes vers les pays en développement d'Amérique latine|%
tx_val_mrch_r4_zs|Ventes vers les pays en développement du Moyen-Orient et d'Afrique du Nord|%
tx_val_mrch_r5_zs|Ventes vers l'Asie du Sud|%
tx_val_mrch_r6_zs|Ventes vers l'Afrique subsaharienne|%
tx_val_mrch_rs_zs|Ventes vers les pays en développement de la même région|%
tx_val_mrch_or_zs|Ventes vers les pays en développement d'autres régions|%
tx_val_mrch_al_zs|Ventes vers le monde arabe|%
tm_val_mrch_r1_zs|Achats venant des pays en développement d'Asie de l'Est et du Pacifique|%
tm_val_mrch_r2_zs|Achats venant des pays en développement d'Europe et d'Asie centrale|%
tm_val_mrch_r3_zs|Achats venant des pays en développement d'Amérique latine|%
tm_val_mrch_r4_zs|Achats venant des pays en développement du Moyen-Orient et d'Afrique du Nord|%
tm_val_mrch_r5_zs|Achats venant d'Asie du Sud|%
tm_val_mrch_r6_zs|Achats venant d'Afrique subsaharienne|%
tm_val_mrch_rs_zs|Achats venant des pays en développement de la même région|%
tm_val_mrch_or_zs|Achats venant des pays en développement d'autres régions|%
tm_val_mrch_al_zs|Achats venant du monde arabe|%
tx_qty_mrch_xd_wd|Volume des exportations|2015 = 100
tm_qty_mrch_xd_wd|Volume des importations|2015 = 100
tx_uvi_mrch_xd_wd|Prix des exportations|2015 = 100
tm_uvi_mrch_xd_wd|Prix des importations|2015 = 100
tx_val_servs_cd_wt|Exportations de services commerciaux|$
tx_val_serv_cd_wt|Exportations de services commerciaux|$
tm_val_serv_cd_wt|Importations de services commerciaux|$
tx_val_othr_zs_wt|Part des services numériques dans les services vendus|%
tx_val_tran_zs_wt|Part du transport dans les services commerciaux vendus|%
tx_val_trvl_zs_wt|Part des voyages dans les services commerciaux vendus|%
tx_val_insf_zs_wt|Part de la finance dans les services commerciaux vendus|%
tx_val_ictg_zs_un|Part des produits informatiques dans les exportations|% des marchandises
tm_val_ictg_zs_un|Part des produits informatiques dans les importations|% des marchandises
tm_tax_manf_wm_ar_zs|Droits de douane sur les produits manufacturés (pondérés)|%
tm_tax_manf_sm_ar_zs|Droits de douane sur les produits manufacturés (moyenne simple)|%
tm_tax_tcom_wm_ar_zs|Droits de douane sur les matières premières (pondérés)|%
tm_tax_tcom_sm_ar_zs|Droits de douane sur les matières premières (moyenne simple)|%
tm_tax_mrch_wm_fn_zs|Droits de douane sans accord commercial (pondérés)|%
tm_tax_mrch_sm_fn_zs|Droits de douane sans accord commercial (moyenne simple)|%
tm_tax_mrch_bc_zs|Produits dont le droit de douane est plafonné|%
tm_tax_mrch_br_zs|Droit de douane maximal promis à l'OMC|%
tm_tax_mrch_ip_zs|Produits très taxés (plus de 15 %)|%
ic_cus_durs_ex|Temps moyen de douane à l'exportation|jours
ic_cus_durs_im|Temps moyen de douane à l'importation|jours
lp_exp_durs_md|Délai pour exporter|jours
lp_imp_durs_md|Délai pour importer|jours''')
A('Économie','''ny_gdp_mktp_pp_kd|PIB en parité de pouvoir d'achat, sans l'effet des prix|$ PPA 2021
ny_gdp_pcap_pp_kd|PIB par habitant en parité de pouvoir d'achat, sans l'effet des prix|$ PPA 2021
ny_gnp_pcap_pp_cd|Revenu national par habitant en parité de pouvoir d'achat|$ PPA
ny_gnp_mktp_kd_zg|Croissance du revenu national|% par an
nv_ind_totl_cd|Valeur produite par l'industrie|$
nv_agr_totl_kd_zg|Croissance de l'agriculture|% par an
nv_ind_totl_kd_zg|Croissance de l'industrie|% par an
nv_ind_manf_kd_zg|Croissance des usines|% par an
nv_srv_totl_kd_zg|Croissance des services|% par an
nv_agr_empl_kd|Richesse produite par travailleur agricole|$ de 2015
nv_ind_empl_kd|Richesse produite par travailleur de l'industrie|$ de 2015
nv_srv_empl_kd|Richesse produite par travailleur des services|$ de 2015
nv_mnf_othr_zs_un|Part des autres produits dans l'industrie|%
ne_con_prvt_cd|Consommation des ménages, total|$
ne_con_prvt_kd_zg|Croissance de la consommation des ménages|% par an
ne_con_govt_cd|Dépenses de fonctionnement de l'État, total|$
ne_gdi_ftot_cd|Investissement, total|$
ne_gdi_ftot_kd_zg|Croissance de l'investissement|% par an
ne_gdi_fprv_zs|Investissement privé|% du PIB
ny_gds_totl_zs|Épargne intérieure|% du PIB
ny_gdp_defl_kd_zg|Hausse générale des prix (déflateur)|% par an
pa_nus_prvt_pli|Niveau des prix pour les ménages comparé au monde|indice
pa_nus_fcrf|Monnaie du pays pour 1 dollar|
pa_nus_ppp|Taux de conversion en parité de pouvoir d'achat|
fp_wpi_totl|Prix de gros|2010 = 100
ny_adj_nnty_pc_cd|Revenu par habitant corrigé de l'usure des ressources|$
ny_adj_dres_gn_zs|Ressources naturelles épuisées|% du revenu
ny_adj_dngy_gn_zs|Énergie épuisée|% du revenu
ny_adj_dmin_gn_zs|Minerais épuisés|% du revenu
ny_adj_dfor_gn_zs|Forêts épuisées|% du revenu
ny_adj_dco2_gn_zs|Dégâts du CO₂|% du revenu
ny_adj_dpem_gn_zs|Dégâts de la pollution de l'air|% du revenu
ny_adj_svng_gn_zs|Épargne corrigée des dégâts sur la nature|% du revenu
ic_frm_exs_zs|Entreprises qui exportent directement|%
ic_frm_fo_zs|Entreprises à capital étranger (10 % ou plus)|%
ic_frm_femm_zs|Entreprises dirigées par une femme|%
ic_frm_femo_zs|Entreprises avec des femmes propriétaires|%
ic_frm_brib_zs|Entreprises à qui on a demandé un pot-de-vin|%
ic_frm_cmpu_zs|Entreprises concurrencées par l'économie informelle|%
ic_elc_outg_zs|Entreprises qui subissent des coupures de courant|%
ic_frm_trng_zs|Entreprises qui forment leurs salariés|%
ic_frm_bnkl_zs|Entreprises avec un crédit bancaire|%''')
A('Argent et finance','''bn_klt_dinv_cd|Investissement direct, solde|$
bx_pef_totl_cd_wd|Achats d'actions du pays par des étrangers|$
bn_klt_ptxl_cd|Placements financiers, solde|$
bn_fin_totl_cd|Compte financier, solde|$
bn_gsr_fcty_cd|Revenus avec l'étranger, solde|$
bn_trf_curr_cd|Transferts avec l'étranger, solde|$
bx_gsr_fcty_cd|Revenus reçus de l'étranger|$
bm_gsr_fcty_cd|Revenus versés à l'étranger|$
bn_res_incl_cd|Variation des réserves|$
fi_res_xgld_cd|Réserves de change sans l'or|$
cm_mkt_trad_gd_zs|Actions échangées par rapport au PIB|% du PIB
cm_mkt_trnr|Rotation des actions|%
cm_mkt_indx_zg|Évolution de la bourse|% par an
fd_ast_prvt_gd_zs|Crédit des banques au secteur privé|% du PIB
fm_lbl_bmny_zg|Croissance de la masse monétaire|% par an
fr_inr_lndp|Écart entre taux des prêts et des dépôts|points
fb_bnk_capa_zs|Fonds propres des banques|%
fx_own_totl_zs|Adultes avec un compte|%
fx_own_totl_fe_zs|Femmes avec un compte|%
fx_own_totl_ma_zs|Hommes avec un compte|%
fx_own_totl_40_zs|Adultes pauvres avec un compte|%
fx_own_totl_yg_zs|Jeunes adultes avec un compte|%
si_rmt_cost_ib_zs|Coût pour envoyer de l'argent vers ce pays|%
si_rmt_cost_ob_zs|Coût pour envoyer de l'argent depuis ce pays|%
ie_ppi_engy_cd|Investissements privés dans l'énergie|$
ie_ppi_tran_cd|Investissements privés dans les transports|$''')
A('Dette, impôts et aide','''gc_tax_gsrv_rv_zs|Part des taxes sur la consommation dans les recettes|%
gc_tax_ypkg_rv_zs|Part des impôts sur le revenu dans les recettes|%
gc_rev_socl_zs|Part des cotisations sociales dans les recettes|%
gc_rev_gotr_zs|Part des dons et autres recettes|%
gc_xpn_comp_zs|Part des salaires dans les dépenses de l'État|%
gc_xpn_trft_zs|Part des aides et transferts dans les dépenses de l'État|%
gc_xpn_gsrv_zs|Part des achats dans les dépenses de l'État|%
dt_dod_dlxf_cd|Dette extérieure à long terme|$
dt_dod_dstc_cd|Dette extérieure à court terme|$
dt_dod_dppg_cd|Dette extérieure publique|$
dt_dod_dpng_cd|Dette extérieure privée|$
dt_dod_dstc_zs|Part de la dette à court terme|%
dt_tds_dect_cd|Remboursements de la dette extérieure|$
dt_tds_dect_gn_zs|Remboursements par rapport au revenu national|%
dt_oda_alld_cd|Aide publique reçue, total|$
dt_oda_odat_gi_zs|Aide reçue par rapport à l'investissement|%
dt_oda_odat_mp_zs|Aide reçue par rapport aux importations|%
dc_dac_ausl_cd|Aide reçue d'Australie|$
dc_dac_autl_cd|Aide reçue d'Autriche|$
dc_dac_bell_cd|Aide reçue de Belgique|$
dc_dac_chel_cd|Aide reçue de Suisse|$
dc_dac_dnkl_cd|Aide reçue du Danemark|$
dc_dac_espl_cd|Aide reçue d'Espagne|$
dc_dac_finl_cd|Aide reçue de Finlande|$
dc_dac_irll_cd|Aide reçue d'Irlande|$
dc_dac_ital_cd|Aide reçue d'Italie|$
dc_dac_korl_cd|Aide reçue de Corée du Sud|$
dc_dac_luxl_cd|Aide reçue du Luxembourg|$
dc_dac_nldl_cd|Aide reçue des Pays-Bas|$
dc_dac_norl_cd|Aide reçue de Norvège|$
dc_dac_nzll_cd|Aide reçue de Nouvelle-Zélande|$
dc_dac_poll_cd|Aide reçue de Pologne|$
dc_dac_prtl_cd|Aide reçue du Portugal|$
dc_dac_swel_cd|Aide reçue de Suède|$
dt_nfl_undp_cd|Aide reçue du PNUD|$
dt_nfl_unfp_cd|Aide reçue du Fonds de l'ONU pour la population|$
dt_nfl_ifad_cd|Aide reçue du Fonds agricole de l'ONU|$
dt_nfl_whol_cd|Aide reçue de l'OMS|$''')
A('Gens qui bougent','''sm_pop_fdip|Personnes forcées de fuir|
sm_pop_idpc|Déplacés à l'intérieur de leur pays|
vc_idp_nwcv|Nouveaux déplacés à cause de conflits|
vc_idp_nwds|Nouveaux déplacés à cause de catastrophes|
bx_trf_pwkr_cd|Transferts personnels reçus|$
st_int_trnr_cd|Recettes de transport des touristes|$
st_int_tvlr_cd|Recettes de séjour des touristes|$
st_int_xpnd_mp_zs|Part du tourisme dans les importations|%''')
A('Transports','''lp_lpi_cust_xq|Logistique : douane|note de 1 à 5
lp_lpi_infr_xq|Logistique : infrastructures|note de 1 à 5
lp_lpi_itrn_xq|Logistique : expéditions internationales|note de 1 à 5
lp_lpi_logs_xq|Logistique : compétence|note de 1 à 5
lp_lpi_time_xq|Logistique : ponctualité|note de 1 à 5
lp_lpi_trac_xq|Logistique : suivi des colis|note de 1 à 5''')
A('Énergie','''eg_elc_accs_ur_zs|Citadins qui ont l'électricité|%
eg_cft_accs_ru_zs|Ruraux qui cuisinent avec une énergie propre|%
eg_cft_accs_ur_zs|Citadins qui cuisinent avec une énergie propre|%
eg_egy_prim_pp_kd|Intensité énergétique|MJ par $
eg_use_comm_fo_zs|Part des fossiles dans l'énergie utilisée|%
eg_use_crnw_zs|Part de la biomasse et des déchets dans l'énergie|%
eg_gdp_puse_ko_pp_kd|Richesse produite par kilo de pétrole|$ PPA 2021
ie_ppn_engy_cd|Partenariats public-privé dans l'énergie|$''')
ow='''coal_prod_per_capita|Charbon produit par habitant|kWh
oil_prod_per_capita|Pétrole produit par habitant|kWh
gas_prod_per_capita|Gaz produit par habitant|kWh
coal_cons_per_capita|Charbon consommé par habitant|kWh
oil_energy_per_capita|Pétrole consommé par habitant|kWh
gas_energy_per_capita|Gaz consommé par habitant|kWh
energy_per_capita|Énergie primaire par habitant|kWh
fossil_fuel_consumption|Énergies fossiles consommées|TWh
fossil_energy_per_capita|Énergies fossiles par habitant|kWh
low_carbon_consumption|Énergie bas carbone consommée|TWh
low_carbon_share_energy|Part de l'énergie bas carbone|%
renewables_consumption|Énergie renouvelable consommée|TWh
renewables_electricity|Électricité renouvelable|TWh
renewables_share_elec|Part des renouvelables dans l'électricité|%
renewables_elec_per_capita|Électricité renouvelable par habitant|kWh
fossil_electricity|Électricité fossile|TWh
fossil_share_elec|Part des fossiles dans l'électricité|%
low_carbon_electricity|Électricité bas carbone|TWh
low_carbon_elec_per_capita|Électricité bas carbone par habitant|kWh
coal_share_energy|Part du charbon dans l'énergie|%
oil_share_energy|Part du pétrole dans l'énergie|%
gas_share_energy|Part du gaz dans l'énergie|%
nuclear_share_energy|Part du nucléaire dans l'énergie|%
hydro_share_energy|Part des barrages dans l'énergie|%
solar_share_energy|Part du solaire dans l'énergie|%
wind_share_energy|Part de l'éolien dans l'énergie|%
biofuel_share_energy|Part des biocarburants dans l'énergie|%
oil_share_elec|Part du pétrole dans l'électricité|%
biofuel_share_elec|Part de la biomasse dans l'électricité|%
biofuel_electricity|Électricité de la biomasse|TWh
nuclear_elec_per_capita|Électricité nucléaire par habitant|kWh
hydro_elec_per_capita|Électricité des barrages par habitant|kWh
solar_elec_per_capita|Électricité solaire par habitant|kWh
wind_elec_per_capita|Électricité éolienne par habitant|kWh
coal_elec_per_capita|Électricité au charbon par habitant|kWh
gas_elec_per_capita|Électricité au gaz par habitant|kWh
electricity_demand_per_capita|Électricité demandée par habitant|kWh
electricity_share_energy|Part de l'électricité dans l'énergie|%
net_elec_imports_share_demand|Part d'électricité importée|%
greenhouse_gas_emissions|Gaz à effet de serre de l'électricité|Mt
energy_cons_change_pct|Évolution de l'énergie consommée en un an|%
fossil_cons_change_pct|Évolution des énergies fossiles en un an|%
renewables_cons_change_pct|Évolution des renouvelables en un an|%
coal_cons_change_pct|Évolution du charbon consommé en un an|%
oil_cons_change_pct|Évolution du pétrole consommé en un an|%
gas_cons_change_pct|Évolution du gaz consommé en un an|%
coal_prod_change_pct|Évolution du charbon produit en un an|%
oil_prod_change_pct|Évolution du pétrole produit en un an|%
gas_prod_change_pct|Évolution du gaz produit en un an|%'''
A('Énergie','\n'.join('e:'+x for x in ow.split('\n')))
co='''coal_co2_per_capita|CO₂ du charbon par habitant|t
oil_co2_per_capita|CO₂ du pétrole par habitant|t
gas_co2_per_capita|CO₂ du gaz par habitant|t
cement_co2_per_capita|CO₂ du ciment par habitant|t
flaring_co2_per_capita|CO₂ des torchères par habitant|t
land_use_change_co2_per_capita|CO₂ de la déforestation par habitant|t
co2_per_gdp|CO₂ pour produire 1 dollar|kg
co2_per_unit_energy|CO₂ par kWh d'énergie|kg
consumption_co2_per_gdp|CO₂ consommé par dollar produit|kg
co2_including_luc|CO₂ avec la déforestation|Mt
co2_including_luc_per_capita|CO₂ avec la déforestation, par habitant|t
cumulative_coal_co2|CO₂ du charbon depuis le début|Mt
cumulative_oil_co2|CO₂ du pétrole depuis le début|Mt
cumulative_gas_co2|CO₂ du gaz depuis le début|Mt
cumulative_cement_co2|CO₂ du ciment depuis le début|Mt
cumulative_luc_co2|CO₂ de la déforestation depuis le début|Mt
share_global_coal_co2|Part du CO₂ mondial du charbon|%
share_global_oil_co2|Part du CO₂ mondial du pétrole|%
share_global_gas_co2|Part du CO₂ mondial du gaz|%
share_global_cement_co2|Part du CO₂ mondial du ciment|%
share_global_luc_co2|Part du CO₂ mondial de la déforestation|%
share_global_co2_including_luc|Part du CO₂ mondial avec la déforestation|%
share_of_temperature_change_from_ghg|Part du réchauffement mondial|%
temperature_change_from_co2|Réchauffement causé par le CO₂ du pays|°C
temperature_change_from_ch4|Réchauffement causé par le méthane du pays|°C
temperature_change_from_n2o|Réchauffement causé par le protoxyde d'azote du pays|°C
methane_per_capita|Méthane par habitant|t
nitrous_oxide_per_capita|Protoxyde d'azote par habitant|t
total_ghg_excluding_lucf|Gaz à effet de serre sans les forêts|Mt
co2_growth_abs|CO₂ gagné ou perdu en un an|Mt'''
A('Climat et pollution','\n'.join('c:'+x for x in co.split('\n')))
G={'ch4':'Méthane','n2o':'Protoxyde d\'azote','co2':'CO₂'};S={'ag':'de l\'agriculture','bu':'des bâtiments','ic':'des usines (combustion)','ip':'des procédés industriels','pi':'des centrales électriques','tr':'des transports','wa':'des déchets','fe':'des fuites de gaz et pétrole'}
A('Climat et pollution','\n'.join(f'en_ghg_{g}_{s}_mt_ce_ar5|{G[g]} {S[s]}|Mt' for g in G for s in S)+'''
en_ghg_fgas_ip_mt_ce_ar5|Gaz fluorés|Mt
en_ghg_tot_zg_ar5|Gaz à effet de serre depuis 1990|% de changement
en_ghg_co2_zg_ar5|CO₂ depuis 1990|% de changement
en_atm_pm25_mc_zs|Habitants exposés à un air trop pollué (norme OMS)|%
en_bir_thrd_no|Espèces d'oiseaux menacées|
en_fsh_thrd_no|Espèces de poissons menacées|
en_mam_thrd_no|Espèces de mammifères menacées|
en_hpt_thrd_no|Espèces de plantes menacées|
en_pop_el5m_zs|Habitants vivant à moins de 5 mètres d'altitude|%
ag_lnd_el5m_zs|Terres à moins de 5 mètres d'altitude|%''')
A('Terre, eau et nourriture','''ag_lnd_agri_k2|Surface des terres agricoles|km²
ag_lnd_arbl_zs|Part des terres labourables|%
ag_lnd_crel_ha|Terres de céréales|ha
ag_lnd_crop_zs|Part des cultures permanentes|%
ag_lnd_irig_ag_zs|Part des terres irriguées|%
ag_con_fert_pt_zs|Engrais utilisés par rapport à la production|%
ag_prd_crop_xd|Production végétale|2014-2016 = 100
ag_prd_lvsk_xd|Production animale|2014-2016 = 100
ag_srf_totl_k2|Surface totale du pays|km²
er_h2o_intr_k3|Eau douce renouvelable|milliards de m³
er_h2o_fwtl_zs|Eau prélevée par rapport aux ressources|%
er_h2o_fwin_zs|Part de l'industrie dans l'eau prélevée|%
er_h2o_fwdm_zs|Part des ménages dans l'eau prélevée|%
er_gdp_fwtl_m3_kd|Richesse produite par m³ d'eau|$ de 2015
er_lnd_ptld_zs|Espaces protégés à terre|%
sn_itk_msfi_zs|Habitants qui manquent de nourriture (modéré ou grave)|%
sn_itk_svfi_zs|Habitants qui manquent gravement de nourriture|%''')
ag=['0004','0509','1014','1519','2024','2529','3034','3539','4044','4549','5054','5559','6064','6569','7074','7579','80up']
nm=lambda a:'80 ans et plus' if a=='80up' else f'{int(a[:2])}-{int(a[2:])} ans'
A('Population et villes','''sp_urb_grow|Croissance des villes|% par an
sp_rur_totl_zs|Part de la population à la campagne|%
sp_rur_totl_zg|Évolution de la population des campagnes|% par an
en_urb_mcty|Habitants des villes de plus d'un million|
en_urb_lcty_ur_zs|Part des citadins dans la plus grande ville|%
sp_pop_1564_to_zs|Part des 15-64 ans|%
sp_pop_1564_to|Habitants de 15 à 64 ans|
sp_pop_0014_to|Enfants de moins de 15 ans|
sp_pop_65up_to|Habitants de 65 ans et plus|
sp_pop_dpnd_ol|Personnes âgées pour 100 en âge de travailler|
sp_pop_dpnd_yg|Jeunes pour 100 en âge de travailler|
sp_pop_totl_fe_in|Femmes|
sp_pop_totl_ma_in|Hommes|
sp_pop_totl_fe_zs|Part des femmes|%
sp_pop_brth_mf|Garçons pour une fille à la naissance|
sp_ado_tfrt|Naissances chez les 15-19 ans|pour 1 000 femmes
sp_dyn_to65_fe_zs|Femmes qui atteignent 65 ans|%
sp_dyn_to65_ma_zs|Hommes qui atteignent 65 ans|%
sp_hou_fema_zs|Ménages dirigés par une femme|%
sp_reg_brth_zs|Naissances enregistrées|%
'''+'\n'.join(f'sp_pop_{a}_{s}_5y|{t} de {nm(a)}|% {u}' for a in ag for s,t,u in(('fe','Femmes','des femmes'),('ma','Hommes','des hommes'))))
A('Santé','''sp_dyn_imrt_fe_in|Mortalité des bébés filles|pour 1 000 naissances
sp_dyn_imrt_ma_in|Mortalité des bébés garçons|pour 1 000 naissances
sh_dyn_nmrt|Mortalité du premier mois|pour 1 000 naissances
sh_dth_imrt|Décès de bébés|
sh_dth_mort|Décès avant 5 ans|
sh_dth_nmrt|Décès du premier mois|
sh_mmr_dths|Décès de mères|
sp_dyn_amrt_fe|Mortalité des femmes de 15 à 60 ans|pour 1 000
sp_dyn_amrt_ma|Mortalité des hommes de 15 à 60 ans|pour 1 000
sh_dyn_ncom_zs|Risque de mourir d'une maladie chronique entre 30 et 70 ans|%
sh_dth_comm_zs|Part des décès par maladies infectieuses et naissance|%
sh_dth_ncom_zs|Part des décès par maladies chroniques|%
sh_dth_injr_zs|Part des décès par accidents et violences|%
sh_sta_diab_zs|Adultes diabétiques|%
sh_sta_stnt_me_zs|Enfants en retard de croissance|%
sh_sta_owgh_me_zs|Enfants en surpoids|%
sh_sta_wast_zs|Enfants trop maigres|%
sh_anm_allw_zs|Femmes anémiées|%
sh_sta_brtc_zs|Accouchements avec du personnel qualifié|%
sh_sta_brtw_zs|Bébés de petit poids|%
sh_sta_anvc_zs|Femmes enceintes suivies|%
sh_sta_bfed_zs|Bébés nourris seulement au sein|%
sh_h2o_basw_ru_zs|Ruraux avec l'eau potable de base|%
sh_h2o_basw_ur_zs|Citadins avec l'eau potable de base|%
sh_sta_bass_ru_zs|Ruraux avec des toilettes de base|%
sh_sta_bass_ur_zs|Citadins avec des toilettes de base|%
sh_sta_smss_zs|Toilettes et égouts sûrs|%
sh_sta_odfc_zs|Habitants sans toilettes|%
sh_sta_hygn_zs|Habitants avec eau et savon|%
sh_imm_hepb|Enfants vaccinés contre l'hépatite B|%
sh_hiv_artc_zs|Malades du VIH traités|%
sh_hiv_incd_tl_p3|Nouveaux cas de VIH|pour 1 000
sh_tbs_dtec_zs|Cas de tuberculose détectés|%
sh_tbs_cure_zs|Tuberculoses guéries|%
sh_prv_smok_fe|Femmes qui fument|%
sh_prv_smok_ma|Hommes qui fument|%
sh_alc_pcap_li|Alcool pur par adulte et par an|litres
sh_xpd_chex_pp_cd|Dépenses de santé par habitant, pouvoir d'achat|$ PPA
sh_xpd_ghed_gd_zs|Dépenses publiques de santé|% du PIB
sh_xpd_ghed_ge_zs|Part de la santé dans les dépenses publiques|%
sh_xpd_ghed_ch_zs|Part de la santé payée par l'État|%
sh_xpd_pvtd_ch_zs|Part de la santé payée par le privé|%
sh_xpd_oopc_pc_cd|Santé payée directement par habitant|$
sh_sta_pois_p5|Décès par empoisonnement accidentel|pour 100 000
vc_ihr_psrc_p5|Homicides|pour 100 000''')
A('École','''se_adt_litr_fe_zs|Femmes qui savent lire et écrire|%
se_adt_litr_ma_zs|Hommes qui savent lire et écrire|%
se_adt_1524_lt_zs|Jeunes qui savent lire et écrire|%
se_pre_enrr|Inscription à la maternelle|% brut
se_prm_enrr_fe|Filles à l'école primaire|% brut
se_prm_enrr_ma|Garçons à l'école primaire|% brut
se_sec_enrr_fe|Filles au collège et au lycée|% brut
se_sec_enrr_ma|Garçons au collège et au lycée|% brut
se_ter_enrr_fe|Femmes dans le supérieur|% brut
se_ter_enrr_ma|Hommes dans le supérieur|% brut
se_prm_cmpt_zs|Enfants qui finissent le primaire|%
se_sec_cmpt_lo_zs|Jeunes qui finissent le collège|%
se_prm_uner_zs|Part d'enfants non scolarisés (primaire)|%
se_sec_uner_lo_zs|Part d'adolescents non scolarisés|%
se_prm_tchr|Enseignants du primaire|
se_sec_tchr|Enseignants du secondaire|
se_prm_tchr_fe_zs|Part de femmes parmi les enseignants du primaire|%
se_prm_tcaq_zs|Enseignants du primaire formés|%
se_sec_enrl_tc_zs|Élèves par enseignant (secondaire)|
se_ter_enrl_tc_zs|Étudiants par enseignant|
se_prm_priv_zs|Part du privé au primaire|%
se_sec_priv_zs|Part du privé au secondaire|%
se_prm_rept_zs|Redoublants au primaire|%
se_prm_prsl_zs|Élèves qui vont au bout du primaire|%
se_sec_cuat_up_zs|Adultes avec au moins le lycée|%
se_ter_cuat_ba_zs|Adultes avec au moins une licence|%
se_ter_cuat_ms_zs|Adultes avec au moins un master|%
se_xpd_prim_zs|Part du primaire dans le budget de l'école|%
se_xpd_seco_zs|Part du secondaire dans le budget de l'école|%
se_xpd_tert_zs|Part du supérieur dans le budget de l'école|%
se_lpv_prim|Enfants de 10 ans qui ne savent pas lire un texte simple|%
hd_hcip_ovrl_to|Capital humain (école, santé, travail)|sur 325''')
b=[('sl_uem_totl','Chômage'),('sl_uem_1524','Chômage des 15-24 ans'),('sl_agr_empl','Emplois dans l\'agriculture'),('sl_ind_empl','Emplois dans l\'industrie'),('sl_srv_empl','Emplois dans les services'),('sl_emp_vuln','Emplois précaires'),('sl_emp_work','Salariés'),('sl_emp_self','Travail à son compte'),('sl_tlf_acti','Actifs de 15-64 ans'),('sl_tlf_cact','Actifs de 15 ans et plus'),('sl_emp_totl_sp','Adultes qui ont un emploi'),('sl_emp_1524_sp','Jeunes qui ont un emploi'),('sl_fam_work','Aide familiale non payée'),('sl_tlf_part','Temps partiel'),('sl_uem_advn','Chômage des diplômés du supérieur'),('sl_uem_basc','Chômage des peu diplômés')]
A('Travail','\n'.join(x for c,n in b for x in(f'{c}_zs|{n}|%',f'{c}_fe_zs|{n} : femmes|%',f'{c}_ma_zs|{n} : hommes|%'))+'''
sl_tlf_totl_fe_zs|Part des femmes dans la population active|%
sl_tlf_cact_fm_zs|Femmes actives pour 100 hommes actifs|%
sl_emp_mpyr_zs|Employeurs|%
sl_emp_smgt_fe_zs|Part des femmes parmi les cadres|%
per_allsp_cov_pop_tot|Habitants couverts par une protection sociale|%
per_sa_allsa_cov_pop_tot|Habitants qui reçoivent une aide sociale|%''')
A('Pauvreté et inégalités','''si_pov_nahc|Habitants sous le seuil de pauvreté du pays|%
si_pov_sopo|Habitants sous le seuil de pauvreté relatif|%
si_pov_gaps|Écart moyen au seuil de 3 $|%
si_pov_lmic_gp|Écart moyen au seuil de 4,20 $|%
si_pov_umic_gp|Écart moyen au seuil de 8,30 $|%
si_dst_02nd_20|Part du revenu : 2e cinquième|%
si_dst_03rd_20|Part du revenu : 3e cinquième|%
si_dst_04th_20|Part du revenu : 4e cinquième|%
si_dst_50md|Habitants avec moins de la moitié du revenu médian|%
si_spr_pgap|Écart de prospérité|fois
si_pov_mpwb|Pauvreté mesurée sur plusieurs critères|%
sh_uhc_fh40|Habitants que les frais de santé mettent en difficulté|%''')
A('Internet et recherche','''it_mlt_main|Téléphones fixes, total|
it_net_secr|Serveurs Internet sécurisés, total|
it_net_user_fe_zs|Femmes qui utilisent Internet|%
it_net_user_ma_zs|Hommes qui utilisent Internet|%
ip_ids_rsct|Dessins industriels déposés par des résidents|
ip_ids_nrct|Dessins industriels déposés par des étrangers|
sp_pop_tech_rd_p6|Techniciens de recherche|pour 1 million d'habitants''')
A('État et armée','''ms_mil_totl_tf_zs|Part des militaires dans la population active|%
iq_spi_ovrl|Qualité des statistiques du pays|note sur 100
vc_btl_deth|Morts dans des combats|''')
open('ind_tout.txt','w').write('\n'.join('# '+t+'\n'+'\n'.join(x) for t,x in L.items())+'\n');print(sum(map(len,L.values())))
