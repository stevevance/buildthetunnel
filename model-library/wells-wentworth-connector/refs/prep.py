"""Writes the DATA line of wells-wentworth-connector.js: the road's lines and profile, the walls, the freight line and the land beside them.
  uv run --no-project --with numpy --with pillow --with shapely --with scipy --with pyproj --with triangle --with contourpy python refs/prep.py
Run it in the model's folder, after private/nb.mjs has written the neighbour models' top heights (private/nb-top.f32, nb-who.u8)."""
import sys,base64,re;sys.path.insert(0,'refs')
from survey import *
import triangle as tr,contourpy,shapely,scipy.ndimage as nd
from shapely.geometry import Polygon,LineString,Point,box,MultiLineString
from shapely.ops import unary_union
from shapely.affinity import translate
from shapely.prepared import prep as prepared
from scipy.ndimage import gaussian_filter,maximum_filter
from scipy.spatial import cKDTree
top=np.fromfile('private/nb-top.f32','f4').reshape(-1,GW);who=np.fromfile('private/nb-who.u8','u1').reshape(-1,GW)
I=lambda T,s:np.interp(s,[q[0] for q in T],[q[1] for q in T])
def smooth(a,b,v):v=np.clip((np.asarray(v,float)-a)/(b-a),0,1);return v*v*(3-2*v)
def frame(P,sign):
    d=np.gradient(P,axis=0);d/=np.hypot(*d.T)[:,None];return np.c_[sign*d[:,1],-sign*d[:,0]]
# ---------- the road: centreline carried on under the Roosevelt Rd viaduct and across 18th St; s = 0 at z -661.8
P,N=centreline();a=[P[0]-(P[8]-P[0])/8*i for i in range(26,0,-1)];S0=-26
P=np.r_[a,P[:-6]];P=np.r_[P,[[84.6+.012*i,P[-1][1]+1+i] for i in range(int(396-P[-1][1]))]];P=gaussian_filter1d(P,2,axis=0,mode='nearest');N=frame(P,1);Sx=np.arange(len(P))+S0;END=float(Sx[-1])
def at_s(s,t=0):
    s=np.asarray(s,float);return np.stack([np.interp(s,Sx,P[:,0])+t*np.interp(s,Sx,N[:,0]),np.interp(s,Sx,P[:,1])+t*np.interp(s,Sx,N[:,1])],-1)
W_=lambda s,t:tuple(at_s(s,t))
# Lines traced on the straightened 2025 aerial, [s, metres east of the centreline]: curb face, middle of the bikeway, outer edge of the sidewalk.
# Each is one line from Roosevelt Rd to 18th St, smoothed; the beds and joints are fitted between them.
TR=dict(
 Ec=[[-26,5.1],[80,5.1],[150,5.3],[160,5.7],[545,5.7],[556,6.1],[600,6.0],[645,5.4],[684,5.0],[712,4.1],[742,4.3],[800,4.6],[835,4.6],[856,5.1],[880,5.2],[889,6.9],[897,7.4],[END,7.3]],
 Eb=[[-26,7.4],[138,7.4],[145,7.9],[152,8.9],[158,9.2],[190,9.2],[196,8.8],[204,8.2],[212,8.1],[536,8.2],[545,8.7],[552,9.3],[604,9.3],[616,9.0],[630,8.4],[643,7.7],[656,7.5],[686,7.4],[698,6.4],[712,5.3],[742,5.3],[800,5.5],[835,5.6],[856,6.1],[END,6.15]],
 Eo=[[-26,12],[140,12.3],[200,12.7],[545,12.8],[640,12.5],[678,12.2],[688,10.7],[697,9.6],[704,7.9],[714,7.5],[727,9.2],[736,10.4],[800,11],[828,11],[840,11.6],[848,13],[855,13.6],[860,12.2],[867,10.8],[880,10.2],[900,10.6],[922,12],[END,11.8]],
 Wc=[[-26,-5.3],[84,-5.4],[92,-5.8],[230,-5.7],[250,-5.4],[600,-5.3],[638,-4.9],[652,-4.4],[680,-4.4],[712,-4.7],[742,-5.0],[795,-4.8],[835,-4.6],[856,-4.1],[879,-4.2],[888,-5.6],[896,-6.4],[END,-6.6]],
 Wb=[[-26,-6.3],[44,-6.4],[62,-6.9],[80,-7.7],[94,-8.3],[165,-8.5],[178,-9.0],[186,-9.1],[214,-9.1],[222,-8.8],[232,-8.0],[242,-7.8],[568,-7.75],[580,-8.1],[600,-8.6],[628,-8.6],[638,-8.0],[650,-6.9],[662,-6.7],[686,-6.6],[712,-6.0],[742,-6.0],[800,-5.6],[835,-5.6],[856,-5.2],[880,-5.2],[892,-5.5],[END,-5.6]],
 Wo=[[-26,-10.4],[30,-10.6],[60,-11.7],[90,-12.3],[300,-12.4],[570,-12],[675,-11.8],[690,-11.2],[735,-11.1],[772,-10.9],[781,-10.3],[795,-9.9],[811,-9.8],[814,-10.3],[826,-14],[850,-14],[859,-12.7],[868,-9.9],[885,-10.1],[945,-11.2],[1015,-10.6],[END,-11]])
