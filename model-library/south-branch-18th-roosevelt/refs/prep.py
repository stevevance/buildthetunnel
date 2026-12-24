# Writes the DATA block of south-branch-18th-roosevelt.js: ground meshes for both banks, trees, shrubs, rubble, piles.
#   uv run --no-project --with numpy --with pillow --with shapely --with scipy python -I refs/prep.py <work dir> <module>
# The work dir holds mos.png (the 2025 county aerial, 4 px/m, x -230..170, z -580..620 round the centre), nd.npy (2022 LiDAR
# heights above ground, 1 m grid, same box), ring.json (OpenStreetMap's river, relation 13462125, in local metres).
import sys,json,math,base64,re
import numpy as np
from PIL import Image,ImageFilter
from shapely.geometry import Polygon,Point,LineString,MultiPolygon,box
from shapely.ops import unary_union
from scipy.spatial import Delaunay
S,MOD=sys.argv[1:3]
rng=np.random.default_rng(1816)
river=Polygon(json.load(open(S+'/ring.json'))[0]).buffer(0)
im=Image.open(S+'/mos.png'); soft=np.asarray(im.filter(ImageFilter.BoxBlur(7))).astype(float); nd=np.load(S+'/nd.npy')
def smooth(p,n=3):
    for _ in range(n):
        q=[p[0]]
        for a,b in zip(p,p[1:]): q+= [(a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25),(a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75)]
        p=q+[p[-1]]
    return p
# inland edges, traced on the aerial: the back of the planted strip, the old slabs, the sports fields' fence
backE=[(43.2,-516.3),(48,-517.4),(62,-517.4)]+smooth([(62,-517.4),(67,-505),(67,-470),(65,-446),(57,-432),(56.6,-410),(56.6,-300),(57.5,-286),(66,-279),(76,-266),(78,-240),(78,-120),(78,-60),(80,-38),(85,-24),(85,60),(85,112),(80,128),(74,142),(72,165),(74,190),(73.5,215),(73.5,250),(73,258),(71,266.95)])+[(66.8,267.1),(56.5,267.3),(56.0,267.6)]
backW1=[(-8.6,183.2),(-14.2,183.2),(-14.5,215),(-13.8,258),(-12.6,341.8),(-5.6,344.4)]
backW2=[(-29.1,385.0),(-37,383.6)]+smooth([(-37,383.6),(-43.5,392),(-52,407),(-59.5,420),(-62,428)])+[(-53.0,427)]
def land(back,extra):   # ground runs 0.45 m out over the river's edge, so no seam shows
    p=Polygon(back+extra).buffer(0); q=p.difference(river.buffer(-0.45,join_style=2))
    return max(q.geoms,key=lambda g:g.area) if q.geom_type!='Polygon' else q
