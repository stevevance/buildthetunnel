# Builds the ground mesh, trees and planting spots for ping-tom-park.js from OSM, the 2022 LiDAR and hand tracing over the 2025 aerial.
#   uv run --no-project --with numpy --with pillow --with shapely --with triangle --with scipy python -I prep.py   (reads /tmp/ptp: big.png, dtm.npy, dsm.npy, box.json, tr.py)
import sys,json,math,base64
sys.path.insert(0,'/tmp/ptp')
from tr import *
import tr
import triangle
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.ops import unary_union,polygonize
from shapely import set_precision
from scipy.ndimage import gaussian_filter
import pathlib
HERE=pathlib.Path(__file__).parent
O=json.load(open(HERE/'osm-park.json'))['elements'];by={e['id']:e for e in O}
L=lambda g:[loc(p['lon'],p['lat']) for p in g]
poly=lambda i:Polygon(L(by[i]['geometry'])).buffer(0)
park=[Polygon(L(m['geometry'])) if len(m['geometry'])>70 else L(m['geometry']) for m in by[5240880]['members']]
west=next(p for p in park if isinstance(p,Polygon)).buffer(0)
a,b=[p for p in park if not isinstance(p,Polygon)]
a=a if a[0][1]>0 else a[::-1]
east=Polygon(a+b).buffer(0)
rails=[LineString(L(e['geometry'])) for e in O if e['type']=='way' and e.get('tags',{}).get('railway') in('rail','disused') and len(e.get('geometry',[]))>1 and 'Freeport' in e['tags'].get('name','')]
rb=unary_union([r.buffer(5.6) for r in rails])
def big(g): return max(g.geoms,key=lambda q:q.area) if hasattr(g,'geoms') else g
def smooth(g,r): return g.buffer(-r).buffer(2*r).buffer(-r)
# the river side stays as surveyed; the railroad side steps back
west=big(west.difference(rb).buffer(-.6).buffer(.6)); east=big(east.difference(rb).intersection(box(0,-300,179.5,100)).buffer(-2).buffer(2)); west=west.simplify(.1); east=east.simplify(.1)
def spline(p,n=6):   # Catmull-Rom through the mapped points
    if len(p)<3: return p
    q=[p[0]]+list(p)+[p[-1]];o=[]
    for i in range(1,len(q)-2):
        for k in range(n):
            t=k/n;P=[np.array(q[i+j],float) for j in(-1,0,1,2)]
            o.append(tuple(.5*((2*P[1])+(-P[0]+P[2])*t+(2*P[0]-5*P[1]+4*P[2]-P[3])*t*t+(-P[0]+3*P[1]-3*P[2]+P[3])*t**3)))
    return o+[tuple(p[-1])]
def spl(p,n=6): return Polygon(spline(list(p)+[p[0]],n)).buffer(0)
# 18th St: the park runs on under the viaduct. The strip below it (OSM way 1279170864, z 8.0-9.9 on the north, 30.4-28.8 on the south, and about 2.5 m
# more on each side) is kept as its own triangles, so the builder's under18th: false can still leave latitudes 41.85761-41.85785 empty.
cut18=Polygon([(-90,5.5),(60,5.5),(60,32.05),(-90,33.75)])
under=west.intersection(cut18)
# east part: 2 m clear of the centre lines of 18th St's north sidewalk and Wentworth's west one (OSM 1069465571, 1075206496)
east=big(east.intersection(Polygon([(0,-300),(178.7,-300),(178.7,4.4),(96.4,7.1),(40,7.6)])))
both=west.union(east)
paths={'conc':[],'asph':[],'grav':[]}
skip={196124026}; narrow={}
for e in O:
    t=e.get('tags',{})
    if e['type']!='way' or t.get('highway') not in('footway','steps') or e['id'] in skip: continue
    g=LineString(spline(L(e['geometry'])))
    if g.intersection(both).length<.6*g.length: continue
    z=g.centroid.y;s=t.get('surface');k='grav' if s=='fine_gravel' else 'conc';w=1.7
    if k=='grav': w=1.15
    elif s=='concrete' and t.get('foot')=='designated' and z<0: k,w='asph',1.75
    elif e['id'] in(196124030,1326118009): w=.95
    elif z>270 or 60<z<112 : w=1.4
    if e['tags'].get('highway')=='steps': w=1.4
    paths[k].append(g.buffer(w,quad_segs=5))
C=lambda x,z,r,n=10:Point(x,z).buffer(r,quad_segs=n)
def fr(o,u,pts):  # polygon in a rotated frame: along u, across v (v = u turned toward +x)
    v=(-u[1],u[0]);return Polygon([(o[0]+u[0]*s+v[0]*t,o[1]+u[1]*s+v[1]*t) for s,t in pts])