SM={'Ec':3,'Eb':4,'Eo':1.6,'Wc':3,'Wb':4,'Wo':1.6}
LN={k:gaussian_filter1d(I(v,Sx),SM[k],mode='nearest') for k,v in TR.items()}
# along the stadium's fence the drawn road ends at that model's site
def fence(q):
    j=int(round((q[1]-Z0)*2));r=np.where((who[max(0,j-3):j+4]==6).any(0))[0];return min(-33.9+(q[1]+549.1)/272.6*4.4-.1,(r.min()/2+X0-.3) if len(r) else 9e9)
fs_=np.arange(111,387,2.);ft=np.array([fence(at_s(q))-at_s(q)[0] for q in fs_]);ft=gaussian_filter1d(nd.minimum_filter1d(ft,9,mode='nearest'),3,mode='nearest')-.03
k=(Sx>=110)&(Sx<=386);LN['Eo'][k]=np.minimum(LN['Eo'][k],np.interp(Sx[k],fs_,ft))
k=Sx>END-23.5;LN['Wo'][k]=np.interp(Sx[k],[END-23,END],[-11.7,-11.9])
# the profile: y of the pavement. LiDAR (2022) where the road dips; 0.10 elsewhere (the straight runs are really 0.8-1.4 m up)
R=gaussian_filter1d(I([[-26,.1],[630,.1],[640,-.1],[650,-.55],[660,-.95],[672,-1.35],[684,-1.62],[715,-1.65],[732,-1.5],[748,-1.22],[766,-1.2],[785,-1.45],[808,-1.75],[820,-2.1],[835,-2.62],[848,-2.92],[862,-2.98],[880,-2.7],[895,-2.45],[906,-2.0],[920,-1.2],[931,-.5],[940,-.08],[948,.1],[END,.1]],Sx),4,mode='nearest')
G=lambda k,s:np.interp(s,Sx,R if k=='R' else LN[k])
# retaining walls: [s, y of the top]; the foot is at the sidewalk
WALLS=dict(E1=[[703,3.55],[716,3.3],[735,2.75],[770,2.6],[810,2.65],[828,2.95],[841.5,3.55]],W1=[[772,-1.05],[779,.1],[784,.36],[806,.42],[812,.7],[819,1.9],[826.6,3.4]],
  E2=[[857.2,3.45],[866,2.95],[880,2.45],[900,1.45],[914,.8],[927,.25]],W2=[[849.5,-1.3],[870,-1.12],[900,-.62],[930,-.03],[947,.2]],E0=[[684,-.6],[690,.55],[703.2,.55]],W0=[[684,-.7],[690,.55],[707,.5],[713,.3],[722,-1.3]])
