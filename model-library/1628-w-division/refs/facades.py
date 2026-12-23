# Straightens each wall in the renderings to 9 pixels a foot, to read the windows off it. Run after cameras.py, in private/web/.
import json,numpy as np
from PIL import Image
from cameras import proj
c=json.load(open('cams.json'));S=9
def face(k,fix,val,a,b,h0,h1,out):
    n=int(abs(b-a)*S);m=int((h1-h0)*S);A=np.linspace(a,b,n);H=np.linspace(h1,h0,m);AA,HH=np.meshgrid(A,H)
    X=np.c_[AA.ravel(),np.full(AA.size,val),HH.ravel()] if fix=='v' else np.c_[np.full(AA.size,val),AA.ravel(),HH.ravel()]
    y=proj(np.array(c[k]),X);im=np.array(Image.open(k+'.jpg').convert('RGB'));xi=y[:,0].round().astype(int).clip(0,im.shape[1]-1);yi=y[:,1].round().astype(int).clip(0,im.shape[0]-1)
    o=im[yi,xi].reshape(m,n,3);o[::0+S*10]//=2
    for i in range(0,n,S*10):o[:,i]=[255,0,0]
    for h in range(23,140,10):
        r=int((h1-h)*S)
        if 0<=r<m:o[r]=[255,0,0]
    Image.fromarray(o).save(out)
face('km5','v',15.8,155.5,16.9,83,127,'r_nw.png')
face('km1','v',81.35,50.5,130,73,145,'r_se.png')
face('km1','u',155.5,71.15,15.8,83,127,'r_ne.png')
face('km5','u',155.5,71.15,15.8,83,127,'r_ne5.png')
face('km3','v',71.15,16.9,50.5,63,127,'r_sw_f.png')
face('km1','v',71.15,130,155.5,63,127,'r_ne_f.png')
face('km3','u',16.9,15.8,71.15,63,127,'r_sw.png')
face('km3','v',81.35,50.5,130,73,145,'r_se3.png')
face('km2','u',16.9,15.8,71.15,13,63,'r_sw2.png')
face('km3','u',50.5,71.15,81.35,63,145,'r_ret.png')
face('km5','v',26.3,128.6,50.5,120,147,'r_pent.png')
face('km5','u',128.6,60.5,26.3,120,147,'r_pentne.png')
face('km2','v',81.35,50.5,130,0,53,'r_se2.png')
face('km2','v',71.15,16.9,50.5,63,127,'r_sw_f2.png')
