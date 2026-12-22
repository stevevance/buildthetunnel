"""Roof in the building's own frame: 2022 LiDAR surface (left) beside the 2025 orthophoto (right). Usage: roof-compare.py <grid dir> <out.png>"""
import json,sys,os,math
import numpy as np
from PIL import Image
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
H=os.path.dirname(os.path.abspath(__file__)); M=json.load(open(H+'/measurements.json')); LON0,LAT0=-87.66,41.9132; KX=111320*math.cos(math.radians(LAT0)); KZ=111070
a=math.radians(M['axis_deg_north_of_east']); ux,uz=math.cos(a),-math.sin(a); vx,vz=-uz,ux; ox,oz=M['origin_xz']
U,V=np.meshgrid(np.arange(-12,130,.2),np.arange(-14,50,.2)); X=ox+U*ux+V*vx; Z=oz+U*uz+V*vz; lon=LON0+X/KX; lat=LAT0-Z/KZ
def s(im,b): W,S,E,N=b; h,w=im.shape[:2]; return im[((N-lat)/(N-S)*h).astype(int).clip(0,h-1),((lon-W)/(E-W)*w).astype(int).clip(0,w-1)]
d=s(np.array(Image.open(sys.argv[1]+'/DSM.tif'),dtype=float)*.3048006096,(-87.6655,41.9103,-87.6558,41.9176))-179.3
o=s(np.array(Image.open(H+'/../private/ortho2025.jpg')),(-87.6598,41.9125,-87.6576,41.9138))
f,x=plt.subplots(2,1,figsize=(14,13)); e=(-12,130,50,-14)
i=x[0].imshow(d,extent=e,cmap='nipy_spectral',vmin=-4,vmax=48); plt.colorbar(i,ax=x[0]); x[1].imshow(o,extent=e)
for q in x: q.plot(*zip(*M['footprint_uv']),'w-',lw=1); q.set_xticks(range(-10,130,10)); q.set_yticks(range(-10,50,5)); q.grid(alpha=.25)
x[0].set_title('2022 LiDAR surface, m above 179.3 m NAVD88 (ISGS)'); x[1].set_title('2025 orthophoto (Cook County)'); plt.tight_layout(); plt.savefig(sys.argv[2],dpi=75)
