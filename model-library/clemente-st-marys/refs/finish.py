# python3 -I finish.py: keeps the chosen Commons photos (1100 px), writes CREDITS.md and measurements.json.
import json,os,math
from PIL import Image
KEEP='''roberto-clemente-community-academy-chicago-2006 stm-52522927911 st-mary-of-nazareth-hospital-tower-division-street amita-health-cancer-institute-st-mary-of-nazareth- stm-54195226055 stm-54195226025 stm-54193889567 stm-54193889157 stm-54193889032 stm-54195034163 stm-54195052844 stm-54195224755 stm-54195052764 stm-54193888772 stm-54195224675 stm-54194793306 stm-54193888552 stm-54194792961 vents-54193888332 stm-54195033358 stm-54195051974 stm-54195051809 vents-54195051679 vents-54195223675 stm-54195032793 stm-54195223355 stm-54193887572 stm-54194791866 stm-54194791736 stm-54195223015 stm-54195222695 stm-54195031643 stm-54193886827 stm-54193886602 st-mary-of-nazareth-hospital-division-street-ukrai stm-54194790766 stm-54194790616 stm-54195221885 stm-54195030983 stm-54195049599'''.split()
C=[c for c in json.load(open('commons.json')) if c['file'][8:-4] in KEEP]
assert len(C)==len(KEEP),(len(C),len(KEEP))
names={c['file'][8:] for c in C}
for f in os.listdir('commons'):
    p='commons/'+f
    if f not in names: os.remove(p); continue
    i=Image.open(p).convert('RGB'); i.thumbnail((1100,1100)); i.save(p,quality=80)
json.dump(C,open('commons.json','w'),indent=1)
with open('CREDITS.md','w') as o:
    o.write('# Photo credits\n\nAll from Wikimedia Commons, resized to 1100 px.\n\n')
    for c in C: o.write(f"- `{c['file']}`: [{c['title'][5:]}]({c['page']}), {c['author']}, {c['license']}, {c['date'][:19]}\n")
E={e['id']:e for e in json.load(open('osm.json'))['elements']}
ring=lambda g:[[p['lon'],p['lat']] for p in g]
bb=lambda r:[min(p[0] for p in r),min(p[1] for p in r),max(p[0] for p in r),max(p[1] for p in r)]
rel=E[16147211]
for m in rel['members']: print(m['ref'],bb(ring(m['geometry'])))
L=lambda h,**k:dict(height_m=h,**k)
M=dict(units='metres above local ground; ground is NAVD88 US ft; coordinates lon/lat',date='2026-12-22',
 local_axes='x=(lon-lon0)*111320*cos(lat0), z=(lat0-lat)*111070',
 clemente=dict(centre=[-87.68613,41.90296],ground_navd88_ft=596.7,ground_navd88_m=round(596.7*.3048006,2),
  tower=dict(osm='way/209388596',outline=ring(E[209388596]['geometry']),size_m=[73.9,46.4],main_roof_m=35.9,penthouse_roof_m=41.1,max_m=43.0,floors='8 (CPS): ground + 7 window bands; City footprint says 9, which may count the penthouse',bays='8 x 5, about 9.2 m each (counted in photos, divided from the outline)',soffit_m='about 6.5-7, ASSUMED from the photo'),
  gym=dict(osm='way/209389648',outline=ring(E[209389648]['geometry']),size_m=[91.9,36.9],roof_m=10.8,max_m=15.6,floors=2),
  bridge=dict(osm='way/209394693',outline=ring(E[209394693]['geometry']),width_m=8.8,span_m=39.5,roof_m=10.5,truss_depth_m='about 5, ASSUMED from photo proportions',clearance_m='about 5.5, ASSUMED; LiDAR sees only the roof')),
 hospital=dict(centre=[-87.68348,41.90262],ground_navd88_ft=598.0,ground_navd88_m=round(598*.3048006,2),
  main=dict(osm='relation/16147211',outlines={str(m['ref']):ring(m['geometry']) for m in rel['members']}),
  tower=dict(extent_lon_lat=[-87.68375,41.902419,-87.68321,41.902824],size_m=[44.7,45.0],note='from LiDAR cells over 60 m; pinwheel plan, not a filled square; OSM outline does not separate the tower',main_roof_m=65.6,penthouse_roof_m=73.5,max_m=75.7,penthouse_extent=[-87.683606,41.902531,-87.683354,41.902716],floors='16 (City footprint); elevator permits say 17'),
  west_wing=dict(roof_m=12.3,parapet_shafts_m=13),north_west_wing=dict(roof_m=[7,11]),south_of_tower=dict(roof_m=[13,16]),east_wing=dict(roof_m=[4,5]),round_ramp=dict(roof_m='about 4-5'),entrance_canopy=dict(roof_m=5,projection_m='about 9'),
  bridge=dict(osm='way/209851461',outline=ring(E[209851461]['geometry']),width_m=4.7,roof_m=[9,10]),
  offices_north=dict(osm='way/209849980',outline=ring(E[209849980]['geometry']),roof_m=12.7,max_m=15.3,floors=3,year=1996)),
 division_street=dict(at_school_bridge=dict(north_curb_lat=41.90311,south_curb_lat=41.90298,width_m='about 14.5',accuracy_m=0.5,source='read from the 2025 county orthophoto'),city_centerline='refs/city-centerlines.json (City dataset pr57-gg9e); lat 41.90303 at the school bridge, within about 1 m of the middle of the curbs'))
json.dump(M,open('measurements.json','w'),indent=1)
