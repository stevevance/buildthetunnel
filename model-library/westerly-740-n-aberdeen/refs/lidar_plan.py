"""Plots the 2022 LiDAR surface over Westerly in the model's local metres, with the OSM outline and road centerlines. Needs numpy, tifffile or PIL, matplotlib, pyproj."""
import numpy as np, sys, io, os, urllib.request, urllib.parse
from PIL import Image
from pyproj import Transformer
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
OUT=sys.argv[1]; C=(-87.65515,41.8951); K=111320*np.cos(np.radians(C[1]))
T=Transformer.from_crs(4326,3435,always_xy=True)
def get(svc,box,n):
  f=f'{OUT}/{svc}.tif'
  if not os.path.exists(f):
    q=urllib.parse.urlencode(dict(bbox=','.join(map(str,box)),bboxSR=3435,imageSR=3435,size=f'{n},{n}',format='tiff',pixelType='F32',interpolation='RSP_NearestNeighbor',f='image'))
    open(f,'wb').write(urllib.request.urlopen(f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{svc}/ImageServer/exportImage?'+q,timeout=90).read())
  return np.array(Image.open(f)).astype(float)
cx,cy=T.transform(*C); R=165; box=(cx-R,cy-R,cx+R,cy+R); n=330
D=get('IL_Cook_DSM_2022',box,n)*.3048006
def at(x,z):
  X,Y=T.transform(C[0]+x/K,C[1]-z/111070); i=((X-box[0])).astype(int).clip(0,n-1); j=((box[3]-Y)).astype(int).clip(0,n-1); return D[j,i]-180.69
if __name__=='__main__':
  g=np.arange(-46,50,.25); X,Z=np.meshgrid(g,g); H=at(X,Z)
  ring=[(-87.6555374,41.8949381),(-87.6551686,41.8953724),(-87.6546711,41.895046),(-87.654765,41.8949691),(-87.6547636,41.8948562),(-87.6553591,41.8948493),(-87.6555374,41.8949381)]
  r=np.array([((a-C[0])*K,(C[1]-b)*111070) for a,b in ring]); print(np.round(r,2))
  fig,ax=plt.subplots(figsize=(13,12)); im=ax.imshow(H,extent=(-46,50,50,-46),vmin=0,vmax=43,cmap='nipy_spectral'); plt.colorbar(im)
  ax.plot(r[:,0],r[:,1],'w-',lw=1)
  for nm,l in dict(og=[(-87.655633,41.89509),(-87.655283,41.895505)],ab=[(-87.654514,41.895008),(-87.65468,41.895115),(-87.655219,41.895464),(-87.655283,41.895505)]).items():
    l=np.array([((a-C[0])*K,(C[1]-b)*111070) for a,b in l]); ax.plot(l[:,0],l[:,1],'m--')
  ax.set_xticks(range(-46,50,4)); ax.set_yticks(range(-46,50,4)); ax.set_xlim(-46,50); ax.set_ylim(50,-46); ax.grid(alpha=.35); plt.tight_layout(); plt.savefig(OUT+'/plan.png',dpi=80)
