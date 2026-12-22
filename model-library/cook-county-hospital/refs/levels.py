"""Reads bays and floor heights off the drone photo h28 (whole front) and h25 (centre), scaled by OSM's wall corners and LiDAR.
Pixel rows and columns were read by eye on copies 2,000 px wide. Solves each camera with scipy, then casts each pixel onto the front wall plane.
Local axes: x east, y up from 180.8 m NAVD88, z south. Run: uv run --with numpy,scipy python levels.py"""
import numpy as np
np.set_printoptions(suppress=True)
from scipy.optimize import least_squares
S,C0=.0235,-11.2  # front of the central section: z = C0 - S x, from OSM and the LiDAR (turned 1.35 degrees)
PAV,END=.85,-1.1  # pavilions stand 0.85 m forward of it, the ends 1.1 m behind
def rnd(v):
  if isinstance(v,dict): return {k:rnd(w) for k,w in v.items()}
  if isinstance(v,(list,tuple)): return [rnd(w) for w in v]
  return round(v,2) if isinstance(v,float) else v
def show(*a): print(*[rnd(v) for v in a])
def proj(p,q,W,H):
  x,y,z,yaw,pit,f,roll,cy=p; d=q-np.array([x,y,z]); fw=np.array([np.sin(yaw)*np.cos(pit),np.sin(pit),-np.cos(yaw)*np.cos(pit)])
  r=np.array([np.cos(yaw),0,np.sin(yaw)]); u=np.cross(r,fw); r,u=r*np.cos(roll)+u*np.sin(roll),u*np.cos(roll)-r*np.sin(roll)
  return np.array([W/2+f*d@r/(d@fw),cy-f*d@u/(d@fw)]),fw,r,u
def P(x,y,off=0): return np.array([x,y,C0-S*x-off])
def fit(pts,p0,W,H,hold):  # hold: (index, value, tolerance), the photo's lens, GPS and centre as soft limits
  fun=lambda p:np.concatenate([(proj(p,q,W,H)[0]-np.array(a))*(1,0 if abs(q[1]-22)<.01 else 1) for a,q in pts]+[[(p[i]-v)/t] for i,v,t in hold])
  r=least_squares(fun,p0,loss='soft_l1',x_scale=[1,1,1,.01,.01,10,.01,10]); return r.x,fun(r.x)[:2*len(pts)]
def wall(p,a,W,H,off=0):
  _,fw,r,u=proj(p,np.zeros(3),W,H); d=fw+r*(a[0]-W/2)/p[5]-u*(a[1]-p[7])/p[5]
  t=(C0-off-(p[2]+S*p[0]))/(d[2]+S*d[0]); q=p[:3]+t*d; return float(q[0]),float(q[1])
