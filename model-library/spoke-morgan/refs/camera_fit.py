"""A simple camera: where a point (x east, y up, z south) lands in a photo. From the Avenir model's refs/. Needs numpy."""
import numpy as np
def proj(p,q,W=1500,H=1125):
  x,y,zz,yaw,pit,f=p; d=q-np.array([x,y,zz])
  fw=np.array([np.sin(yaw)*np.cos(pit),np.sin(pit),-np.cos(yaw)*np.cos(pit)]); r=np.array([np.cos(yaw),0,np.sin(yaw)]); up=np.cross(r,fw)
  return W/2+f*d@r/(d@fw), H/2-f*d@up/(d@fw)
