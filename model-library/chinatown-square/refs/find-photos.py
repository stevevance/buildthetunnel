# Finds and downloads openly licensed photos of Chinatown Square (Commons category members, Flickr by license) and draws contact sheets.
import urllib.request,urllib.parse,json,re,os,html
from concurrent.futures import ThreadPoolExecutor
UA={'User-Agent':'Mozilla/5.0 (research client)'}
def get(u): return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=40).read()
c=json.load(open('commons.json')); jobs=[]
for t,v in c.items():
    if re.search('BMW|Lexus|On Leong|Fire Dep|ICE|Kiplimo|Wentworth',t): continue
    jobs.append(('c%02d'%len(jobs),v['url'],dict(title=t,**v)))
seen=set()
for q in ['chinatown square chicago','chinatown square chicago zodiac','chinatown square chicago pagoda','chinatown chicago archer mall','chinatown chicago mosaic mural','chicago chinatown plaza statue']:
    for pg in (1,2):
        try: h=get('https://www.flickr.com/search/?'+urllib.parse.urlencode(dict(text=q,license='4,5,9,10',page=pg,sort='relevance'))).decode('utf8','ignore')
        except Exception as e: print('ERR',q,e); continue
        for m in re.finditer(r'(//live\.staticflickr\.com/(?:\d+/)?\d+/(\d+)_[0-9a-f]+)(?:_[a-z])?\.jpg',h):
            if m[2] in seen: continue
            seen.add(m[2]); 
            k=h.find('"id":"%s"'%m[2]); seg=h[max(0,k-1500):k+1500] if k>0 else ''
            jobs.append(('f'+m[2],'https:'+m[1]+'_z.jpg',dict(url='https:'+m[1]+'_z.jpg',q=q)))
print(len(jobs))
def dl(j):
    try:
        if not os.path.exists(j[0]+'.jpg'): open(j[0]+'.jpg','wb').write(get(j[1]))
        return j
    except Exception as e: return None
with ThreadPoolExecutor(6) as ex: ok=[j for j in ex.map(dl,jobs) if j]
json.dump({j[0]:j[2] for j in ok},open('index.json','w'),indent=1); print('ok',len(ok))
from PIL import Image,ImageDraw
W=8;S=230
for n in range(0,len(ok),48):
    im=Image.new('RGB',(W*S,6*S)); d=ImageDraw.Draw(im)
    for i,j in enumerate(ok[n:n+48]):
        try: p=Image.open(j[0]+'.jpg').convert('RGB'); p.thumbnail((S,S-14)); im.paste(p,(i%W*S,i//W*S)); d.text((i%W*S+2,i//W*S+S-13),j[0],fill='yellow')
        except Exception as e: pass
    im.save('sheet%d.jpg'%(n//48),quality=75)
