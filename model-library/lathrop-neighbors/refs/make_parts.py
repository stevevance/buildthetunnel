"""Lays out lathrop-neighbors: roofs split by height, the walls that show, grounds and tree places.
Run from the model folder: python3.11 refs/make_parts.py [plot.png]. Reads ../lathrop-1c/private/osm.json (OpenStreetMap outlines) and DSM.tif, DTM.tif
(2022 Cook County LiDAR, ISGS). Writes parts/plan.js and refs/measurements.json. Local metres about lathrop-1c's centre: x east, z south.
split, tidy and walls follow lathrop-1c's refs/make_parts.py, so the two models join and look alike."""
import json, math, sys
import numpy as np
from PIL import Image, ImageDraw
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import set_precision
C=(-87.6793,41.9300); KX=111320*math.cos(math.radians(C[1])); KY=111070; P1='../lathrop-1c/private/'
loc=lambda q:((q['lon']-C[0])*KX,(C[1]-q['lat'])*KY)
OSM={e['id']:Polygon([loc(p) for p in e['geometry']]) for e in json.load(open(P1+'osm.json'))['elements'] if e['id'] in(209884195,209884757,209884828)}
clean=lambda g:set_precision(g,0.01)
polys=lambda g:[p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon' and p.area>0.3]
# ---- LiDAR ----
W,S,Ea,No=-87.6812,41.9281,-87.6775,41.9325; FT=.3048006096
dsm=np.array(Image.open(P1+'DSM.tif')).astype(float)*FT; dtm=np.array(Image.open(P1+'DTM.tif')).astype(float)*FT; dtm[dtm<100]=179.7
ph,pw=dsm.shape; col=lambda x:int(((C[0]+x/KX)-W)/(Ea-W)*pw); row=lambda z:int((No-(C[1]-z/KY))/(No-S)*ph)
def med(b,ground):
    v=dsm[row(b[1]):row(b[3]),col(b[0]):col(b[2])]-ground; return round(float(np.median(v)),2)
G={'tower':179.74-.25,'s101':179.74,'s03':179.74+.44}      # ground at the walls, from the bare-earth model
SPOT={'tower':dict(main=(-61,-80,-58,-62),north_box=(-57.5,-116,-55,-113),south_box=(-56.5,-65,-54,-61.5),centre=(-57,-101,-51,-94),penthouse=(-57,-92,-52,-87)),
 's101':dict(main=(55,-160,67,-152),stair_head=(60,-150.5,63,-148.5),south_box=(55,-132,60,-125),south_wing=(52,-123,70,-118),entrance_bay=(48.5,-132,50.5,-125),north_bay=(48,-164,50,-158),nw_wing=(51,-172,58,-167),ne_wing=(70.5,-168,73.5,-158.5),east_strip=(70,-150,71.3,-130),west_strip=(48.6,-152,50.4,-137)),
 's03':dict(main=(68,-205,73,-200),raised=(71,-213.5,79,-208),link=(67,-212,69.5,-210),corner_box=(65,-227.5,68,-224.5),nw_box=(50,-231,54,-229),sw_box=(50,-192,54,-189.5))}
MEAS={k:{n:med(b,G[k]) for n,b in v.items()} for k,v in SPOT.items()}; MEAS['octagon_at_-35.8_-105']=med((-37,-106,-34.8,-104),179.49)
json.dump(dict(source='ISGS IL_Cook DSM/DTM 2022: roof heights in metres above the ground at the walls; OSM ways 209884195, 209884757, 209884828',heights=MEAS,ground_navd88_m={k:round(v,2) for k,v in G.items()}),open('refs/measurements.json','w'),indent=1); print(json.dumps(MEAS))
# ---- parts ----
def tidy(parts,seed):
    pts=[tuple(p) for p in seed]; out=[]
    for h,g in parts:
        for q in polys(g.buffer(-.15,join_style=2).buffer(.15,join_style=2)):
            ring=[]
            for c in list(q.exterior.coords)[:-1]:
                near=min(pts,key=lambda p:math.dist(p,c)) if pts else c
                if math.dist(near,c)<.25: c=near
                else: pts.append(c)
                if not ring or math.dist(ring[-1],c)>.01: ring.append(c)
            out.append((h,Polygon(ring)))
    return out
def stack(blocks,rot):
    """Blocks in order of priority (height, x0, z0, x1, z1): each keeps what the ones before it leave."""
    done=None; out=[]
    for h,*b in blocks:
        g=box(*b); r=g if done is None else g.difference(done); done=g if done is None else done.union(g)
        out+=[(h,q) for q in polys(clean(r))]
    return [(h,Polygon([rot(*c) for c in p.exterior.coords[:-1]])) for h,p in tidy(out,[])]
def turn(cx,cz): return lambda x,z:(cx+(x-cx)*.9997+(z-cz)*.0225,cz-(x-cx)*.0225+(z-cz)*.9997)
RT,R5=turn(-55.95,-88.25),turn(61,-145)
T0,T1,T2,T3=21.7,24.5,24.3,29.4
tower=stack([(T3,-57.2,-93,-51.8,-86.1),(T1,-57.4,-102.3,-49.15,-76.2),(T2,-57.8,-117.2,-54.4,-112.2),(T2,-57.4,-66.4,-54,-59.3),(T0,-62.75,-116.85,-49.15,-59.65)],RT)
new=stack([(20.8,54.1,-133.1,60.7,-124),(18.1,47.7,-132.8,51.2,-124),(18.1,51.2,-165.4,69.4,-124),(15.2,47,-165.4,51.2,-156.5),(15.2,50.8,-124,72.2,-116.8),
  (12.3,49.9,-172.9,59.2,-165.4),(9.4,59.2,-169.6,74.4,-165.4),(9.4,69.4,-165.5,74.4,-157),(3.4,69.4,-157,71.7,-124),(3.4,48.3,-156.5,51.2,-132.8)],R5)
o=OSM[209884828]; A,B=9.65,12.35
raised=o.intersection(Polygon([(69.6,-215.02),(82,-214.85),(82,-206.35),(69.6,-206.1)])); 
old=tidy([(B,q) for q in polys(clean(raised))]+[(A,q) for q in polys(clean(o.difference(raised)))],list(o.exterior.coords)[:-1])
def walls(parts):
    out=[]
    for k,(h,p) in enumerate(parts):
        r=list(p.exterior.coords)[:-1]
        if sum(r[i][0]*r[(i+1)%len(r)][1]-r[(i+1)%len(r)][0]*r[i][1] for i in range(len(r)))>0: r=r[::-1]
        segs=[]
        for i in range(len(r)):
            P,Q=np.array(r[i]),np.array(r[(i+1)%len(r)]); L=np.hypot(*(Q-P))
            if L<0.015: continue
            d=(Q-P)/L; n=np.array([-d[1],d[0]]); cuts=[0.0,L]
            for m,(h2,p2) in enumerate(parts):
                if m!=k:
                    for c in p2.exterior.coords:
                        v=np.array(c)-P; t=v@d
                        if 0.012<t<L-0.012 and abs(v@n)<0.2 and min(abs(t-q) for q in cuts)>0.012: cuts.append(float(t))
            cuts.sort(); run=[]
            for a in range(len(cuts)-1):
                pt=Point(P+d*(cuts[a]+cuts[a+1])/2+n*0.25); nb=0
                for m,(h2,p2) in enumerate(parts):
                    if m!=k and p2.buffer(.02).contains(pt): nb=h2
                if run and run[-1][2]==nb: run[-1][1]=cuts[a+1]
                else: run.append([cuts[a],cuts[a+1],nb])
            for a,b,nb in run:
                if nb<h and b-a>0.012: A_,B_=P+d*a,P+d*b; segs.append([round(float(v),2) for v in (*A_,*B_)]+[nb,h,[]])
        out.append(dict(top=h,ring=[round(float(v),2) for q in r for v in q],walls=segs))
    return out
BL={'tower':walls(tower),'S-101':walls(new),'S-03':walls(old)}
# ---- grounds: edges shared with lathrop-1c's site polygons, point for point ----
def curve(pts,n=8):
    o=[]; q=[pts[0]]+pts+[pts[-1]]
    for i in range(1,len(q)-2):
        a,b,c,d=map(np.array,q[i-1:i+3])
        for t in np.linspace(0,1,n,endpoint=False): o.append(tuple(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3)))
    return o+[pts[-1]]
