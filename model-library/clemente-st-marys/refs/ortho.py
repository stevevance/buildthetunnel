# python3 -I ortho.py <lon0> <lat0> <lon1> <lat1> <px> <out.jpg> [service] [0|1 draw OSM outlines and ids]
import json,math,sys,urllib.parse,urllib.request,io
from PIL import Image,ImageDraw
lo0,la0,lo1,la1=map(float,sys.argv[1:5]); W=int(sys.argv[5]); OUT=sys.argv[6]; SVC=sys.argv[7] if len(sys.argv)>7 else 'CookOrtho2025'
H=int(W*(la1-la0)*111070/((lo1-lo0)*111320*math.cos(math.radians(la0))))
q=urllib.parse.urlencode(dict(bbox=f'{lo0},{la0},{lo1},{la1}',bboxSR=4326,imageSR=3857,size=f'{W},{H}',format='jpgpng',f='image'))
u=f'https://gis.cookcountyil.gov/imagery/rest/services/{SVC}/ImageServer/exportImage?{q}'
img=Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'reference-fetch/1.0'}),timeout=120).read())).convert('RGB')
if len(sys.argv)>8 and sys.argv[8]=='1':
    d=ImageDraw.Draw(img); p=lambda g:((g['lon']-lo0)/(lo1-lo0)*img.width,(la1-g['lat'])/(la1-la0)*img.height)
    for e in json.load(open('osm.json'))['elements']:
        t=e.get('tags',{}); gs=[e['geometry']] if 'geometry' in e else [m['geometry'] for m in e.get('members',[]) if 'geometry' in m]
        c=(255,230,0) if 'building' in t else (0,255,255) if 'highway' in t else (255,0,255)
        for g in gs:
            pts=[p(x) for x in g]; d.line(pts,fill=c,width=2)
            if 'building' in t: d.text((sum(a for a,b in pts)/len(pts)-20,sum(b for a,b in pts)/len(pts)),str(e['id']),fill=(255,0,0))
img.save(OUT,quality=88); print(OUT,img.size)
