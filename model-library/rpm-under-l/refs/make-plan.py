# Makes ../rpm-under-l-plan.js: the ground of the ten blocks, cut so that no two pieces overlap.
# Run from this folder:  node dump-frames.mjs > frames.json && uv run --offline --with shapely python3 make-plan.py
# Input: positions read by eye off the final report's ten plans (figures 45-79; PDF pages 17-31, each plan rendered at 330 dpi and
# cropped 3261 x 440 px from (204, 600)), in those pixels. Each block is fitted to the kit's piers: the plan's columns are matched one
# to one with RPM_PIERS, so s is interpolated between piers, and z is scaled from the two rows of columns.
import json, math
from shapely.geometry import Polygon, LineString, Point, box, MultiPolygon
from shapely.ops import unary_union
F = json.load(open("frames.json")); ZC = F["zc"]; SEC = F["sections"]; ST = F["streets"]
sec = {q["id"]: q for q in SEC}
TRAIL = 3.048   # 10 ft
B = []
def block(**k): B.append(k)
block(id="lawrence-ainslie", name="Lawrence to Ainslie", x=(190, 3097), base="asphalt", zs=12.5, W=[(190,122),(1621,128),(3095,132)], E=[(200,327),(1900,332),(3095,336)],
  cols=[(203,152,301,-942.5),(617,154,304,-906.4),(1032,156,306,-870.8),(1448,158,308,-834.9),(1861,162,312,-799.3),(2277,168,318,-763.4),(2658,176,325,-730.8),(3039,182,331,-697.8)],
  trail=[(738,112),(888,265),(1500,265),(1560,210),(1684,210),(1753,272),(1852,272),(1927,192),(2063,192),(2134,268),(2250,268),(2347,171),(2548,171),(2618,240),(2698,240),(2766,171),(2885,171),(3008,291),(3099,291)],
  stone=[[(950,110),(1490,110),(1600,232),(1560,265),(1092,265)],[(1875,118),(2385,118),(2347,171),(2548,171),(2700,346),(1780,346),(1852,272),(1927,192)]],
  planters=[[(1604,222),(1680,222),(1734,277),(1656,277)],[(1890,250),(1931,205),(2055,205),(2090,250)],[(2100,211),(2284,211),(2241,250),(2141,250)]],
  dogs=[[(1512,120),(1582,200),(1692,200),(1768,262),(1838,262),(1864,228),(1758,120)]], gates=[(1850,240),(1600,190)], dogbox=[(1729,176,"red"),(1749,184,"red"),(1746,203,"red")],
  trucks=[(1655,310,"blue",-1),(2012,143,"blue",1),(2012,304,"red",-1)],
  benches=[(836,170,45),(875,210,45),(1793,301,0),(2771,145,0),(2876,145,0)],
  shared=[[(192,62),(710,62),(765,122),(192,122)]], alleyW=[(192,62,122),(1505,68,122)], alleyE=[(190,331,381),(3097,338,390)],
  storm=[[(960,154),(1068,181),(1068,154),(1312,154),(1312,167),(1430,167),(1457,181),(1457,288),(960,272)],[(2367,189),(2996,189),(2996,299),(2367,299)]],
  lights=[(833,134),(929,197),(833,293),(975,137),(1118,137),(1118,232),(1118,295),(1258,138),(1258,235),(1258,295),(1405,140),(1405,297),(1734,135),(1734,301),(1901,301),(2071,303),(2074,143),(2228,142),(2228,303),(2398,145),(2398,215),(2558,145),(2558,225),(2398,303),(2733,146),(2911,147),(2733,305),(2911,305)])
block(id="ainslie-argyle", name="Ainslie to Argyle", x=(215, 3050), base="asphalt", W=[(215,28),(3050,36)], E=[(215,326),(3050,333)],
  cols=[(383,103,313,-656),(990,105,316,-619.9),(1592,107,321,-584.1),(2195,108,326,-548.2),(2797,111,329,-512.5)],
  trail=[(213,238),(330,238),(475,84),(865,84),(940,162),(1065,162),(1146,84),(1440,84),(1632,271),(2165,271),(2282,166),(2390,166),(2562,342)],
  stone=[[(1440,20),(2412,20),(2282,166),(2165,271),(1632,271),(1440,84)]],
  planters=[[(1158,30),(1412,30),(1448,66),(1124,66)]],
  rubber=[[(1155,102),(1432,102),(1573,262),(1505,325),(1310,325),(1115,140)]], rubber2=[[(1283,100),(1354,100),(1354,160),(1240,268),(1196,222),(1283,150)],[(1468,155),(1517,207),(1395,330),(1380,330),(1380,240)]], gates=[(1200,225),(1540,228)],
  play=(1345,235), spinners=[(1460,255),(1235,160)],
  trucks=[(490,284,"blue",-1),(705,290,"red",-1),(865,284,"red",-1),(1738,66,"blue",1)],
  benches=[(347,150,-45),(287,165,-45),(362,252,-45),(1163,205,45),(1220,264,45)],
  shared=[[(2535,333),(3054,333),(3054,412),(2595,412)]], alleyE=[(205,330,402),(3054,336,412)], alleyW=[(215,-50,26),(2478,-50,30)],
  storm=[[(428,92),(933,92),(933,252),(428,252)],[(1630,73),(2154,73),(2154,170),(2078,170),(2078,280),(1630,280)]],
  lights=[(251,88),(421,60),(509,40),(671,40),(838,40),(509,128),(671,128),(838,128),(251,283),(583,283),(785,300),(940,284),(1000,204),(1114,40),(1114,314),(1666,44),(1865,44),(2060,44),(1666,218),(1865,218),(2060,218),(1666,318),(1865,318),(2060,318),(2240,46),(2240,260),(2331,120),(2429,46),(2429,260),(2489,210),(2618,47)])
