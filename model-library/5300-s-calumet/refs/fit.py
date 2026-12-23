"""Solves the camera of the architect's corner rendering (private/web/trc-view_1.jpg) from the site plan's lengths, then reads
heights and facade positions off it. Feet: x west and y south of the building's north-east corner, z up.
Usage: uv run --with numpy --with scipy python refs/fit.py"""
import numpy as np
from scipy.optimize import least_squares
L,W=166.6,122.6
# pixel in the 1560-wide crop at 1.2x; p: known/unknown coordinates
pts=[((0,0,'H'),(940,60)),((0,0,'S'),(941,793)),((0,'L','H'),(80,624)),((0,'L','B'),(80,997)),((W,0,'H'),(1396,607)),((W,0,'B'),(1396,1000)),
 ((0,'py','S'),(566,856)),((0,'py','B'),(566,958)),(('px',0,'S'),(1113,848)),(('px',0,'B'),(1113,953)),((0,'py',0),(566,1120)),(('px',0,0),(1118,1120))]
names=['cx','cy','cz','yaw','f','v0','u0','H','S','B','py','px','L']
def proj(q,x,y,z):
    dx,dy=x-q['cx'],y-q['cy']; d=dx*np.cos(q['yaw'])+dy*np.sin(q['yaw']); r=dx*np.sin(q['yaw'])-dy*np.cos(q['yaw'])
    return q['u0']+q['f']*r/d, q['v0']-q['f']*(z-q['cz'])/d
def res(v):
    q=dict(zip(names,v)); o=[]
    for (X,Y,Z),(a,b) in pts:
        g=lambda t:q[t] if isinstance(t,str) else t
        u,w=proj(q,g(X),g(Y),g(Z)); o+=[u-a,w-b]
    return o+[(q['L']-166.6)*20]
best=None
for d in (50,90):
  for yaw in (0.6,0.9,1.2):
    s=least_squares(res,[-d,-d,6,yaw,1200,850,782,72,24,14,30,24,166],max_nfev=3000,x_scale=[50,50,5,1,1000,500,500,50,20,10,30,20,150])
    if best is None or s.cost<best.cost: best=s
Q=dict(zip(names,best.x)); 
if __name__=='__main__':
    print(best.cost,{k:round(float(v),2) for k,v in Q.items()}); print(np.round(res(best.x),1))
def east(u,v):  # pixel to (y,z) on the east wall x=0
    k=(u-Q['u0'])/Q['f']; c,s=np.cos(Q['yaw']),np.sin(Q['yaw'])
    # r=k d : dx s - dy c = k(dx c + dy s)
    dx=-Q['cx']; dy=dx*(s-k*c)/(c+k*s); d=dx*c+dy*s; return dy+Q['cy'], Q['cz']-(v-Q['v0'])*d/Q['f']
def north(u,v):
    k=(u-Q['u0'])/Q['f']; c,s=np.cos(Q['yaw']),np.sin(Q['yaw'])
    dy=-Q['cy']; dx=dy*(c+k*s)/(s-k*c); d=dx*c+dy*s; return dx+Q['cx'], Q['cz']-(v-Q['v0'])*d/Q['f']
if __name__=='__main__':
    P=lambda n,f,l: print(n,[tuple(round(float(t),1) for t in f(*p)) for p in l])
    P('E top row heads/sills (A window+panel)',east,[(810,210),(900,160),(900,262),(810,300)])
    P('E col B',east,[(655,303),(764,240),(764,312)]);P('E col C',east,[(559,358),(619,332)]);P('E col D',east,[(477,412),(528,388),(528,462),(477,482)])
    P('E L5 A',east,[(810,360),(900,320),(900,422)]);P('E L4 A',east,[(810,510),(900,480),(900,580)]);P('E L3 A',east,[(810,660),(900,640),(900,738)])
    P('E L2 D',east,[(477,872),(528,862),(528,936)])
    P('frame',east,[(218,655),(430,548),(430,859),(218,898)])
    P('top 4',east,[(384,464),(430,446),(324,500),(360,487),(272,530),(303,520),(224,560),(254,551)])
    P('S 4 cols',east,[(190,590),(202,582),(150,608),(174,599),(116,631),(136,624),(85,652),(103,642)])
    P('storefronts',east,[(456,1000),(530,995),(373,1005),(430,1002),(297,1010),(350,1007),(228,1012),(278,1010),(190,1014),(217,1012),(150,1016),(176,1014),(87,1020)])
    P('N cols',north,[(966,165),(1020,220),(1052,262),(1095,300),(1120,595),(1155,615),(1175,640),(1189,645),(1210,438),(1235,460),(1253,483),(1274,500),(1288,527),(1306,540),(1322,560),(1330,568),(1336,575),(1350,585),(1362,602),(1375,610),(1385,628),(1395,636)])
    P('N notch',north,[(1119,268),(1192,364),(1187,596),(1119,560)])
    P('N band',north,[(1137,848),(1330,915),(1330,987),(1137,952),(1139,874),(1319,924),(1319,968),(1139,935)])
    P('N storefront,garage',north,[(1137,993),(1232,1002),(1250,1003),(1344,1016),(1370,1018)])
