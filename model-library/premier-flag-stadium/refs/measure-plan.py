#!/usr/bin/env python3
"""Premier Flag stadium: registers the Plan Commission plan (deck of 2026-12-17, p. 8) to OpenStreetMap, solves the
two massing cameras (p. 9), estimates heights and writes plan-measurements.json. Needs numpy.
Every pixel below was read by eye from ../private/*.png, at about +-1 px on p. 8 and +-2 px on p. 9.
Local metres: x east, z south, origin ORIGIN; x=(lon-lon0)*111320*cos(lat0), z=(lat0-lat)*111070 (MODELING.md)."""
import json, math, os
import numpy as np
ORIGIN = [-87.6600, 41.9132]

# --- 1. Page 8 to OSM: ground markings that are both in OSM and visible in the aerial (local metres from OSM ways) ---
CTRL = {  # name: (pixel, OSM local metres)
 "turf W 1073901512": ((344,757),(-188.5,-42.2)), "turf S": ((398,881),(-168.8,-6.3)),
 "turf E": ((594,803),(-112.5,-36.7)), "turf N": ((541,675),(-132.4,-72.9)),
 "court 1427624710": ((538.5,881),(-126.8,-11.05)), "court 1427624716": ((598,1020),(-104.8,28.85)),
 "court 1427624718": ((589,848),(-113.0,-23.1)), "court 1427624717": ((601,881),(-107.8,-13.7)),
 "court 1427624719": ((621,925.5),(-101.0,-0.75)), "court 1427624720": ((645,985),(-91.5,16.3)),
 "1229 W Concord base NW": ((1103,1060),(44.6,20.6)), "1229 W Concord base NE": ((1405,935),(128.5,-25.1)),
}
P = np.array([v[0] for v in CTRL.values()],float); W = np.array([v[1] for v in CTRL.values()],float)
# similarity: x = a*u - b*v + c ; z = b*u + a*v + d
A=[];B=[]
for (u,v),(x,z) in zip(P,W): A+= [[u,-v,1,0],[v,u,0,1]]; B+=[x,z]
(a,b,c,d),*_ = np.linalg.lstsq(np.array(A),np.array(B),rcond=None)
g = lambda u,v:(a*u-b*v+c, b*u+a*v+d)
res = {k: round(float(np.hypot(*(np.array(g(*v[0]))-v[1]))),2) for k,v in CTRL.items()}
rms = float(np.sqrt(np.mean([r*r for r in res.values()])))
scale=float(np.hypot(a,b)); rot=float(np.degrees(np.arctan2(b,a)))

# --- 2. Cameras of the two massing views: pinhole, square pixels, no roll, centre of view = centre of frame ---
def proj(q,X,cxy):
    f,cx,cy,cz,yaw,pit=q; X=np.atleast_2d(X)-[cx,cy,cz]
    fw=np.array([math.cos(pit)*math.sin(yaw),math.sin(pit),-math.cos(pit)*math.cos(yaw)])
    rt=np.array([math.cos(yaw),0,math.sin(yaw)]); up=np.cross(rt,fw)
    D=X@fw; return np.c_[cxy[0]+f*(X@rt)/D, cxy[1]-f*(X@up)/D]
def solve(pairs,cxy,q):
    X=np.array([[*np.insert(g(*p),1,0.)] for p,_ in pairs]); Y=np.array([o for _,o in pairs],float); q=np.array(q,float); lam=1.
    r=lambda q:(proj(q,X,cxy)-Y).ravel(); e=r(q)
    for _ in range(3000):
        J=np.array([(r(q+dq)-e)/s for s,dq in ((s,np.eye(6)[i]*s) for i,s in enumerate([.1,.01,.01,.01,1e-5,1e-5]))]).T
        H=J.T@J; st=np.linalg.solve(H+lam*np.diag(np.diag(H)),-J.T@e); n=r(q+st)
        if n@n<e@e: q=q+st;e=n;lam*=.4
        else: lam=min(lam*3,1e9)
    return q,float(np.sqrt(np.mean(e**2)*2))
def height(q,cxy,uv,y):   # height above ground at plan pixel uv whose image is at row y
    x,z=g(*uv); lo,hi=-10,90
    for _ in range(60):
        m=(lo+hi)/2
        if proj(q,[x,m,z],cxy)[0,1]>y: lo=m
        else: hi=m
    return round(m,1)
