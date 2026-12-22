#!/usr/bin/env python3
"""Footprint (OSM way 929412848) and LiDAR roof heights for the Lucy Gonzalez Parsons Apartments.
Usage: python3 -I measure.py osm.json outdir   (osm.json = Overpass 'out geom' output holding the way)"""
import json, math, sys, urllib.parse, urllib.request
from collections import Counter
LON0, LAT0 = -87.708249, 41.930456      # local origin; x east, y north, metres
KX, KY = 111320*math.cos(math.radians(LAT0)), 111132.0
FT = 0.3048006096
osm, out = sys.argv[1], sys.argv[2]
way = next(e for e in json.load(open(osm))['elements'] if e['id'] == 929412848)
ring = [((p['lon']-LON0)*KX, (p['lat']-LAT0)*KY) for p in way['geometry']]
def inside(x, y):
    r = False
    for (x1,y1),(x2,y2) in zip(ring, ring[1:]):
        if (y1>y) != (y2>y) and x < (x2-x1)*(y-y1)/(y2-y1)+x1: r = not r
    return r
def sample(year, pts):
    """getSamples in batches of 80; feet NAVD88 to metres"""
    vals = [None]*len(pts)
    url = f'https://data.isgs.illinois.edu/arcgis/rest/services/Elevation/{year}/ImageServer/getSamples'
    for i in range(0, len(pts), 80):
        g = {'points': [[LON0+x/KX, LAT0+y/KY] for x,y in pts[i:i+80]], 'spatialReference': {'wkid': 4326}}
        d = urllib.parse.urlencode({'geometry': json.dumps(g), 'geometryType': 'esriGeometryMultipoint',
                                    'returnFirstValueOnly': 'true', 'f': 'json'}).encode()
        for s in json.load(urllib.request.urlopen(url, d, timeout=60)).get('samples', []):
            try: vals[i+s['locationId']] = float(s['value'])*FT
            except ValueError: pass
    return vals
# grid turned to the building's long axis
edges = [dict(len=round(math.dist(a,b),2), bearing=round(math.degrees(math.atan2(b[0]-a[0], b[1]-a[1]))%360,1)) for a,b in zip(ring, ring[1:])]
brg = max(edges, key=lambda e: e['len'])['bearing']; t = math.radians(brg)
u, v = (math.sin(t), math.cos(t)), (math.cos(t), -math.sin(t))   # u along, v to its right
uv = [(x*u[0]+y*u[1], x*v[0]+y*v[1]) for x,y in ring]
STEP = 2.0
us = [min(a for a,_ in uv)-4+STEP*i for i in range(int((max(a for a,_ in uv)-min(a for a,_ in uv)+8)/STEP)+1)]
vs = [min(b for _,b in uv)-4+STEP*i for i in range(int((max(b for _,b in uv)-min(b for _,b in uv)+8)/STEP)+1)]
pts = [(a*u[0]+b*v[0], a*u[1]+b*v[1]) for b in vs for a in us]
dtm, dsm = sample('IL_Cook_DTM_2022', pts), sample('IL_Cook_DSM_2022', pts)
ground = sorted(z for p,z in zip(pts,dtm) if z and not inside(*p)); g0 = ground[len(ground)//2]
h = [None if z is None else round(z-g0,1) for z in dsm]
ins = [z for p,z in zip(pts,h) if z is not None and inside(*p)]
def zone(u0,u1,v0,v1,lo,hi):
    """median roof height (m above ground) of LiDAR points in a box of the building's own axes"""
    z = sorted(h[j*len(us)+i] for j,b in enumerate(vs) for i,a in enumerate(us)
               if u0<=a<=u1 and v0<=b<=v1 and h[j*len(us)+i] is not None and lo<h[j*len(us)+i]<hi)
    return dict(points=len(z), median=z[len(z)//2], min=z[0], max=z[-1])
parts = {'nw_7_storey': zone(0,18,-10,3,20,30), 'nw_step_6_storey': zone(24,31,-10,3,15,30), 'nw_step_4_storey': zone(34,42,-10,3,10,18),
         'nw_step_2_storey': zone(46,50,-10,3,4,12), 'kedzie_wing_4_storey': zone(-42,-28,-10,-1,10,18), 'stair_penthouse_se': zone(-30,-18,-1,9,25,30),
         'rooftop_unit_mid': zone(-10,4,-2,6,25,30)}
# dimensioned on PD 1457's elevations (feet), the drawings of Oct 17, 2019
pd = dict(step_lengths_from_nw_end_ft=[24+5/12, 36+10/12, 35+2/12], kedzie_4_storey_wing_ft=47+2/12,
          floor_levels_ft=[0,13,23,33,43,53,63], roof_ft=75, parapet_ft=80, penthouse_ft=86)
pd_m = {k.removesuffix('_ft'): ([round(x*FT,2) for x in w] if isinstance(w,list) else round(w*FT,2)) for k,w in pd.items()}
area = abs(sum(a[0]*b[1]-b[0]*a[1] for a,b in zip(ring,ring[1:])))/2
json.dump(dict(source=['OSM way 929412848 (ODbL)','ISGS IL_Cook_DTM_2022 / IL_Cook_DSM_2022'], origin=[LON0,LAT0],
  units='metres, x east y north', footprint=[[round(a,2),round(b,2)] for a,b in ring], footprint_uv=[[round(a,2),round(b,2)] for a,b in uv],
  edges=edges, area_m2=round(area,1), axis_bearing=brg, ground_navd88_m=round(g0,2), roof_histogram=dict(sorted(Counter(round(z) for z in ins).items())),
  roof_parts=parts, pd1457_drawn_m=pd_m,
  grid=dict(step=STEP,u0=us[0],v0=vs[0],heights=[h[i*len(us):(i+1)*len(us)] for i in range(len(vs))])), open(out+'/measurements.json','w'))
print('area',round(area),'ground',round(g0,2),'axis',brg); print(edges); print([(round(a,1),round(b,1)) for a,b in uv])
print(sorted(Counter(round(z) for z in ins).items()))
for i,b in enumerate(vs): print(f'{b:6.1f}', ' '.join('  .' if z is None else f'{z:3.0f}' for z in h[i*len(us):(i+1)*len(us)]))
print('u from',us[0])