# pavilion: s runs toward the south-southwest, t toward the west (river); see ping-tom-park.js
PA=(-52.9,91.7);PU=(-.388,.9217)
terrace=fr(PA,PU,[(-12.5,-6.5),(12.5,-6.5),(12.5,6.2),(9.6,6.2),(9.6,8.0),(3.3,8.0),(3.3,9.0),(-3.3,9.0),(-3.3,8.0),(-9.6,8.0),(-9.6,6.2),(-12.5,6.2)])
rsteps=Polygon([(-5.6,-106.6),(13.5,-118.2),(18.8,-116.2),(19.2,-106.4),(17,-103.6),(9.4,-100.6),(3.2,-102.2)])
FA=(104.2,-101.3);FU=(.3368,-.9416)
fh=fr(FA,FU,[(0,0),(0,21.7),(18,21.7),(18,36),(61.6,36),(61.6,21.7),(80,21.7),(80,0)])
bh=poly(225042817)
bcan=Polygon([(-20.5,-14.5),(-15.2,-27.8),(-6.0,-24.2),(-11.6,-10.4)])
fE=lambda s,t:(FA[0]+FU[0]*s-FU[1]*t,FA[1]+FU[1]*s+FU[0]*t)
play=(-11.8,55.1)
none=unary_union([terrace,rsteps,fh,bh])
kinds=[]   # later entries win
def K(k,g): kinds.append((k,g))
K('lawn',both)
K('meadow',west.intersection(box(-40,-260,170,-116)))
K('lawn',spl([(41,-181),(48,-160),(49,-140),(46,-128),(36,-114),(23,-108),(25,-128),(30,-148),(33,-166)]))
mainE=[(43,-262),(50,-128),(45,-112),(43,-95),(45,-75),(40,-56),(25,-30),(14,-13),(7,10),(9,32),(11,50),(7,66)]
K('meadow',west.intersection(Polygon([(43,-118),(43,-95),(45.5,-75),(40,-56),(25,-30),(14,-13),(5,12),(60,12),(100,-120)])))
K('meadow',west.intersection(spl([(-9,-97),(-17,-80),(-19,-62),(-17,-47),(-13,-38),(-18,-14),(-30,-4),(-46,-8),(-39,-30),(-24,-66),(-10,-102)])))
K('meadow',west.intersection(Polygon([(9,30),(13,50),(9,68),(3,90),(1,104),(40,104),(40,11),(8,11)])))
K('meadow',west.intersection(Polygon([(-14,122),(-30,143),(-38,160),(-46,177),(-66,186),(-90,208),(-130,234),(-141,252),(-146,273),(-160,293),(-168,300),(-172,318),(-190,322),(-206,320),(-240,380),(-60,380),(40,122)])))
for e in O:
    if e['type']=='way' and e.get('tags',{}).get('leisure')=='garden' and len(e['geometry'])>4:
        g=poly(e['id'])
        if g.is_empty or not g.representative_point().within(both) or e['id'] in(1326133750,1326133751,1326123131,1326123132): continue
        K('meadow' if e['id'] in(1326133758,1326136874) else 'bed',smooth(g,.5) if g.area>30 else g)
