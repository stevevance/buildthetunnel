# python3 -I add-run3.py <refs dir> <module.js>: appends run 3's building entries (segment "congress-roosevelt") to
# BUILDINGS in model-library/michigan-avenue/michigan-avenue.js, with the OSM rings from footprints-run3.json. Heights from lidar-run3.py (see the
# module header); the glass towers' from OSM height tags and CTBUH (the LiDAR has no returns on them); styles from the
# Commons photos (SOURCES.md). The Standard Oil Building has no OSM way: its ring is read off the LiDAR. Does nothing if
# already there.
import json, sys
D, MOD = sys.argv[1], sys.argv[2]
fp = json.load(open(D + "/footprints-run3.json"))
fp["standard-oil"] = {"ring": [[-87625270, 41870490], [-87624405, 41870490], [-87624405, 41870116], [-87625270, 41870116]]}
src = open(MOD).read()
if 'seg: "congress-roosevelt"' in src: sys.exit("run 3 entries already present")

def ring(k): return "[" + ",".join(f"[{x},{y}]" for x, y in fp[k]["ring"]) + "]"
def parts(*ps): return "[" + ",\n            ".join(ps) + "]"
def R(top, w, s, e, n, extra=""): return f"{{ top: {top}, rect: [{w}, {s}, {e}, {n}]{extra} }}"
GLASS = '{ stone: "aluminium", base: "aluminium", party: "glass", floors:%d, ground: %s, bay: 3.0, pier: [0.2, 0.25], spandrel: 0.25, cornice: null }'
# The Hilton (the Stevens): a comb of wings round light courts, tiled from the 4 m LiDAR height map (rows from the north)
HW, HE, H3, H5, H8, H9, H10 = -87625103, -87624439, -87624958, -87624862, -87624717, -87624669, -87624620
HILTON = parts(R(82.0, HW, 41872930, H3, 41873074), R(16.5, H3, 41872930, H5, 41873074), R(82.0, H5, 41872930, H8, 41873074),
               R(16.5, H8, 41872930, H10, 41873074), R(82.0, H10, 41872930, HE, 41873074), R(82.0, HW, 41872822, HE, 41872930),
               R(16.5, HW, 41872714, H5, 41872822), R(86.0, H5, 41872714, H8, 41872822), R(16.5, H8, 41872714, HE, 41872822),
               R(86.0, HW, 41872354, H9, 41872714), R(84.0, H9, 41872606, HE, 41872714), R(16.5, H9, 41872462, HE, 41872606),
               R(84.0, H9, 41872354, HE, 41872462), R(106.0, -87625007, 41872390, -87624813, 41872642, ", y0: 86.0"),
               R(16.5, HW, 41872210, H5, 41872354), R(86.0, H5, 41872210, H8, 41872354), R(16.5, H8, 41872210, HE, 41872354),
               R(82.0, HW, 41871957, HE, 41872210))
CW, CE, C4, C5, C10 = -87625165, -87624506, -87624972, -87624924, -87624682
CONGRESS = parts(R(46.5, CW, 41875480, CE, 41875624), R(46.5, CW, 41875372, C4, 41875480), R(16.5, C4, 41875372, C10, 41875480),
                 R(46.5, C10, 41875372, CE, 41875480), R(46.5, CW, 41875300, CE, 41875372), R(14.5, CW, 41875156, CE, 41875300),
                 R(55.5, CW, 41875048, CE, 41875156), R(55.5, CW, 41874868, C5, 41875048), R(9.0, C5, 41874868, C10, 41875048),
                 R(55.5, C10, 41874868, CE, 41875048), R(42.0, CW, 41874724, C10, 41874868), R(55.5, C10, 41874652, CE, 41874868),
                 R(6.0, CW, 41874652, C10, 41874724), R(19.5, CW, 41874525, CE, 41874652))
SW, SE, S6, S11 = -87625270, -87624405, -87624960, -87624719
STD = parts(R(85.5, SW, 41870308, SE, 41870490), R(85.5, SW, 41870116, S6, 41870308), R(85.5, S11, 41870116, SE, 41870308),
            R(43.0, S6, 41870236, S11, 41870308), R(16.5, S6, 41870116, S11, 41870236))
