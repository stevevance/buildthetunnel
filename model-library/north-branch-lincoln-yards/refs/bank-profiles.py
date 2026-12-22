"""Bank heights every 5 m along OSM's river edge, from the 2022 LiDAR grids (lidar-grid.py). Usage: bank-profiles.py <grid dir>
Local metres: x east, z south of -87.6600, 41.9132 (the stadium's frame). Heights NAVD88 metres."""
import json,sys,math,os
import numpy as np
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__)); LON0,LAT0=-87.66,41.9132; KX=111320*math.cos(math.radians(LAT0)); KZ=111070
W,S,E,N=-87.6655,41.9103,-87.6558,41.9176; FT=.3048006096
G={k:np.array(Image.open(f'{sys.argv[1]}/{k}.tif'),dtype=float)*FT for k in('DTM','DSM')}
def at(k,x,z):
    lon=LON0+x/KX; lat=LAT0-z/KZ; g=G[k]; r=int((N-lat)/(N-S)*g.shape[0]); c=int((lon-W)/(E-W)*g.shape[1])
    return float(g[r,c]) if 0<=r<g.shape[0] and 0<=c<g.shape[1] else float('nan')
ways={e['id']:e for e in json.load(open(H+'/osm-river.json'))['elements']}
out={'frame':'x east, z south of -87.6600, 41.9132; metres; NAVD88','step_m':5}
wl=min(at('DTM',x,z) for x in range(-430,330,10) for z in range(-430,250,10)); hist=[at('DTM',x,z) for x in range(-430,330,10) for z in range(-430,250,10)]
print('water (flat minimum)',round(wl,2),'share of samples within 0.05 m',round(sum(h<wl+.05 for h in hist)/len(hist),3))
out['water_m']=round(float(wl),2)
for name,wid,side in(('west_south',494496772,1),('east_north',406711326,1)):
    P=[((p['lon']-LON0)*KX,(LAT0-p['lat'])*KZ) for p in ways[wid]['geometry']]
    if P[0][1]>P[-1][1]: P=P[::-1]                         # north to south
    d=0;S0=[];carry=0
    for a,b in zip(P,P[1:]):
        L=math.dist(a,b)
        if L<.05: continue
        t=carry
        while t<L:
            x=a[0]+(b[0]-a[0])*t/L; z=a[1]+(b[1]-a[1])*t/L
            if -440<z<262 and -430<x<330: S0.append((x,z,(b[0]-a[0])/L,(b[1]-a[1])/L))
            t+=5
        carry=t-L
    # one landward side for the whole bank: the side whose ground 8 m in is higher on average
    def land(s): return np.nanmean([at('DTM',x-s*tz*8,z+s*tx*8) for x,z,tx,tz in S0])
    s=1 if land(1)>land(-1) else -1; rows=[]
    for i,(x,z,tx,tz) in enumerate(S0):
        n=(-s*tz,s*tx); f=lambda k,o:at(k,x+n[0]*o,z+n[1]*o)
        near=[f('DTM',o/2) for o in range(-6,13)]            # -3 to 6 m
        jump=max(range(len(near)-2),key=lambda j:near[j+2]-near[j])  # steepest metre
        rows.append(dict(i=i,x=round(x,1),z=round(z,1),lon=round(LON0+x/KX,6),lat=round(LAT0-z/KZ,6),h1=round(f('DTM',1.5)-wl,2),h3=round(f('DTM',3)-wl,2),h5=round(f('DTM',5)-wl,2),h10=round(f('DTM',10)-wl,2),h20=round(f('DTM',20)-wl,2),step=round(near[jump+2]-near[jump],2),step_at=(jump-6)/2+.5,veg=round(max(f('DSM',o)-f('DTM',o) for o in(1,2,4,6,8)),1)))
    out[name]=rows; print(name,len(rows))
json.dump(out,open(H+'/bank-profiles.json','w'),separators=(',',':'))
