# Cook County's 2022 LiDAR for the Howard to Davis stretch, from the ISGS image services:  uv run --no-project --with numpy --with pillow python tools/fetch-lidar.py cache/lidar.npz
import sys,math,io,time,urllib.request,urllib.parse
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
def sp(lon,lat):
    a=6378137.0;f=1/298.257222101;e2=f*(2-f);ep=e2/(1-e2);k=0.999975;l0=math.radians(-88-20/60);p0=math.radians(36+40/60)
    M=lambda p:a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-(35*e2**3/3072)*math.sin(6*p))
    p=math.radians(lat);l=math.radians(lon);n=a/math.sqrt(1-e2*math.sin(p)**2);t=math.tan(p)**2;c=ep*math.cos(p)**2;q=(l-l0)*math.cos(p)
    x=k*n*(q+(1-t+c)*q**3/6+(5-18*t+t*t+72*c-58*ep)*q**5/120)+300000
    y=k*(M(p)-M(p0)+n*math.tan(p)*(q*q/2+(5-t+9*c+4*c*c)*q**4/24+(61-58*t+t*t)*q**6/720))
    return x*3937/1200,y*3937/1200

def get(u,p):
    for k in range(4):
        try:return urllib.request.urlopen(u+'?'+urllib.parse.urlencode(p),timeout=60).read()
        except Exception as e:
            if k==3:raise
            time.sleep(2*2**k)
B='https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer'
x0,y0=sp(-87.7060,42.0080);x1,y1=sp(-87.6640,42.0700)
x0,y0=math.floor(x0/100)*100,math.floor(y0/100)*100
R=4.0;T=2000  # ft/px, ft per tile
nx=math.ceil((x1-x0)/T);ny=math.ceil((y1-y0)/T);n=int(T/R)
out={k:np.full((ny*n,nx*n),np.nan,'f4') for k in('DTM','DSM')}
def one(a):
    k,i,j=a;box=(x0+i*T,y0+j*T,x0+(i+1)*T,y0+(j+1)*T)
    p=dict(bbox=','.join(map(str,box)),bboxSR=3435,imageSR=3435,size=f'{n},{n}',f='image',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation')
    d=get(B%k+'/exportImage',p);A=np.array(Image.open(io.BytesIO(d))).astype('f4')
    A[(A<-1000)|(A>1e5)]=np.nan
    out[k][(ny-1-j)*n:(ny-j)*n,i*n:(i+1)*n]=A
    return 1
jobs=[(k,i,j) for k in out for i in range(nx) for j in range(ny)]
bad=[]
def safe(a):
    try: return one(a)
    except Exception as e: bad.append((a,str(e)[:80]));return 0
with ThreadPoolExecutor(6) as ex: print(sum(ex.map(safe,jobs)),'of',len(jobs),bad[:4])
np.savez_compressed(sys.argv[1],DTM=out['DTM'],DSM=out['DSM'],x0=x0,y1=y0+ny*T,R=R)
print(out['DTM'].shape,np.nanmin(out['DTM']),np.nanmax(out['DTM']),np.nanmax(out['DSM']))