APRON=[[849,-1.45],[870,-1.25],[900,-.75],[930,-.12],[947,.08]]
# ---------- the freight line (OSM's Freeport Subdivision, active track), south-west to north-east; f = 0 at z 708
FA=[(-279,710),(-277,706),(-270,697),(-256,682),(-209,630),(-157,574),(-142,555),(-130,539),(-121,525),(-113,510),(-108,497),(-104,487),(-101,481),(-81,422),(-72,395),(-40,305),(-15,229),(-4,198),(2,182),(16,161),(22,153),(37,141),(47,135),(61,127),(75,121),(92,116),(103,112),(110,109),(171,95),(202,89),(228,83)]
Fp=gaussian_filter1d(resample(FA,1.),5,axis=0,mode='nearest');d0=(Fp[6]-Fp[0])/np.hypot(*(Fp[6]-Fp[0]));Fp=np.r_[[Fp[0]-d0*i for i in range(20,0,-1)],Fp];F0=-20;Fp=gaussian_filter1d(Fp,2,axis=0,mode='nearest');Fn=frame(Fp,-1);Fs=np.arange(len(Fp))+F0
def fat(s,t=0):
    s=np.asarray(s,float);return np.stack([np.interp(s,Fs,Fp[:,0])+t*np.interp(s,Fs,Fn[:,0]),np.interp(s,Fs,Fp[:,1])+t*np.interp(s,Fs,Fn[:,1])],-1)
BED=gaussian_filter1d(I([[-20,.5],[200,.5],[270,.42],[390,.42],[425,.5],[460,.72],[500,1.2],[540,1.8],[580,2.3],[620,2.8],[660,3.2],[690,3.45],[715,3.6],[735,3.8],[760,3.95],[800,4.05],[870,4.15]],Fs),8,mode='nearest')   # top of ballast, LiDAR
BL=gaussian_filter1d(I([[-20,-6.7],[380,-6.7],[545,-6.6],[575,-6.1],[610,-4.8],[640,-3.6],[665,-2.7],[690,-2.4],[870,-2.4]],Fs),5,mode='nearest')
BR=gaussian_filter1d(I([[-20,2.6],[565,2.7],[600,3.4],[630,5.6],[650,6.9],[735,6.9],[760,5.6],[790,2.7],[870,2.4]],Fs),5,mode='nearest')
SH=.75;FEND=799.0                                                            # shoulder's width; the abutment beside the Rock Island
FS=0.0
while fat(FS)[1]<722 and FS>-19:FS-=.5
Bi=lambda T,s:np.interp(s,Fs,T)
def fpoly(a,b,l,r,st=3.):s=np.arange(a,b+.01,st);s=np.r_[s,b];return Polygon(np.r_[[fat(q,l(q)) for q in s],[fat(q,r(q)) for q in s][::-1]]).buffer(0)
ballast=fpoly(FS,FEND,lambda q:Bi(BL,q)-SH,lambda q:Bi(BR,q)+SH)
# ---------- outlines
def cover(i,close=2):
    m=nd.binary_closing(np.pad(who==i,8),iterations=close)[8:-8,8:-8];runs=[]
    for j in range(m.shape[0]):
        r=np.flatnonzero(np.diff(np.r_[0,m[j].astype('i1'),0]))
        for a,b in zip(r[::2],r[1::2]):runs.append(box(X0+a/2-.25,Z0+j/2-.26,X0+b/2-.25,Z0+j/2+.26))
    return unary_union(runs).simplify(.45)