gps=lambda la,lo:((lo+87.6727)*111320*np.cos(np.radians(41.87384)),(41.87384-la)*111070)
c=lambda X,Y:((140+X*1.525)/1.7,(620+Y*1.525)/1.7)  # h28c crop -> h28 at 2000 px
if __name__=='__main__':
  W,H=2000,1245; g=gps(41.87527,-87.67269)
  pts=[(c(27,300),P(84.4,22,END)),(c(1935,300),P(-84.4,22,END)),(c(207,300),P(67.9,22,PAV)),(c(492,300),P(42.5,22,PAV)),(c(1497,300),P(-43.3,22,PAV)),(c(1763,300),P(-67.5,22,PAV)),
       (c(990,507),P(0,.2,1)),(c(1940,497),P(-84.4,.3,END)),(c(424,30),P(49,41.5,-1.2)),(c(1552,31),P(-49,41.5,-1.2)),(c(1762,32),P(-67.5,41.5,-1.2)),(c(212,30),P(67.9,41.5,-1.2))]
  a,e=fit(pts,[g[0],40,g[1],np.pi,-.05,1502,0,H/2],W,H,[(0,g[0],4),(2,g[1],4),(5,1502,30),(1,40,15),(7,H/2,120)])
  show('h28 camera',np.round(a,3),'gps',np.round(g,1)); print('misfit px',np.round(e,1))
  X28=lambda xs,Y,off=0:[wall(a,c(x,Y),W,H,off)[0] for x in xs]
  show('windows E end',X28([50,86,111,136,157,193],285,END),'W end',X28([1776,1810,1833,1856,1880,1915],285,END))
  show('pav E cols',X28([308,392],270,PAV-.5),'end bays',X28([244,451],280,PAV),'recess',X28([282,412],280,PAV),'arch',X28([349],470,PAV))
  show('pav W cols',X28([1580,1667],270,PAV-.5),'end bays',X28([1525,1726],280,PAV),'recess',X28([1553,1690],280,PAV),'arch',X28([1626],470,PAV))
  show('centre cols',X28([579,669,703,790,825,914,947,1034,1068,1154,1188,1275,1311,1400],270,-.4)); print('end bays',X28([520,1457],280),'recess',X28([551,1424],280))
  show('arches',X28([624,747,869,992,1113,1235,1359],470)); print('entrance pavilion',X28([779,1209],450,.95)); print('oculi',X28([683,809,930,1050,1173,1295],168))
  rows=dict(roof_parapet=92,w8=[138,116],w7=[177,160],w6=[243,210],w5=[295,263],w4=[346,315],w3=[398,374],w2=[450,424],w1=[498,475])
  show('W end rows',{k:[wall(a,c(1915,y),W,H,END)[1] for y in np.atleast_1d(v)] for k,v in rows.items()})
  # h25: closer; columns placed by h28, lens and GPS held, ground 0.2
  W,H=2000,1500; g=gps(41.87458,-87.67273); cols=X28([579,669,703,790,825,914,947,1034,1068,1154,1188,1275,1311,1400],270,-.4)
  px=[167,326,391,552,617,777,841,1000,1062,1222,1285,1444,1510,1669]
  pts=[((u,820),P(x,18.5,-.4)) for u,x in zip(px,cols)]; pts=[((u,1250),P(x,.2,1)) for u,x in((1000,0),)]+pts
  def f2(p):  # columns fix x only
    o=[]
    for q in pts[1:]: o.append(proj(p,q[1],W,H)[0][0]-q[0][0])
    b=[]
    for yy in(674,950): b.append([wall(p,(u,yy),W,H,-.4)[1] for u in(px[0],px[-1])])
    b=[10*(i-j) for i,j in b]  # columns' tops and feet are level
    return np.array(o+b+[3*(wall(p,(1000,1250),W,H,1)[1]-.2),(p[0]-g[0])/4,(p[2]-g[1])/4,(p[5]-1502)/8,(p[7]-750)/2,(wall(p,(1600,453),W,H,-.3)[1]-wall(p,(200,453),W,H,-.3)[1])*3])
  r=least_squares(f2,[g[0],25,g[1],np.pi,0,1502,0,750],loss='soft_l1',x_scale=[1,1,1,.01,.01,10,.01,1]); b=r.x
  show('h25 camera',np.round(b,3),'gps',np.round(g,1),'col misfit px',np.round(f2(b)[:14],1))
  R=lambda off,**k:show({n:wall(b,(1000,y),W,H,off)[1] for n,y in k.items()})
  R(.95,plinth=1235,door_top=1197,balcony_floor=1172,balcony_rail=1158,arch_top=1093,frieze_lo=1075,frieze_hi=1053)
  R(0,w3_sill=1037,w3_head=1002,band_lo=985,balcony4=962,parapet_top=575,w8_sill=563,w8_head=520,dormer_top=453,skylight_top=490,entab_lo=668,w7_sill=647,w7_head=613,cornice=602,cornice_top=580)
  R(-.4,col_foot=950,col_top=672); R(-1.5,w4=[950][0],w4h=898,w5=858,w5h=801,w6=765,w6h=706,grille_top=674)
  show('column width m',[wall(b,(u,820),W,H,-.4)[0] for u in(1045,1080)],'cap',[wall(b,(u,680),W,H,-.4)[0] for u in(1038,1088)],'wide-bay windows',[wall(b,(u,830),W,H,-1.5)[0] for u in(860,881,892,945,957,978,1013,1042)],'dormer',[wall(b,(u,520),W,H,0)[0] for u in(972,1085)],'skylight',[wall(b,(u,545),W,H,0)[0] for u in(868,970)])
