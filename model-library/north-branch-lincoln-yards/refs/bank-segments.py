"""Bank segments between Cortland St and North Ave: joins the hand-set breaks and types below to bank-profiles.json's heights.
Writes bank-segments.json and bank-segments.png. i = row in bank-profiles.json (5 m apart, north to south)."""
import json,os
import numpy as np
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
H=os.path.dirname(os.path.abspath(__file__)); B=json.load(open(H+'/bank-profiles.json')); w0=B['water_m']
W=[('W1',7,36,'steel sheet pile','high','2017-05-27_18-45-33, 2017-06-01_14-01-51, 2017-06-01_14-05-45; ortho 2025 shows a barge moored at the north end'),
('W2',37,42,'old railroad approach: stub trestle on piles into the river, two round steel-cell dolphins at its tip, trees round it','high','2017-06-01_14-03-55, 14-04-21, 14-05-45; still there in ortho 2025'),
('W3',43,57,'low steel sheet pile, grass then scrub sloping up behind','high for the wall in 2017, medium for today','2017-06-01_14-03-55, 14-05-45; ortho 2025 overgrown'),
('W4',58,66,'low wall hidden by trees','medium','2017-06-01_14-03-55; OSM quay 1317788112; ortho 2025'),
('W5',67,79,'tall steel sheet pile, plain, row of bare fence posts behind','high','2023-08-29_19-52-17 (matched by its GPS point); LiDAR step 2.8-3.6 m'),
('W6',80,96,'low broken edge and scrub slope round the tip of the bend','medium','2017-06-01_14-06-10, 14-04-21; ortho 2025; OSM calls it quay'),
('W7',97,146,'steel sheet pile with a light cap, scrub strip 3-4 m wide, second line of rusty wall or tie-back behind it','high for a wall, medium for the material','Nearmap north, west and south 2026-03-09; ortho 2025; 2017-06-01_14-03-55 (far)'),
('W8',147,161,'graded grass slope, no wall; shrubs at its north end, a few stones at the water','high','2023-08-29_19-46-55, 19-47-00; Nearmap north 2026-03-09'),
('W9',162,166,'new steel sheet pile with a pale concrete cap, low','high','2023-08-29_19-46-55, 19-47-00; ortho 2025'),
('W10',167,170,'planted slope with a pale riprap toe, below the riverwalk railing','high','2023-08-29_19-46-19; Nearmap north 2026-03-09'),
('W11',171,173,'new steel sheet pile under the riverwalk overlook, concrete cap, black railing, ring at mid-height','high','2023-08-29_19-46-08, 19-46-19'),
('W12',174,182,'ruined dock: broken concrete blocks, rubble, trees','high','2023-08-29_19-46-08; ortho 2025'),
('W13',183,201,'two tiers behind Home Depot: low sheet pile, then a weathered concrete wall set back about 2 m, black fence and a walk with round planters on top','high','2023-08-29_19-45-15; ortho 2025'),
('W14',202,223,'low dock wall, trees on the strip behind','medium','2023-08-29_19-45-15 (left edge); OSM quay 1317788063; ortho 2025'),
('W15',224,226,'North Ave bridge abutment','medium','OSM; no close photo')]
E=[('E1',8,22,'tall steel sheet pile, two weathered timber rub rails, leaning black iron fence on top','high for 2020, medium for today (Foundry Park and bridge work)','2020-08-23_12-13-33, 2017-05-27_18-45-33; ortho 2025'),
('E2',23,38,'low sheet pile round the swing bridge\'s rest pier, low ground inside; the turned-aside steel span lies along the bank','high','2017-06-01_14-03-55, 14-04-21, 14-05-45; still there in ortho 2025'),
('E3',39,82,'natural wooded slope','high','2017-06-01_14-05-53, 14-06-10; ortho 2025'),
('E4',83,136,'red-brown steel sheet pile with a tan cap beam and rub rails (former scrap yard); concrete yard behind','high','2020-08-23_12-06-21, 12-28-55; Nearmap east 2026-03-09, empty barge moored at its south end'),
('E5',137,143,'low shelf and notch, wall set back, trees','medium','2020-08-23_12-06-21, 12-28-55 (right edge); Nearmap east; LiDAR'),
('E6',144,160,'wooded bank over an old dock line','medium','2020-08-23_12-31-21; Nearmap north and vertical; OSM retaining wall'),
('E7',161,176,'wooded slope','medium','2020-08-23_12-31-21; Nearmap vertical 2026-10-03; OSM quay line under the trees'),
('E8',177,190,'bare low dock edge at a cleared yard; barge moored in March 2026','high for the edge, low for its material','ortho 2025; Nearmap north 2026-03-09'),
('E9',191,227,'low dock line under a continuous belt of trees','medium','2020-08-23_12-31-21 (far); ortho 2025; OSM quay 1317788115'),
('E10',228,231,'North Ave bridge abutment','medium','OSM; no close photo')]
out={'water_NAVD88_m':w0,'heights':'metres above water; edge = median ground 3 m in from OSM\'s edge, back = 10 m in; low/high are the 10th and 90th percentiles at the edge','rows':[]}
f,ax=plt.subplots(figsize=(13,11)); col={'steel':'#8c3b1f','wood':'#3f7d3a','slope':'#9bbf4a','other':'#777777'}
for bank,S in(('west_south',W),('east_north',E)):
    R=B[bank]
    for n,a,b,t,c,p in S:
        q=[R[i] for i in range(a,min(b,len(R)-1)+1)]; e=sorted(r['h3'] for r in q)
        length=round(sum(((u['x']-v['x'])**2+(u['z']-v['z'])**2)**.5 for u,v in zip(q,q[1:]))+5)
        r=dict(id=n,bank=bank,i=[a,b],start=[q[0]['lon'],q[0]['lat']],end=[q[-1]['lon'],q[-1]['lat']],start_xz=[q[0]['x'],q[0]['z']],end_xz=[q[-1]['x'],q[-1]['z']],length_m=length,type=t,edge_m=round(float(np.median(e)),1),low=round(float(np.percentile(e,10)),1),high=round(float(np.percentile(e,90)),1),back_m=round(float(np.median([x['h10'] for x in q])),1),tree_top_over_ground_m=round(float(np.median([x['veg'] for x in q])),1),sure=c,evidence=p)
        out['rows'].append(r); print(n,r['start'],r['end'],length,'edge',r['edge_m'],r['low'],r['high'],'back',r['back_m'],'veg',r['tree_top_over_ground_m'],t[:40])
        k='steel' if t.startswith(('steel','low steel','tall steel','new steel','red-brown','two tiers','low sheet')) else 'wood' if 'wooded' in t or 'trees' in t else 'slope' if 'slope' in t else 'other'
        ax.plot([x['x'] for x in q],[x['z'] for x in q],color=col[k],lw=6,solid_capstyle='butt'); m=q[len(q)//2]; ax.annotate(f"{n}  {r['edge_m']} m",(m['x'],m['z']),xytext=(-55 if bank=='west_south' else 12,-14 if bank=='west_south' else 12),textcoords='offset points',fontsize=10)
from matplotlib.lines import Line2D
ax.legend([Line2D([0],[0],color=c,lw=6) for c in col.values()],['steel sheet pile wall','trees over a slope or low dock','grass or planted slope','other'],loc='lower left')
ax.set_aspect('equal'); ax.invert_yaxis(); ax.set_title('Bank segments, Cortland St to North Ave: type, and ground height above water 3 m in (2022 LiDAR, OSM river edge)'); ax.set_xlabel('m east of -87.6600'); ax.set_ylabel('m south of 41.9132'); plt.tight_layout(); plt.savefig(H+'/bank-segments.png',dpi=85)
json.dump(out,open(H+'/bank-segments.json','w'),indent=1)