block(id="argyle-winona", name="Argyle to Winona", x=(155, 3040), base="asphalt", W=[(155,92),(3040,95)], E=[(155,353),(3040,361)],
  cols=[(700,155,343,-440.7),(1235,157,346,-404.3),(1771,160,348,-368.2),(2306,162,351,-331.8),(2841,165,354,-295.7)],
  trail=[(990,366),(1145,209),(1290,209),(1377,303),(1623,303),(1737,213),(2167,213),(2272,306),(2688,306),(2787,218),(3042,218)],
  stone=[[(300,85),(1175,85),(900,365),(850,365),(850,265),(700,265),(300,265)],[(2174,85),(3042,85),(3042,370),(2285,370),(2272,306),(2167,213)]],
  planters=[[(2791,99),(3037,99),(3037,132),(2791,132)]],
  stalls=[(1792,2172,95,180,38),(2416,2788,95,184,38)], cars=[(1962,136,"red"),(2036,138,"white"),(2478,140,"black"),(2589,138,"white")],
  benches=[(1445,108,0),(1570,108,0)], shared=[[(152,356),(1005,356),(960,408),(152,408)]], alleyW=[(640,25,90),(3040,28,93)], alleyE=[(152,357,420),(3040,363,430)],
  storm=[[(1148,160),(1199,160),(1199,343),(1148,343)],[(1270,168),(1737,168),(1737,346),(1270,346)]],
  lights=[(947,116),(1078,116),(941,328),(1250,117),(1155,333),(1422,117),(1593,117),(1422,259),(1593,259),(1339,335),(1766,120),(1939,248),(1939,334),(2113,248),(2113,334),(2286,190),(2458,190),(2631,190),(2458,266),(2631,266),(2458,338),(2631,338),(2801,190),(2801,248),(2801,340),(2971,190),(2971,248),(2971,340)])
block(id="winona-foster", name="Winona to Foster", x=(315, 2998), base="stone", W=[(315,-26),(2998,-18)], E=[(315,455),(2998,462)],
  cols=[(393,94,426,-253.2),(1252,97,429,-220.8),(2041,99,431,-191.1),(2830,100,428,-161.3)],
  trail=[(313,178),(530,178),(645,53),(925,53),(1045,178),(3000,182)], yard=[(1018,222),(2448,226),(2448,450),(1018,450)],
  stalls=[(1100,1214,-26,134,57),(1450,1980,-26,134,66)], cars=[(1804,50,"grey")],
  alleyE=[(315,460,590),(2998,468,598)], alleyW=[(315,-150,-30),(2998,-150,-24)],
  storm=[[(569,53),(1120,53),(1120,180),(569,180)],[(450,248),(1209,248),(1209,432),(450,432)],[(2148,28),(2729,28),(2729,204),(2148,204)]],
  lights=[(500,108),(770,112),(960,0),(966,250),(510,250),(1424,6),(2008,8),(2290,8),(2530,8),(2584,250),(2880,240),(700,400)])
block(id="foster-berwyn", name="Foster to Berwyn", x=(177, 3063), base="stone", W=[(177,80),(3063,86)], E=[(177,367),(3063,373)],
  cols=[(330,147,355,-123.1),(899,149,358,-87.7),(1468,152,361,-52),(2037,152,361,-16.5),(2521,154,364,13.5),(3049,157,365,46.6)],
  trail=[(175,203),(950,203),(1065,314),(1305,314),(1415,206),(1535,206),(1647,314),(2140,314),(2225,388)],
  stalls=[(1590,2012,82,175,42.5)], cars=[(1709,130,"white"),(1834,132,"yellow")],
  shared=[[(2173,374),(3063,374),(3063,440),(2233,440)]], alleyW=[(1050,5,78),(3053,8,82)], alleyE=[(177,372,438),(3063,378,442)],
  storm=[[(385,162),(849,162),(849,318),(385,318)],[(1323,139),(1429,139),(1429,318),(1323,318)],[(1522,129),(2007,129),(2007,321),(1522,321)]],
  lights=[(271,141),(459,141),(646,141),(832,141),(459,249),(646,249),(832,249),(271,352),(459,352),(646,352),(832,352),(1292,100),(1575,100),(1081,274),(1289,250),(1081,352),(1289,352),(1590,350),(1806,273),(1806,350),(2023,103),(2279,103)])
