import json,math,numpy as np
from PIL import Image,ImageDraw
src=open('/Users/stevevance/Sites/BuildTheTunnel/brag-output/2026-11-24-cab-ride-hyde-rogers/tools/site-pack.py').read()
lon0,lat0=-87.6342,41.8579;kx=111320*math.cos(math.radians(lat0));kz=111070
exec('def sp'+src.split('def sp')[1].split('UA=')[0])
BOX=json.load(open('/tmp/ptp/box.json'))
S=4328/(BOX[2]-BOX[0])
def xz2px(x,z):
    X,Y=sp(lon0+x/kx,lat0-z/kz);return ((X-BOX[0])*S,(BOX[3]-Y)*S)
# affine inverse
import numpy as _n
A=_n.array([[0,0,1],[100,0,1],[0,100,1]],float);P=_n.array([xz2px(*a[:2]) for a in A]);M=_n.linalg.solve(A,P).T  # 2x3
Mi=_n.linalg.inv(_n.vstack([M,[0,0,1]]))
def px2xz(px,py):
    v=Mi@_n.array([px,py,1]);return float(v[0]),float(v[1])
def loc(lon,lat):return ((lon-lon0)*kx,(lat0-lat)*kz)
