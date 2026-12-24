"""Straightened views of the road for tracing: samples the 2025 aerial and the 2022 LiDAR along the OSM centreline.
Local metres round C (x east, z south). Writes private/{dtm,dsm}.npy (0.5 m grid) and private/strip-*.jpg."""
import json,math,io,urllib.request,urllib.parse,numpy as np
from PIL import Image,ImageDraw
from pyproj import Transformer
C=(-87.6329,41.8612);KX=111320*math.cos(math.radians(C[1]));KZ=111070
L=lambda lon,lat:((lon-C[0])*KX,(C[1]-lat)*KZ)
X0,X1,Z0,Z1=-340,260,-700,800
GW=(X1-X0)*2+1
T=Transformer.from_crs(4326,3435,always_xy=True)
def grid(svc):
    p=f'private/{svc}.npy'
    try:return np.load(p)
    except FileNotFoundError:pass
    ex=[T.transform(C[0]+x/KX,C[1]-z/KZ) for x in(X0-5,X1+5) for z in(Z0-5,Z1+5)]
    a,b,c,d=min(e[0] for e in ex),min(e[1] for e in ex),max(e[0] for e in ex),max(e[1] for e in ex)
    w,h=int((c-a)/1.64),int((d-b)/1.64)
    q=urllib.parse.urlencode(dict(bbox=f'{a},{b},{c},{d}',bboxSR=3435,imageSR=3435,size=f'{w},{h}',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',f='json'))
    j=json.load(urllib.request.urlopen(f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{svc.upper()}_2022/ImageServer/exportImage?{q}',timeout=90))
    e=j['extent'];im=np.array(Image.open(io.BytesIO(urllib.request.urlopen(j['href'],timeout=90).read())))
    xs=np.arange(X0,X1+.01,.5);zs=np.arange(Z0,Z1+.01,.5);gx,gz=np.meshgrid(xs,zs)
    E,N=T.transform(C[0]+gx/KX,C[1]-gz/KZ)
    px=((E-e['xmin'])/(e['xmax']-e['xmin'])*im.shape[1]-.5).round().astype(int).clip(0,im.shape[1]-1)
    py=((e['ymax']-N)/(e['ymax']-e['ymin'])*im.shape[0]-.5).round().astype(int).clip(0,im.shape[0]-1)
    g=(im[py,px]*.3048006).astype('f4');np.save(p,g);return g
dtm,dsm=grid('dtm'),grid('dsm')
def at(g,x,z):
    i=np.clip(((np.asarray(z)-Z0)*2).round().astype(int),0,g.shape[0]-1);j=np.clip(((np.asarray(x)-X0)*2).round().astype(int),0,g.shape[1]-1);return g[i,j]
# the packs' aerials are north-up on the state plane grid, turned 0.47 degrees from true north: go through EPSG:3435 (else 2 m off at their ends)
def corridor():   # the 2025 aerial of the freight line's corridor south of the packs, same size and grid as theirs
    import os,ssl
    if os.path.exists('private/pack-corridor/ortho.jpg'):return
    os.makedirs('private/pack-corridor',exist_ok=True);e,n=T.transform(-87.6347,41.8567);h=270/.3048006
    q=urllib.parse.urlencode(dict(bbox=f'{e-h},{n-h},{e+h},{n+h}',bboxSR=3435,imageSR=3435,size='1770,1770',format='jpg',f='json'));X=ssl.create_default_context(cafile='/opt/homebrew/etc/ca-certificates/cert.pem')
    j=json.load(urllib.request.urlopen('https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?'+q,timeout=90,context=X));open('private/pack-corridor/ortho.jpg','wb').write(urllib.request.urlopen(j['href'],timeout=90,context=X).read())
corridor()
O=[(np.array(Image.open(f'private/pack-{p}/ortho.jpg').convert('RGB')),T.transform(*c)) for p,c in(('south',(-87.6325,41.8598)),('north',(-87.6332,41.8645)),('corridor',(-87.6347,41.8567)))]
def ortho(x,z):
    x,z=np.asarray(x,float),np.asarray(z,float);out=np.zeros(x.shape+(3,),'u1')
    E,N=T.transform(C[0]+x/KX,C[1]-z/KZ)
    for im,(oe,on) in O:
        k=im.shape[0]/540;i=(((on-N)*.3048006+270)*k).round().astype(int);j=(((E-oe)*.3048006+270)*k).round().astype(int)
        ok=(i>=0)&(j>=0)&(i<im.shape[0])&(j<im.shape[1]);out[ok]=im[i[ok],j[ok]]
    return out
def ways():
    w={}
    for p in('south','north'):
        for e in json.load(open(f'private/pack-{p}/osm.json'))['elements']:
            if e['type']=='way' and e.get('geometry'):w[e['id']]=(e.get('tags',{}),[L(g['lon'],g['lat']) for g in e['geometry']])
    return w
def resample(P,d):
    P=np.array(P,float);s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];t=np.arange(0,s[-1],d)
    return np.c_[np.interp(t,s,P[:,0]),np.interp(t,s,P[:,1])]
from scipy.ndimage import gaussian_filter1d
def centreline():
    """OSM's centreline, Roosevelt Rd to 18th St, smoothed: rows of x, z, one per metre; and unit vectors pointing east of it."""
    W=ways();P=W[1496820512][1]+W[1483965132][1][::-1][1:]+W[1483965133][1][1:]+W[1483965131][1][1:]+W[1483965138][1][::-1][1:]+W[1483965139][1][1:]+W[1350146599][1][1:]+W[294844162][1][1:]+W[1243008248][1][1:]
    P=resample(P,1.0);P=gaussian_filter1d(P,7,axis=0,mode='nearest');d=np.gradient(P,axis=0);d/=np.hypot(*d.T)[:,None];return P,np.c_[d[:,1],-d[:,0]]