park=cover(1);bank=cover(2);S=json.load(open('private/nb-sites.json'));stad=Polygon(S['fire-stadium-78'])
sr=np.r_[Sx[::2],Sx[-1]];road=Polygon(np.r_[[at_s(s,G('Eo',s)) for s in sr],[at_s(s,G('Wo',s)) for s in sr][::-1]]).buffer(0)
bridge=Polygon([(58.3,123),(84.1,110.3),(98.1,123.3),(72.4,135.4)])
river=unary_union([translate(bank.buffer(-1),-4.5-k) for k in range(0,40,3)]).buffer(1).buffer(-1).simplify(.3)   # the bank model's land, but for its last 5.5 m
AIRP=[(-66,4.85),(-16.6,4.35),(91,3.75),(174,4.15),(224,4.45)];AIR=LineString([L(*q) for q in((-87.63306,41.86086),(-87.6318,41.86065),(-87.6308,41.86048))])
strip=lambda a,b,t0,t1:Polygon([*[W_(s,t0) for s in np.arange(a,b+.1,4)],*[W_(s,t1) for s in np.arange(b,a-.1,-4)]]).buffer(0)
west=Polygon([(-104,-694),*[W_(s,-6) for s in range(-26,701,6)],(-29,33),(-106,33)])
lot=Polygon([(-106,30),(-30,30),*[W_(s,-6) for s in range(700,846,4)],(60,128),(-104,126)])
wedge=Polygon([(-29,32),(33,48),(91,62),(160,75.5),(168,77.5),(168,97),(98,117),*[W_(s,6) for s in range(844,698,-4)]])
eastN=unary_union([strip(387,602,6,20),Polygon([*[W_(q,6) for q in range(598,681,4)],*[W_(q,20+13*float(smooth(598,668,q))) for q in range(680,597,-4)]]).buffer(0),Polygon([W_(676,6),W_(676,33),(9,31),(10,38),(-20,34),(-20,26)]).buffer(0)])
southE=Polygon([*[W_(s,6) for s in range(846,1090,4)],*[W_(s,19) for s in range(1088,860,-4)],(121,118)])
southW=Polygon([*[W_(s,-6) for s in range(846,1098,4)],(69.5,374.5),(69.5,137),(66,128)])
cor=unary_union([fpoly(FS,398,lambda q:-14,lambda q:Bi(BR,q)+SH+2.3),fpoly(372,402,lambda q:-12,lambda q:10),fpoly(398,700,lambda q:-19,lambda q:18)])
emb=fpoly(700,FEND+7,lambda q:-3,lambda q:Bi(BR,q)+SH+1.45*(Bi(BED,q)-.45)+.8)
land=unary_union([g.buffer(0) for g in(west,lot,wedge,eastN,strip(-26,110,6,16),southE,southW,cor,emb)])
TURF=[(-99.2,-566.2),(-63.2,-566.2),(-62.2,-488.2),(-98.2,-488.2)];COURT=[(-98.2,-487.9),(-62.2,-487.9),(-61.5,-430.2),(-97.5,-430.2)]
land=land.difference(unary_union([road.buffer(-.1),bridge.buffer(-.3),park.buffer(-.9),river,stad.buffer(.4),AIR.buffer(3,cap_style=2),box(-104.5,-9,-90,30),Polygon(TURF),Polygon(COURT),ballast.buffer(-.08),box(170.5,60,200,130)]))
land=land.buffer(-.02).buffer(.02).simplify(.06);land=unary_union([g for g in getattr(land,'geoms',[land]) if g.area>3])
# where the land ends on open map ground, a ragged edge
known=unary_union([road.buffer(.6),bridge.buffer(1.5),park.buffer(1.5),bank.buffer(2),stad.buffer(1.2),AIR.buffer(9),Polygon(TURF).buffer(1),Polygon(COURT).buffer(1),box(-110,-700,-20,-655),box(-41.5,18,-15.5,48),box(-108,-10,-74,34),box(18,98,100,140),ballast.buffer(.4),box(166,60,175,100)])
rg=np.random.default_rng(5)
def ragged(g):
    def ring(r,sgn):
        c=np.array(r.segmentize(1.5).coords)[:-1];m=np.array([not known.contains(Point(q)) for q in c]);m&=np.roll(m,1)&np.roll(m,-1)
        e=np.roll(c,-1,0)-np.roll(c,1,0);n=np.c_[-e[:,1],e[:,0]]/np.maximum(np.hypot(*e.T),1e-6)[:,None]
        ins=np.array([g.contains(Point(q+v*.3)) for q,v in zip(c,n)]);n[~ins]*=-1;return c+n*(rg.random(len(c))**1.4*1.5*m)[:,None]
    return Polygon(ring(g.exterior,1),[ring(i,-1) for i in g.interiors if Polygon(i).area>.4]).buffer(0)
