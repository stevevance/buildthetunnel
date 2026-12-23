# Solves the camera of each of the architect's four renderings from points on the drawings (feet). Run in private/web/, which holds the pictures.
import numpy as np, json
from PIL import Image
from scipy.optimize import least_squares
W=81.35;S5=71.15;N2=15.8
def m1(x,y):return(800+1.075*x,250+1.075*y)
def m3(x,y):return(850+1.075*(x-1070),150+1.075*y)
def m5(x,y):return(850+.95*x,100+.95*y)
def m2(x,y):return(650+.95*(x-1053),200+.95*y)
P={'km1':[((50.5,W,144.7),m1(222,160)),((104.3,W,144.7),m1(415,235)),((128.6,60.5,144.7),m1(598,240)),((128.6,26.3,144.7),m1(703,185)),((50.5,26.3,144.7),m1(410,98)),((155.5,S5,124.5),m1(672,388)),((155.5,N2,124.5),m1(835,285)),((155.5,S5,13),m1(600,830)),((130,W,125.5),m1(513,357))],
'km3':[((16.9,S5,124.5),m3(1385,362)),((16.9,N2,124.5),m3(1175,318)),((50.5,S5,124.5),m3(1518,330)),((50.5,W,144.7),m3(1562,240)),((104.3,W,144.7),m3(1735,212)),((50.5,26.3,144.7),m3(1330,215)),((16.9,S5,13),m3(1397,972)),((50.5,W,13),m3(1548,893))],
'km5':[((155.5,N2,124.5),m5(387,635)),((155.5,S5,124.5),m5(28,478)),((16.9,N2,124.5),m5(852,190)),((128.6,26.3,144.7),m5(443,375)),((50.5,26.3,144.7),m5(730,150)),((128.6,60.5,144.7),m5(220,297)),((104.3,60.5,144.7),m5(343,228)),((104.3,W,144.7),m5(220,185)),((50.5,W,144.7),m5(430,78)),((155.5,N2,13),m5(403,1150)),((155.5,S5,13),m5(140,985)),((-.4,-.4,13),m5(835,655))],
'km2':[((16.9,S5,124.5),m2(1402,27)),((16.9,N2,124.5),m2(1165,160)),((50.5,S5,124.5),m2(1563,135)),((50.5,W,144.7),m2(1618,32)),((104.3,W,144.7),m2(1797,183)),((130,W,125.5),m2(1868,308)),((16.9,S5,13),m2(1340,885)),((50.5,S5,13),m2(1538,890))]}
def R(r):
    a,b,c=r;ca,sa,cb,sb,cc,sc=np.cos(a),np.sin(a),np.cos(b),np.sin(b),np.cos(c),np.sin(c)
    return np.array([[cc,sc,0],[-sc,cc,0],[0,0,1]])@np.array([[1,0,0],[0,cb,sb],[0,-sb,cb]])@np.array([[ca,sa,0],[-sa,ca,0],[0,0,1]])
# world: x=u, y=-v (right-handed up z). camera looks +z, y down
def proj(p,X):
    q=(np.c_[X[:,0],-X[:,1],X[:,2]]-p[:3])@R(p[3:6]).T
    return np.c_[1250+p[6]*q[:,0]/q[:,2],703+p[6]*q[:,1]/q[:,2]]
def look(c,t,f):
    d=np.array(t)-c; az=np.arctan2(d[0],d[1]); el=np.arctan2(d[2],np.hypot(d[0],d[1]))
    return [*c,-az,-(np.pi/2+el)*-1 if 0 else 0,0,f]
best={}
import sys
if __name__!="__main__": P={}
for k,v in P.items():
    X=np.array([a for a,_ in v]);Y=np.array([b for _,b in v]);b=None
    ctr=np.array([86,-45,80.])
    for az in range(0,360,30):
      for h in (10,250):
        for f in (1500,2500):
          c=ctr+np.array([300*np.sin(np.radians(az)),300*np.cos(np.radians(az)),h-80])
          d=ctr-c; a=np.arctan2(d[0],d[1])
          el=np.arctan2(d[2],np.hypot(d[0],d[1]))
          p0=[*c,-a,-(np.pi/2-el),0,f]
          for s in (1,-1):
            p0[3]=-a;p0[4]=s*(np.pi/2-el)*1.0
            try:r=least_squares(lambda p:(proj(p,X)-Y).ravel(),p0,x_scale=[100,100,100,1,1,1,1000],loss='soft_l1',f_scale=8,max_nfev=300)
            except Exception:continue
            q=(np.c_[X[:,0],-X[:,1],X[:,2]]-r.x[:3])@R(r.x[3:6]).T
            if (q[:,2]<=0).any() or r.x[6]<0:continue
            if b is None or r.cost<b.cost:b=r
    e=np.linalg.norm(proj(b.x,X)-Y,axis=1); best[k]=b.x.tolist(); print(k,b.x.round(2),e.round(0))
if P: json.dump(best,open('cams.json','w'))
