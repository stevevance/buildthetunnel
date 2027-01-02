import numpy as np
from PIL import Image,ImageDraw
P=np.load('pts.npy');P=P[P[:,3]!=7]; th=np.radians(.66);c,s=np.cos(th),np.sin(th)
x,z,h=P[:,0],P[:,1],P[:,2]-180.7; u=x*c-z*s; w=x*s+z*c; np.save('uwh.npy',np.c_[u,w,h,P[:,4]])
def face(d,a,lo,hi,a0,a1,fn):
    g=.25; W=int((a1-a0)/g);H=int(23/g); S=np.full((H,W),np.nan)
    i=(d>lo)&(d<hi)&(a>a0)&(a<a1)&(h>0.3)&(h<22.9); ai=((a[i]-a0)/g).astype(int);hi_=((23-h[i])/g).astype(int); o=np.argsort(d[i]); S[hi_[o],ai[o]]=d[i][o]
    t=(S-lo)/(hi-lo); im=np.zeros((H,W,3),'uint8'); m=~np.isnan(S); tt=t[m]; im[m]=np.stack([255*np.clip(1.5-abs(4*tt-k),0,1) for k in(3,2,1)],-1)
    I=Image.fromarray(im).resize((W*7,H*7),0);D=ImageDraw.Draw(I)
    for q in range(int(a0),int(a1)+1,5): D.line([((q-a0)/g*7,0),((q-a0)/g*7,8)],fill='white');D.text(((q-a0)/g*7+2,8),str(q),fill='white')
    for q in range(0,23,2): D.text((1,(23-q)/g*7-5),str(q),fill='white')
    I.save(fn); return I
A=face(w,u,13.6,16.9,-26,38,'s.png'); B=face(-w,u,11.8,15,-26,38,'n.png'); C=face(u,w,34,37.2,-16,18,'e.png')
S=Image.new('RGB',(A.width,A.height*2+C.height+20));S.paste(A,(0,0));S.paste(B,(0,A.height+10));S.paste(C,(0,A.height*2+20));S.save('elev.png')
q=(h>3)&(h<11)
print('S wall'); 
for a in np.arange(-26,37,1.): 
    i=q&(u>=a)&(u<a+1)&(w>13)&(w<17.2); print(f'{a:.0f}:{np.median(w[i]):.2f}/{np.percentile(w[i],90):.2f}({i.sum()})' if i.sum()>4 else f'{a:.0f}:-',end=' ')
print('\nN wall')
for a in np.arange(-42,37,1.): 
    i=q&(u>=a)&(u<a+1)&(w>-15)&(w<-11.5); print(f'{a:.0f}:{np.median(w[i]):.2f}/{np.percentile(w[i],10):.2f}({i.sum()})' if i.sum()>4 else f'{a:.0f}:-',end=' ')
print('\nE wall')
for a in np.arange(-15,17,1.): 
    i=q&(w>=a)&(w<a+1)&(u>33.5)&(u<37.5); print(f'{a:.0f}:{np.median(u[i]):.2f}/{np.percentile(u[i],90):.2f}({i.sum()})' if i.sum()>4 else f'{a:.0f}:-',end=' ')
# terrace: outline & rim
i=(h>11.3)&(h<13.2)&(u<-20); print('\nterrace by w'); 
for a in np.arange(-15,12,2.): j=i&(w>=a)&(w<a+2); print(a,np.round(np.percentile(u[j],[1,50,99]),1) if j.sum()>9 else None,np.round(np.percentile(h[j],[5,50,95,99]),2) if j.sum()>9 else '')
# wall under terrace along Wacker
j=q&(u<-20)&(w<17)&(w>-13); print('west wall pts',j.sum()); k=np.argsort(w[j]); print(np.round(np.c_[u[j],w[j],h[j]][k][::max(1,j.sum()//40)],1).tolist())