E = [
 ("congress-plaza", "w147077307", "Congress Plaza Hotel (Clinton J. Warren, 1893, the Auditorium Annex; south wing Holabird & Roche, 1902-07), 520 S Michigan",
  CONGRESS, '{ stone: "greyStone", base: "greyStone", party: "greyStone", floors: 14, ground: 6.5, bay: 4.0, mullions: 1, cornice: [1.2, 0.9], frieze: 0.8 }', ''),
 ("six-hundred", "w147077310", "Columbia College's Alexandroff Campus Center, 600 S Michigan",
  '[{ top: 61.5 }]', '{ stone: "buff", floors: 14, ground: 6.0, bay: 4.5, mullions: 1, cornice: [1.2, 0.9] }', ''),
 ("spertus", "w147077313", "Spertus Institute for Jewish Learning and Leadership (Krueck & Sexton, 2007), 610 S Michigan",
  '[{ top: 49.5 }]', GLASS % (10, "6.0"), ''),
 ("six-eighteen", "w147077309", "Columbia College's 618 S Michigan building",
  '[{ top: 39.0 }]', '{ stone: "buff", floors: 9, ground: 5.0, bay: 4.2, mullions: 1, cornice: [1.0, 0.7] }', ''),
 ("six-twenty-four", "w147077315", "Columbia College's South Campus Building, 624 S Michigan",
  '[{ top: 56.5 }]', '{ stone: "cream", floors: 14, ground: 6.0, bay: 4.2, mullions: 1, cornice: [1.2, 0.9], frieze: 0.8 }', ''),
 ("blackstone", "w147077312", "The Blackstone (Marshall & Fox, 1910), 636 S Michigan",
  '[{ top: 80.0, roof: { type: "hip", rise: 6.5 } }]',
  '{ stone: "redBrick", base: "whiteTerracotta", party: "redBrick", roof: "copper", floors: 21, ground: 6.5, bay: 3.6, arches: true, cornice: [1.2, 0.8], frieze: 2.5 }', ''),
 ("hilton", "w145203365", "Hilton Chicago, built as the Stevens Hotel (Holabird & Roche, 1927), 720 S Michigan, Balbo to 8th St",
  HILTON, '{ stone: "redBrick", base: "limestone", party: "redBrick", floors: 25, ground: 8.0, bay: 4.0, cornice: [1.0, 0.6], frieze: 1.0 }', ''),
 ("essex", "w150184506", "Le Meridien Essex, the former Essex Inn (1961), 800 S Michigan",
  '[{ top: 40.5 }]', '{ stone: "cream", floors: 13, ground: 5.0, bay: 3.0, pier: [0.35, 0.3], spandrel: 1.2, cornice: null }', ''),
 ("essex-on-the-park", "w530011771", "Essex on the Park (Pappageorge Haymes, 2019), 808 S Michigan; height from OSM (LiDAR has no returns on its glass)",
  '[{ top: 189.0 }]', GLASS % (55, "6.0"), ''),
 ("east-west", "w150184518", "East-West University, 816 S Michigan",
  '[{ top: 18.5 }]', '{ stone: "buff", floors: 3, ground: 5.0, bay: 4.5, cornice: [0.9, 0.6] }', ''),
 ("johnson-publishing", "w150184507", "Johnson Publishing Company Building (John W. Moutoussamy, 1971), 820 S Michigan",
  '[{ top: 52.5 }]', '{ stone: "marble", base: "marble", floors: 10, ground: 6.0, bay: 3.5, pier: [0.6, 0.35], spandrel: 1.0, cornice: null }', ''),
 ("crane", "w150184510", "Crane Company Building (Holabird & Roche, 1913), 836 S Michigan",
  '[{ top: 49.0 }]', '{ stone: "greyStone", floors: 11, ground: 6.0, bay: 4.2, mullions: 1, cornice: [1.2, 0.9], frieze: 0.8 }', ''),
 ("standard-oil", "standard-oil", "Standard Oil Building, 900 block of S Michigan, south of 9th St (named on the Tichnor postcard, wm3-1.jpg); ring and parts ASSUMED from the LiDAR (OSM has none)",
  STD, '{ stone: "whiteTerracotta", base: "whiteTerracotta", floors: 20, ground: 6.0, bay: 4.0, mullions: 1, cornice: [1.6, 1.2], frieze: 1.2 }', ''),
 ("thousand-m", "w1013794039", "1000M (Helmut Jahn / JAHN, completed 2023), 1000 S Michigan: podium from the 2022 LiDAR, tower to OSM's height (it was still rising when the LiDAR was flown)",
  '[{ top: 13.0 },\n            { y0: 13.0, top: 240.0, rect: [-87624800, 41869790, -87624430, 41870080] }]', GLASS % (73, "6.5"), ''),
 ("graphic-arts", "w150720482", "Graphic Arts Building, 1006 S Michigan",
  '[{ top: 31.0 }]', '{ stone: "buff", floors: 7, ground: 5.0, bay: 4.0, mullions: 1, cornice: [1.0, 0.7] }', ''),
 ("music-center", "w150720486", "Columbia College Music Center, 1014-1016 S Michigan",
  '[{ top: 15.5 }]', '{ stone: "redBrick", floors: 3, ground: 4.5, bay: 4.5, cornice: [0.8, 0.5] }', ''),
 ("grant-park-hotel", "w147217807", "Best Western Grant Park Hotel, 1100 S Michigan",
  f'[{R(28.0, -87625008, 41869074, -87624373, 41869218)},\n            {R(10.5, -87625008, 41868989, -87624373, 41869074)}]',
  '{ stone: "buff", floors: 8, ground: 4.5, bay: 4.0, cornice: [0.8, 0.5] }', ''),
 ("eleven-thirty", "w226830184", "1130 S Michigan (Eleven Thirty; Draper and Kramer, 1967): garage podium from the LiDAR; tower 131.4 m and 43 floors per CTBUH (LiDAR has no returns on it)",
  '[{ top: 7.5 },\n            { y0: 7.5, top: 131.5, rect: [-87624900, 41868500, -87624560, 41868960] }]',
  '{ stone: "cream", base: "greyStone", floors: 42, ground: 4.5, bay: 3.5, pier: [0.4, 0.3], spandrel: 1.0, cornice: null }', ''),
 ("eleven-forty-two", "w147217800", "1142 S Michigan",
  '[{ top: 30.5 }]', '{ stone: "redBrick", floors: 7, ground: 5.0, bay: 4.0, cornice: [0.9, 0.6] }', ''),
 ("columbian", "w147217811", "The Columbian (2008), at Roosevelt Rd (OSM: 1180 S Michigan):podium from the LiDAR, tower to OSM's 158 m",
  '[{ top: 26.0 },\n            { y0: 26.0, top: 158.0, rect: [-87624880, 41867640, -87624400, 41867860] }]',
  '{ stone: "buff", base: "greyStone", floors: 46, ground: 5.5, bay: 3.5, pier: [0.5, 0.3], spandrel: 0.8, cornice: [1.0, 0.6] }', ''),
]
out = ["  // ---- Run 3: Congress Pkwy to Roosevelt Rd, west side, north to south ----"]
for id_, k, name, prts, style, extras in E:
    osm = ("relation " if k[0] == "r" else "way ") + k[1:] if k != "standard-oil" else "none (ring from the LiDAR)"
    s = f'  {{ id: "{id_}", seg: "congress-roosevelt", osm: "{osm}",\n    name: "{name}",\n    ring: {ring(k)},\n    parts: {prts},\n    style: {style}'
    if extras: s += f',\n    extras: {extras}'
    out.append(s + " },")
anchor = "\n];\n\n// ---- Geometry helpers ----"
assert src.count(anchor) == 1
src = src.replace(anchor, "\n" + "\n".join(out) + anchor)
open(MOD, "w").write(src)
print("added", len(E), "entries")