west=curve([(-60.5,-36.5),(-64.5,-43),(-68.5,-52),(-73,-63),(-77.5,-73),(-80.3,-84),(-81.6,-100),(-82,-121)])
siteT=Polygon([(-82,-121),(-26,-121),(-26,-36.5)]+west[:-1]).buffer(0)
damen=curve([(79,-241.6),(84.2,-240.2),(87.2,-236.5),(88.2,-230),(88,-215),(86.4,-199),(84,-178),(81.5,-157),(79,-133),(76.4,-108),(71,-56)])
siteE=Polygon([(46.2,-241.6)]+damen+[(48.5,-56),(46.2,-60)]).buffer(0)
site=unary_union([siteT,siteE]); solid=unary_union([p for v in(tower,new,old) for _,p in v])
ln=lambda w,*p:LineString(p).buffer(w/2,cap_style=2,join_style=2); ring=lambda x,z,a,b:Point(x,z).buffer(a,32).difference(Point(x,z).buffer(b,32))
gx,gz=-60.3,-49.2
walk=[ln(2.4,(-46,-119.8),(-46,-41.3)),ln(1.9,(-83,-119.8),(-44.8,-119.8)),ln(1.7,(-70.5,-57.3),(-47,-57.3)),ln(1.8,(-66.5,-42.2),(-44.8,-42.2)),
  ln(1.7,(-65.4,-86),(-65.4,-57.3)),ln(1.7,(-66,-88.4),(-62,-88.4)),ln(2,(-79.7,-88.4),(-76,-88.4)),ring(gx,gz,5,3.4),ln(1.6,(gx,-44.4),(gx,-42)),ln(1.8,(-55.4,-60),(-55.2,-56.8)),
  *[Point(gx+5.4*math.cos(a),gz+5.4*math.sin(a)).buffer(1.35,4) for a in(.785,2.356,3.927,5.498)],
  ln(1.8,(-46,-96),(-38,-103)),*[ln(2.4,(-49.5,z),(-46.5,z)) for z in(-99.5,-92,-83.5,-76.5)],ln(7.8,(-45,-90.5),(-37.4,-90.5)),
  ln(1.8,(46,-230.4),(50,-230.4)),ln(1.8,(46,-190.9),(51,-190.9)),ln(1.8,(46,-219.6),(60.4,-219.6),(65,-223)),ln(1.8,(46,-201.4),(60.8,-201.4),(65.8,-197)),ln(1.7,(60.6,-219.6),(60.6,-201.4)),ln(1.7,(60.6,-210.9),(66.5,-210.9)),
  ln(1.9,(46,-176.8),(85,-176.8)),ln(1.7,(74,-155.9),(82,-155.9)),ln(2.6,(46,-128.4),(48.2,-128.4)),
  Polygon(curve([(45,-109.6),(62,-109.2),(70,-110.6),(73.4,-113.4),(74,-117.4)])+[(50,-117.4),(45,-117.4)])]
