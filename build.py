"""Assemble src/ en index.html : python3 build.py"""
import json,re,os
ROOT=os.path.dirname(os.path.abspath(__file__))
def works(n):return os.path.join(ROOT,'src','works',n)
def src(n):return os.path.join(ROOT,'src',n)
sel=json.load(open(works('sel.json')));cand=json.load(open(works('cand.json')))
fix=json.load(open(works('fix.json'))) if os.path.exists(works('fix.json')) else {}
def clean(t):
    t=re.sub(r'(title|label) QS:.*','',t)
    t=re.sub(r'^(English|German|French|Italian|Spanish|Dutch|Portuguese|Polish):\s+','',t)
    t=re.sub(r'\s+(English|German|French|Italian|Spanish|Dutch|Portuguese):\s+.*','',t)
    return t.strip(' .')
W={}
for k,v in sel.items():
    if not os.path.exists(os.path.join(ROOT,'img',k+'.jpg')):continue
    wl=None
    for r in cand.get(k,[]):
        import urllib.parse
        if urllib.parse.unquote(r['img'].split('/')[-1]).replace('_',' ')==v['file'] and r.get('wl'): wl=r['wl']
    a=re.sub(r'\s*\(.*?\)','',clean(v.get('artist',''))).replace('Creator:','').strip()
    a=re.sub(r'(Unknown author)+','',a).strip()
    d=re.sub(r'(date QS:.*|circa\s*)','',v.get('date','')).strip()[:30]
    W[k]=dict(t=wl or clean(v.get('title','')) or v['file'],a=a,d=d,u=v['page'])
    W[k].update(fix.get(k,{}))
W.update(json.load(open(works('cle_works.json'))));W.update(json.load(open(works('at_works.json'))));W.update(json.load(open(works('ant_works.json'))));W.update(json.load(open(works('img2_works.json'))))
t=open(src('template.html')).read().replace('%%DATA%%',open(src('data.js.txt')).read()).replace('%%WORKS%%',json.dumps(W,ensure_ascii=False))
open(os.path.join(ROOT,'index.html'),'w').write(t)
print('index.html :',len(W),'images')
