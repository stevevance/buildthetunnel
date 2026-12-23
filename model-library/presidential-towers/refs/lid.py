import numpy as np, subprocess, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
import math
def load(s): 
    a=np.array(Image.open(s+'.tif')).astype(float); a[a<-1e4]=np.nan; return a
P=[load(s) for s in ('DSM_2022','DTM_2022','DSM_2018','DSM_2008')]
for a in P: print(a.shape,np.nanmin(a),np.nanmax(a),np.isnan(a).sum())
g=np.nanmedian(P[1]); print('ground ft',g, g*.3048)
from PIL import Image
def shade(a,lo,hi,n):
    dy,dx=np.gradient(np.nan_to_num(a,nan=g)); b=np.clip((np.nan_to_num(a,nan=g)-lo)/(hi-lo),0,1)
    s=np.clip(.75-(dx*.03)+(dy*.03),.3,1)
    import colorsys
    r=np.stack([b,1-abs(2*b-1),1-b],-1)*.8+.2
    Image.fromarray((r*s[...,None]*255).astype('uint8')).resize((1470,1050),0).save(n)
shade(P[0],g,g+80,'low22.png'); shade(P[0],g+400,g+520,'top22.png'); shade(P[2],g+400,g+520,'top18.png');shade(P[2],g,g+80,'low18.png')
print('---- tops, ft above',round(g,1))
B={'625':(130,495,282,580),'605':(295,392,445,480),'575':(518,265,670,348),'555':(685,160,836,245)}
for i,nm in ((0,'22'),(2,'18'),(3,'08')):
  for k,(x0,y0,x1,y1) in B.items():
    a=P[i][y0:y1,x0:x1]-g; t=a[a>400]
    h,e=np.histogram(t,bins=np.arange(400,530,2)); 
    print(nm,k,len(t),[(int(e[j]),int(h[j])) for j in range(len(h)) if h[j]>60], 'max',round(t.max(),1) if len(t) else None)
np.set_printoptions(linewidth=250)
for i in (2,3):
  for k,(x0,y0,x1,y1) in B.items():
    if k!='605' and i==3: continue
    print(nm,k,i)
    a=P[i][y0:y1:5,x0:x1:4]-g
    for r in a: print(' '.join('%3d'%v if v>300 else '  .' for v in r))