land=unary_union([ragged(g) for g in getattr(land,'geoms',[land])]);land=unary_union([g for g in getattr(land,'geoms',[land]) if g.area>3])
openb=land.boundary.difference(known);openb=unary_union([l for l in getattr(openb,'geoms',[openb]) if l.length>2.5]);print('open edge',round(openb.length))
# ---------- what the ground is: grass or bare, from the 2025 aerial, as smooth outlines
gx,gz=np.meshgrid(np.arange(X0,X1+.01,.5),np.arange(Z0,Z1+.01,.5));im=ortho(gx,gz).astype(float);bad=im.sum(2)<20
gr=np.stack([gaussian_filter(np.where(bad,150,im[...,k]),1.0) for k in range(3)],-1);green=gaussian_filter((gr[...,1]-.5*gr[...,0]-.5*gr[...,2])/np.maximum(gr.mean(2),50),1.4)
green=np.where(gaussian_filter(bad.astype(float),2)>.02,-1,green);TH=.035
cg=contourpy.contour_generator(gx[0],gz[:,0],green);raw=[LineString(c) for c in cg.lines(TH) if len(c)>3]
def poly_ok(l):return (not l.is_ring) or Polygon(l).area>14
lines=[LineString(np.r_[gaussian_filter1d(np.array(l.coords)[:-1],1.6,axis=0,mode='wrap')]).simplify(.18) if l.is_ring else l.simplify(.18) for l in raw if poly_ok(l) and l.intersects(land)]
lines=[LineString(list(l.coords)+[l.coords[0]]) if r.is_ring else l for l,r in zip(lines,[r for r in raw if poly_ok(r) and r.intersects(land)])]
apron=Polygon([*[W_(s,G('Wo',s)-.02) for s in range(849,948,3)],W_(947.5,G('Wo',947.5)),(71.4,at_s(947.5)[1]-1),(71.4,136.6)]).buffer(0)
cross=fpoly(285,292.4,lambda q:-15,lambda q:15)
# ---------- height
KP=cKDTree(P);KF=cKDTree(Fp);KB=cKDTree(np.array(ballast.boundary.segmentize(.5).coords))
def st(x,z,K=KP,P=P,N=N,S=Sx,sg=1):
    q,i=K.query(np.c_[x,z]);v=np.c_[x,z]-P[i];return S[i]+sg*(v*np.c_[-N[i][:,1],N[i][:,0]]).sum(1),(v*N[i]).sum(1)
