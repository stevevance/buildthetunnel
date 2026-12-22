# crop.py x0 z0 x1 z1 px out : county 2025 aerial in the model's local metres, with a 10 m / 50 m grid
import sys,math,io,urllib.parse,urllib.request
from PIL import Image,ImageDraw
x0,z0,x1,z1=map(float,sys.argv[1:5]);W=int(sys.argv[5]);k=111320*math.cos(math.radians(41.90296))
lo0,lo1=-87.68613+x0/k,-87.68613+x1/k;la1,la0=41.90296-z0/111070,41.90296-z1/111070
H=int(W*(z1-z0)/(x1-x0))
q=urllib.parse.urlencode(dict(bbox=f'{lo0},{la0},{lo1},{la1}',bboxSR=4326,imageSR=3857,size=f'{W},{H}',format='jpgpng',f='image'))
im=Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request('https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?'+q,headers={'User-Agent':'reference-fetch/1.0'}),timeout=45).read())).convert('RGB')
im.save(sys.argv[6].replace('.jpg','-plain.jpg'),quality=85)
d=ImageDraw.Draw(im);s=im.width/(x1-x0)
g=float(sys.argv[7]) if len(sys.argv)>7 else 10
x=math.ceil(x0/g)*g
while x<x1: d.line([((x-x0)*s,0),((x-x0)*s,im.height)],fill=(255,0,255) if x%50==0 else (255,255,0),width=1); d.text(((x-x0)*s+2,2),str(int(x)),fill=(255,0,0)); x+=g
z=math.ceil(z0/g)*g
while z<z1: d.line([(0,(z-z0)*s),(im.width,(z-z0)*s)],fill=(255,0,255) if z%50==0 else (255,255,0),width=1); d.text((2,(z-z0)*s+1),str(int(z)),fill=(255,0,0)); z+=g
im.save(sys.argv[6],quality=85);print(im.size)
