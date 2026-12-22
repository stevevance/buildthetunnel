"""Splits the Lathrop 1C footprints into parts by roof height and lays out the grounds.
Run from the model folder: python3.11 refs/make_parts.py. Reads refs/measurements.json (OpenStreetMap outlines, LiDAR heights) and
private/DSM.tif, DTM.tif (tree tops). Writes parts/plan.js. Local metres about CENTRE: x east, z south."""
import json, math
import numpy as np
from PIL import Image
from shapely.geometry import Polygon, LineString, Point, box, MultiPolygon
from shapely.ops import unary_union, triangulate
from shapely import set_precision
C=(-87.6793,41.9300); KX=111320*math.cos(math.radians(C[1])); KY=111070
M=json.load(open('refs/measurements.json'))
loc=lambda q:((q[0]-C[0])*KX,(C[1]-q[1])*KY)
foot={(b['building'] or b['osm_way']):Polygon([loc(p) for p in b['footprint_lonlat']]) for b in M['buildings']}
clean=lambda g:set_precision(g,0.01)
polys=lambda g:[p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon' and p.area>0.3]
LOW,MID,HIGH=5.7,9.8,12.5
# raised (or lower) areas, drawn through the outlines' own corners and stretched past the walls they reach
CUT={
 'S-01':[(HIGH,[(-99,-190.24),(-89.1,-190.7),(-84,-190.9),(-84,-199.4),(-89.1,-199.2),(-99,-198.9)]),
         (HIGH,[(-52,-167.45),(-60.7,-167.3),(-72,-167.0),(-72,-158.2),(-60.8,-158.5),(-52,-158.65)])],
 'S-02':[(HIGH,[(29,-201.2),(19.0,-200.8),(13.9,-200.6),(13.9,-192.1),(19.1,-192.3),(29,-192.7)]),
         (LOW,[(-14,-185.32),(10.7,-185.8),(17.7,-185.3),(24,-185.3),(24,-170),(-14,-170)])],
 'S-06':[(HIGH,[(36,85.4),(25.8,85.9),(20.7,86.1),(20.7,94.8),(26.0,94.6),(36,94.4)]),
         (LOW,[(-8,80.2),(17.0,79.7),(25.7,79.6),(29,79.55),(29,68),(-8,68)])],
 'S-08':[(HIGH,[(-25,-63.94),(-16.6,-64.1),(-5,-64.3),(-5,-73.3),(-16.8,-73.0),(-25,-72.65)]),
         (HIGH,[(-25,-31.3),(-15.9,-31.5),(-5,-31.7),(-5,-40.3),(-16.0,-40.0),(-25,-39.8)]),
         (HIGH,[(9.4,-63.4),(9.4,-66),(18.5,-66),(18.7,-57.3),(18.8,-48.6),(18.95,-40),(10.2,-40),(10.1,-48.5),(10.0,-57.0)])],
 'S-04':[],'S-05':[],'S-07':[]}
BASE={'S-04':LOW,'S-05':LOW,'S-07':LOW}
def split(name):
    rest=foot[name]; out=[]
    for h,p in CUT[name]:
        a=foot[name].intersection(Polygon(p).buffer(0)); out+=[(h,q) for q in polys(clean(a))]; rest=rest.difference(Polygon(p).buffer(0))
    return tidy(out+[(BASE.get(name,MID),q) for q in polys(clean(rest))],list(foot[name].exterior.coords)[:-1])
def tidy(parts,seed):
    """Drops slivers left by the cuts and pulls corners that nearly meet onto one point, so walls join without a gap."""
    pts=[tuple(p) for p in seed]; out=[]
    for h,g in parts:
        for q in polys(g.buffer(-.2,join_style=2).buffer(.2,join_style=2)):
            ring=[]
            for c in list(q.exterior.coords)[:-1]:
                near=min(pts,key=lambda p:math.dist(p,c))
                if math.dist(near,c)<.3: c=near
                else: pts.append(c)
                if not ring or math.dist(ring[-1],c)>.01: ring.append(c)
            out.append((h,Polygon(ring)))
    return out
# the new building: PD 1315's plan and elevations (metres above the walk; 3-, 4- and 5-story parts and the elevator tower)
N3,N4,N5,NE=10.25,13.3,16.25,17.7      # roofs; the parapet and coping add 0.47
# read off exhibit 5 at 0.0704 m a pixel, in agreement with exhibits 5A-5D: the bar, the west end's four-story south strip, the elevator tower
# and the entrance bay on Hoyne, the four-story north wing, and the three-story front east of it
TOWER=box(12.1,-141.7,19.8,-133.45)
new=[(N4,box(-33.2,-137.46,-23.5,-135)),(NE,TOWER),(N5,box(17.9,-147.53,25.8,-138.8).difference(TOWER)),
     (N4,box(1.7,-170.41,12.7,-155.77)),(N3,box(12.7,-168.44,17.9,-155.77))]
main=box(-33.2,-155.77,17.9,-137.46).difference(TOWER)
new+=[(N5,q) for q in polys(clean(main))]
def walls(parts):
    """Every stretch of outside wall: from the neighbouring part's roof (or the ground) up to its own."""
    out=[]
    for k,(h,p) in enumerate(parts):
        r=list(p.exterior.coords)[:-1]
        area=sum(r[i][0]*r[(i+1)%len(r)][1]-r[(i+1)%len(r)][0]*r[i][1] for i in range(len(r)))
        if area>0: r=r[::-1]                       # so that the outward normal of P->Q is (-dz, dx)
        segs=[]
        for i in range(len(r)):
            P,Q=np.array(r[i]),np.array(r[(i+1)%len(r)]); L=np.hypot(*(Q-P))
            if L<0.015: continue
            d=(Q-P)/L; n=np.array([-d[1],d[0]]); cuts=[0.0,L]
            for m,(h2,p2) in enumerate(parts):       # split where another part's corner touches this wall
                if m!=k:
                    for c in p2.exterior.coords:
                        v=np.array(c)-P; t=v@d
                        if 0.012<t<L-0.012 and abs(v@n)<0.2 and min(abs(t-q) for q in cuts)>0.012: cuts.append(float(t))
            cuts.sort(); run=[]
            for a in range(len(cuts)-1):
                pt=Point(P+d*(cuts[a]+cuts[a+1])/2+n*0.25); nb=0
                for m,(h2,p2) in enumerate(parts):
                    if m!=k and p2.buffer(.02).contains(pt): nb=h2
                run.append([0,0,nb])
            for a,(_,_,nb) in enumerate(run):
                if nb<h and cuts[a+1]-cuts[a]>0.012:
                    A,B=P+d*cuts[a],P+d*cuts[a+1]; segs.append([round(float(v),2) for v in (*A,*B)]+[nb,h])
        out.append(dict(top=h,ring=[round(float(v),2) for q in r for v in q],walls=segs))
    return out
B={n:walls(split(n)) for n in CUT}; B['S-102']=walls(new)
# ---- grounds ----
solid=unary_union([foot[k] for k in CUT]+[p for _,p in new])
def curve(pts,n=8):
    """A smooth line through the points (Catmull-Rom)."""
    o=[]; q=[pts[0]]+pts+[pts[-1]]
    for i in range(1,len(q)-2):
        a,b,c,d=map(np.array,q[i-1:i+3])
        for t in np.linspace(0,1,n,endpoint=False): o.append(tuple(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return o+[pts[-1]]
west=curve([(32.5,112),(31.5,121),(27.5,130),(20,135.5),(9,137.5),(-2,135),(-10,128.5),(-16.5,118),(-23.5,94),(-30.5,68),(-47,10),(-60.5,-36.5)])
block=Polygon([(-100.5,-240.5),(29,-242.8),(32.5,-239)]+west+[(-26,-36.5),(-26,-121),(-82,-121),(-88,-150)]).buffer(0)
strip=Polygon([(48.5,-56),(71,-56),(75.5,100),(74.5,131),(66,131),(48.5,126)])
site=unary_union([block,strip])
ln=lambda w,*p:LineString(p).buffer(w/2,cap_style=2,join_style=2)
E=32.5
walk=[box(-53.5,-208.4,-17.5,-176.6).difference(box(-51.3,-206.2,-19.7,-178.8)),   # round the square lawn
  ln(4.5,(-35.3,-242),(-35.3,-208)),ln(2.2,(-18,-173.9),(E,-173.9)),ln(2.2,(-35.4,-177),(-38.5,-150),(-38.5,-131.5)),
  ln(2,(-41,-204),(-41.8,-212)),ln(2,(-29.5,-204),(-26.5,-215)),
  ln(1.8,(-66.2,-236),(-66.2,-242)),ln(1.8,(-5.1,-237),(-5.1,-243)),ln(1.8,(-89,-211.4),(-96.6,-211.4)),ln(1.8,(-85,-143.5),(-87.2,-143.5)),
  ln(1.8,(-82.5,-176.5),(-82.5,-172.5),(-91.5,-172.5)),ln(1.8,(-72,-174.8),(-74,-172.5),(-82.5,-172.5)),ln(1.8,(-70.5,-152),(-73,-154.5),(-73,-172.5)),
  ln(1.8,(18.5,-213.4),(E,-213.4)),ln(1.8,(25.5,-197),(E,-197)),ln(3,(25.6,-143.2),(E,-143.2)),ln(2,(-38.5,-157.5),(0,-157.5)),
  # to S-102's other doors: the front wing's, the south one by the tower, the two on the north side, the north wing's
  ln(1.8,(17.8,-159.6),(E,-159.6)),ln(2,(10,-137.6),(10,-130.9)),ln(1.4,(-3.7,-155.6),(-3.7,-157)),ln(1.4,(-22.9,-155.6),(-22.9,-157)),
  ln(1.6,(1.9,-167.3),(-1.4,-167.3),(-1.4,-157.5)),
  ln(1.8,(E,-78.6),(-23.5,-78.6)),ln(1.8,(E,-53.2),(25,-53.2)),ln(1.8,(E,-37.5),(8,-37.5)),ln(1.8,(E,-25.9),(-5.5,-25.9),(-23.5,-25.9)),
  ln(1.8,(E,-19),(25,-19)),ln(1.8,(E,-5.4),(26,-5.4)),ln(1.8,(E,8.4),(25,8.4)),ln(1.8,(E,17),(-8.5,17)),
  ln(1.8,(E,75.5),(24,75.5)),ln(1.8,(E,69.4),(-7,69.4)),ln(1.8,(E,90),(32,90)),ln(1.8,(E,105.5),(26,105.5)),ln(1.8,(9,129),(9,140)),
  ln(1.8,(-9.5,123),(-17,123)),ln(1.8,(-8.5,17),(-9.5,-25)),
  LineString(curve([(-24,-78.6),(-23.6,-26),(-26,12),(-15.5,45),(-13,68),(-12.5,95),(-13.5,121)],10)).buffer(1.1,cap_style=2)]
court=[box(-6.6,-15.8,18.0,6.1),box(-7.7,-77.5,9.8,-56.8),box(-7.4,-48.3,10.1,-27.0),box(-40.9,-240.9,-29.7,-209)]
# paired doors on the two-story rows: where along each wall, and a short walk to each
door_side={'S-04':(-1,0),'S-05':(-1,0),'S-07':None,'S-02':(0,1),'S-06':(0,-1)}
for n,parts in B.items():
    for p in parts:
        for s in p['walls']:
            L=math.hypot(s[2]-s[0],s[3]-s[1]); d=((s[2]-s[0])/L,(s[3]-s[1])/L); nn=(-d[1],d[0]); s.append([])
            if n=='S-102' or p['top']!=LOW or s[4]!=0 or L<12: continue
            side=door_side[n]
            if n=='S-07': ok=nn[0]>.9 or Polygon([(-7,-16.5),(19,-16.5),(19,6.5),(-7,6.5)]).contains(Point((s[0]+s[2])/2+nn[0]*1.5,(s[1]+s[3])/2+nn[1]*1.5))
            else: ok=nn[0]*side[0]+nn[1]*side[1]>.9
            if ok:
                k=max(1,round(L/10.2)); s[6]=[round(L*(i+.5)/k,2) for i in range(k)]
                if n in('S-04','S-05'):
                    for u in s[6]: q=(s[0]+d[0]*u,s[1]+d[1]*u); walk.append(ln(2.6,q,(48.5,q[1])))
walk=unary_union(walk).intersection(site); court=unary_union(court).intersection(site)
pad=lambda g:solid.buffer(0.0)
walk=walk.difference(solid); court=court.difference(solid).difference(walk.buffer(-0.4,join_style=2))
lawn=site.difference(solid.buffer(-0.3)).difference(walk.buffer(-0.4,join_style=2)).difference(court.buffer(-0.4,join_style=2))
lots=[box(-26,-130.8,25,-95),box(-10,23,23,65)]
drive=[Polygon([(-26,-129),(-26,-122.5),(-81,-122.2),(-83.6,-128.6)]),box(25,-107,E,-101),box(23,57.5,E,63.5)]
def tri(g):
    """Rings of each polygon: outside first, then its holes."""
    return [[[round(v,2) for c in list(r.coords)[:-1] for v in c] for r in [p.exterior,*p.interiors]] for p in polys(clean(g.simplify(0.02)))]
# ---- trees: tops in the 2022 LiDAR, inside the site and clear of what will stand there ----
W,S,Ea,No=-87.6812,41.9281,-87.6775,41.9325; FT=.3048006096
dsm=np.array(Image.open('private/DSM.tif')).astype(float)*FT; dtm=np.array(Image.open('private/DTM.tif')).astype(float)*FT; dtm[dtm<100]=179.7
H=dsm-dtm; ph,pw=H.shape; T=[]
bad=unary_union([solid.buffer(2.2),unary_union(lots),unary_union(drive),court.buffer(-2),walk.buffer(.2)]); old=unary_union([foot[209884810],foot[209884242],foot[209883612]]).buffer(1)
roofs=unary_union([foot[k] for k in CUT]).buffer(1.0)      # a roof isn't a tree
s102=unary_union([p for _,p in new])
cand=[(H[i,j],i,j) for i in range(3,ph-3,3) for j in range(3,pw-3,3) if 6<H[i,j]<26]
for h,i,j in sorted(cand,reverse=True):
    x,z=loc((W+(j+.5)/pw*(Ea-W),No-(i+.5)/ph*(No-S))); q=Point(x,z)
    if not site.contains(q) or old.contains(q) or roofs.contains(q) or any(math.hypot(x-a,z-b)<max(6.5,.42*c) for a,b,c,_ in T): continue
    if np.nanmean(H[i-3:i+4,j-3:j+4])<.55*h: continue
    if bad.contains(q):
        # the crown's top can lean over a wall or a walk: nudge the trunk to the nearest lawn, or drop it
        near=[(x+r*math.cos(a),z+r*math.sin(a)) for r in (1.5,2.5,3.5) for a in np.linspace(0,6.28,13)[:-1]]
        near=[c for c in near if site.contains(Point(c)) and not bad.contains(Point(c))]
        if not near: continue
        x,z=near[0]
    if s102.distance(Point(x,z))<5: continue       # too close to S-102 to outlast its construction
    T.append((round(x,1),round(z,1),round(float(h),1),round(solid.distance(Point(x,z)),1)))
json_=lambda o:json.dumps(o,separators=(',',':')).replace('.0,',',').replace('.0]',']')
rings=[[round(v,2) for c in foot[k].exterior.coords for v in c] for k in foot]
with open('parts/plan.js','w') as f:
    f.write('// Made by refs/make_parts.py: do not edit. Local metres about LATHROP_1C_CENTRE, x east, z south.\n// Outlines (c) OpenStreetMap contributors, ODbL; heights and tree tops from the 2022 Cook County LiDAR (ISGS).\n')
    f.write('// wall: [x0, z0, x1, z1, from, to, [doors along it]]\nexport const BUILDINGS = '+json_(B).replace('},{"top"','},\n{"top"')+';\n')
    f.write('export const OUTLINES = '+json_({str(k):r for k,r in zip(foot,rings)}).replace('],"','],\n"')+';\n')
    f.write('export const GROUND = '+json_(dict(site=tri(site),lawn=tri(lawn),walk=tri(walk),court=tri(court),lots=tri(unary_union(lots+drive))))+';\n')
    f.write('// tree: [x, z, height, distance to the nearest wall]\nexport const TREES = '+json_(T)+';\n')
print({k:(len(v),sum(len(p['walls']) for p in v),round(sum(math.hypot(s[2]-s[0],s[3]-s[1]) for p in v for s in p['walls']))) for k,v in B.items()},len(T),'trees')
from PIL import ImageDraw
im=Image.new('RGB',(900,1900),'white'); dr=ImageDraw.Draw(im); X=lambda c:((c[0]+105)*4.7,(c[1]+245)*4.6)
for g,c in ((lawn,'#9c8'),(court,'#caa'),(walk,'#ccc'),(unary_union(lots+drive),'#777')):
    for p in polys(g):
        dr.polygon([X(q) for q in p.exterior.coords],fill=c)
        for r in p.interiors: dr.polygon([X(q) for q in r.coords],fill='white')
for g,c in ((walk,'#bbb'),(court,'#caa'),(unary_union(lots+drive),'#777')):
    for p in polys(g):
        if not p.interiors: dr.polygon([X(q) for q in p.exterior.coords],fill=c)
for v in B.values():
    for p in v:
        r=p['ring']; dr.polygon([X(r[i:i+2]) for i in range(0,len(r),2)],fill={5.7:'#fc9',9.8:'#f96',12.5:'#c33'}.get(p['top'],'#96c'),outline='black')
        for s in p['walls']: 
            for u in s[6]: L=math.hypot(s[2]-s[0],s[3]-s[1]); a=X((s[0]+(s[2]-s[0])*u/L,s[1]+(s[3]-s[1])*u/L)); dr.ellipse([a[0]-4,a[1]-4,a[0]+4,a[1]+4],fill='blue')
for x,z,h,_ in T: a=X((x,z)); dr.ellipse([a[0]-h,a[1]-h,a[0]+h,a[1]+h],outline='green')
import sys
if len(sys.argv)>1: im.save(sys.argv[1])