K('meadow',spl([(150,-88),(158,-96),(168,-104),(174,-112),(172,-92),(166,-78),(152,-82)]).intersection(east))
K('meadow',spl([(140,-196),(150,-190),(160,-178),(168,-150),(174,-150),(174,-178),(166,-200),(150,-206)]).intersection(east))
K('bed',fr(FA,FU,[(3,22.3),(17,22.3),(17,36),(3,36)]))
rip=west.intersection(LineString([(5.8,-243.6),(10.1,-233.4),(15.2,-217.8),(16.2,-212.3),(14.9,-205.8),(11.1,-189),(10.5,-181.8),(13.6,-171.8),(14.2,-164.1),(14.1,-154.4),(12.2,-146.4),(13.9,-119.1)]).buffer(6.5)).difference(rsteps.buffer(1))
K('riprap',smooth(rip,.8))
K('lawn',poly(1427389219).union(poly(1427389220)).intersection(box(-60,-12,20,9.6)).intersection(west))   # the lawns between the boathouse walk and the viaduct
# under the 18th St viaduct, from the user's photos (private/) and OSM's grass and path outlines: worn ground, a wide path past the solid pier, a round
# plaza in a concrete ring, the blue-gray river plaza and its band of rough stone, and the fenced strip by the river pier
wave=lambda p:spline(p,5)
K('worn',west.intersection(Polygon(wave([(-60,9),(-30,10),(-20,9.2),(-10,10.2),(0,9.5),(10,10.6),(20,9.4),(30,10.4),(45,9.8)])+wave([(45,29),(30,30.2),(18,29),(8,30.6),(-5,31),(-20,30.2),(-30,31),(-60,30.4)]))))
K('lawn',poly(1427389220).intersection(west))
K('conc',LineString([(-9.4,9.6),(-15.4,30.2)]).buffer(1.9).intersection(west))
for k in('grav','asph','conc'): K(k,unary_union(paths[k]))
K('asph',spl([(2,-2),(-1,4),(-4.5,8),(-7.6,12),(-9.2,17),(-10.9,22),(-13,27),(-16.5,31),(-21,33),(-12,34.6),(-4,34.4),(1.5,36.5),(5.2,41.5),(8.2,43.6),(6.6,38),(4.6,33),(4.1,28),(5.4,20),(7.4,12),(9.2,5),(10.6,-1.5),(6,-4)],5).intersection(west))
K('blue',C(-33,23.9,7.1,14))
K('conc',C(-33,23.9,8.5,14).difference(C(-33,23.9,7.05,14)))
K('blue',west.intersection(Polygon([(-60,6),(-45,-10.5)]+wave([(-41.5,-8.2),(-38.9,-3),(-38.9,3),(-40.2,8.8),(-41.4,16),(-42.2,21),(-42.2,26.6)])+[(-60,26.6)])).difference(C(-33,23.9,8.5,14)))
K('flag',west.intersection(Polygon(wave([(-60,26.7),(-50,26.3),(-46,26.8),(-41.6,26.4)])+wave([(-39.6,30.3),(-44,30.1),(-49,30.6),(-60,30.5)]))).difference(C(-33,23.9,8.5,14)))
K('worn',west.intersection(Polygon([(-60,9.5),(-50.8,9.5),(-50.8,23.2),(-54.3,29.8),(-60,30)])))
# plazas traced from the aerial
K('conc',Polygon([(-21.8,92),(-11.6,96.4),(-9.6,103.8),(-4.5,101),(3,103),(0,112.5),(-4.5,118.5),(-9,121.5),(-14,119),(-20.3,118.6),(-31.5,113.8)]).buffer(.8).buffer(-.8).intersection(west))
for i in(1326118002,1326118003): K('bed',poly(i))
K('conc',C(*play,19,16)); K('bed',C(*play,15.7,16)); K('rubberg',C(*play,12.6,16)); K('rubberb',C(-10,54.6,9.4,14))
K('rubberg',unary_union([LineString([play,(play[0]+16*math.cos(q),play[1]+16*math.sin(q))]).buffer(1.9) for q in(.55,2.2,3.9,5.3)]).difference(C(*play,12.5,16)))
prom=[(-57.2,60.5),(-52.5,62.5),(-41.2,72.5),(-45.5,82),(-54,80),(-51,104),(-64,107.5),(-70,103.5),(-77.5,117),(-81,115),(-66.3,84.5)]
K('conc',west.intersection(Polygon([(-58,58),(-54,66.2),(-41,72),(-43.2,77),(-44.8,81),(-41.5,82),(-49.5,103.6),(-56,105.2),(-65,101.4),(-68.6,99.2),(-73.5,107.5),(-81,120),(-88,116),(-68,80)])))
K('bed',poly(1326118013)); K('bed',poly(1326118014))
K('conc',west.intersection(LineString([(-78.9,111.9),(-100.9,143.5)]).buffer(2.4)))
K('paver',C(-51.5,169,7.2,12).union(Polygon([(-62,160),(-52,162),(-46,166),(-52,176),(-60,174)])).buffer(1).buffer(-1).intersection(west))
S0=(-183,300)
K('bed',C(*S0,12.4,16)); K('conc',C(*S0,12.6,16).difference(C(*S0,10.3,16)))
sq=lambda r:Polygon([(S0[0]+r*math.cos(q),S0[1]+r*math.sin(q)) for q in(1.05,1.05+math.pi/2,1.05+math.pi,1.05+1.5*math.pi)])
K('conc',unary_union([LineString([S0,(S0[0]+11*math.cos(q),S0[1]+11*math.sin(q))]).buffer(1.2) for q in(.45,2.0,3.55,5.1)]+[sq(7.2)])); K('bed',C(*S0,2.9,8))
K('paver',spl([(31.4,-200),(35.5,-203),(44,-199.8),(43.6,-196.6),(39,-195),(35,-193.4),(31.6,-195.6)]))
stairN=[LineString([(30.2,-217),(34.2,-202.6)]),LineString([(38.4,-195.5),(43.6,-183)])]
for s in stairN: K('conc',s.buffer(1.9,cap_style=2))
from shapely.affinity import scale as sc,rotate
K('paver',sc(C(100,-228,5.2,12),.8,1.05))
K('conc',C(7,-90.4,4.6,12).union(LineString([(7,-90),(-3,-90.5),(-10,-86.5)]).buffer(1.2)))
K('conc',west.intersection(Polygon([(-21.5,-13.5),(-16.2,-28.5),(-10,-26.3),(-11.4,-38.6),(-6.6,-38.8),(-6,-22),(-5.5,-4.5),(-16,-3),(-17.5,-9.5)])))
K('conc',west.intersection(unary_union([LineString(spline(q)).buffer(1.3) for q in([(-9,-38),(-16,-39),(-20,-46),(-17,-50)],[(-20,-47),(-25,-48),(-26,-32),(-28,-27),(-40,-31)],[(-27,-28),(-24,-21),(-18,-18)])])))
# fieldhouse: walks and the service lane; the parking lot is left out
K('conc',Polygon([fE(s,t) for s,t in[(-3.6,-3),(-3.6,24),(-3.2,41),(62,41),(62,37),(30,37),(30,36),(0,36),(0,-3)]]).difference(fh).intersection(east))
K('conc',LineString(spline([(181,-75.5),(168,-77.5),(150,-84),(141,-88.5)])).buffer(1.6).intersection(east))
K('conc',LineString(spline([(103,-93),(97,-101),(99,-112),(108,-138),(117,-163),(124,-178),(133,-190),(138,-203)])).buffer(2.1).intersection(east))
K('conc',LineString([(131,-181),(151,-173.5)]).buffer(1.7))
K('paver',Polygon([fE(s,t) for s,t in[(22,41),(22,52),(40,52),(40,41)]]))
K('infield',C(91,-22.4,18.6,14))
K('none',none)
# one flat partition: every polygon shares its edges with its neighbours, so nothing is stacked
reg={}
for k,g in kinds:
    g=g.simplify(.06).intersection(both)
    for j in list(reg): reg[j]=reg[j].difference(g)
    reg[k]=reg.get(k,Polygon()).union(g)
