import numpy as np
from scipy.optimize import least_squares
FT=.3048
def L(u,v,h): return np.array([u*.304295-v*.00534886,h*FT,-(u*.00535611+v*.304746)])
def proj(p,X,W,H):
    x,y,z,yaw,pit,f=p; d=np.array([np.cos(pit)*np.sin(yaw),np.sin(pit),-np.cos(pit)*np.cos(yaw)]); r=np.array([np.cos(yaw),0,np.sin(yaw)]); u=np.cross(r,d)
    q=X-np.array([x,y,z]); return W/2+f*(q@r)/(q@d), H/2-f*(q@u)/(q@d)
def solve(name,pts,W,H,p0):
    f=lambda p:np.concatenate([np.subtract(proj(p,L(*a),W,H),b) for a,b in pts])
    s=least_squares(f,p0,loss='soft_l1',f_scale=5,x_scale=[10,1,10,.1,.1,300]); p=s.x
    print(name,'rms px',np.sqrt(np.mean(f(p)**2)).round(1),p.round(3)); 
    d=np.array([np.cos(p[4])*np.sin(p[3]),np.sin(p[4]),-np.cos(p[4])*np.cos(p[3])]); c=p[:3]; l=c+d*100
    print('  %s=%.2f,%.2f,%.2f@%.2f,%.2f,%.2f@%.2f'%(name,*c,*l,np.degrees(2*np.arctan(H/2/p[5])))); print(np.round(f(p)).reshape(-1,2).tolist())
T=451.5
solve('flickr',[((-365.5,185.7,33.5),(905,762)),((-365.5,185.7,0),(905,1043)),((-67.7,-34.7,T),(868,302)),((-175.9,-34.7,T),(973,210)),((-193.4,-52.2,T),(1018,206)),((-193.4,-92.6,T),(1057,238)),((-234.1,-132.8,T),(1148,232)),((-342.3,-132.8,T),(1308,118)),((-359.8,-150.3,T),(1355,116)),((-359.8,-190.7,T),(1388,165))],1900,1267,[-130,1.7,-75,2.2,.3,1000])
# 318: coordinates in p318.jpg (crop offset y 150; displayed 1:1)
W,H=map(int,__import__('subprocess').check_output(['magick','identify','-format','%w %h','p318.jpg']).split())
o=150
solve('today',[((-359.8,-150.3,T),(382,216+o)),((-342.3,-132.8,T),(345,243+o)),((-359.8,-190.7,T),(492,221+o)),((-342.3,-208.2,T),(543,252+o)),((-234.1,-208.2,T),(563,412+o)),((-193.4,-52.2,T),(221,459+o)),((-193.4,-92.6,T),(313,462+o))],W,H,[-230,3,60,1.4,.2,2000])
print('fixed eye')
pts=[((-359.8,-150.3,T),(382,216+o)),((-342.3,-132.8,T),(345,243+o)),((-359.8,-190.7,T),(492,221+o)),((-342.3,-208.2,T),(543,252+o)),((-234.1,-208.2,T),(563,412+o)),((-193.4,-52.2,T),(221,459+o)),((-193.4,-92.6,T),(313,462+o)),((-359.8,-150.3,33.2),(345,1375+o-8)),((-359.8,-190.7,33.2),(467,1367+o))]
solve('today2',pts,W,H,[-300,4,75,1.6,.3,2000])
