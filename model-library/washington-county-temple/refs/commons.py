"""List openly licensed Wikimedia Commons files about the two buildings: title, size, license, author, date."""
import json,re,time,urllib.parse,urllib.request
UA={'User-Agent':'ModelResearch/1.0 (generic client)'}
def api(**k):
    k.update(action='query',format='json',prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1600,iiextmetadatafilter='LicenseShortName|Artist|DateTimeOriginal|ImageDescription')
    for t in range(3):
        try: return json.load(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(k),headers=UA),timeout=40))
        except Exception as e: err=e; time.sleep(15)
    print('failed',err); return {}
out={}
def add(d):
    for p in d.get('query',{}).get('pages',{}).values():
        i=p.get('imageinfo',[{}])[0]; m=i.get('extmetadata',{}); g=lambda k:re.sub('<[^>]+>','',m.get(k,{}).get('value','')).strip()
        if i: out[p['title']]=dict(url=i.get('thumburl') or i['url'],page=i['descriptionurl'],w=i['width'],h=i['height'],license=g('LicenseShortName'),author=g('Artist'),date=g('DateTimeOriginal'),desc=g('ImageDescription')[:200])
for c in ['Chicago Temple Building','First United Methodist Church (Chicago)','Sky Chapel (Chicago)','Cook County Administration Building','Brunswick Building (Chicago)',"Miró's Chicago"]:
    add(api(generator='categorymembers',gcmtitle='Category:'+c,gcmlimit=100,gcmtype='file')); time.sleep(4)
for q in ['Cook County Administration Building Chicago','Brunswick Building Chicago SOM','69 West Washington Chicago','Chicago Temple spire','Miro Chicago sculpture Washington','Daley Plaza south Washington Street Chicago Temple']:
    add(api(generator='search',gsrsearch=q,gsrnamespace=6,gsrlimit=30)); time.sleep(4)
json.dump(out,open('commons.json','w'),indent=1)
for t,v in out.items(): print(t[5:85],'|',v['w'],v['h'],'|',v['license'],'|',v['author'][:20],'|',v['date'][:10])