lines=[]
def rings(g):
    for q in (g.geoms if hasattr(g,'geoms') else [g]):
        if q.geom_type!='Polygon' or q.area<.05: continue
        yield q.exterior
        for h in q.interiors: yield h
lines.append(LineString(big(under).exterior.coords))
for g in reg.values(): lines+=[LineString(r.coords) for r in rings(g)]
# a sliver left by the snapping can send the refinement running away: try the next snap size
for snap in(.1,.12,.15,.2,.08):
    net=set_precision(unary_union(set_precision(unary_union(lines),snap)),snap)
    V={};E=set()
    vid=lambda p:V.setdefault((round(p[0],3),round(p[1],3)),len(V))
    for l in net.geoms:
        c=list(l.coords)
        for p,q in zip(c,c[1:]):
            d=math.dist(p,q);n=max(1,math.ceil(d/5));pts=[(p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n) for i in range(n+1)]
            for u,v in zip(pts,pts[1:]):
                i,j=vid(u),vid(v)
                if i!=j:E.add((min(i,j),max(i,j)))
    outside=triangle.triangulate(dict(vertices=np.array(list(V)),segments=np.array(list(E))),'pq12a14S12000')
    X=outside['vertices'];T=outside['triangles']
    print('snap',snap,'input points',len(V),'added',len(X)-len(V))
    if len(X)-len(V)<7000: break
else: sys.exit('no snap size works')
from shapely.prepared import prep
from shapely import STRtree
names=['lawn','meadow','bed','conc','asph','grav','paver','rubberg','rubberb','infield','riprap','blue','flag','worn']
parts=[(k,q) for k,g in reg.items() for q in (g.geoms if hasattr(g,'geoms') else [g]) if q.geom_type=='Polygon' and q.area>.05]
tree=STRtree([q for _,q in parts]);out={k:[] for k in names}
for t in T:
    c=X[t].mean(0);p=Point(c);k=None
    for i in tree.query(p):
        if parts[i][1].contains(p): k=parts[i][0]
    if k is None:
        if not both.contains(p): continue
        k=parts[tree.nearest(p)][0]
    if k in out: out[k].append(t)
# relief: LiDAR bare earth, softened, flattened to the map's ground along streets and railroads
D=np.load('/tmp/ptp/dtm.npy');Sf=np.load('/tmp/ptp/dsm.npy')
GX0,GZ0,G=-230,-275,1.0;nx,nz=425,645
xs=GX0+np.arange(nx)*G;zs=GZ0+np.arange(nz)*G;XX,ZZ=np.meshgrid(xs,zs)
def samp(A,x,z):
    u=M[0,0]*x+M[0,1]*z+M[0,2];v=M[1,0]*x+M[1,1]*z+M[1,2];i=np.clip((v/4).astype(int),0,1081);j=np.clip((u/4).astype(int),0,1081);r=A[i,j].astype(float);r[(v<0)|(v>=4328)|(u<0)|(u>=4328)|(r<0)]=np.nan;return r-179.5
El=samp(D,XX,ZZ);sd=json.load(open('/tmp/ptp/south_box.json'))
El[(El<-2.7)]=np.nan
def fill(A,s):
    m=~np.isnan(A);w=gaussian_filter(m.astype(float),s);v=gaussian_filter(np.where(m,A,0),s);return np.where(w>.02,v/np.maximum(w,1e-6),np.nan)
