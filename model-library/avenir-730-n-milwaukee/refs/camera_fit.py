"""Solves the drone cameras from known corners, then the heights of floors, brick and frame. Needs numpy and scipy."""
import numpy as np, sys
from scipy.optimize import least_squares
C=(-87.65395,41.8949)
c=lambda X,Y:((1500+X*.542857)/2,(700+Y*.542857)/2); z=lambda X,Y:((1650+X/4)/2,(1090+Y/4)/2)
def world(u,v,y):
  a=np.arctan2(.99,57); return np.array([21.74+u*np.cos(a)+v*np.sin(a), y, -10.6-u*np.sin(a)+v*np.cos(a)])
def proj(p,q,W=1500,H=1125):
  x,y,zz,yaw,pit,f=p; d=q-np.array([x,y,zz])
  fw=np.array([np.sin(yaw)*np.cos(pit),np.sin(pit),-np.cos(yaw)*np.cos(pit)]); r=np.array([np.cos(yaw),0,np.sin(yaw)]); up=np.cross(r,fw)
  return W/2+f*d@r/(d@fw), H/2-f*d@up/(d@fw)
def fit(pts,gps,yaw,free=None):
  gx=(gps[1]-C[0])*111320*np.cos(np.radians(C[1])); gz=(C[1]-gps[0])*111070
  n=len(pts)
  def res(p):
    cam=p[:6]; o=[]
    for i,(im,g) in enumerate(pts):
      g=[p[6+int(s[1:])] if isinstance(s,str) else s for s in g]
      a=proj(cam,world(*g)); o+=[a[0]-im[0],a[1]-im[1]]
    return o+[(cam[0]-gx)/3,(cam[2]-gz)/3,(cam[5]-1150)/30]
  best=None
  for h in (60,90,120):
    x0=[gx,h,gz,yaw,-.2,1150]+(free or [])
    r=least_squares(res,x0,loss='soft_l1')
    if best is None or r.cost<best.cost: best=r
  p=best.x; print('cam',np.round(p[:3],1),'yaw',round(np.degrees(p[3]),1),'pit',round(np.degrees(p[4]),1),'f',round(p[5]),'vfov',round(np.degrees(2*np.arctan(562.5/p[5])),1),'free',np.round(p[6:],1),'resid',np.round(best.fun[:2*n],1))
  fw=np.array([np.sin(p[3])*np.cos(p[4]),np.sin(p[4]),-np.cos(p[3])*np.cos(p[4])]); L=p[:3]+100*fw
  print('view %s@%s@%.1f'%(','.join('%.1f'%a for a in p[:3]),','.join('%.1f'%a for a in L),np.degrees(2*np.arctan(562.5/p[5]))))
if __name__=='__main__':
  fit([(c(1030,1520),(-36.3,57,13.9)),(c(1352,1308),(0,57,13.9)),(c(598,1355),(-36.3,'f0',13.9)),(c(408,1265),(-36.4,15.15,'f3')),(c(158,1258),(-47.2,5.2,'f3')),
   (c(205,132),(-33.1,-4.7,79.4)),(c(582,133),(-17.4,9.07,79.4)),(c(740,152),(-17.4,'f4',79.4)),(z(572,322),(-17.6,9,'f1')),(z(1148,480),(-17.6,30,'f1')),(z(1250,385),(-17.6,'f5','f2')),(c(1030,1660),(-36.3,57,'f6'))],(41.89359,-87.6563),np.radians(50),[31,31,34,16,21,32.8,3])
  s=.5
  P=lambda X,Y:(X,Y)
  # drone 24 (NW face): tower top left fin, N/W corners
  fit([(P(705,215),(-23.0,-20.2,79.4)),(P(1105,220),(-33.09,-4.73,79.4)),(P(703,288),(-23.0,-20.2,'f0')),(P(1102,290),(-33.09,-4.73,'f0')),(P(705,383),(-23.0,-20.2,'f1')),(P(1048,1080),(-33.09,-4.73,'f2')),(P(1414,975),(-36.3,57,13.9)),(P(1105,868),(-36.3,33,13.9))],(41.89552,-87.65448),np.radians(150),[76.2,72.4,20])