block(id="berwyn-balmoral", name="Berwyn to Balmoral", x=(180, 3093), base="asphalt", W=[(180,22),(3093,31)], E=[(180,313),(3093,318)],
  cols=[(428,90,298,84.8),(914,94,300,114.8),(1497,93,302,150.7),(1983,98,303,180.8),(2518,99,306,213.8),(3005,101,307,243.8)],
  trail=[(975,325),(1055,247),(1630,247),(1722,148),(1930,148),(2035,250),(2465,249),(2615,105),(2865,105),(3000,248),(3095,248)],
  stone=[[(1420,12),(2520,18),(2365,172),(1970,172),(2035,250),(2465,249),(2615,105),(2865,105),(3000,248),(3095,248),(3095,330),(960,330),(1055,247),(1208,222)]],
  planters=[[(918,24),(1402,24),(1356,72),(966,72)],[(1741,163),(1926,163),(1978,234),(1684,234)]],
  tents=[(1455,197,"red"),(1733,96,"red"),(2090,147,"green"),(2272,146,"slate")],
  wood=[(1305,200),(1395,197),(1525,195),(1590,182),(1455,110),(1600,110),(2025,150),(2205,150),(2640,222),(1710,262)],
  benches=[(2650,68,0),(2845,68,0)], shared=[[(180,314),(1005,314),(965,372),(180,372)]], alleyE=[(180,317,386),(3093,322,394)],
  storm=[[(903,146),(963,103),(1465,103),(1465,140),(1602,140),(1602,265),(903,265)],[(2081,142),(2974,142),(2974,258),(2081,258)]],
  lights=[(685,57),(902,57),(1118,90),(1330,90),(1215,197),(1120,281),(1355,281),(1616,40),(1616,281),(1816,40),(2084,40),(2363,40),(1816,280),(2084,205),(2363,205),(2084,310),(2363,310),(2647,40),(2843,40),(2647,148),(2843,148),(2647,263),(2843,263)])
block(id="balmoral-catalpa", name="Balmoral to Catalpa", x=(172, 3105), base="asphalt", W=[(172,65),(3105,66)], E=[(172,350),(3105,357)],
  cols=[(296,130,337,280),(882,131,339,316.3),(1371,135,342,346.3),(1910,136,338,379.5),(2497,138,341,415.6),(2985,143,350,445.8)],
  trail=[(170,293),(245,293),(415,107),(775,107),(957,296),(1290,296),(1382,211),(1558,211),(1650,296),(1915,296),(2065,144),(2430,144),(2567,294),(3107,294)],
  stone=[[(170,55),(765,55),(790,107),(415,107),(245,293),(170,293)],[(1262,366),(1290,296),(1382,211),(1558,211),(1650,296),(1915,296),(2065,144),(2430,144),(2567,294),(2645,294),(2880,54),(3107,54),(3107,370)]],
  planters=[[(174,188),(318,188),(226,280),(174,280)],[(1385,225),(1548,225),(1600,279),(1330,279)],[(1598,221),(1965,221),(1914,284),(1650,284)],[(2850,222),(3102,222),(3102,284),(2790,284)]],
  rubber=[[(1656,88),(1803,88),(1933,219),(1602,219),(1562,185)]], rubber2=[[(1720,80),(1800,80),(1840,125),(1735,225),(1606,225),(1590,212)]],
  fit=[(1664,125,"stretch",45),(1724,137,"row",0),(1818,163,"wheel",45),(1692,182,"row",45),(1778,190,"pullup",20),(1645,180,"stretch",-30)],
  benches=[(313,269,-45)], alleyE=[(172,355,426),(3105,362,430)],
  storm=[[(357,165),(839,165),(839,202),(935,202),(935,165),(1310,165),(1310,325),(357,325)],[(1960,202),(2800,202),(2800,325),(1960,325)]],
  lights=[(418,80),(736,80),(519,145),(685,145),(418,291),(738,291),(985,106),(1246,106),(1018,256),(1246,256),(1018,337),(1246,337),(1490,106),(1468,309),(1851,107),(2140,107),(2436,107),(2756,107),(2959,107),(2140,185),(2387,185),(2756,248),(1851,336),(2140,336),(2436,336),(2756,336),(2959,336),(1681,335)])
