"""Measures the parking deck on ISGS IL_Cook_DSM_2022 and IL_Cook_DTM_2022, exported to lid/DSM.tif and lid/DTM.tif (bbox -87.6576,41.8934,-87.6566,41.8942, EPSG:4326, 830 x 889, F32; the service returns 0.00107108 degrees of latitude)."""
import numpy as np
from PIL import Image
D,T=[np.array(Image.open(f'lid/{k}.tif')).astype(float)*.3048006-180.87 for k in('DSM','DTM')]
h,w=D.shape; k=111320*np.cos(np.radians(41.89424))
def at(A,x,z,r=1):
  c=int(((x/k-87.65715)+87.6576)/.001*w); q=int((41.89433554-(41.89424-z/111070))/.00107108*h)
  if not(1<=c<w-1 and 1<=q<h-1): return np.nan
  return np.median(A[q-r:q+r+1,c-r:c+r+1])
P=lambda l,s:(13.2-.548*l+.847*s,17.4+.836*l+.532*s)
from PIL import ImageDraw
def scan(name,a,b,out):   # first cell from outside that is 1.2-4 m up
  a,b=np.array(a,float),np.array(b,float);L=np.linalg.norm(b-a);e=(b-a)/L;n=np.array(out)/np.linalg.norm(out);pts=[]
  for s in np.arange(1,L-1,.4):
    for d in np.arange(3,-3,-.1):
      p=a+e*s+n*d;v=at(D,*p,0)
      if v>4: break
      if v>1.2:
        if d<2.9: pts.append(p)
        break
  P=np.array(pts);best=None
  for i in range(len(P)):
    for j in range(i+4,len(P)):
      t=P[j]-P[i];l=np.linalg.norm(t)
      if l<4: continue
      r=np.abs((P[:,0]-P[i,0])*t[1]-(P[:,1]-P[i,1])*t[0])/l;c=(r<.25).sum()
      if best is None or c>best[0]: best=(c,r<.25)
  Q=P[best[1]];c=Q.mean(0);u=np.linalg.svd(Q-c)[2][0];print(name,'inliers',best[0],'of',len(P),'span',Q.min(0).round(1),Q.max(0).round(1));return c,u
def X(p,q):
  t=np.linalg.solve(np.array([p[1],-q[1]]).T,q[0]-p[0]);return (p[0]+t[0]*p[1]).round(2)
nw1=scan('NW north',(13.2,17.4),(1,36),(-.84,-.55));nw2=scan('NW south',(-4,44),(-14.3,60.3),(-.84,-.55))
n=scan('N',(13.2,17.4),(28.8,27.2),(.53,-.85));og=scan('Ogden',(28.8,27.2),(-1,72.7),(.84,.55))
for k_,v in dict(NW1=nw1,NW2=nw2,N=n,Og=og).items(): print(k_,v[0].round(2),v[1].round(3))
print({'N':X(nw1,n),'E':X(n,og)})
tw=[at(D,0,z,0).round(1) for z in np.arange(12,16,.25)];print('tower south wall z 12..16',tw)
print('ramp z down');xs=np.arange(-17,8,1.5);print(xs)
for z in np.arange(33,50,1): print(z,' '.join('%5.1f'%at(D,x,z,0) for x in xs))
print('surface along aisle',[at(T,13.2-.548*l+.847*9,17.4+.836*l+.532*9).round(2) for l in range(2,54,4)])
print('ground lot/Ogden/Racine',[at(T,*p).round(2) for p in((0,25),(0,32),(20,45),(8,63),(-17,40),(-17,55),(-8,72),(-13,50),(18,18),(24,21))])
