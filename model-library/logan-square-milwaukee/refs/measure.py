#!/usr/bin/env python3
# Run annotate.py afterwards. The plaza and OSM planter readings were added by eye from cook-ortho-2025.jpg; a rerun drops them.
"""OSM outlines, 2022 ISGS LiDAR heights and City centerline checks for the Logan Square / Milwaukee Ave group.
Usage: python3 -I measure.py osm.json footprints.json streets.json outdir
(Overpass 'out geom'; data.cityofchicago.org syp8-uezg and pr57-gg9e). Needs no packages."""
import json, math, sys, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor
LON0, LAT0 = -87.7080, 41.9295            # local origin; x east, y north, metres
KX, KY = 111320*math.cos(math.radians(LAT0)), 111132.0
FT = 0.3048006096
osmf, bff, stf, out = sys.argv[1:5]
E = {e['id']: e for e in json.load(open(osmf))['elements']}
W = {163892703:'2616 N Milwaukee, Grace Furniture',163892735:'2620 N Milwaukee',163892777:'2624 N Milwaukee',163897838:'rear of 2624-2626 N Milwaukee',
 163892792:'2626 N Milwaukee',163892811:'2628-2630 N Milwaukee rear/part',163892832:'2630 N Milwaukee',163892867:'2634 N Milwaukee',163892883:'2636-2656 N Milwaukee, Logan Theatre block',
 163900041:'alley building behind 2630 N Milwaukee',163892671:'2610 N Milwaukee, CTA west entrance',163892975:'CTA bus terminal canopy',1508643374:'CTA station house under canopy',
 1175512983:'OSM building=yes near canopy (41.92955,-87.7079)',1110335656:'OSM building=yes near canopy (41.92953,-87.70773)',
 163892654:'2601-2607 N Milwaukee',163892771:'2623-2629 N Kedzie',163892840:'2631 N Kedzie',163892874:'2635 N Kedzie',163892903:'2639 N Kedzie',163892923:'2641 N Kedzie',
 163892952:'2645 N Kedzie',163892970:'2647-2651 N Kedzie',163893009:'2653 N Kedzie',163893027:'2657 N Kedzie',163893057:'2701 N Kedzie',163892908:'2639-2641 N Milwaukee',
 163892942:'2643-2651 N Milwaukee'}
xy = lambda lon,lat: ((lon-LON0)*KX, (lat-LAT0)*KY)
def inside(r,x,y):
    k=False
    for (x1,y1),(x2,y2) in zip(r,r[1:]):
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: k=not k
    return k
def dseg(p,a,b):
    dx,dy=b[0]-a[0],b[1]-a[1]; L=dx*dx+dy*dy; t=0 if L==0 else max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L))
    return math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)
def sample(svc,pts):
    v=[None]*len(pts); url=f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{svc}/ImageServer/getSamples'
    def one(i):
        g={'points':[[LON0+x/KX,LAT0+y/KY] for x,y in pts[i:i+80]],'spatialReference':{'wkid':4326}}
        d=urllib.parse.urlencode({'geometry':json.dumps(g),'geometryType':'esriGeometryMultipoint','returnFirstValueOnly':'true','f':'json'}).encode()
        for s in json.load(urllib.request.urlopen(url,d,timeout=60)).get('samples',[]):
            try: v[i+s['locationId']]=float(s['value'])*FT
            except ValueError: pass
    with ThreadPoolExecutor(4) as ex: list(ex.map(one,range(0,len(pts),80)))
    return v
pct=lambda z,q: round(sorted(z)[min(len(z)-1,int(q*len(z)))],1) if z else None
rings={i:[xy(p['lon'],p['lat']) for p in E[i]['geometry']] for i in W}
gs=[(LON0,LAT0)]
spots={'plaza south':(-87.70740,41.92925),'plaza mid':(-87.70740,41.92965),'plaza north':(-87.70740,41.93005),'under canopy south':(-87.70782,41.92940),
 'Milwaukee at Grace':(-87.70800,41.92930),'Milwaukee at theater':(-87.70870,41.92985),'2701 corner':(-87.70733,41.93025)}
