
import json,sys,urllib.parse,subprocess,math
from pyproj import Transformer
from PIL import Image,ImageDraw
T=Transformer.from_crs(4326,3435,always_xy=True);I=Transformer.from_crs(3435,4326,always_xy=True)
lon0,lat0=-87.641103,41.886196;KX=111320*math.cos(math.radians(lat0));KY=111070
def ll(x,z): return lon0+x/KX,lat0-z/KY
cx,cy=T.transform(*ll(1,2)); W,H=36,96  # metres
ft=3.280833
bb=[cx-W/2*ft,cy-H/2*ft,cx+W/2*ft,cy+H/2*ft]; s=20
out=sys.argv[1]
q=dict(bbox=','.join(map(str,bb)),bboxSR=3435,imageSR=3435,size=f'{W*s},{H*s}',format='jpg',f='image',interpolation='RSP_BilinearInterpolation')
u='https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?'+urllib.parse.urlencode(q)
subprocess.run(['curl','-sS','-L','--cacert','/opt/homebrew/etc/ca-certificates/cert.pem','-m','90','-o',out+'/big.jpg',u])
im=Image.open(out+'/big.jpg').convert('RGB');print(im.size)
def px(x,z):
  X,Y=T.transform(*ll(x,z)); return ((X-bb[0])/(bb[2]-bb[0])*im.size[0],(bb[3]-Y)/(bb[3]-bb[1])*im.size[1])
d=ImageDraw.Draw(im)
osm=[(-6.14,40.19),(-8.06,-36.73),(-5.58,-39.01),(-3.02,-38.42),(7.45,-28.39),(9.2,-26.71),(10.04,8.34),(5.71,8.44),(6.43,39.85),(-6.14,40.19)]
d.line([px(*p) for p in osm],fill=(255,0,0),width=1)
for g in range(-15,20,5): d.line([px(g,-46),px(g,50)],fill=(0,255,255) if g else (255,255,0),width=1)
for g in range(-45,50,5):
  d.line([px(-17,g),px(19,g)],fill=(0,255,255) if g else (255,255,0),width=1); d.text(px(-16.5,g),str(g),fill=(255,255,0))
im.crop((0,0,720,960)).save(out+'/g1.jpg',quality=88); im.crop((0,960,720,1920)).save(out+'/g2.jpg',quality=88)
b=Image.open(out+'/big.jpg'); a=Image.new('RGB',(1440,960)); a.paste(b.crop((0,0,720,960)),(0,0)); a.paste(b.crop((0,960,720,1920)),(720,0)); a.save(out+'/plain.jpg',quality=90)
g=Image.new('RGB',(1440,960)); g.paste(im.crop((0,0,720,960)),(0,0)); g.paste(im.crop((0,960,720,1920)),(720,0)); g.save(out+'/grid.jpg',quality=90)