E1=land(backE,[(25,267.6),(25,-516.3)]); W1=land(backW1,[(0,344.4),(0,183.2)]); W2=land(backW2,[(-20,427),(-20,385)])
shore=river.exterior
QUAY=[[(37.8,-440.8),(38.8,-406.4)],[(41.1,-306),(46.2,-66.7)],[(46.9,34.3),(48.3,66.3)]]
qline=[LineString(q) for q in QUAY]; bank=shore.difference(unary_union([q.buffer(1.2) for q in qline]))
LEVEL_T=0.0
def bankT(d): return float(np.interp(d,[-.45,0,1,3,6,12],[-3.85,-3.6,-3.0,-1.7,-.7,0]))   # measured on 24 LiDAR profiles
def bankM(d): return float(np.interp(d,[-.45,0,.6,2.5,6],[-.14,.06,.24,.48,.62]))
MAPG=np.array([242,239,233.])
def mesh(P,back,step,tag):
    bl=LineString(back); pts=[]
    L=P.exterior.length; B=[P.exterior.interpolate(i*1.25).coords[0] for i in range(int(L/1.25))]+list(P.exterior.coords)[:-1]
    pts+=B
    for off in (0.5,1.6,3.4):
        q=P.buffer(-off)
        for g in (q.geoms if q.geom_type!='Polygon' else [q]):
            pts+=[g.exterior.interpolate(t).coords[0] for t in np.arange(0,g.exterior.length,1.5+off*.55)]
    inn=P.buffer(-4.6); x0,z0,x1,z1=P.bounds
    r=0
    for z in np.arange(z0,z1,step*.87):
        r+=1
        for x in np.arange(x0+(r%2)*step/2,x1,step):
            q=(x+rng.uniform(-.8,.8),z+rng.uniform(-.8,.8))
            if inn.contains(Point(q)): pts.append(q)
    A=np.unique(np.round(np.array(pts),2),axis=0); T=Delaunay(A).simplices; keep=[]; PB=P.buffer(.02)
    for t in T:
        a,b,c=A[t]; cr=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if abs(cr)<.02 or not PB.contains(Point(A[t].mean(0))): continue
        keep.append([t[0],t[2],t[1]] if cr>0 else list(t))      # up-facing with z south
    used=sorted({i for t in keep for i in t}); ix={v:i for i,v in enumerate(used)}
    V=[];C=[]
    for i in used:
        x,z=A[i]; p=Point(x,z); d=shore.distance(p)*(-1 if river.contains(p) else 1); b=bl.distance(p)
        dq=min(q.distance(p) for q in qline) if tag=='E' else 99; db=bank.distance(p)
        w=1/(max(dq,.05)**3); w=w/(w+1/max(db,.05)**3)
        m=w*.6+(1-w)*bankM(d); t=w*float(np.interp(d,[0,3,12],[-.75,-.6,0]))+(1-w)*bankT(d)
        n=.09*math.sin(x*.31+z*.17)*math.sin(z*.23-x*.11)*min(1,max(0,d/6)); f=min(1,b/7); f=f*f*(3-2*f)
        if d>-.1: m=max(.06,.06+(m+n-.06)*f)
        if d>8: t=t*f+.06*(1-f)+n*f
        if tag=='E' and z>258: k=min(1,(267.3-z)/9); k=max(0,k); m=(m if m<.06 else .06+(m-.06)*k)   # Ping Tom Park starts 0.05-0.07 m up here
        px=soft[min(4799,int((z+580)*4)),min(1599,int((x+230)*4))]; lum=px.mean(); g=px[1]-(px[0]+px[2])/2
        green=min(1,max(0,(g+1)/15)); dirt=np.array([176,163,136.]); grass=np.array([134,152,88.]); c=dirt*(1-green)+grass*green
        c=c*(.80+.20*min(1.35,lum/150)); 
        if lum>185: c=c*.4+np.array([205,199,186.])*.6
        if d<1.3: c=c*.72
        ff=min(1,b/5.5)   # the fade at the inland edge, kept as a fourth channel (0-255)
        V.append((x,z,m,t)); C.append(np.append(np.clip(c,0,255),ff*255))
    v=np.array(V); arr=np.empty((len(V),4),np.int16); arr[:,0]=np.round(v[:,0]*50); arr[:,1]=np.round(v[:,1]*50); arr[:,2]=np.round(v[:,2]*1000); arr[:,3]=np.round(v[:,3]*1000)
    e=lambda a:base64.b64encode(a.tobytes()).decode()
    print(tag,'verts',len(V),'tris',len(keep),'area',round(P.area))
    return dict(v=e(arr),c=e(np.array(C).astype(np.uint8)),i=e(np.array([[ix[k] for k in t] for t in keep],np.uint16)))
D={'E':mesh(E1,backE[2:-3],4.4,'E'),'W1':mesh(W1,[(-14.2,183.2),(-14.5,215),(-13.8,258),(-12.6,341.8)],3,'W1'),'W2':mesh(W2,backW2[1:-1],3,'W2')}
# --- planting: LiDAR tree tops on the banks that are still green or brushy on the 2025 aerial
NOB=unary_union([box(40,143.5,90,184.5),box(-20,150,0,186),box(48,-306,58,-278)]); ALL=unary_union([E1,W1,W2]).buffer(-.5)
trees=[];Z,X=np.mgrid[0:nd.shape[0],0:nd.shape[1]]
o=np.dstack([Z.ravel(),X.ravel(),nd.ravel()])[0]; o=o[(o[:,2]>2.4)&(o[:,2]<20)]; o=o[np.argsort(-o[:,2])]; gone=0
for zz,xx,h in o:
    x,z=xx-230+.5,zz-580+.5; p=Point(x,z)
    if not ALL.contains(p) or NOB.contains(p): continue
    r=min(4.2,max(1.4,.34*h+.5))
    if any((x-t[0])**2+(z-t[1])**2<((r+t[3])*.62)**2 for t in trees): continue
    px=soft[int((z+580)*4),int((x+230)*4)]
    if px.mean()>165: gone+=1; continue
    trees.append((round(x,1),round(z,1),round(float(h),1),round(r,1)))
