"""Works out each photo's camera from corners of the tower whose places are known, and prints views for tools/model-views.mjs
--ref. Run: uv run --with numpy,scipy python refs/fit_photos.py  (pixels are in copies of the photos at the sizes below)"""
import numpy as np
from scipy.optimize import least_squares
H=66.75; o=lambda y:18.02-(1-y/25.6) if y<25.6 else 18.02-3.4*(y-25.6)/(H-25.6)
S=lambda s,y:[s,y,o(y)]; W=lambda s,y:[-o(y),y,s]; E=lambda s,y:[o(y),y,-s]; N=lambda s,y:[-s,y,-o(y)]
P={
 'o3':(1125,1500,[-75,2,-32],1.25,[((325,147),W(-10.62,H)),((436,173),W(-4.6,H)),((605,235),W(14.62,H)),((451,397),W(-4.6,40.9)),((655,446),S(-o(40.9),40.9)),((684,533),S(-o(32.1),32.1)),((650,597),W(12.22,25.6)),((390,716),W(-9.92,14)),((574,736),W(4.28,14))]),
 'o19':(1125,1500,[40,2,-43],1.25,[((399,294),E(o(46),46)),((349,147),E(8.73,H)),((483,173),N(-4.99,H)),((605,497),N(2.25,36.7)),((170,395),S(o(55.8),55.8)),((70,705),S(18.02,25.6)),((763,705),N(18.02,25.6))]),
 'o9':(1500,1125,[-38,2,87],1,[((373,40),S(-14.62,H)),((227,389),W(-4.6,40.9)),((326,304),S(-o(40.9),40.9)),((551,376),S(2.38,40.9)),((547,128),S(2.38,H)),((261,522),W(12.22,25.6)),((439,529),S(-6.72,25.6)),((495,463),S(-3.1,31.9))]),
 'o36':(1125,1500,[0,2,80],1,[((477,285),S(-14.62,H)),((675,285),S(2.38,H)),((762,288),S(11.16,H)),((825,378),S(o(55.8),55.8)),((453,537),S(-o(40.9),40.9)),((678,537),S(2.38,40.9)),((438,723),S(-18.02,25.6)),((573,714),S(-6.72,25.6)),((888,720),S(18.02,25.6)),((621,636),S(-3.1,31.9)),((684,636),S(2.38,31.9))]),
 'east':(866,1300,[70,2,0],1,[((315,172),E(-7.33,H)),((523,140),E(8.73,H)),((684,424),E(o(46),46)),((538,424),E(8.73,46)),((52,681),E(-18.02,25.6)),((751,681),E(18.02,25.6))]),
}
for k,(w,h,c0,m,pts) in P.items():
  px=np.array([p for p,_ in pts],float)*m; X=np.array([q for _,q in pts],float)
  def pr(p):
    c,l,f=p[:3],np.array([p[3],p[4],p[5]]),p[6]; fw=l-c; fw/=np.linalg.norm(fw); r=np.cross(fw,[0,1,0]); r/=np.linalg.norm(r); u=np.cross(r,fw); d=X-c
    return np.c_[w/2+f*(d@r)/(d@fw), h/2-f*(d@u)/(d@fw)]
  res=lambda p:np.r_[(pr(p)-px).ravel(), (p[1]-2)*2, (np.linalg.norm(p[3:6]-p[:3])-60)]
  s=least_squares(res,[*c0,0,25,0,w*0.95],x_scale=[10,2,10,10,10,10,500],loss='soft_l1',f_scale=8); p=s.x; e=pr(p)-px
  fov=2*np.degrees(np.arctan(h/2/p[6])); print(f"{k}={p[0]:.1f},{p[1]:.1f},{p[2]:.1f}@{p[3]:.1f},{p[4]:.1f},{p[5]:.1f}@{fov:.1f}", 'rms px',round(float(np.sqrt((e**2).mean())),1), 'errors', np.round(e).astype(int).tolist())
