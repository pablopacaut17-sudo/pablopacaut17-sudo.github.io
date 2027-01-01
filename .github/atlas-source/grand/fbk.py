import json,glob,re,html
F={}
for f in glob.glob('/home/claude/atlas/raw/factbook.json-master/*/*.json'):
  F[f.split('/')[-1][:-5]]=json.load(open(f))
def t(x,*k):
  for q in k:
    x=x.get(q,{}) if isinstance(x,dict) else {}
  return x.get('text') if isinstance(x,dict) else None
