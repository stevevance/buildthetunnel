# Enlarged crops of the 2025 aerial with a grid in the model's local metres; a LiDAR print along the mall's own axis.
import sys
from PIL import Image,ImageDraw
im=Image.open('private/pack/ortho.jpg').convert('RGB'); print(im.size)
HALF=float(sys.argv[1]); s=im.width/(2*HALF)
def crop(x0,z0,x1,z1,out,W=1500):
    c=im.crop([int((v+HALF)*s) for v in (x0,z0,x1,z1)]); k=W/(x1-x0); c=c.resize((W,int((z1-z0)*k)),Image.LANCZOS); d=ImageDraw.Draw(c)
    for x in range(int(x0//10*10),int(x1)+1,10): d.line([((x-x0)*k,0),((x-x0)*k,c.height)],fill=(255,255,0),width=1); d.text(((x-x0)*k+2,2),str(x),fill='yellow')
    for z in range(int(z0//10*10),int(z1)+1,10): d.line([(0,(z-z0)*k),(W,(z-z0)*k)],fill=(255,255,0),width=1); d.text((2,(z-z0)*k+1),str(z),fill='cyan')
    c.save(out,quality=85)
crop(-105,-10,45,95,'private/west.jpg'); crop(5,-85,135,40,'private/east.jpg')