NW=(707.5,741.5); SE=(1971.5,741.5)
nw_pts=[((973,455),(450,647)),((1090,738),(698,565)),((469,777),(1176,822)),((402,324),(525,1049)),((362,389),(677,1057)),((455,610),(963,889)),((760,1000),(1154,628)),((522,324),(453,935))]
se_pts=[((1090,738),(1907,864)),((978,782),(1794,797)),((973,455),(2253,736)),((860,500),(2130,692)),((469,777),(1695,582)),((645,985),(1456,668)),((621,925),(1547,645)),((760,1000),(1444,716)),((455,610),(1868,562))]
# starting guesses: about 250 m out, 130 m up
qn,en=solve(nw_pts,NW,[1500,-230,170,-300,math.radians(135),-.5]); qs,es=solve(se_pts,SE,[1500,200,170,150,math.radians(-45),-.5])
def H(view,uv,y): return height(qn if view=="NW" else qs, NW if view=="NW" else SE, uv, y)
reads = {  # name: (view, plan pixel, image row)
 "check: 1229 W Concord roof, NW corner":("NW",(1103,1060),405), "check: 1229 ground, NW corner":("NW",(1103,1060),517),
 "north deck top, NW corner":("NW",(804,430),699), "north wall foot, NW corner":("NW",(804,430),723),
 "west deck top, N corner":("NW",(737,547),701), "west deck foot, N corner":("NW",(737,547),730),
 "hospitality W eave, N end":("NW",(755,600),653), "hospitality ridge, N end":("NW",(781,591),636.5), "hospitality E eave, N end":("NW",(805,580),638),
 "SE block deck top":("SE",(1195,728),918), "SE block foot":("SE",(1195,728),947),
 "NE block deck top":("SE",(1052,385),746),
 "east stand back row, N end":("NW",(1076,442),586),
 "NE video board top":("NW",(1025,380),568.6), "NE video board bottom":("NW",(1025,380),635), "NE video board post foot":("NW",(1025,380),664),
 "S video board top":("SE",(981,882),691), "S video board top, W end":("SE",(925,860),721), "S video board bottom, W end":("SE",(925,860),777),
 "S video board post foot":("SE",(935,865),813),
 "stair tower top, NW":("NW",(768,508),676), "stair tower foot, NW":("NW",(768,508),724),
 "fence top":("NW",(402,324),1033), "fence foot":("NW",(402,324),1049),
}
hts={k:H(*v) for k,v in reads.items()}

# Post feet of the boards were found by dropping their p. 9 pixels to the ground (NE, NE, S, S; +-2 m). The plan-pixel
# readings of the boards above are therefore biased by their lean; heights-assumed.json has the corrected heights.
# --- 3. Outlines traced on p. 8 (pixels) ---
T = {
 "field":[(860,501),(973,454),(1090,737),(977,783)],
 "west_deck_and_stand":[(736,547),(838,506),(958,797),(860,839)],
 "west_stand_seating":[(820,513),(838,506),(958,797),(918,814)],
 "hospitality_gable":[(755,600),(807,579),(886,772),(838,793)],
 "stair_tower_nw":[(759,511),(773,503),(779,512),(764,519)], "stair_tower_sw":[(901,844),(916,836),(920,846),(906,853)],
 "nw_corner":[(804,430),(840,439),(840,452),(812,515),(774,501)],
 "north_deck":[(804,430),(952,368),(1027,395),(985,437),(955,424),(946,427),(953,443),(862,481),(840,439)],
 "ne_block":[(1027,395),(1053,385),(1077,443),(985,437)],
 "east_stand":[(985,437),(1077,443),(1195,729),(1168,740),(1112,736)],
 "east_back_row":[(1068,447),(1077,443),(1168,655),(1150,652)],
 "se_corner":[(1112,736),(1168,740),(1139,810),(1099,771)],
 "south_deck_and_stand":[(993,794),(1086,756),(1093,771),(1099,771),(1139,810),(992,871),(1007,841)],
 "south_front_platform":[(993,794),(1086,756),(1093,771),(998,811)],
 "sw_corner":[(938,807),(1007,840),(992,871),(920,846),(915,832)],
 "video_board_ne":[(966,355),(1025,378),(1023,383),(964,361)], "video_board_s":[(924,858),(982,881),(981,885),(923,862)],
 "flat_sheet_behind_s_board":[(923,862),(970,889),(966,890),(955,918),(905,898)],
 "ramp_nw":[(726,455),(782,477),(779,484),(724,461)],
}
FENCE = {
 "outer_north_and_west":[(881,125),(402,323),(417,366)], "river_side":[(881,125),(1108,340),(1360,690),(1417,840)],
 "throop":[(362,389),(455,614)], "throop_south":[(480,342),(757,998)], "entry":[(757,998),(818,975),(914,1019),(923,1042)],
 "west_compounds":[(362,389),(480,342),(576,568),(460,604)],
 "broadcast_compound":[(522,324),(645,273),(728,476),(607,527)], "stadium_power_and_tech":[(645,273),(701,250),(760,395),(738,450)],
}
AREAS11 = {"note":"Compounds and fan area are coloured on p. 11: west = staff, security, signage, power 1, grounds, entertainment; centre = broadcast, stadium power, tech; north = catering, waste, ops, power 2 and 3; fan experience wraps the west, south and east sides."}
TENTS = {"broadcast_tent":[(583,461),(697,416),(723,474),(607,521)], "catering_tent":[(772,258),(808,244),(833,302),(796,319)],
 "staff_tent":[(374,398),(410,381),(426,414),(390,434)], "entertainment_tent":[(472,552),(518,531),(526,551),(482,573)],
 "fan_tent_throop":[(690,800),(707,793),(718,820),(700,829)], "fan_tent_concord":[(1106,931),(1137,918),(1144,935),(1113,949)],
 "fan_tent_river":[(1230,548),(1248,534),(1266,558),(1246,571)]}
