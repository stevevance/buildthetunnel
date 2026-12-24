
import json,urllib.request,urllib.parse,sys,math,re,os
import numpy as np
from PIL import Image,ImageDraw
Image.MAX_IMAGE_PIXELS=None
S=sys.argv[1];M=sys.argv[2]
lon0,lat0=-87.6155,41.8524;kx=111320*math.cos(math.radians(lat0));kz=111070
X0,X1,Z0,Z1=-570,450,-400,470
bb=[lon0+X0/kx,lat0-Z1/kz,lon0+X1/kx,lat0-Z0/kz]
def get(url,sz,extra,out):
    h=sz; w=round(h*(bb[2]-bb[0])/(bb[3]-bb[1]))
    q=dict(bbox=','.join(map(str,bb)),bboxSR=4326,imageSR=4326,size=f'{w},{h}',f='json',**extra)
    j=json.loads(urllib.request.urlopen(url+'/exportImage?'+urllib.parse.urlencode(q),timeout=90).read())
    e=j['extent'];urllib.request.urlretrieve(j['href'],out)
    return [(e['xmin']-lon0)*kx,(e['xmax']-lon0)*kx,(lat0-e['ymax'])*kz,(lat0-e['ymin'])*kz]
I='https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer'
ext={}
ext['ortho']=get('https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer',3480,dict(format='jpgpng',interpolation='RSP_BilinearInterpolation'),S+'/ortho.png')
for k in('DSM','DTM'): ext[k]=get(I%k,1740,dict(format='tiff',pixelType='F32',interpolation='RSP_NearestNeighbor'),S+'/'+k+'.tif')
json.dump(ext,open(S+'/ext.json','w'));print(ext)
def norm(im,e,s):
    a=(e[1]-e[0])/im.width;b=(e[3]-e[2])/im.height
    return im.transform((int((X1-X0)*s),int((Z1-Z0)*s)),Image.AFFINE,(1/s/a,0,(X0-e[0])/a,0,1/s/b,(Z0-e[2])/b),Image.BILINEAR if im.mode=='RGB' else Image.NEAREST)
o=norm(Image.open(S+'/ortho.png').convert('RGB'),ext['ortho'],4);o.save(S+'/ortho4.png')
g={k:np.array(norm(Image.open(S+'/'+k+'.tif'),ext[k],2)).astype(float)*.3048006 for k in('DSM','DTM')}
h=g['DSM']-181.1;np.save(S+'/h.npy',h);np.save(S+'/dtm.npy',g['DTM']-181.1)
src=open(M+'/mccormick-place.js').read();D={}
for m in re.finditer(r'^  (\w+): (\[[-\d.,]+\]),',src,re.M): D[m[1]]=json.loads(m[2])
json.dump(D,open(S+'/D.json','w'))
def draw(im,s):
    d=ImageDraw.Draw(im)
    for k,c in dict(north='red',south='red',westNorth='cyan',westHall='cyan',westLink='cyan',west='yellow',lakeRoof='red',lakeGlass='yellow',concourse='lime',skyBridge='lime',skyBridgeEast='lime').items():
        r=D[k];p=[((r[i]-X0)*s,(r[i+1]-Z0)*s) for i in range(0,len(r),2)];d.line(p+[p[0]],fill=c,width=2)
    return im
a=draw(o.resize((1530,1305)),1.5)
import matplotlib;from matplotlib import colormaps
hc=Image.fromarray((colormaps['nipy_spectral'](np.clip((h+6)/56,0,1))[:,:,:3]*255).astype('uint8')).resize((1530,1305))
draw(hc,1.5)
a.save(S+'/ov-o.jpg',quality=85);hc.save(S+'/ov-h.png')
# outline agreement: roof share inside, and edge offset by best shift
def mask(r,s=2):
    im=Image.new('1',(h.shape[1],h.shape[0]));ImageDraw.Draw(im).polygon([((r[i]-X0)*s,(r[i+1]-Z0)*s) for i in range(0,len(r),2)],fill=1);return np.array(im)
for k in('north','south','westNorth','westHall','westLink','west','lakeRoof','concourse','skyBridge','skyBridgeEast'):
    m=mask(D[k]);v=h[m];hi=h>6
    best=max(((np.logical_and(np.roll(np.roll(m,dz,0),dx,1),hi).sum()-0.5*np.roll(np.roll(m,dz,0),dx,1).sum()*0,-abs(dx)-abs(dz),dx/2,dz/2) for dx in range(-12,13,2) for dz in range(-12,13,2)))
    print(k,'area',round(m.sum()/4),'share>6m',round((v>6).mean(),3),'pct10/50/90/99',np.round(np.percentile(v,[10,50,90,99]),1),'best shift m',best[2:],'gain',round(best[0]/max(1,np.logical_and(m,hi).sum())-1,4))
