# python3 -I lidar.py: 2022 Cook County LiDAR (ISGS DTM and DSM) as rasters (~0.5 m), height above ground in lidar-hag.png,
# and per-outline height summaries (metres) for the OSM footprints of both sites.
import urllib.request,urllib.parse,io,json,math
from PIL import Image,ImageDraw
lo0,la0,lo1,la1=-87.6872,41.9012,-87.6818,41.9046; W,H=900,756
def get(kind):
    q=urllib.parse.urlencode(dict(bbox=f'{lo0},{la0},{lo1},{la1}',bboxSR=4326,imageSR=4326,size=f'{W},{H}',format='tiff',pixelType='F32',interpolation='RSP_NearestNeighbor',f='image',adjustAspectRatio='false'))
    b=urllib.request.urlopen(urllib.request.Request(f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{kind}_2022/ImageServer/exportImage?{q}',headers={'User-Agent':'ref/1.0'}),timeout=120).read()
    open(f'../private/lidar-{kind}.tif','wb').write(b); i=Image.open(io.BytesIO(b)); print(kind,i.size,i.mode); return list(i.get_flattened_data())
dt,ds=get('DTM'),get('DSM'); FT=0.3048006096
hag=[(s-t)*FT for s,t in zip(ds,dt)]
im=Image.new('RGB',(W,H)); 
def col(h):
    if h<1: return (30,30,30)
    s=[(1,(60,60,120)),(6,(0,140,200)),(12,(0,190,120)),(20,(200,210,0)),(35,(250,130,0)),(50,(220,30,30)),(62,(255,120,255)),(80,(255,255,255))]
    for (a,ca),(b,cb) in zip(s,s[1:]):
        if h<=b: f=(h-a)/(b-a); return tuple(int(x+(y-x)*f) for x,y in zip(ca,cb))
    return (255,255,255)
# profile lines through both sites, height above ground (m) every 2 m: name, start lon/lat, end lon/lat
def prof(n,a,b):
    L=math.hypot((b[0]-a[0])*82860,(b[1]-a[1])*111070); k=int(L/2); out=[]
    for j in range(k+1):
        x=a[0]+(b[0]-a[0])*j/k; y=a[1]+(b[1]-a[1])*j/k
        out.append(round(hag[int((la1-y)/(la1-la0)*H)*W+int((x-lo0)/(lo1-lo0)*W)]))
    print(n,'%.0f m'%L,out)
prof('hosp tower E-W',(-87.68445,41.90255),(-87.6820,41.90255)); prof('hosp tower N-S',(-87.68345,41.90315),(-87.68345,41.90170))
prof('hosp west wing N-S',(-87.68395,41.9029),(-87.68395,41.9018)); prof('hosp east N-S',(-87.68265,41.90315),(-87.68265,41.9017))
prof('school E-W',(-87.6868,41.9026),(-87.6855,41.9026)); prof('school bridge N-S',(-87.6863,41.9036),(-87.6863,41.9023)); prof('hosp bridge N-S',(-87.68332,41.9034),(-87.68332,41.9027))
im.putdata([col(h) for h in hag]); im.resize((W*2,H*2),0).save('lidar-hag.png')
E0=json.load(open('osm.json'))['elements']
def rings(e): return [e['geometry']] if 'geometry' in e else [m['geometry'] for m in e.get('members',[]) if m.get('role')=='outer' and 'geometry' in m]
for i in (209388596,209394693,209389648,16147211,209851461,209849980,209389388,209388544,1089796836,1089796837):
    es=[e for e in E0 if e['id']==i]
    if not es: print(i,'none'); continue
    m=Image.new('1',(W,H)); d=ImageDraw.Draw(m)
    for r in rings(es[0]): d.polygon([((p['lon']-lo0)/(lo1-lo0)*W,(la1-p['lat'])/(la1-la0)*H) for p in r],fill=1)
    k=[j for j,v in enumerate(m.get_flattened_data()) if v]; h=sorted(hag[j] for j in k); g=sorted(dt[j] for j in k); s=sorted(ds[j] for j in k)
    hist={}
    for x in h: hist[round(x)]=hist.get(round(x),0)+1
    print(i,es[0]['tags'].get('building'),'n',len(h),'max %.1f p95 %.1f med %.1f ground ft %.1f'%(h[-1],h[int(len(h)*.95)],h[len(h)//2],g[len(g)//2]),'levels',sorted(((a,b) for a,b in hist.items() if b>len(h)*.03)))
    print('   ring pts',[len(r) for r in rings(es[0])],{k:v for k,v in es[0]['tags'].items() if 'addr' not in k})