block(id="catalpa-bryn-mawr", name="Catalpa to Bryn Mawr", x=(172, 3110), base="asphalt", W=[(172,56),(3110,58)], E=[(172,346),(3110,355)],
  cols=[(267,128,335,480.9),(805,129,336,514),(1295,131,341,544.3),(1832,131,341,577.6),(2323,133,343,607.8),(2861,134,344,641.1)],
  trail=[(170,284),(1090,284),(1200,181),(1768,181),(1888,284),(2262,284),(2450,107),(2555,107),(2808,366)],
  stone=[[(170,284),(1090,284),(1125,270),(1030,360),(170,360)],[(1147,45),(2340,45),(2186,205),(1768,181),(1200,181),(1020,175)],[(2235,364),(2262,284),(2450,107),(2505,45),(3112,45),(3112,364)]],
  planters=[[(174,172),(237,172),(330,270),(174,270)],[(1022,172),(1180,172),(1085,270),(922,270)]],
  dogs=[[(1218,199),(1755,199),(1862,288),(1782,349),(1200,345),(1118,282)]], gates=[(1200,212),(1165,300),(1790,215),(1820,320)], dogbox=[(1582,320,"red"),(1680,297,"blue"),(1420,240,"grey")],
  trucks=[(505,120,"blue",1)], benches=[(290,205,45),(972,203,-45)], shared=[[(2766,356),(3110,356),(3110,428),(2838,428)]], alleyE=[(172,351,422),(3110,359,430)],
  storm=[[(302,142),(757,142),(757,195),(846,195),(846,142),(922,142),(922,305),(302,305)],[(1896,170),(2370,170),(2370,150),(2565,150),(2565,311),(1896,311)]],
  lights=[(358,117),(617,117),(877,117),(358,241),(617,241),(877,241),(358,332),(617,332),(877,332),(1154,117),(1421,117),(1421,332),(1689,116),(1956,116),(2224,116),(1689,332),(1956,246),(2224,246),(1956,320),(2224,320),(2333,170),(2391,228),(2502,72),(2502,143),(2494,333),(2631,177),(2631,246),(2706,116),(2706,330)])
block(id="bryn-mawr-hollywood", name="Bryn Mawr to Hollywood", x=(172, 3101), base="asphalt", W=[(172,47),(3101,49)], E=[(172,339),(3101,340)],
  cols=[(189,118,329,679),(771,118,329,715.3),(1352,118,329,751.6),(1891,123,331,785.2),(2430,123,331,818.8),(3016,122,331,855.4)],
  trail=[(795,366),(850,314),(1303,314),(1537,85),(1758,85),(1952,273),(2280,273),(2374,366)],
  stone=[[(1288,350),(1303,314),(1580,40),(3103,40),(3103,350)]], box=[(3116,3148,122,298)],
  shared=[[(172,340),(860,340),(800,410),(172,410)],[(2316,341),(3101,341),(3101,413),(2378,413)]], alleyE=[(172,343,411),(3101,344,413)], alleyW=[(900,-22,44),(3040,-20,46)],
  storm=[[(1398,99),(1828,99),(1828,287),(1654,287),(1654,188),(1580,188),(1580,285),(1398,285)],[(1937,91),(2172,91),(2172,108),(2396,108),(2396,292),(1937,285)]],
  lights=[(837,77),(1156,77),(912,273),(1156,273),(1475,208),(1462,320),(1500,70),(1656,117),(1656,300),(1836,78),(1823,150),(1852,300),(2154,78),(2154,332),(2042,227),(2254,227),(2387,62),(2471,333)])
block(id="hollywood-ardmore", name="Hollywood to Ardmore", x=(165, 3080), base="stone", W=[(165,32),(3080,34)], E=[(165,320),(3080,324)],
  cols=[(290,98,310,887.4),(874,98,297,923.2),(1409,97,283,956.4),(1993,105,266,992.4),(2576,104,264,1028.3)],
  trail=[(163,158),(830,158),(945,273),(1340,273),(1460,150),(1955,150),(2083,274),(2497,274),(2595,179),(3140,179)],
  box=[(208,236,182,282)], tents=[(470,108,"green"),(525,108,"red"),(2212,115,"green"),(2166,130,"slate"),(742,205,"red"),(2278,203,"red")],
  wood=[(420,105),(430,215),(530,208),(665,215),(530,230),(2201,215)], alleyE=[(165,325,396),(3080,328,400)], alleyW=[(1040,-40,28),(2210,-38,30)],
  storm=[[(769,145),(910,145),(910,128),(1099,128),(1099,81),(1360,81),(1360,260),(769,260)],[(2475,104),(3023,104),(3023,273),(2475,273)]],
  lights=[(413,72),(729,72),(1045,72),(1363,72),(193,267),(413,267),(729,267),(885,267),(1046,225),(1234,225),(1148,312),(1363,308),(1473,190),(1678,71),(1994,71),(2311,71),(2627,71),(2943,71),(1678,190),(1856,190),(2107,233),(2311,233),(2627,217),(2943,217),(1678,305),(1994,305),(2311,305),(2505,305),(2627,305),(2943,305)])

HALF = dict(Ainslie=5.6, Winona=5.6, Foster=7.6, Balmoral=5.3, Catalpa=5.3, Hollywood=7.2, Ardmore=5.0)   # half the roadway, off the plans
Z = 14.0
def section_at(s):
    for q in SEC:
        if q["from"] <= s <= q["to"]: return q
    return SEC[0] if s < SEC[0]["from"] else SEC[-1]
def fit(b):
    c = b["cols"]
    def f(p):
        x, y = p[0], p[1]
        i = 0
        while i < len(c) - 2 and x > c[i+1][0]: i += 1
        a, d = c[i], c[i+1]; t = (x - a[0]) / (d[0] - a[0]); s = a[3] + t * (d[3] - a[3]); u = min(1.0, max(0.0, t))
        ya, yb = a[1] + u * (d[1] - a[1]), a[2] + u * (d[2] - a[2])
        return (s, (y - (ya + yb) / 2) * 2 * section_at(s)["zc"] / (yb - ya))
    return f
