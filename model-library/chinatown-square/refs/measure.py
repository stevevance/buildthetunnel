# LiDAR and outlines turned into the mall's own axis (u along the mall toward the east-northeast, v across toward Archer).
import json,math,numpy as np
from PIL import Image,ImageDraw
d=json.load(open('private/pack/buildings.json')); a=np.load('private/pack/ndsm.npy'); print(d['origin'],a.shape)
for i,b in enumerate(d['buildings']):
    r=b['ring']; x=[p[0] for p in r]; z=[p[1] for p in r]
    if b['id']==190835366 or (min(x)>-110 and max(x)<135 and min(z)>-85 and max(z)<100): b['i']=i
sel=[b for b in d['buildings'] if 'i' in b]
import collections
ang=collections.Counter()
for b in sel:
    r=b['ring']
    for p,q in zip(r,r[1:]):
        L=math.dist(p,q)
        if L>8: ang[round(math.degrees(math.atan2(-(q[1]-p[1]),q[0]-p[0]))%90*2)/2]+=L
print(ang.most_common(6))
T=math.radians(33.0); c,s=math.cos(T),math.sin(T)
def uv(x,z): return (x*c-z*s, x*s+z*c)
for b in sel:
    P=[uv(*p) for p in b['ring'][:-1]]
    if min(p[1] for p in P)<-45: continue
    print(b['i'],b['id'],b['name'],'part' if b['part'] else '',b['address'],b['lidar_m'] and (b['lidar_m']['p50'],b['lidar_m']['max']),' '.join('%.1f,%.1f'%p for p in P))
n=a.shape[0]; H=n*0.3048006; H=H if True else 0
im=Image.open('private/pack/ortho.jpg').convert('RGB'); HALF=im.width and n*2*0.3048/2; print('HALF',HALF,im.size)
def rect(u0,v0,u1,v1,out,W,lid=False):
    k=W/(u1-u0); h=int((v1-v0)*k)
    U,V=np.meshgrid(u0+(np.arange(W)+.5)/k,v0+(np.arange(h)+.5)/k); X=U*c+V*s; Z=-U*s+V*c
    if lid:
        g=a[np.clip(((Z+HALF)/(2*HALF)*n).astype(int),0,n-1),np.clip(((X+HALF)/(2*HALF)*n).astype(int),0,n-1)]
        g=np.nan_to_num(g); o=np.stack([np.clip(g*12,0,255),np.clip((g-7)*60,0,255),np.clip(255-g*25,0,255)],-1).astype('uint8')
    else:
        A=np.asarray(im); m=im.width; o=A[np.clip(((Z+HALF)/(2*HALF)*m).astype(int),0,m-1),np.clip(((X+HALF)/(2*HALF)*m).astype(int),0,m-1)]
    p=Image.fromarray(o); q=ImageDraw.Draw(p)
    for u in range(math.ceil(u0/5)*5,int(u1)+1,5):
        q.line([((u-u0)*k,0),((u-u0)*k,h)],fill=(255,255,0) if u%10==0 else (120,120,60)); q.text(((u-u0)*k+2,2),str(u),fill='yellow')
    for v in range(math.ceil(v0/5)*5,int(v1)+1,5):
        q.line([(0,(v-v0)*k),(W,(v-v0)*k)],fill=(0,255,255) if v%10==0 else (60,120,120)); q.text((2,(v-v0)*k+1),str(v),fill='cyan')
    p.save(out,quality=85)
if __name__=='__main__':
    rect(-122,-18,-20,42,'private/uv-west.jpg',1500); rect(-20,-20,70,58,'private/uv-mid.jpg',1500); rect(55,-20,142,42,'private/uv-east.jpg',1400); rect(-122,-20,142,58,'private/uv-lidar.jpg',1500,True)
