"""Flattens one face of the building out of a photo, from four known corners, so bays and rows can be read in metres. Needs numpy, Pillow."""
import numpy as np
from PIL import Image, ImageDraw
def flat(img,px,m,s0,s1,y0,y1,ppm=18,grid=2):
  """px: four image points; m: the same points as (metres along the wall, height)."""
  A=[];b=[]
  for (x,y),(s,h) in zip(px,m): A+=[[s,h,1,0,0,0,-x*s,-x*h],[0,0,0,s,h,1,-y*s,-y*h]]; b+=[x,y]
  H=np.linalg.solve(np.array(A,float),np.array(b,float))
  k=1/ppm; a,b_,c,d,e,f,g,h=H; D=1+g*s0+h*y1     # output pixel (i,j) -> s=s0+i*k, y=y1-j*k
  co=[a*k,-b_*k,a*s0+b_*y1+c,d*k,-e*k,d*s0+e*y1+f,g*k,-h*k]; co=[v/D for v in co]
  o=Image.open(img).convert('RGB').transform((int((s1-s0)*ppm),int((y1-y0)*ppm)),Image.PERSPECTIVE,co,Image.BICUBIC); d=ImageDraw.Draw(o)
  for v in range(int(np.ceil(s0/grid))*grid,int(s1)+1,grid): x=(v-s0)*ppm; d.line([(x,0),(x,o.height)],fill=(255,60,60) if v%10==0 else (255,170,60)); d.text((x+2,2),str(v),fill=(255,0,0))
  for v in range(int(np.ceil(y0/4))*4,int(y1)+1,4): y=(y1-v)*ppm; d.line([(0,y),(o.width,y)],fill=(255,255,0)); d.text((2,y+1),str(v),fill=(255,0,0))
  return o
