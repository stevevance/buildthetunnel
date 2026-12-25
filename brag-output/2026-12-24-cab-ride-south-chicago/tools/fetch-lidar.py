
import sys,json,math,io,os,urllib.request,urllib.parse,ssl,time
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
src=open(sys.argv[1]).read()
ns={}
exec(src[src.index('def sp(lon,lat):'):src.index("cx,cy=sp(lon0,lat0)")],{'math':math,'urllib':urllib,'ssl':ssl,'time':time,'json':json},ns) if False else None
g={'math':math,'urllib':urllib,'ssl':ssl,'time':time,'json':json}
exec(src[src.index('def sp(lon,lat):'):src.index("cx,cy=sp(lon0,lat0)")],g)
sp,get=g['sp'],g['get']
B='https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer'
x0,y0=sp(-87.5965,41.7225);x1,y1=sp(-87.5400,41.7850)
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
np.savez_compressed(sys.argv[2],DTM=out['DTM'],DSM=out['DSM'],x0=x0,y1=y0+ny*T,R=R)
print(out['DTM'].shape,np.nanmin(out['DTM']),np.nanmax(out['DTM']),np.nanmax(out['DSM']))