F=fill(El,4);F2=fill(El,18);F=np.where(np.isnan(F),F2,F);F=np.where(np.isnan(F),0,F)
import shapely,shapely.ops
P=shapely.points(XX,ZZ)
river=LineString(L(by[5240880]['members'][[m['ref'] for m in by[5240880]['members']].index(39034616)]['geometry'][:25]));rv=L(next(m for m in by[5240880]['members'] if m['ref']==39034616)['geometry'])
rs=rv.index(min(rv,key=lambda p:math.dist(p,(-215,282.5))));riverS=LineString(rv[rs:]+[rv[0]]);rl=unary_union([river,riverS])
dry=unary_union([west.boundary,]).difference(rl.buffer(1.5))
dw=shapely.distance(dry,P);de=shapely.distance(east.exterior,P);st=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
Hw=.78+np.maximum(0,(np.minimum(F,2.6)+2.3)*.55)*st(shapely.distance(rl,P)/9+.05)
Hw=.07+(Hw-.07)*st(dw/13)
He=.07+(.1+np.maximum(0,F-1.35)*.7)*st(de/9)
def pull(H,poly_,y,r):
    w=np.exp(-(shapely.distance(poly_,P)/r)**2);return H*(1-w)+y*w
tE=fr(PA,PU,[(-12.5,-6.5),(12.5,-6.5),(12.5,-10),(-12.5,-10)])
Hw=pull(Hw,tE,1.6,5);Hw=pull(Hw,fr(PA,PU,[(-14,6.2),(14,6.2),(14,13),(-14,13)]),.8,2.5)
Hw=pull(Hw,bh.union(bcan),1.15,5);Hw=pull(Hw,rsteps,1.35,3);Hw=pull(Hw,C(*play,17),1.05,6);He=pull(He,fh,.2,7);He=pull(He,C(91,-22,19),.12,5)
ripL=river.intersection(box(-20,-260,40,-121));Hr=.05+(Hw-.05)*st(shapely.distance(ripL,P)/9+.02);Hw=np.where(ZZ<-112,np.minimum(Hr,Hw),Hw)
# under the viaduct the ground is lower than beside it, as the deck there is drawn from a datum about 1.1 m above the park's; the river's edge keeps its height
wu=1-st(shapely.distance(cut18.buffer(-4),P)/9);Tu=.36+.36*(1-st((shapely.distance(rl,P)-1)/9));Hw=Hw*(1-wu)+np.minimum(Hw,Tu)*wu
isw=shapely.contains(west.buffer(3),P);H=np.where(isw,Hw,He);H=np.where(shapely.contains(east.buffer(1),P),He,Hw)
def hh(x,z):
    u=(x-GX0)/G;v=(z-GZ0)/G;i=min(max(int(v),0),nz-2);j=min(max(int(u),0),nx-2);a,b=u-j,v-i;return float((H[i,j]*(1-a)+H[i,j+1]*a)*(1-b)+(H[i+1,j]*(1-a)+H[i+1,j+1]*a)*b)
used=sorted({int(i) for k in out for t in out[k] for i in t});re={o:i for i,o in enumerate(used)}
Y=[hh(*X[i]) for i in used]
assert len(used)<65536
pos=np.array([[round(X[i][0]*75),round(y*1000),round(X[i][1]*75)] for i,y in zip(used,Y)],dtype='<i2')
idx={k:np.array([[re[int(i)] for i in t] for t in v],dtype='<u2') for k,v in out.items() if v}
# upward winding
for k,v in idx.items():
    p=pos[v].astype(float);cr=(p[:,1,2]-p[:,0,2])*(p[:,2,0]-p[:,0,0])-(p[:,1,0]-p[:,0,0])*(p[:,2,2]-p[:,0,2]);v[cr<0]=v[cr<0][:,[0,2,1]]
# open edges: r = river wall, e = other
cnt={}
for v in idx.values():
    for t in v:
        for a_,b_ in((t[0],t[1]),(t[1],t[2]),(t[2],t[0])): cnt.setdefault((min(a_,b_),max(a_,b_)),[]).append((int(a_),int(b_)))
op=[v[0] for v in cnt.values() if len(v)==1];rw=[];ed=[]
nb=none.buffer(.3);ripl=river.buffer(2).intersection(box(-20,-260,40,-119.5))
for a_,b_ in op:
    m=(pos[a_].astype(float)+pos[b_])/2;q=Point(m[0]/75,m[2]/75)
    if nb.contains(q): continue
    (rw if rl.distance(q)<.9 and not ripl.contains(q) else ed).append((a_,b_))
