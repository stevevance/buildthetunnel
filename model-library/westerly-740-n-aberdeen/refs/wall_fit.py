"""Fits each wall's line to the LiDAR surface: where the height crosses `lv` along the normal. Needs lidar_plan.py's raster."""
from lidar_plan import *
W=dict(aberdeen=((3,-21),(36,6),25),ogden_tower=((-7,-18),(-3,-24.5),25),ogden_south=((-21,3),(-29,16),25),ogden_low=((-9,-12),(-17,-1),20),ogden_high=((-7,-12),(-15,-1),34),
 end_ogden=((-28,19),(-18,27.5),20),in_ogden=((-9,20),(-3,12),25),in_ogden2=((-1,13),(2,8.5),12),in_ab=((6,7),(22,20),25),end_ab_in=((25,21.5),(29,17.5),25),end_ab_out=((34,15.5),(39,10.5),25),mural=((-8,29.8),(28,29.8),4),east=((31.7,20),(31.7,28),4))
for k,(a,b,lv) in W.items():
  a,b=np.array(a,float),np.array(b,float); e=(b-a)/np.linalg.norm(b-a); m=np.array([-e[1],e[0]]); P=[]
  for t in np.arange(0,1.001,.02):
    p=a+(b-a)*t; d=np.arange(-3.5,3.5,.1); h=at(p[0]+m[0]*d,p[1]+m[1]*d)>lv
    if h.sum() in(0,len(h)): continue
    # best single step
    s=np.where(h,1,-1); c=np.cumsum(s); i=np.argmax(np.abs(2*c-c[-1])); P.append(p+m*(d[i]+.05))
  P=np.array(P); c=P.mean(0); 
  for _ in range(4):
    u,sv,v=np.linalg.svd(P-c); q=v[0]; r=np.abs((P-c)@np.array([-q[1],q[0]])); keep=r<max(.35,2*np.median(r)); P=P[keep]; c=P.mean(0)
  if q@e<0:q=-q
  print(f'{k:12s} through ({c[0]:.2f},{c[1]:.2f}) dir ({q[0]:.4f},{q[1]:.4f}) angle {np.degrees(np.arctan2(q[1],q[0])):.1f} rms {np.std((P-c)@np.array([-q[1],q[0]])):.2f} n {len(P)}')
for nm,x,z in [('main roof O',-20,14),('step roof',-8,-6),('tower',-3,-18),('Ab roof',18,2),('Ab roof E',32,10),('gap',10,-12),('stair ab',27,7),('box',4,-3),('terrace',10,18),('mech in',0,1),('recess',-13,-5),('lowlink',1,7),('pergola',10,11)]:
  g=np.meshgrid(np.arange(-1,1.1,.3),np.arange(-1,1.1,.3)); print(nm,np.round(np.percentile(at(x+g[0],z+g[1]),[10,50,90]),1),end='; ')
