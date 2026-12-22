"""NOTE: rewrites measurements.json; the named heights, wells and floors in it were added by hand from its roof grid and the photos.
1229 W Concord: OSM footprint in its own frame and roof heights from the 2022 LiDAR. Usage: measure.py <grid dir>
u runs along the building from its street (west) end to its river end, v from its north face to its south face; metres."""
import json,sys,math,os
import numpy as np
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__)); LON0,LAT0=-87.66,41.9132; KX=111320*math.cos(math.radians(LAT0)); KZ=111070
W,S,E,N=-87.6655,41.9103,-87.6558,41.9176; FT=.3048006096
G={k:np.array(Image.open(f'{sys.argv[1]}/{k}.tif'),dtype=float)*FT for k in('DTM','DSM')}
def at(k,x,z):
    g=G[k]; return float(g[int((N-(LAT0-z/KZ))/(N-S)*g.shape[0]),int((LON0+x/KX-W)/(E-W)*g.shape[1])])
o=[e for e in json.load(open(H+'/../../north-branch-lincoln-yards/refs/osm.json'))['elements'] if e['id']==1008965202][0]
P=[((p['lon']-LON0)*KX,(LAT0-p['lat'])*KZ) for p in o['geometry']]
a,b=max(zip(P,P[1:]),key=lambda s:math.dist(*s)); L=math.dist(a,b); ux,uz=(b[0]-a[0])/L,(b[1]-a[1])/L
if ux<0: ux,uz=-ux,-uz
vx,vz=-uz,ux
uv=[(x*ux+z*uz,x*vx+z*vz) for x,z in P]; u0=min(u for u,_ in uv); v0=min(v for _,v in uv); uv=[(round(u-u0,1),round(v-v0,1)) for u,v in uv]
g=np.median([at('DTM',x,z) for x,z in P]); print('axis deg from east',round(math.degrees(math.atan2(-uz,ux)),2),'uv',uv)
def pt(u,v): return ((u+u0)*ux+(v+v0)*vx,(u+u0)*uz+(v+v0)*vz)
print('DTM ring',[round(at('DTM',*pt(u,v)),1) for u,v in[(-6,15),(20,-6),(50,-6),(80,-6),(100,15),(110,15),(80,40),(40,40)]])
U=max(u for u,_ in uv);V=max(v for _,v in uv); print('size',U,V)
rows=[]
print('roof above 179.3 m; rows v, columns u'); print('      '+' '.join(f'{u:5d}' for u in range(-2,int(U)+22,4)))
for v in range(-2,int(V)+5,2):
    r=[at('DSM',*pt(u,v))-179.3 for u in range(-2,int(U)+22,4)]; rows.append([round(q,1) for q in r]); print(f'{v:4d}  '+' '.join(f'{q:5.1f}' for q in r))
json.dump({'slug':'concord-1229','osm_way':1008965202,'frame':'u east-north-east along the building from the street end, v toward the south face; metres; origin_xz is u=v=0 in x east, z south of -87.6600, 41.9132','axis_deg_north_of_east':round(math.degrees(math.atan2(-uz,ux)),2),'origin_xz':[round(q,2) for q in pt(0,0)],'footprint_uv':uv,'height_base_NAVD88_m':179.3,'roof_grid':{'u0':-2,'du':4,'v0':-2,'dv':2,'height_m':rows}},open(H+'/measurements.json','w'),separators=(',',':'))