KIOSKS=[(721,853),(734,883),(745,913),(754,947),(1306,645),(1326,672),(1339,704),(1351,738),(1366,774),(1310,857),(1261,823),(1165,918),(1193,905)]
# the render is a perspective from above (tall roofs lean out): pull an outline at height h back to the ground position
CAM=(925,598,570.)
def out(poly,h=0):
    k=(CAM[2]-h)/CAM[2]; return [[round(float(t),1) for t in g(CAM[0]+(u-CAM[0])*k,CAM[1]+(v-CAM[1])*k)] for u,v in poly]
def area(p): return round(abs(sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p))))/2)
hof=lambda n:0 if n=="field" or "sheet" in n else 14 if "hosp" in n or "board" in n else 5
stad={k:out(v,hof(k)) for k,v in T.items()}
L=lambda p,i,j:round(math.dist(p[i],p[j]),1)
J={"slug":"premier-flag-stadium","units":"metres; x east, z south of origin","origin_lonlat":ORIGIN,
 "source":"Chicago Plan Commission deck, 1229 W Concord Pl (PD 1438), 2026-12-17, draft of 2026-12-10, pp. 8, 9, 11; OpenStreetMap; 2022 Cook County LiDAR",
 "registration":{"m_per_px":round(scale,4),"rotation_deg_page_to_true_north":round(rot,2),"rms_m":round(rms,2),"max_m":max(res.values()),"residuals_m":res,"transform_abcd":[float(t) for t in(a,b,c,d)]},
 "cameras":{"nw_rms_px":round(en,1),"se_rms_px":round(es,1),"nw":[round(float(t),3) for t in qn],"se":[round(float(t),3) for t in qs]},
 "height_readings_m":hts,"dims_m":{"field":[L(stad["field"],0,3),L(stad["field"],0,1)],"west_deck":[L(stad["west_deck_and_stand"],0,3),L(stad["west_deck_and_stand"],0,1)],"hospitality":[L(stad["hospitality_gable"],0,3),L(stad["hospitality_gable"],0,1)],"video_board_ne_w":L(stad["video_board_ne"],0,1),"video_board_s_w":L(stad["video_board_s"],0,1),"broadcast_tent":[L(out(TENTS["broadcast_tent"]),0,1),L(out(TENTS["broadcast_tent"]),1,2)]},
 "stadium":stad,"video_board_post_feet":[[-16.9,-178.3],[-9.0,-177.4],[-11.2,-31.4],[0.6,-27.6]],"areas_m2":{k:area(v) for k,v in stad.items()},"fences":{k:out(v) for k,v in FENCE.items()},"compounds":AREAS11,"tents":{k:out(v) for k,v in TENTS.items()},"kiosks":out(KIOSKS),
 "field_lines_px_to_m":[[*map(list,[out([p])[0] for p in ln])] for ln in [((867,521),(980,474)),((892,581),(1005,535)),((918,642),(1031,596)),((943,703),(1055,657)),((968,764),(1081,717))]],
 "ground_navd88_m":179.3}
if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)),"heights-assumed.json")): J["heights_assumed_m"]=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"heights-assumed.json")))
json.dump(J,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"plan-measurements.json"),"w"),indent=1)
print(json.dumps({k:J[k] for k in("registration","cameras","height_readings_m","dims_m","areas_m2")}, indent=0)); print([ [L(l,0,1)] for l in J["field_lines_px_to_m"]], [L([J["field_lines_px_to_m"][i][0],J["field_lines_px_to_m"][i+1][0]],0,1) for i in range(4)])
allp=[p for v in stad.values() for p in v]; print("bbox",np.min(allp,0),np.max(allp,0))
