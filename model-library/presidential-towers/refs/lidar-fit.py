exec(open("lid.py").read().split("def shade")[0])
from scipy import ndimage as nd, optimize as op
X0,Y1=1171860,1900420
TH=math.atan(0.02563)   # Madison lot line in the grid
c,s=math.cos(TH),math.sin(TH)
def uv(x,y): # state plane ft -> frame ft about (1172350,1900060)
    dx,dy=x-1172350,y-1900060; return dx*c+dy*s,-dx*s+dy*c
yy,xx=np.mgrid[0:700,0:980]; U,V=uv(X0+xx+.5,Y1-yy-.5)
B={'625':(120,485,292,590),'605':(285,382,455,490),'575':(508,255,680,358),'555':(675,150,846,255)}
def octm(p,U,V):
    u0,u1,v0,v1,k=p
    d=np.minimum.reduce([U-u0,u1-U,V-v0,v1-V,((U-u0)+(V-v0)-k)/2**.5,((u1-U)+(V-v0)-k)/2**.5,((U-u0)+(v1-V)-k)/2**.5,((u1-U)+(v1-V)-k)/2**.5]); return d
for nm,i in (('22',0),('18',2)):
  for k,(x0,y0,x1,y1) in B.items():
    a=P[i]-g; m=(a>90); sub=(slice(y0,y1),slice(x0,x1)); mm=nd.binary_fill_holes(nd.binary_closing(np.pad(m[sub],8),iterations=5))[8:-8,8:-8]
    u,v=U[sub],V[sub]; ys=np.where(mm); 
    p0=[u[mm].min(),u[mm].max(),v[mm].min(),v[mm].max(),17]
    f=lambda p:np.sum((np.clip(octm(p,u,v)+.5,0,1)-mm)**2)
    r=op.minimize(f,p0,method='Nelder-Mead',options=dict(maxiter=4000,xatol=.02,fatol=.1)); p=r.x
    print(nm,k,p.round(1),'w %.1f d %.1f c (%.1f,%.1f) err %.0f'%(p[1]-p[0],p[3]-p[2],(p[0]+p[1])/2,(p[2]+p[3])/2,r.fun))
# lot corners in frame
for l in open('parcels.txt'):
    w=l.split(' | '); pts=[tuple(map(float,q.split())) for q in w[3].strip()[9:-2].split(',')]; print(w[0],[tuple(round(t,1) for t in uv(*q)) for q in pts])
# rotated raster of the low part, 1 px = .5 ft
ug,vg=np.meshgrid(np.arange(-400,380,.5),np.arange(230,-240,-.5))
xg=1172350+ug*c-vg*s; yg=1900060+ug*s+vg*c
low=nd.map_coordinates(P[0]-g,[Y1-yg-.5,xg-X0-.5],order=0)
np.save('low.npy',low)
b=np.clip(low/70,0,1); r=np.stack([b,1-abs(2*b-1),1-b],-1)
dy,dx=np.gradient(low); sh=np.clip(.8-dx*.05+dy*.05,.3,1.2)
im=Image.fromarray((np.clip(r*sh[...,None]*.8+.15,0,1)*255).astype('uint8'))
from PIL import ImageDraw,ImageFont
d=ImageDraw.Draw(im); 
for q in range(-400,380,50): d.line([( (q+400)*2,0),((q+400)*2,940)],fill=(255,255,255) if q%100==0 else (120,120,120)); d.text(((q+400)*2+2,2),str(q),fill=(255,255,0))
for q in range(-200,231,50): d.line([(0,(230-q)*2),(1560,(230-q)*2)],fill=(255,255,255) if q%100==0 else (120,120,120)); d.text((2,(230-q)*2+2),str(q),fill=(255,255,0))
im.save('low_uv.png'); im.crop((60,40,860,880)).resize((1600,1680),0).save('uvW.png'); im.crop((740,40,1540,880)).resize((1600,1680),0).save('uvE.png')
