"""Samples the ISGS 2022 Cook DSM/DTM on a grid over each tower's OSM outline (plus a margin) and prints height maps.
Usage: python3 lidar-grid.py <osm-footprints.json> <out.csv> [step_m]. Local metres: x east, z south of LON0, LAT0."""
import json,sys,math,urllib.request,urllib.parse,csv,statistics as st
from concurrent.futures import ThreadPoolExecutor
LA0,LO0=41.8830,-87.6250; KX=111320*math.cos(math.radians(LA0)); KZ=111070; FT=0.3048006096
DSM=sys.argv[4] if len(sys.argv)>4 else "IL_Cook_DSM_2022"; DTM=DSM.replace("DSM","DTM")
osm=json.load(open(sys.argv[1]))['towers']; step=float(sys.argv[3]) if len(sys.argv)>3 else 2
def samp(a):
    svc,pts=a
    g=json.dumps({'points':[[LO0+x/KX,LA0-z/KZ] for x,z in pts],'spatialReference':{'wkid':4326}})
    d=urllib.parse.urlencode({'geometry':g,'geometryType':'esriGeometryMultipoint','returnFirstValueOnly':'true','interpolation':'RSP_NearestNeighbor','f':'json'}).encode()
    for t in range(4):
        try:
            s=json.load(urllib.request.urlopen(f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{svc}/ImageServer/getSamples',d,timeout=60))['samples']
            o=[None]*len(pts)
            for q in s:
                try:o[q['locationId']]=float(q['value'])*FT
                except ValueError:pass
            return o
        except Exception as e: err=e
    print('FAILED',svc,err,file=sys.stderr); return [None]*len(pts)
def many(svc,pts):
    ch=[pts[i:i+75] for i in range(0,len(pts),75)]
    with ThreadPoolExecutor(8) as ex: return sum(ex.map(samp,[(svc,c) for c in ch]),[])
rows=[]
for k,ways in osm.items():
    r=[p for w in ways.values() for p in w['xz_m']]
    x0,x1,z0,z1=min(p[0] for p in r)-6,max(p[0] for p in r)+6,min(p[1] for p in r)-6,max(p[1] for p in r)+6
    xs=[x0+i*step for i in range(int((x1-x0)/step)+1)]; zs=[z0+i*step for i in range(int((z1-z0)/step)+1)]
    pts=[(x,z) for z in zs for x in xs]
    a=many(DSM,pts); b=many("IL_Cook_DTM_2022",pts)
    g=[v for v in b if v]; print(f'\n{k}: DTM min/median {min(g):.2f}/{st.median(g):.2f}; heights above 181.2 m; x0={x0:.1f} z0={z0:.1f} step={step}')
    print('  z\\x '+''.join(f'{x:5.0f}' for x in xs))
    for j,z in enumerate(zs): print(f'{z:6.0f}'+''.join('    .' if v is None else f'{v-181.2:5.0f}' for v in a[j*len(xs):(j+1)*len(xs)]))
    rows+= [(k,round(p[0],2),round(p[1],2),u,v) for p,u,v in zip(pts,a,b)]
w=csv.writer(open(sys.argv[2],'w')); w.writerow(['tower','x_m','z_m','dsm_m_navd88','dtm_m_navd88']); w.writerows([(r[0],r[1],r[2],*(None if v is None else round(v,2) for v in r[3:])) for r in rows])