def fillet(pts, r=5.5):
    out = [pts[0]]
    for a, b, c in zip(pts, pts[1:], pts[2:]):
        u = (a[0]-b[0], a[1]-b[1]); v = (c[0]-b[0], c[1]-b[1]); lu, lv = math.hypot(*u), math.hypot(*v); u = (u[0]/lu, u[1]/lu); v = (v[0]/lv, v[1]/lv)
        ang = math.acos(max(-1, min(1, u[0]*v[0]+u[1]*v[1]))); t = min(r / math.tan(ang/2), lu*0.48, lv*0.48)
        p, q = (b[0]+u[0]*t, b[1]+u[1]*t), (b[0]+v[0]*t, b[1]+v[1]*t); n = 7
        for i in range(n+1):
            k = i/n; out.append(((1-k)**2*p[0]+2*k*(1-k)*b[0]+k*k*q[0], (1-k)**2*p[1]+2*k*(1-k)*b[1]+k*k*q[1]))
    return out + [pts[-1]]
def strip(rows):   # [(x, y0, y1), ...] -> a quad
    return [(x, y0) for x, y0, _ in rows] + [(x, y1) for x, _, y1 in reversed(rows)]

# ---- what the stations draw, in their kit metres
def k2s(id, pts): q = sec[id]; return Polygon([(q["s0"] + x * q["n"], z) for x, z in pts]).buffer(0)
def arc(x, z, a0, a1, R=2.2): return [(x + math.cos(a0 + (a1-a0)*i/6)*R, z + math.sin(a0 + (a1-a0)*i/6)*R) for i in range(7)]
def r4(x0, x1, z0, z1): return [(x0,z0),(x1,z0),(x1,z1),(x0,z1)]
pi = math.pi
EXC = [k2s("lawrence", p) for p in (r4(-60,-26.5,-Z-1,Z+1), r4(-27,-19.4,-12,12), r4(-20.8,12.8,-8.9,8.7), r4(12.8,26.2,-1.5,1.5))]
EXC += [k2s("argyle", p) for p in (r4(-24.5,-2.1,-15,15), [(-2.1,-11),(2.8,-11),(2.8,-9.3),(7,-9.3),(18,-6.9),(27.2,-5),(34.2,-2),(40.5,-2),(40.5,7.15),(-2.1,7.15)],
  [(-24.4,-7),(-28,-7),(-28,-5.7),(-33.6,-5.65),(-47.6,-2.15),(-53.6,-2.15),(-53.6,2.15),(-47.6,2.15),(-33.6,6.5),(-24.4,6.55)])]
EXC += [k2s("berwyn", p) for p in ([(31.2,4.3),(31.2,3.4),(29.9,-1.2),(27.6,-1.2),(25.6,-10),(17.2,-10),(17.2,-11.1),(2.7,-11.1),(2.7,-5.4),(0.6,-4.3),(-2.2,-2.6),(-5.6,-1.6),(-11.9,-1.5),(-11.9,0.95),(-20.4,0.95),(-20.4,6.9),(28.4,6.9),(28.4,4.3)],
  [(52.9,-11.1),(60.6,-11.1),(60.6,-10.2),(57.6,-10.2),(57.6,-8.8),(66.5,-4.6),(70.3,-4.6),(74.2,-0.95),(81.7,-0.95),(81.7,6.9),(52.2,6.9),(52.9,-1.4),(54,-1.4),(54,-10.2),(52.9,-10.2)],
  [(25.4,-11.3)]+arc(35.4,-9.1,-pi/2,0)+arc(35.4,5.0,0,pi/2)+[(28.2,7.2),(28.2,4.2),(25.5,-10)], [(54.1,-11.3),(54.1,-1.3),(53,-1.3),(52.3,7.2)]+arc(48,5.0,pi/2,pi)+arc(48,-9.1,pi,1.5*pi), r4(37.3,46.1,-14.5,14.5))]
BM = json.load(open("bryn-mawr-extent.json"))      # the station's outlines and street pieces, in its kit metres
EXC += [k2s("bryn-mawr", p) for p in BM]
EXC = unary_union(EXC)

blocks = []; lay = {}   # surface -> geometry, disjoint
def put(k, g):
    g = g.difference(EXC)
    for v in lay.values(): g = g.difference(v)
    g = g.buffer(-0.004).buffer(0.004) if not g.is_empty else g
    lay[k] = unary_union([lay[k], g]) if k in lay else g
P = {}
prep = []
for b in B:
    f = fit(b); poly = lambda q, f=f: Polygon([f(p) for p in q]).buffer(0)
    x0, x1 = b["x"]; at = lambda e, x: next((a[1]+(c[1]-a[1])*(x-a[0])/(c[0]-a[0]) for a, c in zip(e, e[1:]) if x <= c[0]), e[-1][1])
    site = Polygon([f((x, at(b["W"], x))) for x in [x0+(x1-x0)*i/8 for i in range(9)]] + [f((x, at(b["E"], x))) for x in [x1-(x1-x0)*i/8 for i in range(9)]])
    # square the block's ends
    trail = LineString(fillet([f(p) for p in b["trail"]])).buffer(TRAIL/2, cap_style="flat", join_style="round", quad_segs=4)
    prep.append(dict(b=b, f=f, poly=poly, site=site, trail=trail, s0=f((x0, 200))[0], s1=f((x1, 200))[0]))
