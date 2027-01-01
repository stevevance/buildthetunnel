import json,math,urllib.request as U,urllib.parse as Q
from concurrent.futures import ThreadPoolExecutor as T
la0,lo0=41.876266,-87.635746;kx=111320*math.cos(math.radians(la0));t=math.radians(.66)
H={'User-Agent':'site-research/1.0'}
B='https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/'
def g(u,d=None): return json.loads(U.urlopen(U.Request(u,data=d,headers=H),timeout=30).read())
try: print([s['name'] for s in g(B[:-1]+'?f=json')['services'] if 'Cook' in s['name']])
except Exception as e: print(e)
def samp(a):
    n,u0,u1,w0,w1,st=a;P=[];u=u0
    while u<=u1:
        w=w0
        while w<=w1: P.append((u,w)); w+=st
        u+=st
    pts=[[lo0+(u*math.cos(t)+w*math.sin(t))/kx, la0-(-u*math.sin(t)+w*math.cos(t))/111070] for u,w in P]
    d=Q.urlencode(dict(geometry=json.dumps({'points':pts,'spatialReference':{'wkid':4326}}),geometryType='esriGeometryMultipoint',returnFirstValueOnly='true',f='json')).encode()
    try:
        r=g(B+'IL_Cook_DSM_2022/ImageServer/getSamples',d); v=sorted(float(s['value']) for s in r['samples'] if s['value']!='NoData'); return n,len(v),[round(v[int(q*(len(v)-1))],2) for q in(0,.1,.5,.9,1)]
    except Exception as e: return n,str(e)[:200]
L=[('ground N',0,30,-17,-15.5,1.5),('wedge roof',-33,-32,-11,-5,1),('old N2',-8.4,-2.4,-10,-1,1),('new 1',-20.5,-14,7,12.5,.75),('new 2',-9,-2.3,7,12.5,.75),('new 4',14.8,21.5,7,12.5,.75),('caps',5.6,10,4.2,10.8,.75),('empty 5',26,33,5,12,1)]
for r in T(4).map(samp,L): print(r)
