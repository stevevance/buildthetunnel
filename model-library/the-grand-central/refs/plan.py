import numpy as np,json
from PIL import Image, ImageDraw
P='/home/user/buildthetunnel/model-library/the-grand-central/private/pack/'
n=np.load(P+'ndsm.npy');C=300/492
im=Image.open(P+'ortho.jpg');p=300/1968
ring=[b for b in json.load(open(P+'buildings.json'))['buildings'] if b['id']==636911799][0]['ring']
X0,X1,Z0,Z1=0,74,-64,8;s=13.5
def px(x,z):return ((x-X0)*s,(z-Z0)*s)
o=im.crop([int(v) for v in(X0/p+984,Z0/p+984,X1/p+984,Z1/p+984)]).resize((int(74*s),int(72*s)),3)
c=n[int(Z0/C+246):int(Z1/C+246),int(X0/C+246):int(X1/C+246)]
g=np.clip(c/50,0,1);rgb=np.stack([np.clip(1.5-abs(4*g-k),0,1) for k in(3,2,1)],-1)
l=Image.fromarray((rgb*255).astype('uint8')).resize(o.size,0)
for q in(o,l):
  d=ImageDraw.Draw(q)
  for x in range(0,75,10): d.line([*px(x,Z0),*px(x,Z1)],fill='red');d.text(px(x+.2,Z0),str(x),fill='yellow')
  for z in range(-60,9,10): d.line([*px(X0,z),*px(X1,z)],fill='red');d.text(px(0,z),str(z),fill='yellow')
  d.line([px(*a) for a in ring],fill='cyan',width=2)
w=Image.new('RGB',(o.width*2,o.height));w.paste(o,(0,0));w.paste(l,(o.width,0));w.save('plan2.jpg',quality=88)
b=n>40
def row(z,lo,hi,t=35):
  r=n[int(round(z/C+246))];xs=[ (i-246)*C for i in range(int(lo/C+246),int(hi/C+246)) if r[i]>t];return (round(xs[0],1),round(xs[-1]+C,1)) if xs else None
for z in(-59,-57,-55,-53,-51,-45,-35,-20,-10,-6,-4): print(z,row(z,0,33),row(z,40,74),'podium',row(z,0,74,4))
for z in(-3,0,3): print(z,row(z,0,74,4))
def col(x,a,b,t):
  xs=[(i-246)*C for i in range(int(a/C+246),int(b/C+246)) if n[i,int(round(x/C+246))]>t];return (round(xs[0],1),round(xs[-1]+C,1)) if xs else None
for x in(8,10,12,16,18,20,24,28,46,50,54,58,62,66): print(x,col(x,-64,8,38),col(x,-64,8,4))
