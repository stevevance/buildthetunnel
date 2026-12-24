# Fetches Cook County's 2022 LiDAR surface (ISGS) over the store in EPSG:3435, places it by the extent the server returns, and
# prints each wall's position beside the model's outline (the squeeze test), then roof heights in m above the street (180.5 m NAVD88).
# Coordinates: meters from TARGET_DIVISION_CENTRE, x east, z south. Needs Pillow. Writes dsm.tif in the current directory.
import math,json,urllib.request,urllib.parse,sys
from PIL import Image,ImageDraw
LON0,LAT0=-87.64424,41.90427
KX=111320*math.cos(math.radians(LAT0));KY=111070
def tm(lon,lat):
    a=6378137.0;f=1/298.257222101;e2=f*(2-f);k0=0.999975
    p0=math.radians(36+40/60);l0=math.radians(-(88+20/60));p=math.radians(lat);l=math.radians(lon)
    def M(p):return a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p))
    ep=e2/(1-e2);N=a/math.sqrt(1-e2*math.sin(p)**2);T=math.tan(p)**2;C=ep*math.cos(p)**2;A=(l-l0)*math.cos(p)
    x=k0*N*(A+(1-T+C)*A**3/6+(5-18*T+T*T+72*C-58*ep)*A**5/120)+300000
    y=k0*(M(p)-M(p0)+N*math.tan(p)*(A*A/2+(5-T+9*C+4*C*C)*A**4/24))
    s=3937/1200
    return x*s,y*s
def ll(x,z):return LON0+x/KX,LAT0-z/KY
class Im:
    def __init__(s,svc,out,m,ftpx,extra={}):
        c=[tm(*ll(x,z)) for x in(-m[0],m[1]) for z in(-m[2],m[3])]
        b=[min(q[0] for q in c),min(q[1] for q in c),max(q[0] for q in c),max(q[1] for q in c)]
        w=round((b[2]-b[0])/ftpx);h=round((b[3]-b[1])/ftpx);b[2]=b[0]+w*ftpx;b[3]=b[1]+h*ftpx
        q=dict(bbox=','.join(map(str,b)),bboxSR=3435,imageSR=3435,size=f'{w},{h}',f='json',**extra)
        r=json.load(urllib.request.urlopen(svc+'/exportImage?'+urllib.parse.urlencode(q),timeout=90))
        s.e=r['extent'];print(out,'asked',[round(v,1) for v in b],w,h,'got',{k:round(v,1) for k,v in s.e.items() if k!='spatialReference'},r['width'],r['height'])
        urllib.request.urlretrieve(r['href'],out);s.im=Image.open(out);s.w,s.h=s.im.size
    def px(s,x,z):
        X,Y=tm(*ll(x,z));e=s.e
        return (X-e['xmin'])/(e['xmax']-e['xmin'])*s.w,(e['ymax']-Y)/(e['ymax']-e['ymin'])*s.h
import pickle
D='./'
SW,SE,NE,NW=[-67.6,49.5],[71.0,48.9],[68.4,-52.0],[-69.8,-48.8]
I='https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_DSM_2022/ImageServer'
import time
for k in range(2):
  try: s=Im(I,D+'dsm.tif',(82,90,68,72),1.0,{'format':'tiff','pixelType':'F32','interpolation':'RSP_NearestNeighbor'});break
  except Exception as ex: print('try',k,ex)
a=s.im;print(a.mode)
def h(x,z):
    i,j=s.px(x,z);return a.getpixel((min(s.w-1,max(0,int(i))),min(s.h-1,max(0,int(j)))))*0.3048006-180.5
def edge(x0,z0,dx,dz,lv=8):  # walk inward from outside by 0.1 m, first sustained crossing
    for k in range(0,200):
        if all(h(x0+dx*(k*.1+q),z0+dz*(k*.1+q))>lv for q in(0,.6,1.2)):return round(x0*abs(dx)+z0*abs(dz)+(dx+dz)*k*.1,1)
import statistics as st
L=lambda p,q,t:p+(q-p)*t
r={}
for n,f in {'W':lambda t:(edge(-78,L(NW[1],SW[1],t),1,0),L(NW[0],SW[0],t)),'E':lambda t:(edge(79,L(NE[1],SE[1],t),-1,0),L(NE[0],SE[0],t)),'N':lambda t:(edge(L(NW[0],NE[0],t),-60,0,1),L(NW[1],NE[1],t)),'S':lambda t:(edge(L(SW[0],SE[0],t),59,0,-1),L(SW[1],SE[1],t))}.items():
    r[n]=[(round(t,2),)+tuple(round(v,1) if v is not None else None for v in f(t)) for t in [.03,.08,.15,.25,.35,.45,.55,.65,.75,.85,.92,.97]];print(n,'(t, lidar, model)',r[n])
W=[[round(h(x,z),1) for x in range(-66,72,6)] for z in range(-48,50,6)]
for z,w in zip(range(-48,50,6),W):print(z,w)