DT=gaussian_filter(np.nan_to_num(dtm,nan=179.5),6)-179.05
nbm=(who==1)|(who==2);nbt=nd.minimum_filter(np.where(nbm,top,9),5);near,ij=nd.distance_transform_edt(~nbm,return_indices=True);near=near/2;nbe=np.minimum(np.where(nbm,top,9),.6)[ij[0],ij[1]]
air=who==3;dair=nd.distance_transform_edt(~air)/2
def height(x,z):
    x=np.asarray(x,float);z=np.asarray(z,float);s,t=st(x,z);f,ft=st(x,z,KF,Fp,Fn,Fs,-1);wk=G('R',s)+.12;o=np.maximum(np.where(t>0,t-G('Eo',s),G('Wo',s)-t),0);W=t<0
    n_=s<702;r=smooth(622,688,s);h=np.full(len(x),.2)
    a=W&n_;H=.3+3.0*r*smooth(-79,-60,x);h=np.where(a,wk+(H-wk)*smooth(.2,4+6*r,o),h)
    c=~W&n_;H=.1+3.2*r;h=np.where(c,wk+(H-wk)*smooth(.2,4+5*r,o)-(H-.03)*smooth(12+3*r,22+2*r,o)*(r>0),h)
    b=W&(s>=702)&(s<849);H=np.clip(at(DT,x,z),-1.25,.3);H=np.where(z<58,np.maximum(H,.12-.09*np.maximum(z-46,0)),H);tight=b&(s<722);h=np.where(b,wk+(H-wk)*smooth(0,np.where(tight,.35+4.6*smooth(709,722,s),5),o),h)
    w1=b&(s>772);h=np.where(w1&(o<3),np.maximum(h,I(WALLS['W1'],s)-.12-o*.35),h)
    airy=np.interp(x,[q[0] for q in AIRP],[q[1] for q in AIRP])-.74;e=~W&(s>=702)&(ft<1)&(x>-30);h=np.where(e,(I(WALLS['E1'],s)-.12)+(airy-I(WALLS['E1'],s)+.12)*smooth(0,9,o),h);h=np.where(e&(o>9),airy,h);h=np.where(e,h*(1-smooth(160.5,168.5,x))+.05*smooth(160.5,168.5,x),h)
    g=~W&(s>=848)&~e;h=np.where(g,np.maximum((I(WALLS['E2'],s)-.12)*(1-smooth(4,14,o)),.12*(s<930)+.03),h);h=np.where(g&(s>927),.2-.12*smooth(0,6,o),h)
    k=W&(s>=849);h=np.where(k,.18,h)
    # the freight line: the land meets the foot of the ballast, and falls or rises from there
    q=KB.query(np.c_[x,z])[0];foot=Bi(BED,f)-.45;on=(f>FS-1)&(f<FEND+3);cl=np.clip(h,foot-q/1.45,foot+q*.45);fr=(q<14)&on&(~k|(x<71.4));h=np.where(fr,cl,h);h=np.where(fr&(x<71.4)&(f<700)&(z>126),np.maximum(.08,foot-q/1.45),h);h=np.where(on|(f<FEND),h,h);past=f>=FEND;h=np.where(past&(ft>-3),np.minimum(h,np.maximum(.05,foot-np.hypot(f-FEND,np.maximum(ft-Bi(BR,f),0))/1.45)),h)
    ap=shapely.contains_xy(apron.buffer(.05),x,z);h=np.where(ap,I(APRON,s),h)
    # the neighbours' edges: meet them, and pass under
    dn=at(near,x,z);ne=at(nbe,x,z)-.06;room=np.where(fr&(q<o),q,o)+dn;w=smooth(0,np.clip(room*.95,.3,4),dn);h=np.where((dn<4.2)&~ap,ne*(1-w)+h*w,h);u=at(nbt,x,z);h=np.where((dn<=0)&(u<8),np.maximum(u-.08,.012),h)
    low=ap|(s>636)&(s<950)&(np.abs(t)<60);return np.where(low&(o<45)&(z<126)&(z>-30),h,np.maximum(h,.012))
# ---------- triangulate
B=[g for g in(park.boundary,bank.boundary) ];inn=land.buffer(-.95).boundary.intersection(openb.buffer(1.9))
cut=[land.boundary]+[g.simplify(.25).intersection(land) for g in B]+[inn.simplify(.15)]+[l.intersection(land.buffer(.7)) for l in lines]+[apron.boundary.intersection(land),cross.boundary.intersection(land.buffer(-.1))]
for off in(2.0,5.0):cut.append(ballast.buffer(off).boundary.intersection(land.buffer(-.3)).simplify(.2))
for k_,off in(('E',5.),('W',5.),('E',10.),('W',10.)):
    ln=LineString([at_s(s,(G('Eo',s)+off) if k_=='E' else (G('Wo',s)-off)) for s in range(640,946,4)]);cut.append(ln.intersection(land.buffer(-.4)))
net=shapely.set_precision(unary_union([c for c in cut if not c.is_empty]),.1);net=net.segmentize(4.0);segs=[l for l in getattr(net,'geoms',[net]) if l.geom_type=='LineString']
idx={};pts=[];sg=[]
def pid(q):
    q=(round(q[0],2),round(q[1],2))
    if q not in idx:idx[q]=len(pts);pts.append(q)
    return idx[q]
for l in segs:
    c=[pid(q) for q in l.coords];sg+=[(a,b) for a,b in zip(c,c[1:]) if a!=b]
