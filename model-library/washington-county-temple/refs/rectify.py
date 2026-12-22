"""Straighten a facade in a photo to a flat elevation. rectify(file, 4 corners TL TR BR BL in pixels, out width, out height)."""
import numpy as np
from PIL import Image
def rectify(f,src,w,h):
    A=[]; B=[]
    for (X,Y),(x,y) in zip([(0,0),(w,0),(w,h),(0,h)],src):
        A+=[[X,Y,1,0,0,0,-x*X,-x*Y],[0,0,0,X,Y,1,-y*X,-y*Y]]; B+=[x,y]
    return Image.open(f).convert('RGB').transform((w,h),Image.PERSPECTIVE,np.linalg.solve(np.array(A,float),B),Image.BICUBIC)