# what belongs to the strip under the viaduct: its triangles go last in each list, and its edges apart
inU=lambda i:under.buffer(.2).contains(Point(pos[i][0]/75,pos[i][2]/75));Uv=np.array([inU(i) for i in range(len(pos))]);mid=lambda t:Point(pos[list(t)][:,0].mean()/75,pos[list(t)][:,2].mean()/75)
isU=lambda t:all(Uv[i] for i in t) and under.buffer(.03).contains(mid(t))
n18={};cutE=[]
for k,v in idx.items():
    m=np.array([isU(t) for t in v]);idx[k]=np.concatenate([v[~m],v[m]]);n18[k]=int(m.sum()*3)
    for t in v[~m]:
        for a_,b_ in((t[0],t[1]),(t[1],t[2]),(t[2],t[0])):
            if Uv[a_] and Uv[b_] and len(cnt[(min(a_,b_),max(a_,b_))])==2 and under.exterior.distance(mid((a_,b_)))<.2: cutE.append((int(a_),int(b_)))
split=lambda L_:([e for e in L_ if not isE(e)],[e for e in L_ if isE(e)])
isE=lambda e:Uv[e[0]] and Uv[e[1]] and 5.5<mid(e).y<33.8
(ed,ed18),(rw,rw18)=split(ed),split(rw)
# trees
N=(Sf-D);img=np.array(Image.open('/tmp/ptp/big.png').convert('RGB'))
nx_=samp(Sf,XX,ZZ)-samp(D,XX,ZZ);nx_=np.nan_to_num(nx_)
ok=shapely.contains(both.difference(none.buffer(2.5)).buffer(-.5),P)&~shapely.contains(box(-80,3,120,34).union(bcan.buffer(2)).union(Polygon([fE(20,34),fE(20,46),fE(62,46),fE(62,34)]).buffer(3)),P)
cta=[LineString(L(e['geometry'])) for e in O if e['type']=='way' and e.get('tags',{}).get('railway')=='subway' and len(e.get('geometry',[]))>1]
ctab=unary_union([c.buffer(6) for c in cta]);ok&=~shapely.contains(ctab,P)
trees=[];hard=unary_union([g for k,g in reg.items() if k in('conc','asph','grav','rubberg','rubberb','infield')])
def rgb(x,z,r=1.6):
    u,v=xz2px(x,z);i,j=int(v),int(u);w=int(r*S)
    c=img[max(0,i-w):i+w,max(0,j-w):j+w].reshape(-1,3) if 0<=i<4328 and 0<=j<4328 else np.zeros((0,3));return np.median(c,0) if len(c) else np.array([90,110,70])
def add(x,z,h,tag):
    i=int(z-GZ0);j=int(x-GX0)
    if tag==0 and h<2.2:h=3.2+((x*7+z*13)%10)*.12
    R=0
    for r in range(1,7):
        w=nx_[max(0,i-r):i+r+1,max(0,j-r):j+r+1]
        if w.size and (w>max(1.6,h*.35)).mean()>.62: R=r
    R=min(max(R,h*.2,1.1),h*.42,5.2);c=rgb(x,z,R*.6);kind=0
    if c[0]>c[1]+4: kind=2
    elif c.mean()<62 and h>4 and R<h*.32: kind=1
    trees.append((x,z,h,R,kind))
for e in O:
    if e['type']=='node' and e.get('tags',{}).get('natural')=='tree':
        x,z=loc(e['lon'],e['lat']);p=Point(x,z)
        if not both.contains(p) or none.buffer(1).contains(p) or bcan.contains(p) or rb.buffer(1).contains(p): continue
        i=int(z-GZ0);j=int(x-GX0);w=nx_[max(0,i-2):i+3,max(0,j-2):j+3];h=float(np.max(w)) if w.size else 0
        if ctab.contains(p) or h>16 or box(-80,3,120,33).contains(p): h=min(h,6) or 5
        k0=len(trees);add(x,z,h,0);lt=e['tags'].get('leaf_type')
        if lt=='needleleaved': trees[k0]=trees[k0][:4]+(1,)
n1=len(trees)
cand=[(nx_[i,j],i,j) for i in range(2,nz-2) for j in range(2,nx-2) if ok[i,j] and 2.8<nx_[i,j]<17 and nx_[i,j]==nx_[i-2:i+3,j-2:j+3].max()]
for h,i,j in sorted(cand,reverse=True):
    x,z=float(xs[j]),float(zs[i])
    if len(trees)>=455 or hard.buffer(.3).contains(Point(x,z)): continue
    if min(math.dist((x,z),t[:2])-.75*t[3] for t in trees)<2.0: continue
    add(x,z,float(h),1)
def clear(t):   # no crown over the street
    d=cut18.distance(Point(t[0],t[1]))
    if d<1.4 or d/1.15<t[2]*.16: return None
    return t[:3]+(min(t[3],d/1.15),)+t[4:]