sp=sample('IL_Cook_DTM_2022',[xy(*p) for p in spots.values()])
g0=round(sp[1],2)
bf=[(r,[xy(*p) for p in r['the_geom']['coordinates'][0][0]]) for r in json.load(open(bff))]
res=[]
for i,name in W.items():
    r=rings[i]; X=[p[0] for p in r];Y=[p[1] for p in r]
    s=0.75 if (max(X)-min(X))*(max(Y)-min(Y))<900 else 1.5
    pts=[(min(X)+a*s,min(Y)+b*s) for a in range(int((max(X)-min(X))/s)+1) for b in range(int((max(Y)-min(Y))/s)+1)]
    pts=[p for p in pts if inside(r,*p) and min(dseg(p,a,b) for a,b in zip(r,r[1:]))>0.7]
    z=[v for v in sample('IL_Cook_DSM_2022',pts) if v is not None]
    dt=[v for v in sample('IL_Cook_DTM_2022',pts[::7] or pts) if v is not None]
    gr=sorted(dt)[len(dt)//2]; h=[v-gr for v in z]
    c=(sum(X[:-1])/(len(X)-1),sum(Y[:-1])/(len(Y)-1)); m=next((b for b,q in bf if inside(q,*c)),None)
    area=abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(r,r[1:])))/2
    hist={}
    for v in h: hist[round(v)]=hist.get(round(v),0)+1
    t=E[i].get('tags',{})
    res.append(dict(osm_way=i,name=name,outline_lonlat=[[p['lon'],p['lat']] for p in E[i]['geometry']],outline_xy=[[round(a,2),round(b,2)] for a,b in r],
      edges=[dict(len=round(math.dist(a,b),1),bearing=round(math.degrees(math.atan2(b[0]-a[0],b[1]-a[1]))%360)) for a,b in zip(r,r[1:])],
      area_m2=round(area,1),ground_navd88_m=round(gr,2),roof_m=dict(p10=pct(h,.1),median=pct(h,.5),p90=pct(h,.9),max=pct(h,.999)),
      height_histogram_m=dict(sorted(hist.items())),points=len(h),osm_levels=t.get('building:levels'),
      city_footprint=m and {k:m.get(k) for k in ('bldg_id','stories','year_built')}))
    print(i,name,'| area',round(area),'| gr',round(gr,2),'| p10/50/90/max',*res[-1]['roof_m'].values(),'| lev',t.get('building:levels'),'| city',m and (m.get('stories'),m.get('year_built')),'|',{k:v for k,v in sorted(hist.items()) if v>=.06*len(h)})
# distance from each outline to the City's street centerlines
st=[(s.get('street_nam'),[[xy(*p) for p in l] for l in s['the_geom']['coordinates']]) for s in json.load(open(stf))]
for e in res:
    d={}
    for n,ls in st:
        for l in ls:
            for a,b in zip(l,l[1:]):
                for p in e['outline_xy']: d[n]=min(d.get(n,1e9),dseg(p,a,b))
    e['nearest_centerline_m']={k:round(v,1) for k,v in sorted(d.items(),key=lambda x:x[1])[:2]}; print(e['name'],e['nearest_centerline_m'])
json.dump(dict(source=['OpenStreetMap contributors (ODbL)','ISGS IL_Cook_DTM_2022, IL_Cook_DSM_2022','City of Chicago building footprints syp8-uezg and street centerlines pr57-gg9e'],
  origin=[LON0,LAT0],units='metres; x east, y north; heights above each building\'s own ground',plaza_ground_navd88_m=g0,
  ground_spots={k:round(v,2) for k,v in zip(spots,sp)},buildings=res,
  city_centerlines_lonlat=[dict(street=s.get('street_nam'),coords=s['the_geom']['coordinates']) for s in json.load(open(stf))]),open(out+'/measurements.json','w'),indent=0)
print({k:round(v,2) for k,v in zip(spots,sp)})
