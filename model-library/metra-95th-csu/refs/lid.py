# 2022 LiDAR samples on a local-metre grid (ISGS), saved as lidar-grid.json: x -45..45, z -240..320
import json,math,urllib.request,urllib.parse,concurrent.futures as cf
lon0,lat0=-87.60368,41.72142;k=111320*math.cos(math.radians(lat0))
def samp(kind,pts):
    b='https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/IL_Cook_%s_2022/ImageServer/getSamples'%kind
    g=json.dumps({'points':[[lon0+x/k,lat0-z/111070] for x,z in pts],'spatialReference':{'wkid':4326}})
    r=json.load(urllib.request.urlopen(urllib.request.Request(b,urllib.parse.urlencode({'geometry':g,'geometryType':'esriGeometryMultipoint','returnFirstValueOnly':'true','f':'json'}).encode()),timeout=90))
    o=[None]*len(pts)
    for s in r['samples']:
        try:o[s['locationId']]=round(float(s['value'])*0.3048006,2)
        except:pass
    return o
def many(kind,pts):
    c=[pts[i:i+80] for i in range(0,len(pts),80)]
    with cf.ThreadPoolExecutor(6) as ex: return sum(ex.map(lambda q:samp(kind,q),c),[])
# track frame: direction north along the line from OSM: (-15.6,-18.7)->(-10.7,-47.0)
dx,dz=(-3.1+28.9),(-87.8-10.2)
import sys
L=math.hypot(-10.0,58.3); U=(-10/L,58.3/L)  # south along the line, (-18.9,-48.1)->(-28.9,10.2)
if __name__=='__main__':
    # frame origin O = midpoint of the two inner tracks at z=-48: ((-18.9-10.7)/2, -47.6); s south +, t east +
    O=(-14.8,-47.6); V=(U[1],-U[0]); V=(58.3/L,10/L)
    out={}
    def pt(s,t): return (O[0]+U[0]*s+V[0]*t, O[1]+U[1]*s+V[1]*t)
    S=list(range(-120,421,10)); P=[pt(s,2.2+0) for s in S]
    a=many('DTM',P);b=many('DSM',P)
    c=many('DTM',[pt(s,-75) for s in S]);e=many('DTM',[pt(s,45) for s in S])
    print('s: dtm dsm (t=2.2) | dtm t-75 | dtm t+45')
    for i,s in enumerate(S): print(s,a[i],b[i],c[i],e[i])
    T=list(range(-60,56,3))
    for s in (-45,-14,-2,10,22,60,120,200,300):
        P=[pt(s,t) for t in T];a=many('DTM',P);b=many('DSM',P);print('cross s',s);print(' '.join(f'{t}:{x}/{y}' for t,x,y in zip(T,a,b)))
