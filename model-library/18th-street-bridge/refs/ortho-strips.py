import json,sys,io,ssl,urllib.request,urllib.parse
sys.argv=['x','s','-87.6356','41.8578','330','/tmp/none']
from PIL import Image,ImageDraw
src=open('/Users/stevevance/Sites/BuildTheTunnel/brag-output/2026-11-24-cab-ride-hyde-rogers/tools/site-pack.py').read()
i=src.index('def sp(');j=src.index("UA=");import math
exec(src[i:j]);CTX=ssl.create_default_context(cafile='/opt/homebrew/etc/ca-certificates/cert.pem')
F=0.3048006;cx,cy=sp(-87.6356,41.8578)
# grid convergence is ~0.47 deg: sample back to local metres after
def ll(x,z): return -87.6356+x/(111320*math.cos(math.radians(41.8578))),41.8578-z/111070
def strip(x0,x1,z0,z1,ppm,name):
  P=[sp(*ll(x,z)) for x in(x0,x1) for z in(z0,z1)]
  b=(min(p[0] for p in P)-5,min(p[1] for p in P)-5,max(p[0] for p in P)+5,max(p[1] for p in P)+5)
  W=int((b[2]-b[0])*F*ppm);H=int((b[3]-b[1])*F*ppm)
  u='https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho2025/ImageServer/exportImage?'+urllib.parse.urlencode(dict(bbox=','.join(map(str,b)),bboxSR=3435,imageSR=3435,size=f'{W},{H}',format='jpg',f='json'))
  J=json.loads(urllib.request.urlopen(u,context=CTX,timeout=90).read());e=J['extent']
  im=Image.open(io.BytesIO(urllib.request.urlopen(J['href'],context=CTX,timeout=90).read())).convert('RGB')
  sx=im.size[0]/(e['xmax']-e['xmin']);sy=im.size[1]/(e['ymax']-e['ymin'])
  q=lambda x,z:(lambda p:((p[0]-e['xmin'])*sx,(e['ymax']-p[1])*sy))(sp(*ll(x,z)))
  w=int((x1-x0)*ppm);h=int((z1-z0)*ppm)
  a,bb,c,d=q(x0,z0),q(x0,z1),q(x1,z1),q(x1,z0)
  o=im.transform((w,h),Image.QUAD,(*a,*bb,*c,*d),Image.BICUBIC);dr=ImageDraw.Draw(o)
  for x in range(int(math.ceil(x0/10)*10),int(x1),10): dr.line([((x-x0)*ppm,0),((x-x0)*ppm,8)],fill='red');dr.text(((x-x0)*ppm+2,8),str(x),fill='red')
  for z in range(int(math.ceil(z0/5)*5),int(z1),5): dr.line([(0,(z-z0)*ppm),(8,(z-z0)*ppm)],fill='yellow');dr.text((10,(z-z0)*ppm-5),str(z),fill='yellow')
  o.save(name,quality=88);return o
R=[strip(a,a+120,-14,26,13,f's{i}.jpg') for i,a in enumerate(range(-290,320,120))]
for k in(0,3):
  s=Image.new('RGB',(1560,1590))
  for n in range(3):
    if k+n<len(R): s.paste(R[k+n],(0,530*n))
  s.save(f'strip{k}.jpg',quality=85)