# the 2022 and 2023 photos show one dense mass of trees south of the warehouse, fuller than the LiDAR's separate tops
for f in np.arange(.03,.9,.085):
    x,z=-28.5-24.5*f,386.5+40.9*f; h=(10.5 if f<.55 else 6.5)*rng.uniform(.8,1.05); a=rng.uniform(.6,2.6); q=Point(x-a*.86,z-a*.5)
    if W2.buffer(-.4).contains(q): trees.append((round(q.x,1),round(q.y,1),round(float(h),1),round(float(h*.36),1)))
for z in(347.5,354,361,369,377): trees.append((round(-5.6-(z-344.3)*.577+.35,1),z,3.6,1.5))   # brush at the warehouse's foot (2022 photo)
print('trees',len(trees),'dropped as cleared by 2025',gone,'by strip',sum(t[0]<0 for t in trees))
def scatter(P,n,dmin,ok):
    out=[];x0,z0,x1,z1=P.bounds
    for _ in range(n*30):
        x,z=rng.uniform(x0,x1),rng.uniform(z0,z1)
        if len(out)>=n: break
        if P.contains(Point(x,z)) and not NOB.contains(Point(x,z)) and ok(x,z) and all((x-a)**2+(z-b)**2>dmin**2 for a,b in out[-400:]): out.append((round(x,1),round(z,1)))
    return out
def dark(x,z): px=soft[int((z+580)*4),int((x+230)*4)]; return px.mean()<150 and px[1]-(px[0]+px[2])/2>4
PADS=box(66.5,-22,84.5,119)
near=lambda k:(lambda x,z: dark(x,z) and not PADS.contains(Point(x,z)))
edgeE=E1.buffer(-1).intersection(shore.buffer(9)); shr=scatter(edgeE,250,2.0,near(0))+scatter(E1.buffer(-5),110,3.5,near(0))+scatter(W1.buffer(-1),70,1.8,lambda x,z:True)+scatter(W2.buffer(-1),14,1.8,lambda x,z:True)
gr=scatter(E1.buffer(-3),620,1.8,lambda x,z:(lambda q:q.mean()<168 and q[1]-(q[0]+q[2])/2>2)(soft[int((z+580)*4),int((x+230)*4)]) and not PADS.contains(Point(x,z)))+scatter(W1.buffer(-.8),90,1.4,lambda x,z:True)
# --- rubble along the open banks: positions on OSM's river edge
rock=[];slab=[];s=0;ring=shore.length
while s<ring:
    p=shore.interpolate(s); x,z=p.x,p.y
    if ((x>30 and -511<z<266) or (x<0 and 184<z<343) ) and bank.distance(p)<.05 and not (143<z<184):
        hot=(-322<z<-303) or (-25<z<33) or (98<z<136); k=(1 if x<0 else 3 if hot else 2)
        for _ in range(k):
            a,b=rng.normal(0.1,.55 if not hot else .9),rng.uniform(-.6,.6); rock.append((round(x+a,1),round(z+b,1),round(float(rng.uniform(.28,.75)*(1.25 if hot else 1)),2)))
        if x>30 and rng.random()<(.5 if hot else .16): slab.append((round(x+rng.uniform(-.2,1.3),1),round(z,1),round(float(rng.uniform(.9,2.4)),1)))
    s+=1.45
D['site']=[[round(v,1) for q in g.simplify(.4).exterior.coords[:-1] for v in q] for g in(E1,W1,W2)]
D.update(trees=trees,shrubs=shr,grass=gr,rocks=rock,slabs=slab)
print({k:len(D[k]) for k in('trees','shrubs','grass','rocks','slabs')})
m=open(MOD).read(); a=m.index('/* DATA-START'); open(MOD,'w').write(m[:a]+'/* DATA-START (written by refs/prep.py) */\nconst DATA = '+json.dumps(D,separators=(',',':'))+';\n')
print('module bytes',len(open(MOD).read()))