trees=[u for u in map(clear,trees) if u]
print('trees osm',n1,'all',len(trees),'kinds',[sum(t[4]==k for t in trees) for k in range(3)])
# seeded scatter: shrubs in beds, grasses in meadow, rocks along the bank
rng=np.random.default_rng(1700)
def scat(g,n,gap):
    g=g.buffer(-.35);x0,z0,x1,z1=g.bounds;r=[];pg=prep(g);cell={}
    for _ in range(n*60):
        if len(r)>=n:break
        x=rng.uniform(x0,x1);z=rng.uniform(z0,z1);c=(int(x/gap),int(z/gap))
        if any((c[0]+a,c[1]+b) in cell and math.dist((x,z),cell[(c[0]+a,c[1]+b)])<gap for a in(-1,0,1) for b in(-1,0,1)) or not pg.contains(Point(x,z)):continue
        cell[c]=(x,z);r.append((x,z))
    return r
notrunk=reg['bed']
offst=lambda ps,d:[p for p in ps if cut18.distance(Point(p))>d]
sh=scat(notrunk,560,1.25);gr=scat(reg['meadow'],980,2.3);ro=scat(reg['riprap'],330,1.05)
sh,gr,ro=offst(sh,1.4),offst(gr,1.4),offst(ro,1.4)
fmt=lambda ps:[[round(x,1),round(hh(x,z),2),round(z,1)] for x,z in ps]
# lamps along the main paths, boulders by eye
lamps=[]
for ln,side in((spline([(5,-4),(24,-30),(40,-56),(45,-76),(43,-95),(45,-112),(50,-128),(50,-150),(45,-178)]),3),(spline([(50,-128),(70,-150),(80,-170),(82,-195),(76,-215),(62,-230),(45,-233)]),-3),(spline([(-8,-40),(-17,-52),(-17,-72),(-8,-92)]),2.6),(spline([(-20,125),(-40,150),(-62,175),(-90,207),(-132,234),(-160,262),(-176,287)]),3),(spline([(-55,106),(-72,130),(-72,152),(-60,163)]),2.6),(spline([(8,38),(9,60),(2,84),(-4,100)]),2.6)):
    g=LineString(ln);n=max(1,round(g.length/26))
    for i in range(n):
        d=(i+.5)*g.length/n;p,q=g.interpolate(d),g.interpolate(d+.5);t=math.atan2(q.y-p.y,q.x-p.x);x,z=p.x-math.sin(t)*side,p.y+math.cos(t)*side
        if west.contains(Point(x,z)) and cut18.distance(Point(x,z))>1.3: lamps.append([round(x,1),round(hh(x,z),2),round(z,1),round(t-math.pi/2*np.sign(side),2)])
# boardwalk centre line, boulders and benches
wl=LineString(L(by[196124026]['geometry']));print('walk',[tuple(round(c,1) for c in p) for p in wl.coords]);nw=round(wl.length/2);wd=sorted({wl.project(Point(c)) for c in wl.coords}|{i*wl.length/nw for i in range(nw+1)});walk=[]
for d in wd:
    p=wl.interpolate(d)
    if walk and math.dist((p.x,p.y),(walk[-1][0],walk[-1][2]))<.5 and d not in(0,wl.length): continue
    walk.append([round(p.x,2),round(max(1.25,hh(p.x,p.y)+.12),2),round(p.y,2)])
bo=[]
def B_(x,z,r): 
    if both.contains(Point(x,z)): bo.append([round(x,1),round(hh(x,z),2),round(z,1),round(r,2)])
def along(p,off,gap,r):
    g=LineString(spline(p)).parallel_offset(abs(off),'left' if off>0 else 'right') if off else LineString(spline(p))
    for i in range(int(g.length/gap)): q=g.interpolate((i+.5)*gap);B_(q.x+rng.uniform(-.2,.2),q.y+rng.uniform(-.2,.2),r*rng.uniform(.7,1.25))
for q in([(-20,-47),(-25,-48),(-26,-32),(-28,-27),(-40,-31)],[(-27,-28),(-24,-21),(-18,-18)],[(-9,-38),(-16,-39),(-20,-46)]):
    for o_ in(1.9,-1.9): along(q,o_,1.35,.62)
for s_ in stairN:
    for o_ in(2.7,-2.7): along(list(s_.coords),o_,2.1,.75)