beds=[ln(1.5,(-63.9,-113.5),(-63.7,-90)),ln(1.5,(-63.6,-86.6),(-63.2,-64)),box(46.4,-155.8,47.9,-133.6),Point(gx,gz).buffer(3.6,32)]
walk=unary_union(walk).intersection(site).difference(solid)
court=unary_union([Point(-35.8,-105).buffer(3.35,2),box(-76.3,-91,-66,-86.2),box(51.5,-180.9,57.3,-178.6)]).intersection(site).difference(solid).difference(walk.buffer(-.3,join_style=2))
bed=unary_union(beds).difference(solid.buffer(.02)).difference(walk.buffer(-.1)).difference(court)
lawn=site.difference(solid.buffer(-0.3)).difference(walk.buffer(-0.3,join_style=2)).difference(court.buffer(-0.3,join_style=2)).difference(bed.buffer(-.2))
lots=unary_union([box(-44.6,-81.5,-26.6,-44.5),Polygon([(-33.5,-45),(-33.5,-41.5),(-36,-41.3),(-64.4,-41.2),(-61.8,-37),(-30,-37),(-26.6,-41),(-26.6,-45)])]).difference(walk)
tri=lambda g:[[[round(v,2) for c in list(r.coords)[:-1] for v in c] for r in [p.exterior,*p.interiors]] for p in polys(clean(g.simplify(0.02)))]
# ---- planted roofs of S-101: everything inside the parapets, less stepped fields of pavers ----
r5=lambda g:[Polygon([R5(*c) for c in p.exterior.coords[:-1]],[[R5(*c) for c in h.coords[:-1]] for h in p.interiors]) for p in polys(clean(g))]
pav=unary_union([box(59,-163.2,65,-126),box(56,-159.8,60,-155.4),box(53.5,-158,57,-156),box(57,-153,66,-147),box(56.5,-142.5,60,-136),box(54.8,-140.6,57,-138.2),box(60.7,-133,66.3,-130),box(64,-147,65.6,-134),box(53,-135,61,-133)])
grass=[(18.1,box(51.9,-164.7,68.7,-124.7).difference(pav).difference(box(47,-135,61.4,-123))),(20.8,box(54.8,-132.4,60,-124.7)),(15.2,box(51.5,-123.3,71.5,-117.5).difference(box(53,-123.4,65.8,-120.4))),
  (15.2,box(47.7,-164.7,50.5,-157.2)),(12.3,box(50.6,-172.2,58.5,-166.1).difference(box(53,-168.5,58.6,-166))),(9.4,box(59.9,-168.9,73.7,-166.1).union(box(70.1,-168.9,73.7,-157.7))),(3.4,box(70.1,-156.3,71,-124.7)),(3.4,box(49,-155.8,50.5,-133.5))]
