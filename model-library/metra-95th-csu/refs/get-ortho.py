# County aerials (public) for the station: whole site and close-ups, drawn with a local-metre grid.
import math,urllib.request,urllib.parse,sys
from PIL import Image,ImageDraw
lon0,lat0=-87.60368,41.72142;k=111320*math.cos(math.radians(lat0))
def grab(name,x0,z0,x1,z1,px,yr='2025',step=20):
    w,e=lon0+x0/k,lon0+x1/k; n,s=lat0-z0/111070,lat0-z1/111070
    W=int((x1-x0)*px);H=int((z1-z0)*px)
    Q=H/(n-s)  # square pixels in degrees, or the service widens the extent; resized to metres below
    u=f'https://gis.cookcountyil.gov/imagery/rest/services/CookOrtho{yr}/ImageServer/exportImage?bbox={w},{s},{e},{n}&bboxSR=4326&imageSR=4326&size={int((e-w)*Q)},{int((n-s)*Q)}&format=jpg&f=image'
    open(name,'wb').write(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=60).read())
    im=Image.open(name).convert('RGB').resize((W,H));im.save(name,quality=88);d=ImageDraw.Draw(im)
    for x in range(math.ceil(x0/step)*step,int(x1)+1,step): d.line([((x-x0)*px,0),((x-x0)*px,H)],fill=(255,255,0) if x%100==0 else (255,255,255),width=1); d.text(((x-x0)*px+2,2),str(x),fill=(255,255,0))
    for z in range(math.ceil(z0/step)*step,int(z1)+1,step): d.line([(0,(z-z0)*px),(W,(z-z0)*px)],fill=(255,255,255),width=1); d.text((2,(z-z0)*px+2),str(z),fill=(255,255,0))
    im.save(name.replace('.jpg','-grid.jpg'),quality=85)
if __name__=='__main__':
    grab('ortho-2025-site.jpg',-110,-190,90,310,3.2)
    grab('ortho-2025-95th.jpg',-85,-105,50,30,8,step=10)