# trail first, then planters, rubber, the rest
for q in prep: 
    ends = box(q["s0"]-0.01, -Z, q["s1"]+0.01, Z)
    q["shared"] = unary_union([q["poly"](p) for p in q["b"].get("shared", [])]) if q["b"].get("shared") else Polygon()
    q["t"] = q["trail"].intersection(q["site"]); put("trail", q["t"])
for q in prep:
    b, f, poly = q["b"], q["f"], q["poly"]; o = dict(id=b["id"], name=b["name"], s=[q["s0"], q["s1"]])
    keep = q["site"].difference(EXC); near = q["trail"].buffer(0.03)
    pl = []
    for p in b.get("planters", []):
        g = poly(p).intersection(keep).difference(near).buffer(-0.02).buffer(0.02)
        for part in (g.geoms if isinstance(g, MultiPolygon) else [g]):
            if part.area > 3: pl.append(part)
    for g in pl:
        put("curb", g.difference(g.buffer(-0.152, join_style="mitre"))); put("soil", g.buffer(-0.152, join_style="mitre"))
    o["planters"] = pl
    r = [poly(p).intersection(keep).difference(near) for p in b.get("rubber", [])]
    o["fences"] = []
    if r:
        rr = unary_union(r).buffer(0); r2 = unary_union([poly(p) for p in b["rubber2"]]).intersection(rr)
        put("rubber2", r2); put("rubber", rr); o["rubber"] = rr.area
        if "play" in b: o["fences"].append(("ornamental", rr.buffer(-0.12, join_style="mitre")))
    for p in b.get("dogs", []):
        g = poly(p).intersection(keep).difference(near); g = max(g.geoms, key=lambda h: h.area) if isinstance(g, MultiPolygon) else g
        o["dog"] = g.area; o["fences"].append(("ornamental", g.buffer(-0.12, join_style="mitre"))); put("dogpark", g)
    if "yard" in b: g = poly(b["yard"]).intersection(keep).difference(near); o["fences"].append(("screen", g.buffer(-0.12, join_style="mitre"))); put("yard", g)
    st = []
    for a0, a1, y0, y1, pitch in b.get("stalls", []):
        g = poly([(a0, y0), (a1, y0), (a1, y1), (a0, y1)]).intersection(keep.buffer(0.3)); put("stall", g)
        n = round((a1 - a0) / pitch); st.append([[f((a0 + (a1-a0)*i/n, y0+6)), f((a0 + (a1-a0)*i/n, y1-4))] for i in range(n+1)])
    o["stalls"] = st
    for p in b.get("stone", []): put("stone", poly(p).intersection(q["site"]))
    put(b["base"], q["site"])
    put("shared", q["shared"].difference(q["site"]).intersection(box(q["s0"], -Z, q["s1"], Z)))
    for a in ("alleyW", "alleyE"):
        if a in b: put("alley", poly(strip(b[a])).union(box(0,0,0,0)).intersection(box(q["s0"], -Z, q["s1"], Z)))
    # the hairline between the site's edge and the alley belongs to the alley
    for a in ("alleyW", "alleyE"):
        if a in b:
            g = poly(strip(b[a])); sb = g.bounds; side = -1 if a == "alleyW" else 1
            put("alley", box(max(sb[0], q["s0"]), min(side*7, side*10.5), min(sb[2], q["s1"]), max(side*7, side*10.5)).difference(q["site"]).intersection(g.buffer(0.8)))
    # a 6 in curb along each alley, open at the trail, the shared alley and the stalls
    edge = []
    for a, e in (("alleyW", "W"), ("alleyE", "E")):
        if a not in b: continue
        xa, xb = max(x0, b[a][0][0]), min(x1, b[a][-1][0]); at = lambda e, x: next((m[1]+(c[1]-m[1])*(x-m[0])/(c[0]-m[0]) for m, c in zip(e, e[1:]) if x <= c[0]), e[-1][1])
        ln = LineString([f((xa+(xb-xa)*i/12, at(b[e], xa+(xb-xa)*i/12))) for i in range(13)]).buffer(0.09, cap_style="flat")
        cut = [EXC.buffer(0.25), q["trail"].buffer(0.4), q["shared"].buffer(0.6)] + [poly([(a0, y0-10), (a1, y0-10), (a1, y1), (a0, y1)]) for a0, a1, y0, y1, _ in b.get("stalls", [])]
        cut += [Point(c[3], side*section_at(c[3])["zc"]).buffer(1.35, quad_segs=2) for c in b["cols"] for side in (-1, 1)]
        g = ln.difference(unary_union(cut)); edge += [h for h in (g.geoms if hasattr(g, "geoms") else [g]) if h.area > 0.15]
    o["edges"] = edge
    ok = lambda p, m=0.45: not EXC.buffer(m).contains(Point(p)) and all(math.hypot(p[0]-c[3], abs(p[1]) - section_at(c[3])["zc"]) > 1.35 for c in b["cols"])
    def off(p):     # a pole never stands in the trail
        d = q["trail"].distance(Point(p))
        if d > 0.25: return p
        l = q["trail"].buffer(0.35).exterior; h = l.interpolate(l.project(Point(p))); return (h.x, h.y)
    o["lights"] = [g for g in (off(f(p)) for p in b.get("lights", [])) if ok(g)]
    def heading(p, d): r = math.radians(d); a, c = f(p), f((p[0]+20*math.cos(r), p[1]+20*math.sin(r))); return math.atan2(c[1]-a[1], c[0]-a[0])
    o["benches"] = [(*off(f(p)), heading(p, p[2])) for p in b.get("benches", [])]
    for k in ("gates",): o[k] = [f(p) for p in b.get(k, [])]
    for k in ("trucks", "tents", "cars", "dogbox"): o[k] = [(*f(p), *p[2:]) for p in b.get(k, [])]
    o["fit"] = [(*f(p), p[2], heading(p, p[3])) for p in b.get("fit", [])]
    for k in ("wood", "spinners"): o[k] = [f(p) for p in b.get(k, [])]
    if "play" in b: o["play"] = f(b["play"])
    o["boxes"] = [[*f((a0, y0)), *f((a1, y1))] for a0, a1, y0, y1 in b.get("box", [])]
    o["storm"] = [poly(p) for p in b.get("storm", [])]
    o["trailMid"] = [f(p) for p in b["trail"]]
    blocks.append(o)
