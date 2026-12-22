"""Measure both buildings from the elevation grids and the OSM outlines; writes lidar-heights.png and prints a summary."""
import json,math,numpy as np
from lidar_grid import grid,BBOX,CELL
from matplotlib.path import Path
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
def utm(lon,lat):
  a=6378137;f=1/298.257222101;e2=f*(2-f);k=.9996;p=math.radians(lat);l=math.radians(lon+87);N=a/math.sqrt(1-e2*math.sin(p)**2);T=math.tan(p)**2;ep=e2/(1-e2);C=ep*math.cos(p)**2;A=l*math.cos(p)
  M=a*((1-e2/4-3*e2**2/64-5*e2**3/256)*p-(3*e2/8+3*e2**2/32+45*e2**3/1024)*math.sin(2*p)+(15*e2**2/256+45*e2**3/1024)*math.sin(4*p)-35*e2**3/3072*math.sin(6*p))
  return 500000+k*N*(A+(1-T+C)*A**3/6),k*(M+N*math.tan(p)*(A*A/2+(5-T+9*C+4*C*C)*A**4/24))
els={e['id']:e for e in json.load(open('osm.json'))['elements']}
LON0,LAT0=-87.63020,41.88286   # local frame origin: x east, z south, as in MODELING.md
def loc(lon,lat): return ((lon-LON0)*111320*math.cos(math.radians(LAT0)),(LAT0-lat)*111070)
ex,ny=utm(LON0,LAT0); ax,ay=utm(LON0+.0005,LAT0); rot=math.atan2(ay-ny,ax-ex)
def loc2utm(x,z): return ex+x*math.cos(rot)+z*math.sin(rot), ny+x*math.sin(rot)-z*math.cos(rot)
S={n:grid(s) for n,s in dict(dtm='IL_Cook_DTM_2022',d22='IL_Cook_DSM_2022',d18='IL_Cook_DSM_2018').items()}
def at(n,x,z):
  e,nn=loc2utm(np.asarray(x,float),np.asarray(z,float)); c=((e-BBOX[0])/CELL).astype(int); r=((BBOX[3]-nn)/CELL).astype(int)
  return S[n][np.clip(r,0,S[n].shape[0]-1),np.clip(c,0,S[n].shape[1]-1)]
xs=np.arange(-56,56,.3); zs=np.arange(-32,34,.3); X,Z=np.meshgrid(xs,zs)
L={n:at(n,X,Z) for n in S}
if __name__=='__main__':
  G=180.8
  fig,ax=plt.subplots(2,1,figsize=(13,17))
  for a,n in zip(ax,['d22','d18']):
    im=a.imshow(L[n]-G,extent=(-56,56,34,-32),cmap='nipy_spectral',vmin=0,vmax=180); a.set_title(n+' height above 180.8 m NAVD88'); plt.colorbar(im,ax=a); a.grid(alpha=.3); a.set_xticks(range(-55,56,5)); a.set_yticks(range(-30,35,5))
    for i in (124865434,137060374,145625872,145625876):
      p=[loc(q['lon'],q['lat']) for q in els[i]['geometry']]; a.plot(*zip(*p),'w-',lw=1)
  plt.tight_layout(); plt.savefig('lidar-heights.png',dpi=75)
  for i in (124865434,137060374,145625872):
    p=[loc(q['lon'],q['lat']) for q in els[i]['geometry']]; print(i,[(round(x,1),round(z,1)) for x,z in p])
    m=Path(p).contains_points(np.c_[X.ravel(),Z.ravel()]).reshape(X.shape)
    for n in ('d22','d18'):
      v=L[n][m]-G; h,b=np.histogram(v,bins=np.arange(-1,180,1)); print(n,'max',round(v.max(),2),'cells',m.sum(),{round(float(np.median(v[(v>=b[k])&(v<b[k]+1)])),1):int(h[k]) for k in range(len(h)) if h[k]>m.sum()*.008})
  t=X[0]
  for n in ('d22','d18'):
    M=L[n]-G; sub=(X<-20)&(X>-47); 
    for lev in (20,60,75,80,85,90,95,100,105,110,115,120,125,130,135,140,145,150,155,160,165,170):
      m=sub&(M>=lev)&(Z<31)&(Z>-29)
      if m.any(): print(n,lev,'x',round(X[m].min(),1),round(X[m].max(),1),'z',round(Z[m].min(),1),round(Z[m].max(),1),'n',m.sum())
  M=L['d22']-G
  for lev in (5,30,100,140,146,150):
      m=(X>-14)&(X<52)&(M>=lev)&(Z<31)&(Z>-29)
      if m.any(): print('admin',lev,'x',round(X[m].min(),1),round(X[m].max(),1),'z',round(Z[m].min(),1),round(Z[m].max(),1),'n',m.sum())
  for name,x,z in [('Washington curb mid',10,-31),('court',-15,-15),('court S',-15,10),('Clark',-50,0),('Dearborn',50,-25),('court mid',-17,-5)]: print(name,np.round(at('dtm',[x-1,x,x+1],[z,z,z]),2))
