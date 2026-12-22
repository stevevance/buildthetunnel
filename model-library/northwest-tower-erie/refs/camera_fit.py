import numpy as np
from scipy.optimize import least_squares
a=np.arctan2(.5,28.3)
def W(u,v,y): return np.array([.33+u*np.cos(a)+v*np.sin(a),y,.15-u*np.sin(a)+v*np.cos(a)])
def proj(p,q,w,h):
  x,y,z,yaw,pit,f=p;f=np.exp(f);d=q-np.array([x,y,z]);fw=np.array([np.sin(yaw)*np.cos(pit),np.sin(pit),-np.cos(yaw)*np.cos(pit)]);r=np.array([np.cos(yaw),0,np.sin(yaw)]);up=np.cross(r,fw)
  return w/2+f*d@r/(d@fw),h/2-f*d@up/(d@fw)
def fit(name,w,h,pts,x0):
  res=lambda p:np.ravel([np.subtract(proj(p,q,w,h),im) for im,q in pts])
  r=least_squares(res,x0,x_scale=[10,10,10,.1,.1,.1],loss='soft_l1',max_nfev=3000);p=r.x;fw=np.array([np.sin(p[3])*np.cos(p[4]),np.sin(p[4]),-np.cos(p[3])*np.cos(p[4])]);D=np.linalg.norm(p[:3]);L=p[:3]+D*fw
  print(name,'%s@%s@%.2f'%(','.join('%.1f'%i for i in p[:3]),','.join('%.1f'%i for i in L),np.degrees(2*np.arctan(h/2/np.exp(p[5])))),'resid',np.round(np.abs(res(p)).max(),1))

R=lambda x,z,y=42.7:W(14.22*x,13.62*z,y)
fit('d86',1500,1125,[((750,292),R(1,1)),((534,361),R(-1,1)),((1041,355),R(1,-1)),((757,890),R(1,1,5.62)),((1030,855),R(1,-1,5.62)),((728,264),W(4.45,8.65,47.7)),((886,299),W(4.45,-6.4,47.7)),((656,287),W(-5.3,8.65,47.7))],[69.6,30,56.6,np.radians(-52),-.05,np.log(1150)])
R=lambda x,z:W(14.22*x,13.62*z,42.7); B=lambda x,z:W(14.15*x,13.55*z,0)
a_=lambda X,Y:((400+X)/2,(480+Y)/2)
fit('d100',1500,1125,[(a_(207,425),R(-1,1)),(a_(710,260),R(1,1)),(a_(35,170),R(-1,-1)),(a_(493,47),R(1,-1)),(a_(362,945),B(-1,1)),(a_(745,780),B(1,1)),(a_(329,232),W(-5.3,8.6,47.7)),(a_(496,185),W(4.4,8.6,47.7))],[-34.8,85,113,np.radians(25),-.5,np.log(1150)])
c_=lambda X,Y:((1040+(X-1100)*1.1)/2,(1040+Y*1.1)/2)
fit('d112',1500,1125,[(c_(1575,348),R(-1,1)),(c_(1802,133),R(1,1)),(c_(1146,205),R(-1,-1)),(c_(1560,955),B(-1,1)),(c_(1197,780),B(-1,-1)),(c_(1572,155),W(-5.3,8.6,47.7)),(c_(1345,90),W(-5.3,-6.4,47.7)),(c_(1653,95),W(4.4,8.6,47.7))],[-91,85,58,np.radians(55),-.4,np.log(1150)])
