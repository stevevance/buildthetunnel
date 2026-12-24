# More openly licensed photos, through Openverse: downloads new ones and draws two composites of the photos that matter.
import urllib.request,urllib.parse,json,os,time
from PIL import Image,ImageDraw
idx=json.load(open('index.json')); UA={'User-Agent':'Mozilla/5.0 (research client)'}
def get(u): return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40).read()
have=set(); new=[]
for q in ['chinatown square chicago','chicago chinatown zodiac','chicago chinatown pagoda','chicago chinatown statue rat ox tiger','chicago chinatown plaza','chicago chinatown mall','chicago chinatown gate archer']:
    try: r=json.loads(get('https://api.openverse.org/v1/images/?'+urllib.parse.urlencode(dict(q=q,license='by,by-sa,cc0,pdm',page_size=20))))
    except Exception as e: print(q,e); continue
    for x in r['results']:
        if x['id'] in have or 'wikimedia' in x['url']: continue
        have.add(x['id']); pid=x['url'].split('/')[-1].split('_')[0]; n='f'+pid; idx[n]={k:x.get(k) for k in('title','url','license','license_version','creator','foreign_landing_url')}
        try: open(n+'.jpg','wb').write(get(x['url'])); new.append(n)
        except Exception as e: pass
json.dump(idx,open('index.json','w'),indent=1)
W=9;S=200
im=Image.new('RGB',(W*S,-(-len(new)//W)*S)); d=ImageDraw.Draw(im)
for i,n in enumerate(new):
    try: p=Image.open(n+'.jpg').convert('RGB'); p.thumbnail((S,S-12)); im.paste(p,(i%W*S,i//W*S)); d.text((i%W*S+2,i//W*S+S-12),n,fill='yellow')
    except Exception: pass
im.save('sheet1.jpg',quality=75); print(len(new))
def comp(ns,out,H=620,cols=3):
    rows=[ns[i:i+cols] for i in range(0,len(ns),cols)]; R=[]
    for r in rows:
        ps=[Image.open(n+'.jpg').convert('RGB') for n in r]; ps=[p.resize((int(p.width*H/p.height),H)) for p in ps]
        o=Image.new('RGB',(sum(p.width for p in ps),H)); x=0
        for p in ps: o.paste(p,(x,0)); x+=p.width
        R.append(o)
    o=Image.new('RGB',(max(r.width for r in R),H*len(R)))
    for i,r in enumerate(R): o.paste(r,(0,i*H))
    o.save(out,quality=82); print(out,o.size)
comp(['c05','c02','c00','c12','c14','c08','c09'],'A.jpg',cols=2) if False else comp(['c05','c02','c14','c12','c08','c10'],'A.jpg',H=640,cols=2)
comp(['c00','c04','c11','c03','f558238828','c01','c09'],'B.jpg',H=520,cols=2)
