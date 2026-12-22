# python3 -I commons.py: lists every openly licensed Commons photo of the hospital, its vents, and Clemente, saves 1280 px
# copies in commons/, and writes commons.json (file, page, author, license, date, camera position).
import urllib.request,urllib.parse,json,os,time,re,html
H={'User-Agent':'reference-photo-fetch/1.0 (generic client)'}
def g(p):
    r=urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p),headers=H); return json.load(urllib.request.urlopen(r,timeout=40))
os.makedirs('commons',exist_ok=True); out={}
GEO=dict(generator='geosearch',ggscoord='41.9028|-87.6845',ggsradius=350,ggsnamespace=6,ggslimit=200)
SRCH=[dict(generator='search',gsrsearch=q,gsrnamespace=6,gsrlimit=50) for q in ['St. Mary of Nazareth Hospital Tower Division Street','Roberto Clemente High School Chicago mural','Roberto Clemente Community Academy, Chicago']]
for q in [GEO]+SRCH:
    cont={}
    while True:
        d=g(dict(action='query',format='json',**q,prop='imageinfo|coordinates',colimit=50,iiprop='url|extmetadata|size',iiurlwidth=1280,**cont))
        for p in d.get('query',{}).get('pages',{}).values():
            o=out.setdefault(p['title'],{})
            if 'imageinfo' in p:
                i=p['imageinfo'][0]; m=i['extmetadata']; f=lambda k: html.unescape(re.sub('<[^>]+>','',m.get(k,{}).get('value',''))).strip()
                o.update(page=i['descriptionurl'],thumb=i.get('thumburl') or i['url'],author=f('Artist'),license=f('LicenseShortName'),date=f('DateTimeOriginal'))
            if 'coordinates' in p: o['at']=[p['coordinates'][0]['lon'],p['coordinates'][0]['lat']]
        if 'continue' not in d: break
        cont=d['continue']
res=[]
for t,o in sorted(out.items(),key=lambda a:a[1].get('date','')):
    if not t.lower().endswith(('.jpg','.jpeg','.png')) or 'thumb' not in o or not re.search('Nazareth|Clemente',t) or ('Clemente' in t and 'Chicago' not in t): continue
    n=re.search(r'(\d{9,})\.jpg$',t); name=(('vents-' if 'Vents' in t else 'stm-')+n.group(1) if n else re.sub(r'[^a-z0-9]+','-',t[5:-4].lower())[:50])+'.jpg'
    o.update(title=t,file='commons/'+name)
    if any(r['file']==o['file'] for r in res): continue
    if not os.path.exists(o['file']):
        for k in range(4):
            try:
                open(o['file'],'wb').write(urllib.request.urlopen(urllib.request.Request(o['thumb'],headers=H),timeout=40).read()); break
            except Exception as e: err=e; time.sleep(3*(k+1))
        else: print('fail',t,err)
        time.sleep(.1)
    res.append(o)
json.dump(res,open('commons.json','w'),indent=1); print(len(res),'photos')
for o in res: print(o['file'][8:],o['date'][11:19],o.get('at'),o['license'],o['author'][:20])