# ---- the cross streets: sidewalks from each block's end to the curb, roadways, crosswalks
names = ["Lawrence","Ainslie","Argyle","Winona","Foster","Berwyn","Balmoral","Catalpa","Bryn Mawr","Hollywood","Ardmore"]
cw = {"Ainslie": (1, (50, 267)), "Winona": (3, (90, 188)), "Foster": (4, (60, 198)), "Balmoral": (6, (45, 295)), "Catalpa": (7, (40, 275))}
curbs = []
for i, nm in enumerate(names):
    c = ST[nm]; lo = prep[i-1]["s1"] if i else None; hi = prep[i]["s0"] if i < 10 else None
    if nm in HALF:
        h = HALF[nm]
        if nm in cw: z = prep[cw[nm][0]]["f"](cw[nm][1])[1]
        elif nm == "Hollywood": z = prep[9]["f"]((165, 158))[1]
        else: z = prep[9]["f"]((3080, 179))[1]
        bars = [box(c-h+0.45+j*0.915, z-1.2, c-h+0.45+j*0.915+0.46, z+1.2) for j in range(int((2*h-0.6)/0.915))]
        put("paint", unary_union(bars)); put("road", box(c-h, -Z, c+h, Z))
        hi2 = hi if hi is not None else c + h
        for a, d, sd in ((lo, c-h, 1), (c+h, hi2, -1)):
            if d - a < 0.5: continue
            e = d if sd == 1 else a
            g = box(min(e, e-sd*0.16), -Z, max(e, e-sd*0.16), Z).difference(box(e-1, z-1.6, e+1, z+1.6)); put("kerb", g); put("tactile", box(min(e-sd*0.75,e-sd*0.14), z-1.5, max(e-sd*0.75,e-sd*0.14), z+1.5)); put("walk", box(a, -Z, d, Z))
    else:
        if lo is not None: put("walk", box(lo, -Z, c, Z))
        if hi is not None: put("walk", box(c, -Z, hi, Z))

# ---- out: per section, kit metres
def bend(i):   # half the turn at the seam between sections i and i+1
    return (SEC[i]["bearing"] - SEC[i+1]["bearing"]) / 2
out = {q["id"]: dict(surf={}, skirt=[]) for q in SEC}
def loc(i, s, z):
    q = SEC[i]; x = (s - q["s0"]) / q["n"]
    if i < len(SEC)-1 and abs(s - q["to"]) < 0.002: x += z * math.sin(bend(i)) / math.cos(bend(i))
    if i > 0 and abs(s - q["from"]) < 0.002: x += z * math.sin(-bend(i-1)) / math.cos(bend(i-1))
    return [round(x, 3), round(z, 3)]
# Near a station the ground ramps (5% at most, over RAMP metres) to that station's own sidewalk, so its pieces are cut along the ramp's ends.
# The bands, in kit x, are where rpm-under-l.js holds the station's level; keep the two lists the same.
RAMP = 2.8
BANDS = {"lawrence": [(-60, -19.4)], "argyle": [(-24.5, -2.1)], "berwyn": [(25.4, 54.1)], "bryn-mawr": [(-34, -2.5), (169.3, 193)]}
def pieces(i, g):
    q = SEC[i]; bands = BANDS.get(q["id"]); 
    if not bands: return [g]
    X = lambda x: q["s0"] + x * q["n"]; out, rest = [], g
    zs = [-99, -12.4, -11.6, 8.0, 8.9, 99] if q["id"] == "bryn-mawr" else [-99, 99]
    for a, b in bands:
        for u, v in ((a-RAMP, a), (a, b), (b, b+RAMP)):
            for z0, z1 in zip(zs, zs[1:]):
                out.append(g.intersection(box(X(u), z0, X(v), z1)))
        rest = rest.difference(box(X(a-RAMP), -99, X(b+RAMP), 99))
    return [rest] + out
