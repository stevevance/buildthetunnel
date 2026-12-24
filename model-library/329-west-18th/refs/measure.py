# Roof strip, parapets and unit positions from the pack's LiDAR grid (2 ft, metres above the DTM), in local metres;
# and absolute DSM/DTM samples (NAVD88, metres) at chosen points.
import numpy as np,sys,math,json,urllib.request,urllib.parse,re
N=np.load("model-library/329-west-18th/private/pack/ndsm.npy"); n=N.shape[0]; px=2*0.3048006
print(n, n*px)
src=open("tools/site-pack.py").read().split("\ndef get(")[0].split("if len(sys.argv)")[0]
ns={"lon0":-87.63617,"lat0":41.8573}
t=open("tools/site-pack.py").read(); i=t.index("def sp("); j=t.index("UA=")
exec("import math\n"+t[i:j],ns)
kx=111320*math.cos(math.radians(41.8573)); kz=111070
SV="https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/%s/ImageServer/getSamples"
def samp(name,pts):
    P=[list(ns["sp"](-87.63617+x/kx,41.8573-z/kz)) for x,z in pts]
    q=urllib.parse.urlencode(dict(geometry=json.dumps(dict(points=P,spatialReference=dict(wkid=3435))),geometryType="esriGeometryMultipoint",returnFirstValueOnly="true",f="json"))
    d=json.load(urllib.request.urlopen(SV%name+"?"+q,timeout=60))
    if "samples" not in d: print(d); return [0]*len(pts)
    o=[None]*len(pts)
    for s in d["samples"]: o[s["locationId"]]=round(float(s["value"])*.3048006,2)
    return o
pts=[(-40,-10),(-45,10),(-30,-32),(0,55),(-30,45),(35,10),(-20,0),(-20,20),(10,-20),(20,10),(-7,10),(0,-20),(3,-31),(-5,-39),(20,-40),(-2,-45)]
try:
    A,B=samp("IL_Cook_DSM_2022",pts),samp("IL_Cook_DTM_2022",pts)
    for p,a,b in zip(pts,A,B): print(p,"dsm",a,"dtm",b)
except Exception as e: print("svc",e)
# the strip: profile across at several z (axis along the west wall's direction)
c=(n-1)/2
at=lambda x,z:N[int(round(c+z/px)),int(round(c+x/px))]
for z in (-34,-32,-30,-26,-20,-10,0,10,20,30,34): print("z",z," ".join(f"{at(x,z):.1f}" for x in np.arange(-32,32,1.2)))
