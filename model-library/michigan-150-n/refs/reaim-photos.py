# Re-aim a photo (rotation only) so its view has a centred principal point: photo camera -> any aim and field of view
import math,sys
from PIL import Image
S=sys.argv[1]
D='/Users/stevevance/Sites/BuildTheTunnel/model-library/millennium-park-towers/refs/'
def basis(c,l):
    d=[l[i]-c[i] for i in range(3)]; n=math.sqrt(sum(v*v for v in d)); f=[v/n for v in d]
    r=[-f[2],0,f[0]]; n=math.hypot(r[0],r[2]); r=[v/n for v in r]
    u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]]; return r,u,f
# name, file, (w,h) the pose was solved in, camera, look, fov, cy, new look, new fov, output aspect
J=[('a','n150-diamond-2011',(730,1000),(102.3,3.9,315.2),(70.8,30.4,224.0),20.34,35,(0,118,0),12.5,1.1),
('b','n150-from-southeast-2015',(600,1000),(66.2,3.2,146.2),(22.7,10.5,56.5),63.64,355,(3,92,5),62,.75),
('c','n150-split-top-from-east-2020',(1000,666),(183.6,3.9,60.7),(91.1,-3.9,23.7),33.12,934,(2,136,0),26,1.2)]
for n,f,(w,h),c,l,fov,cy,l2,fov2,asp in J:
    im=Image.open(D+f+'.jpg').convert('RGB'); k=im.width/w; H=900; W=int(H*asp)
    r,u,g=basis(c,l); r2,u2,g2=basis(c,l2); F=h/2/math.tan(math.radians(fov/2)); F2=H/2/math.tan(math.radians(fov2/2))
    # ray for output pixel (X,Y): r2*(X-W/2) - u2*(Y-H/2) + g2*F2
    rows=[]
    for i in range(3): rows.append((r2[i],-u2[i],-r2[i]*W/2+u2[i]*H/2+g2[i]*F2))
    dot=lambda a:[sum(a[i]*rows[i][j] for i in range(3)) for j in range(3)]
    x,y,z=dot(r),dot(u),dot(g)
    X=[F*x[j]+w/2*z[j] for j in range(3)]; Y=[-F*y[j]+(h/2+cy)*z[j] for j in range(3)]
    a=[v*k/z[2] for v in X]+[v*k/z[2] for v in Y]+[z[0]/z[2],z[1]/z[2]]
    im.transform((W,H),Image.PERSPECTIVE,a,Image.BICUBIC).save(f'{S}/w-{n}.jpg',quality=93)
    print(f"{S}/w-{n}.jpg={','.join(map(str,c))}@{','.join(map(str,l2))}@{fov2}")