# points inside, 3.4 m apart and 1.2 m clear of every line (Triangle's own refinement fails on the finest corners)
hx,hz=np.meshgrid(np.arange(-300,175,3.4),np.arange(-700,730,2.95));hx=hx+(np.arange(hx.shape[0])%2)[:,None]*1.7;H=np.c_[hx.ravel(),hz.ravel()]+rg.normal(0,.35,(hx.size,2));H=H[shapely.contains_xy(land,H[:,0],H[:,1])]
shapely.prepare(net);H=H[shapely.distance(shapely.points(H),net)>1.2]
out=tr.triangulate(dict(vertices=np.r_[np.array(pts),H],segments=np.array(sorted({tuple(sorted(s)) for s in sg}))),'p');V=out['vertices'];T3=out['triangles'];cen=V[T3].mean(1)
keep=shapely.contains_xy(land,cen[:,0],cen[:,1]);T3=T3[keep];cen=cen[keep]
cls=np.where(at(nd.zoom(green,1),cen[:,0],cen[:,1])>TH,0,1)                 # 0 grass, 1 bare
s_,t_=st(*cen.T);cls[(s_<35)&(t_<0)]=1;cls[(cen[:,1]>126)&(cen[:,0]<60)&(cls==1)&(shapely.distance(shapely.points(cen),ballast)>1.6)]=0;cls[(s_>856)&(t_>0)&(cen[:,1]>135)]=0
cls[shapely.contains_xy(apron,cen[:,0],cen[:,1])]=2;cls[shapely.contains_xy(cross,cen[:,0],cen[:,1])]=2
# one class to each area the outlines enclose: spread across every edge that isn't an outline, then the larger class wins
sgs={tuple(sorted(e)) for e in out['segments'].tolist()} if 'segments' in out else {tuple(sorted(e)) for e in sg};ed={}
for i,t in enumerate(T3):
    for a_,b_ in((0,1),(1,2),(2,0)):ed.setdefault(tuple(sorted((int(t[a_]),int(t[b_])))),[]).append(i)
from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components
lk=[v for e,v in ed.items() if len(v)==2 and e not in sgs];lk=np.array(lk);_,comp=connected_components(coo_matrix((np.ones(len(lk)),(lk[:,0],lk[:,1])),shape=(len(T3),)*2),directed=False)
q1=V[T3[:,1]]-V[T3[:,0]];q2=V[T3[:,2]]-V[T3[:,0]];aa=np.abs(q1[:,0]*q2[:,1]-q1[:,1]*q2[:,0]);vote=np.zeros((comp.max()+1,3));np.add.at(vote,(comp,cls),aa);big=vote.sum(1)>1;cls=np.where(big[comp],vote.argmax(1)[comp],cls);print('areas',comp.max()+1)
# one vertex per class it touches, so grass and gravel meet at a line
key={};nv=[];nc=[];T4=np.zeros_like(T3)
for i,(t,c) in enumerate(zip(T3,cls)):
    for j,v in enumerate(t):
        q=(v,c)
        if q not in key:key[q]=len(nv);nv.append(v);nc.append(c)
        T4[i,j]=key[q]
V2=V[nv];nc=np.array(nc);x,z=V2.T;y=height(x,z)
od=shapely.distance(shapely.points(V2),openb);al=smooth(0,.85,od);al[(x<-20)&(z<-655)]=1;y=np.where(od<6,np.minimum(y,.03+od*.6),y)
b1=np.stack([gaussian_filter(np.where(bad,np.nan_to_num(im[...,k]*0+150),im[...,k]),2.2) for k in range(3)],-1);lum=at(b1,x,z).mean(1);v=np.clip((lum-95)/130,0,1)
gn=np.clip(at(green,x,z)/.16,0,1)[:,None];grass=np.array([148,146,82.])*(1-gn)+np.array([104,134,54.])*gn;grass=grass*(.80+.42*v)[:,None]
bare=np.array([158,146,122.])*(.74+.52*v)[:,None];conc=np.array([200,195,184.])*(.96+.06*v)[:,None]
c=np.choose(nc[:,None],[grass,bare,conc]);c=np.clip(c+rg.normal(0,4.5,(len(c),1))*(nc!=2)[:,None],0,228)
nb_=(1-smooth(20,45,st(x,z)[0]))*(x<-30)*(z<-600);c=c*(1-nb_[:,None])+np.array([150,140,118.])*nb_[:,None]   # no aerial north of z -637
print('verts',len(V2),'tris',len(T4),'y',y.min().round(2),y.max().round(2),'grass/bare/concrete',np.bincount(cls),'freight from',FS)
# ---------- plants
nd_=dsm-dtm;pk=(nd_==maximum_filter(nd_,9))&(nd_>2.6)&(nd_<16);trees=[];pl=prepared(land.buffer(-1.2));gg=gr[...,1]-gr[...,0]
for j,k in np.argwhere(pk):
    X,Z=gx[j,k],gz[j,k];p=Point(X,Z)
    if pl.contains(p) and gg[j,k]>6 and ballast.distance(p)>2.2 and openb.distance(p)>1 and AIR.distance(p)>9 and not park.contains(p) and not(-110<X<-35 and 366<Z<404) and not apron.buffer(1).contains(p):trees.append([X,Z,float(height([X],[Z])[0]),min(float(nd_[j,k]),9)])
