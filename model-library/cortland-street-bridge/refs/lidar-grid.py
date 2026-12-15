# DSM/DTM grid round the Cortland St bridge, 1.2 m step, local metres from C (x east, z south); plot with OSM outline.
import math,json,importlib.util
from concurrent.futures import ThreadPoolExecutor
spec=importlib.util.spec_from_file_location("lp","/Users/stevevance/.claude/skills/cook-county-lidar/scripts/lidar_profile.py")
lp=importlib.util.module_from_spec(spec); spec.loader.exec_module(lp)
C=(-87.66429,41.91694); k=111320*math.cos(math.radians(C[1]))
xs=[i*1.2 for i in range(-30,31)]; zs=[i*1.2 for i in range(-22,23)]
pts=[(x,z) for z in zs for x in xs]
ll=[(C[0]+x/k, C[1]-z/111070) for x,z in pts]
ch=[ll[i:i+80] for i in range(0,len(ll),80)]
def run(kind):
    with ThreadPoolExecutor(6) as ex: r=list(ex.map(lambda c: lp.samples(kind,c), ch))
    return [v for a in r for v in a]
dsm=run('DSM'); dtm=run('DTM')
json.dump({'C':C,'xs':xs,'zs':zs,'dsm':dsm,'dtm':dtm},open('lidar-grid.json','w'))
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
nx=len(xs); g=[[ (dsm[j*nx+i] or 0) for i in range(nx)] for j in range(len(zs))]
osm=json.load(open('osm2.json'))
fig,ax=plt.subplots(figsize=(9,7))
im=ax.imshow(g,extent=[xs[0],xs[-1],zs[-1],zs[0]],vmin=175,vmax=190,cmap='terrain')
for e in osm['elements']:
    if e['id']==705792408:
        p=[((q['lon']-C[0])*k,(C[1]-q['lat'])*111070) for q in e['geometry']]; ax.plot(*zip(*p),'r-')
        print('outline local', [(round(a,1),round(b,1)) for a,b in p])
plt.colorbar(im,label='DSM m NAVD88'); ax.set_title('DSM 2022, Cortland St bridge (x east, z south, m)'); ax.grid(alpha=.3)
plt.savefig('lidar-dsm-grid.png',dpi=110)