GR=[[h,t] for h,g in grass for q in r5(g) for t in tri(q)]
# ---- trees: tops in the LiDAR, inside the site, clear of walls and paving ----
H=dsm-dtm; T=[]; hard=unary_union([solid.buffer(2.2),lots,court,walk.buffer(.25),box(-45,-95,-35,-86)]); roofs=solid.buffer(1)
for h,i,j in sorted([(H[i,j],i,j) for i in range(3,ph-3,3) for j in range(3,pw-3,3) if 6<H[i,j]<26],reverse=True):
    x,z=((W+(j+.5)/pw*(Ea-W)-C[0])*KX,(C[1]-(No-(i+.5)/ph*(No-S)))*KY); q=Point(x,z)
    if not site.contains(q) or roofs.contains(q) or any(math.hypot(x-a,z-b)<max(7,.5*c) for a,b,c,_ in T) or np.nanmean(H[i-3:i+4,j-3:j+4])<.5*h: continue
    if hard.contains(q):
        near=[c for r in(1.5,2.5,3.5) for a in np.linspace(0,6.28,13)[:-1] for c in[(x+r*math.cos(a),z+r*math.sin(a))] if site.contains(Point(c)) and not hard.contains(Point(c))]
        if not near: continue
        x,z=near[0]
    T.append((round(x,1),round(z,1),round(float(h),1),round(solid.distance(Point(x,z)),1)))
js=lambda o:json.dumps(o,separators=(',',':')).replace('.0,',',').replace('.0]',']')
with open('parts/plan.js','w') as f:
    f.write('// Made by refs/make_parts.py: do not edit. Local metres about LATHROP_NEIGHBORS_CENTRE, x east, z south.\n// Outlines (c) OpenStreetMap contributors, ODbL; heights and tree tops from the 2022 Cook County LiDAR (ISGS).\n// wall: [x0, z0, x1, z1, from, to, []]\n')
    f.write('export const BUILDINGS = '+js(BL).replace('},{"top"','},\n{"top"')+';\n')
    out=[[round(v,2) for c in g.exterior.coords for v in c] for g in list(OSM.values())+polys(unary_union([p.buffer(.05,join_style=2) for _,p in new]))+polys(unary_union([p.buffer(.05,join_style=2) for _,p in tower]))]
    f.write('// OpenStreetMap outlines, then the two built outlines that differ from them\nexport const OUTLINES = '+js(out)+';\n')
    f.write('export const GROUND = '+js(dict(site=tri(site),lawn=tri(lawn),walk=tri(walk),court=tri(court),bed=tri(bed),lots=tri(lots)))+';\n')
    f.write('// planted roofs: [roof height, rings]\nexport const GREEN = '+js(GR)+';\n// tree: [x, z, height, distance to the nearest wall]\nexport const TREES = '+js(T)+';\n')
print({k:(len(v),sum(len(p['walls']) for p in v)) for k,v in BL.items()},len(T),'trees')
for p in BL['S-101']: print(p['top'],[(round(s[0]),round(s[1]),round(s[2]),round(s[3]),s[4],round(math.hypot(s[2]-s[0],s[3]-s[1]),1)) for s in p['walls']])
if len(sys.argv)>1:
    k=5.5; im=Image.new('RGB',(1100,1160),'white'); dr=ImageDraw.Draw(im); X=lambda c:((c[0]+100)*k,(c[1]+246)*k)
    for g,c in((site,'#8b7'),(lots,'#777'),(court,'#caa'),(walk,'#ddd'),(bed,'#563')):
        for p in polys(g):
            dr.polygon([X(q) for q in p.exterior.coords],fill=c)
            for r in p.interiors: dr.polygon([X(q) for q in r.coords],fill='#8b7')
    for v in BL.values():
        for p in v: r=p['ring']; dr.polygon([X(r[i:i+2]) for i in range(0,len(r),2)],fill='#c64',outline='black'); dr.text(X(r[0:2]),str(p['top']),fill='white')
    for h,(o_,*_) in GR: dr.polygon([X(o_[i:i+2]) for i in range(0,len(o_),2)],outline='#0f0')
    for x,z,h,_ in T: a=X((x,z)); r=min(5.4,h*.31)*k; dr.ellipse([a[0]-r,a[1]-r,a[0]+r,a[1]+r],outline='blue')
    im.save(sys.argv[1])
