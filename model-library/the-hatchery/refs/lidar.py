# LiDAR grid, 1 m, DSM and DTM around The Hatchery; writes lidar-grid.json (local metres round the centre)
import json,urllib.request,urllib.parse,math,sys,concurrent.futures as cf
LON,LAT=-87.70521,41.88397
KX=111320*math.cos(math.radians(LAT));KY=111070
X=range(-86,80);Z=range(-36,46)
pts=[(x,z) for z in Z for x in X]
def get(svc,ch):
    g={"points":[[LON+x/KX,LAT-z/KY] for x,z in ch],"spatialReference":{"wkid":4326}}
    d=urllib.parse.urlencode(dict(f="json",geometry=json.dumps(g),geometryType="esriGeometryMultipoint",returnFirstValueOnly="true")).encode()
    for t in range(4):
        try:
            r=json.load(urllib.request.urlopen(f"https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_{svc}_2022/ImageServer/getSamples",d,60))
            o=[None]*len(ch)
            for s in r["samples"]:
                try:o[int(s["locationId"])]=round(float(s["value"])*.3048006096,2)
                except: pass
            return o
        except Exception as e: err=e
    print(err,file=sys.stderr);return [None]*len(ch)
out={}
for svc in("DSM","DTM"):
    chs=[pts[i:i+80] for i in range(0,len(pts),80)] if svc=="DSM" else [[p for p in pts if p[0]%4==0 and p[1]%4==0][i:i+80] for i in range(0,900,80)]
    chs=[c for c in chs if c]
    with cf.ThreadPoolExecutor(6) as ex: rs=list(ex.map(lambda c:get(svc,c),chs))
    out[svc]={f"{x},{z}":v for c,r in zip(chs,rs) for (x,z),v in zip(c,r)}
json.dump(out,open("lidar-grid.json","w"))
import statistics as st
g=[v for v in out["DTM"].values() if v]; print("dtm median",st.median(g),min(g),max(g),"missing",sum(v is None for v in out["DSM"].values()))
import numpy as np, matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
A=np.array([[ (out["DSM"][f"{x},{z}"] or 182.9)-182.9 for x in X] for z in Z])
plt.figure(figsize=(17,9)); plt.imshow(A,extent=[-86.5,79.5,45.5,-36.5],cmap="nipy_spectral",vmin=0,vmax=12); plt.colorbar(shrink=.6)
for z in range(-34,45,4):
    for x in range(-84,79,5): plt.text(x,z,f"{A[z+36][x+86]:.1f}",fontsize=6.5,color="w" if A[z+36][x+86]<3 or A[z+36][x+86]>9 else "k",ha="center")
plt.xticks(range(-85,80,5));plt.yticks(range(-35,45,5));plt.grid(alpha=.3);plt.tight_layout();plt.savefig("lidar.png",dpi=95)