along([(103,-234),(105.5,-229),(104,-223)],0,1.4,.7);along([(95,-232),(91,-231),(88,-227)],0,1.3,.7);along([(1,-88),(3,-84.6),(7,-83.5),(11,-84.6),(13.4,-88)],0,1.5,.6)
for x,z,r in[(-84,175,1.3),(-85.5,173.5,.9),(-89,196,1),(-160,222,1.2),(-119,176,1),(-61,166,.8),(-70,186,.9),(-150,232,1),(-39.5,81,1.1),(-38,90,1),(-37.5,97,1.3),(-39,99,1),(-47,107,1.1),(-31,75,.9),(-48,39,1),(-47,54,.9),(-53,61,1.1),(-172,226,1),(-155,270,1.1),(-172,268,1),(-168,287,1.3),(-163,303,1.1),(162,-108,.9),(165,-99,1),(158,-92,.9),(168,-140,.9),(150,-205,1),(156,-160,.8),(20,-103,.8),(23,-101,.7),(12,-36,.7),(-3,-3,.8),
 (-36.4,-4.4,.75),(-34.9,-5,.7),(-33.6,-5.3,.7),(-36.1,-.6,.7),(-34.6,-1.2,.7),(-32.9,-1.7,.75),(-29.3,-1,.65),(-43.5,.4,.5),(-45.6,-5.6,.45),(-46.3,3.4,.75),(-43.6,2.4,.7),(-52,7.6,.7),(-51,6.7,.65),(-49.6,25.7,1),(-48.7,25.3,.85),
 (-47.3,29.3,1),(-48.7,29.5,.8),(-49.7,29.1,.95),(-46.1,32.6,.85),(-43.4,33,.8),(-16.7,20.2,.7),(-17.3,21.7,.75),(-13.9,27.6,.65),(-12.9,26.2,.75),(3.4,36.4,.8)]: B_(x,z,r)
bn=[]
for e in O:
    if e['type']=='node' and e.get('tags',{}).get('amenity')=='bench':
        x,z=loc(e['lon'],e['lat']);p=Point(x,z)
        if terrace.buffer(.5).contains(p): print('bench on the terrace, left out',round(x,1),round(z,1)); continue
        if west.contains(p) and cut18.distance(p)>2: q=hard.exterior.interpolate(hard.exterior.project(p)) if hard.geom_type=='Polygon' else shapely.ops.nearest_points(hard.boundary,p)[0];bn.append([round(x,1),round(hh(x,z),2),round(z,1),round(math.atan2(q.x-x,q.y-z),2)])
ring=lambda g:[round(c,2) for p in g.simplify(.05).exterior.coords[:-1] for c in p]
b64=lambda a:base64.b64encode(a.tobytes()).decode()
data=dict(pos=b64(pos),idx={k:b64(v) for k,v in idx.items()},river=b64(np.array(rw,dtype='<u2')),edge=b64(np.array(ed,dtype='<u2')),n18=n18,river18=b64(np.array(rw18,dtype='<u2')),edge18=b64(np.array(ed18,dtype='<u2')),cut18=b64(np.array(cutE,dtype='<u2')),
 trees=[[round(x,1),round(hh(x,z),2),round(z,1),round(h,1),round(r,1),k] for x,z,h,r,k in trees],shrubs=fmt(sh),grass=fmt(gr),rocks=fmt(ro),lamps=lamps,walk=walk,boulders=bo,benches=bn,
 site=[ring(q) for q in [west,east]])
import re as R_
# spot heights the module needs
q=dict(boat=hh(-8,-20),field=hh(120,-135),play=hh(*play),south=hh(*S0),over=hh(37,-198),oval=hh(100,-228),ring=hh(7,-90),col=hh(-17,107),dial=hh(-51,171),bust=hh(-59,104.6),rs=hh(18,-105),inf=hh(91,-22),pier=hh(-52,20))
data['y']={k:round(v,2) for k,v in q.items()}
data['stairs']=[[round(hh(a[0]+(b[0]-a[0])*(k+.6)/9,a[1]+(b[1]-a[1])*(k+.6)/9),2) for k in range(9)] for a,b in(((30.2,-217),(34.2,-202.6)),((38.4,-195.5),(43.6,-183)))]
js=HERE.parent/'ping-tom-park.js'
txt='/* DATA-START (written by refs/prep.py) */\nconst DATA = '+json.dumps(data,separators=(',',':'))+';\n/* DATA-END */'
if js.exists():
    s=js.read_text();s=R_.sub(r'/\* DATA-START.*?DATA-END \*/',lambda m:txt,s,flags=R_.S);js.write_text(s)
else: (HERE/'data.txt').write_text(txt)
print('verts',len(pos),'tris',{k:len(v) for k,v in idx.items()},sum(map(len,idx.values())),'river',len(rw),'edge',len(ed),'KB',len(txt)//1024,data['y'],'ymax',pos[:,1].max()/1000)
print('bounds',both.bounds,'shrubs',len(sh),len(gr),len(ro),'lamps',len(lamps),'bo',len(bo),'bn',len(bn))
print('18th St: tris',sum(n18.values())//3,n18,'river',len(rw18),'edge',len(ed18),'cut',len(cutE),'river edge x',[(round(pos[a][0]/75,1),round(pos[a][1]/1000,2),round(pos[a][2]/75,1)) for a,_ in rw18],'open edges',[tuple(round(float(c),1) for c in mid(e).coords[0]) for e in ed18])