kept=[]
for t in sorted(trees,key=lambda t:-t[3]):
    if all(math.hypot(t[0]-u[0],t[1]-u[1])>3.2 for u in kept):kept.append(t)
trees=kept;tufts=[]
e1=V2[T4[:,1]]-V2[T4[:,0]];e2=V2[T4[:,2]]-V2[T4[:,0]];ar=np.abs(e1[:,0]*e2[:,1]-e1[:,1]*e2[:,0])/2;w=ar*(cls==0)*(al[T4].min(1)>.9)
for i in rg.choice(len(T4),430,p=w/w.sum()):
    u=rg.dirichlet((1,1,1));p=u@V2[T4[i]];tufts.append([p[0],float(u@y[T4[i]]),p[1]])
for l in getattr(openb,'geoms',[openb]):
    for q in np.arange(.5,l.length,2.4):
        p=l.interpolate(q+rg.random());n=Point(p.x+rg.normal(0,.6),p.y+rg.normal(0,.6))
        if land.contains(n):tufts.append([n.x,.02,n.y])
print('trees',len(trees),'tufts',len(tufts))
# ---------- write
f=lambda a:base64.b64encode(np.asarray(a).tobytes()).decode()
def i16(a):   # x and z in 1/40 m, y (the middle of three) in cm
    a=np.asarray(a,float);q=np.round(a*(np.array([40,100,40]) if a.ndim==2 and a.shape[1]==3 else 40));assert abs(q).max()<32767;return f(q.astype('<i2'))
cm=lambda a:f(np.round(np.asarray(a)*100).astype('<i2'));E_=lambda T:[[round(float(a),2),round(float(b),2)] for a,b in T]
D=dict(s0=S0,road=i16(P),end=END,lines={k:cm(v) for k,v in LN.items()},R=cm(R),walls={k:E_(v) for k,v in WALLS.items()},freight=i16(Fp),f0=F0,f1=FS,f2=FEND,bed=cm(BED),bl=cm(BL),br=cm(BR),
 pos=i16(np.c_[x,y,z]),rgba=f(np.c_[c,al*255].round().astype('u1')),idx=f(T4.astype('<u2')),cls=f(cls.astype('u1')),trees=[[round(float(v),1) if i!=2 else round(float(v),2) for i,v in enumerate(t)] for t in trees],tufts=i16(np.array(tufts)),turf=TURF,court=COURT)
assert len(V2)<65536
js=open('wells-wentworth-connector.js').read();open('wells-wentworth-connector.js','w').write(re.sub(r'(?m)^const DATA = .*$',lambda m:'const DATA = '+json.dumps(D,separators=(',',':'))+';',js))
# clearances and the gap between the park and the sidewalk
print('gap park-sidewalk',[(s,round(park.distance(Point(at_s(s,G('Wo',s)))),1)) for s in range(764,830,6)])
im_=Image.new('RGB',(1500,1500),(235,238,225));dr=ImageDraw.Draw(im_);k=4.6
for t in T4:
    v=V2[t]
    if v[:,1].min()>-60 and v[:,1].max()<260:dr.polygon([((p[0]+130)*k,(p[1]+55)*k) for p in v],fill=tuple(int(q) for q in c[t].mean(0)*al[t].mean()+np.array([235,238,225])*(1-al[t].mean())))
for zz in range(-50,260,15):
    for xx in range(-105,170,15):
        if land.contains(Point(xx,zz)):dr.text(((xx+130)*k,(zz+55)*k),f'{height([xx],[zz])[0]:.1f}',fill='black')
im_.save('private/land.png')
