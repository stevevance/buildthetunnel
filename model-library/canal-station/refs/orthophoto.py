
import json,urllib.request,urllib.parse,sys,math
from pyproj import Transformer
from PIL import Image,ImageDraw
import io,os,ssl
HERE=os.path.dirname(os.path.abspath(__file__))
CTX=ssl.create_default_context(cafile='/opt/homebrew/etc/ca-certificates/cert.pem')
t=Transformer.from_crs(4326,3435,always_xy=True)
lon0,lat0=-87.638696,41.871227
kx=111320*math.cos(math.radians(lat0));kz=111070
def ft(x,z): return t.transform(lon0+x/kx,lat0-z/kz)
def get(x0,z0,x1,z1,ppm,out,svc='CookOrtho2025'):
    a=ft(x0,z1);b=ft(x1,z0);w=int((x1-x0)*ppm);h=int((z1-z0)*ppm)
    p=dict(bbox=f'{a[0]},{a[1]},{b[0]},{b[1]}',bboxSR=3435,imageSR=3435,size=f'{w},{h}',f='json',format='jpg')
    j=json.load(urllib.request.urlopen('https://gis.cookcountyil.gov/imagery/rest/services/'+svc+'/ImageServer/exportImage?'+urllib.parse.urlencode(p),timeout=90,context=CTX))
    im=Image.open(io.BytesIO(urllib.request.urlopen(j['href'],timeout=90,context=CTX).read())).convert('RGB'); im.save(out)
    print(out,im.size,(j['extent']['xmax']-j['extent']['xmin'])*.3048,(j['extent']['ymax']-j['extent']['ymin'])*.3048)
    # overlay a 10 m grid (local metres) with OSM outline
    e=j['extent']; d=ImageDraw.Draw(im)
    P=lambda x,z:((ft(x,z)[0]-e['xmin'])/(e['xmax']-e['xmin'])*im.size[0],(e['ymax']-ft(x,z)[1])/(e['ymax']-e['ymin'])*im.size[1])
    for k in range(int(x0//10)*10,int(x1)+10,10):
        d.line([P(k,z0),P(k,z1)],fill=(255,255,0) if k%50==0 else (90,200,255),width=1); d.text(P(k,z0+1),str(k),fill=(255,0,0))
    for k in range(int(z0//10)*10,int(z1)+10,10):
        d.line([P(x0,k),P(x1,k)],fill=(255,255,0) if k%50==0 else (90,200,255),width=1); d.text(P(x0+.5,k),str(k),fill=(255,0,0))
    o=[(( q['lon']-lon0)*kx,(lat0-q['lat'])*kz) for w in json.load(open(os.path.join(HERE,'../private/pack-lidar/osm.json')))['elements'] if w['id']==152449871 for q in w['geometry']]
    d.line([P(*q) for q in o],fill=(255,0,255),width=2)
    if 'all' in out: print([(round(x,1),round(z,1)) for x,z in o])
    im.save(out.replace('.jpg','-g.jpg'))
D=os.path.join(HERE,'../private/')
get(-70,-95,75,95,8,D+'all.jpg')
get(-60,-85,45,5,16,D+'n.jpg')
get(-60,-5,45,85,16,D+'s.jpg')
