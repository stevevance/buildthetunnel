"""
Solves each photo's camera from known corners of the model, then turns the photo to look straight at the building, so
tools/model-views.mjs --ref can put it beside the model from the same viewpoint. Needs numpy, scipy, Pillow.
usage: python camera_fit.py <research private folder> <output folder>   (output stays private)
"""
import numpy as np, sys
from scipy.optimize import least_squares
from PIL import Image
P,OUT=sys.argv[1],sys.argv[2]; C=(-87.65515,41.8951); K=111320*np.cos(np.radians(C[1])); T=np.radians(41)
og=lambda v:(v*.1542,v)
def world(u,v,y): return np.array([-1.98+u*np.cos(T)-v*np.sin(T),y,-26.99+u*np.sin(T)+v*np.cos(T)])
def axes(yaw,pit): fw=np.array([np.sin(yaw)*np.cos(pit),np.sin(pit),-np.cos(yaw)*np.cos(pit)]); r=np.array([np.cos(yaw),0,np.sin(yaw)]); return fw,r,np.cross(r,fw)
def proj(p,q,W,H): fw,r,up=axes(p[3],p[4]); d=q-p[:3]; return W/2+p[5]*d@r/(d@fw),H/2-p[5]*d@up/(d@fw)
def solve(name,img,pts,gps,yaw,crop=None,f0=None,aim=(2,16,0),fov=30,W2=1200):
  im=Image.open(P+'/'+img).convert('RGB'); im=im.crop(crop) if crop else im; W,H=im.size; off=crop[:2] if crop else (0,0)
  pts=[((x-off[0],y-off[1]),world(*g)) for (x,y),g in pts]; g=None
  if gps: g=((gps[1]-C[0])*K,(C[1]-gps[0])*111070)
  def res(p):
    o=[]
    for (x,y),q in pts: a=proj(p,q,W,H); o+=[a[0]-x,a[1]-y]
    return o+([(p[0]-g[0])/2,(p[2]-g[1])/2,(p[5]-f0)/40] if g else [(p[5]-10300)/300])
  best=None
  for h,D in ((40,0),(60,0),(90,0),(110,0)) if g else ((500,500),(900,900),(1500,1400),(300,250)):
    y=np.radians(yaw); x0=[g[0],h,g[1],y,-.2,f0] if g else [-np.sin(y)*D,h,np.cos(y)*D,y,-.75,np.hypot(D,h)*7]
    r=least_squares(res,x0,loss='soft_l1',f_scale=5,x_scale=[10,10,10,.1,.1,200],max_nfev=4000)
    if best is None or r.cost<best.cost: best=r
  p=best.x; e=np.array(best.fun[:2*len(pts)]).reshape(-1,2); print(name,'cam',np.round(p[:3],1),'f',round(p[5]),'resid px',np.round(np.hypot(*e.T),0))
  a=np.array(aim,float); d=a-p[:3]; yw=np.arctan2(d[0],-d[2]); pt=np.arcsin(d[1]/np.linalg.norm(d)); H2=int(W2*.8); f2=H2/2/np.tan(np.radians(fov/2)); F1,R1,U1=axes(p[3],p[4]); F2,R2,U2=axes(yw,pt)
  m=np.array([p[5]*R1+W/2*F1,-p[5]*U1+H/2*F1,F1])@np.array([R2/f2,-U2/f2,F2-R2*W2/2/f2+U2*H2/2/f2]).T; m/=m[2,2]
  im.transform((W2,H2),Image.PERSPECTIVE,m.flatten()[:8],Image.BICUBIC).save(f'{OUT}/{name}.jpg',quality=88)
  print(f"REF {name}.jpg={','.join('%.1f'%v for v in p[:3])}@{','.join('%.1f'%v for v in aim)}@{fov}")
z=lambda X,Y:(X/2+910,Y/2+690); z2=lambda X,Y:((X-840)/2+1240,Y/2+690); q92=lambda X,Y:(X/.7826+130,Y/.7826+1230); q8=lambda X,Y:(X/.75+1400,(Y-900)/.75+1000); q36=lambda X,Y:((X-900)/.6429+1550,(Y-900)/.6429+850); n=lambda X,Y:(X*4/3,Y*4/3)
SW=og(52.95); PAR=36.75
solve('south-116','photos/drone-116.jpg',[(z(25,40),(*SW,PAR)),(z(572,52),(25.2,52.95,PAR)),(z(48,857),(*SW,9.9)),(z(585,862),(25.2,52.95,9.9)),(z2(1557,92),(51.6,19.8,PAR)),(z2(1540,757),(51.6,19.8,9.9)),(z2(1642,100),(55,11.4,PAR)),(z(30,207),(*SW,31.2))],(41.89373,-87.65632),35,f0=2280,fov=26)
solve('southwest-92','photos/drone-92.jpg',[(q92(200,258),(*SW,PAR)),(q92(412,238),(25.2,52.95,PAR)),(q92(690,90),(51.6,19.8,PAR)),(q92(728,58),(55,11.4,PAR)),(q92(800,312),(62.3,21,8.6)),(q92(432,497),(25.2,52.95,8.6))],(41.89359,-87.6563),30,f0=2280,fov=24)
solve('west-8','photos/drone-8.jpg',[(q8(22,1040),(0,0,40.8)),(q8(192,1030),(*og(11.3),40.8)),(q8(860,1148),(*SW,PAR)),(q8(468,1122),(*og(28.8),PAR)),(q8(832,1632),(*SW,.5)),(q8(838,1512),(*SW,9.9))],(41.89571,-87.65651),120,f0=2280,fov=28)
solve('north-36','photos/drone-36.jpg',[(q36(972,1008),(55,0,PAR)),(q36(1050,972),(55,11.4,PAR)),(q36(1132,958),(51.6,19.8,PAR)),(q36(1452,1158),(10.4,0,40.8)),(q36(1590,1222),(0,0,40.8)),(q36(1625,1132),(*og(11.3),40.8)),(q36(995,1335),(55,0,0))],(41.89615,-87.65466),205,f0=2280,fov=34)
solve('aerial-south','nm-crop-westerly.jpg',[(n(30,415),(*SW,PAR)),(n(165,497),(25.2,52.95,PAR)),(n(358,345),(26.96,26.6,PAR)),(n(597,438),(51.6,19.8,PAR)),(n(650,393),(51.6,11.4,PAR)),(n(685,405),(55,11.4,PAR)),(n(757,345),(55,0,PAR)),(n(262,115),(*og(11.3),40.8)),(n(340,30),(0,0,40.8)),(n(412,72),(10.4,0,40.8)),(n(630,678),(62.3,21,8.6)),(n(125,675),(25.2,52.95,8.6))],None,10,crop=(0,0,1082,988),fov=5)
solve('aerial-west','nm-crop-westerly.jpg',[(n(875,250),(0,0,40.8)),(n(970,303),(*og(11.3),40.8)),(n(1030,240),(12.4,11.3,40.8)),(n(935,205),(10.4,0,40.8)),(n(1318,490),(*SW,PAR)),(n(1428,405),(25.2,52.95,PAR)),(n(1340,740),(*SW,.3))],None,95,crop=(1083,0,2000,988),fov=5)
