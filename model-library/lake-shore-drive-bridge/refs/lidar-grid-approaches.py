import sys,math,json,importlib.util
from concurrent.futures import ThreadPoolExecutor
spec=importlib.util.spec_from_file_location("lp","/Users/stevevance/.claude/skills/cook-county-lidar/scripts/lidar_profile.py")
lp=importlib.util.module_from_spec(spec); spec.loader.exec_module(lp)
REF=(-87.6141,41.8885); k=111320*math.cos(math.radians(REF[1]))
pts=[]
for z in range(-330,352,3):
    for x in range(-40,106,3):
        pts.append((x,z))
ll=[(REF[0]+x/k, REF[1]-z/111070) for x,z in pts]
chunks=[ll[i:i+80] for i in range(0,len(ll),80)]
def run(kind):
    with ThreadPoolExecutor(6) as ex: res=list(ex.map(lambda c: lp.samples(kind,c), chunks))
    return [v for r in res for v in r]
out={'pts':pts,'dsm':run('DSM'),'dtm':run('DTM')}
json.dump(out,open('private/lidar_grid_approaches.json','w'))
print(len(pts), out['dsm'][:3], out['dtm'][:3])