def polys(g): return [p for p in (g.geoms if hasattr(g, "geoms") else [g]) if p.geom_type == "Polygon" and p.area > 0.02]
def slab(i): q = SEC[i]; return box(q["from"] if i else -1e4, -99, q["to"] if i < len(SEC)-1 else 1e4, 99)
def ring(i, r): return [loc(i, *p[:2]) for p in list(r.coords)[:-1]]
for i, q in enumerate(SEC):
    o = out[q["id"]]
    for k, g in lay.items():
        for p in [p for c in pieces(i, g.intersection(slab(i))) for p in polys(c)]:
            p = p.simplify(0.006); o["surf"].setdefault(k, []).append([ring(i, p.exterior)] + [ring(i, h) for h in p.interiors])
RAISED = unary_union([lay[k].buffer(0.006, join_style="mitre") for k in ("trail","curb","soil","rubber","rubber2","dogpark","yard","stone","asphalt","stall","walk","kerb","tactile") if k in lay]).simplify(0.006)
for i, q in enumerate(SEC):
    for l in [l for g in pieces(i, RAISED.boundary.intersection(slab(i))) for l in (g.geoms if hasattr(g, "geoms") else [g])]:
        if l.geom_type != "LineString": continue
        if l.length > 0.05: out[q["id"]]["skirt"].append([loc(i, *p[:2]) for p in l.coords])
def idx(s): return next((i for i, q in enumerate(SEC) if q["from"] <= s < q["to"]), 0 if s < SEC[0]["from"] else len(SEC)-1)
KEYS = ("lights","benches","gates","trucks","tents","cars","dogbox","fit","wood","spinners")
for b in blocks:
    for k in KEYS:
        for p in b[k]: i = idx(p[0]); out[SEC[i]["id"]].setdefault(k, []).append(loc(i, p[0], p[1]) + [round(v, 3) if isinstance(v, float) else v for v in p[2:]])
    for x0, z0, x1, z1 in b["boxes"]: i = idx((x0+x1)/2); out[SEC[i]["id"]].setdefault("boxes", []).append(loc(i, x0, z0) + loc(i, x1, z1))
    if "play" in b: i = idx(b["play"][0]); out[SEC[i]["id"]]["play"] = loc(i, *b["play"])
    for n, st in enumerate(b["stalls"]):
        for l in st: i = idx(l[0][0]); out[SEC[i]["id"]].setdefault("lines", []).append([loc(i, *l[0]), loc(i, *l[1])])
    for i, q in enumerate(SEC):
        for h in b["edges"]:
            for p in polys(h.intersection(slab(i))): out[q["id"]].setdefault("edges", []).append(ring(i, p.simplify(0.01).exterior))
        for g in b["storm"]:
            for p in polys(g.intersection(slab(i))): out[q["id"]].setdefault("storm", []).append(ring(i, p.exterior))
        for g in b["planters"]:
            for p in polys(g.buffer(-0.2).intersection(slab(i))): out[q["id"]].setdefault("beds", []).append(ring(i, p.simplify(0.02).exterior))
        for kind, g in b["fences"]:
            l = LineString(polys(g)[0].simplify(0.05).exterior.coords).intersection(slab(i))
            from shapely.ops import linemerge
            l = linemerge(l) if l.geom_type == "MultiLineString" else l
            for m in (l.geoms if hasattr(l, "geoms") else [l]):
                if m.length > 0.3: out[q["id"]].setdefault("fences", []).append([kind, [loc(i, *p[:2]) for p in m.coords]])
summary = [dict(id=b["id"], name=b["name"], s=[round(v, 1) for v in b["s"]], dogpark_ft2=round(b.get("dog", 0)*10.7639), rubber_ft2=round(b.get("rubber", 0)*10.7639), planters_m2=round(sum(p.area for p in b["planters"])), stalls=sum(len(s)-1 for s in b["stalls"]), lights=len(b["lights"]), benches=len(b["benches"]),
   trail=[[round(v, 1) for v in p] for p in b["trailMid"]]) for b in blocks]
open("../rpm-under-l-plan.js", "w").write("// Made by refs/make-plan.py from CTA's final report (November 2025); don't edit by hand. Kit metres, per section of rpm-kit.js.\n// surf: surface -> polygons [outline, ...holes], none overlapping; skirt: the raised ground's edges; the rest: where things stand.\nexport const PLAN = " + json.dumps(out, separators=(",", ":")) + ";\nexport const BLOCKS = " + json.dumps(summary, separators=(",", ":")) + ";\n")
for b in summary: print({k: v for k, v in b.items() if k != "trail"})
lv = list(lay.items())
print("overlaps", [(a, c, round(g.intersection(h).area, 2)) for n, (a, g) in enumerate(lv) for c, h in lv[n+1:] if g.intersection(h).area > 0.05]); print("with stations", round(unary_union(list(lay.values())).intersection(EXC).area, 3))
