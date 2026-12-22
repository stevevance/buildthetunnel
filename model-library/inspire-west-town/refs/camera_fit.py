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
V=lambda p,y:np.array([p[0],y,p[1]])
A=(-33,14);E=(-15.3,16.6);X=(-2.7,-3.5);F=(19.6,16);O=(-7.8,-25.9);T=(34,7.6);G=(24.5,15.9)
def go(name,w,h,pts,az):
  D=700;best=None
  def cam(q):
    a,e=q[0],q[1];c=np.array([np.sin(a)*np.cos(e),np.sin(e),np.cos(a)*np.cos(e)])*D
    return [*c,-a+q[2],-e+q[3],q[4]]
  res=lambda q:np.ravel([np.subtract(proj(cam(q),k,w,h),im) for im,k in pts])
  for off in(-25,-12,0,12,25):
    for el in (40,50,60):
      r=least_squares(res,[np.radians(az+off),np.radians(el),0,0,np.log(13.4*D)],x_scale=[.1,.1,.01,.01,.1])
      if best is None or r.cost<best[0]: best=(r.cost,cam(r.x),np.abs(r.fun).max())
  p=best[1];fw=np.array([np.sin(p[3])*np.cos(p[4]),np.sin(p[4]),-np.cos(p[3])*np.cos(p[4])]);L=np.array(p[:3])+D*fw
  print(name,'%s@%s@%.3f'%(','.join('%.1f'%i for i in p[:3]),','.join('%.1f'%i for i in L),np.degrees(2*np.arctan(h/2/np.exp(p[5])))),'resid',round(best[2],1))
go('south',965,690,[((370,40),V(O,28.7)),((72,402),V(A,28.7)),((265,420),V(E,28.7)),((430,235),V(X,28.7)),((716,412),V(F,28.7)),((250,580),V(E,5.2)),((695,582),V(F,5.2)),((410,405),V(X,5.2)),((895,350),V(T,25.3))],0)
go('north',965,690,[((95,165),V(T,25.3)),((640,465),V(O,28.7)),((955,100),V(A,28.7)),((745,65),V(E,28.7)),((600,620),V(O,0)),((55,345),V(T,0)),((235,65),V(F,28.7))],180)
go('west',550,800,[((50,345),V(O,28.7)),((440,540),V(A,28.7)),((65,535),V(O,0)),((462,752),V(A,0)),((475,88),V(F,28.7)),((478,410),V(E,28.7))],-90)
