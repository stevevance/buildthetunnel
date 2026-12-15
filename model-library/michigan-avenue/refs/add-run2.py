# python3 -I add-run2.py <refs dir> <module.js>: appends run 2's building entries (segment "monroe-congress") to BUILDINGS
# in model-library/michigan-avenue/michigan-avenue.js, with the OSM rings from footprints-run2.json and footprints-run2-rel.json. Heights are
# from lidar-run2.py (see the module header); styles from the Commons photos (SOURCES.md). Does nothing if already there.
import json, sys
D, MOD = sys.argv[1], sys.argv[2]
fp = json.load(open(D + "/footprints-run2.json")); fp.update(json.load(open(D + "/footprints-run2-rel.json")))
src = open(MOD).read()
if 'seg: "monroe-congress"' in src: sys.exit("run 2 entries already present")

def ring(k): return "[" + ",".join(f"[{x},{y}]" for x, y in fp[k]["ring"]) + "]"
CARV = '{ stone: "limestone", base: "limestone", back: "limestone", columns: null, arches: false, floors: 2, ground: 5.0, bay: 6.0, pier: [0.9, 0.3], cornice: [0.9, 0.5] }'
MW = '{ front: "east", stone: "aluminium", base: "aluminium", back: "aluminium", floors: 3, ground: 6.0, bay: 2.4, pier: [0.25, 0.7], spandrel: 0.5, mullions: 0, cornice: null, frieze: 0, arches: false, columns: null }'
E = [
 ("maclean", "w145498712", "Illinois Athletic Club, now SAIC Maclean Center (Barnett, Haynes & Barnett, 1908), 112 S Michigan",
  '[{ top: 70.0 }]', '{ stone: "limestone", floors: 16, ground: 6.0, bay: 4.0, mullions: 1, cornice: [1.2, 0.8], frieze: 1.0 }', ''),
 ("lake-view", "w145498711", "Lake View Building (Jenney, Mundie & Jensen, 1906; top floors 1912), 116 S Michigan",
  '[{ top: 68.5 }]', '{ stone: "redBrick", floors: 16, ground: 5.5, bay: 4.2, mullions: 1, cornice: [1.0, 0.8] }', ''),
 ("peoples-gas", "r15953438", "Peoples Gas Building (D. H. Burnham & Co., 1911), 122 S Michigan",
  '[{ top: 83.0 }]', '{ stone: "cream", floors: 18, ground: 9.5, bay: 4.6, mullions: 1, cornice: [2.0, 1.2], frieze: 1.5, columns: { y0: 0.2, y1: 9.4, r: 0.55 } }', ''),
 ("borg-warner", "w124873918", "Borg-Warner Building (A. Epstein & Sons, 1958), 200 S Michigan",
  '[{ top: 83.5 }]', '{ stone: "greyStone", floors: 21, ground: 5.0, bay: 3.0, pier: [0.35, 0.25], spandrel: 1.3, cornice: null }', ''),
 ("symphony-center", "w145493030", "Symphony Center: Orchestra Hall (D. H. Burnham & Co., 1904) and the hall behind it (additions by SOM, 1997), 220 S Michigan",
  '[{ top: 31.5, rect: [-87625586, 41878840, -87624905, 41879170], style: { base: "redBrick" } },\n            { top: 37.5, rect: [-87624915, 41878840, -87624606, 41879170] }]',
  '{ stone: "redBrick", base: "limestone", floors: 7, ground: 6.0, bay: 5.0, mullions: 1, arches: true, cornice: [1.4, 1.0], frieze: 1.0 }', ''),
 ("railway-exchange", "w124873931", "Railway Exchange (Santa Fe) Building (D. H. Burnham & Co., 1904), 224 S Michigan",
  '[{ top: 74.0 }]', '{ stone: "whiteTerracotta", base: "whiteTerracotta", floors: 16, ground: 6.0, bay: 4.2, mullions: 1, cornice: [1.6, 1.2], frieze: 1.2 }', ''),
 ("straus", "straus", "Straus Building, now Britannica / 310 S Michigan (Graham, Anderson, Probst & White, 1924); ring ASSUMED from the LiDAR (OSM has none)",
  '[{ top: 87.5, rect: [-87625208, 41878020, -87624578, 41878085] },\n            { top: 87.5, rect: [-87625208, 41877756, -87624578, 41877895] },\n            { top: 87.5, rect: [-87625208, 41877895, -87625020, 41878020] },\n            { top: 87.5, rect: [-87624820, 41877895, -87624578, 41878020] },\n            { top: 26.0, rect: [-87625020, 41877895, -87624820, 41878020] },\n            { y0: 87.5, top: 110.0, rect: [-87624800, 41877880, -87624610, 41878060], roof: { type: "hip", rise: 18.0 } }]',
  '{ stone: "limestone", floors: 24, ground: 7.0, bay: 4.4, mullions: 1, cornice: [1.4, 1.0], frieze: 1.0 }',
  '[{ type: "pin", at: [-87624705, 41877970], y0: 127.0, w: 5.0, h: 10.0, look: "limestone" }]'),   # the beehive
 ("three-sixteen", "w145493037", "316 S Michigan",
  '[{ top: 26.0 }]', '{ stone: "buff", floors: 6, ground: 5.0, bay: 4.5, cornice: [0.9, 0.6] }', ''),
 ("mccormick", "w124873926", "McCormick Building (Holabird & Roche, 1910-12), 332 S Michigan",
  '[{ top: 81.0 }]', '{ stone: "buff", floors: 19, ground: 5.5, bay: 4.4, mullions: 1, cornice: [1.2, 0.9], frieze: 0.8 }', ''),
 ("chicago-club", "w124873940", "Chicago Club (Granger & Bollenbacher, 1929), 81 E Van Buren",
  '[{ top: 39.0, roof: { type: "hip", rise: 8.0 } }]', '{ stone: "brownTerracotta", base: "brownTerracotta", roof: "slate", floors: 7, ground: 6.5, bay: 4.5, arches: true, cornice: [0.8, 0.5] }', ''),
 ("fine-arts-annex", "w145204660", "Fine Arts Building annex, 408 S Michigan",
  '[{ top: 25.0 }]', '{ stone: "greyStone", floors: 5, ground: 5.0, bay: 4.0, cornice: [0.8, 0.5] }', ''),
 ("fine-arts", "w124873922", "Fine Arts Building (Studebaker Building, S. S. Beman, 1885; two storeys added 1898), 410 S Michigan",
  '[{ top: 47.0 }]', '{ stone: "greyStone", floors: 10, ground: 6.5, bay: 4.5, arches: true, columns: { y0: 0.2, y1: 6.0, r: 0.35 }, cornice: [1.0, 0.8], frieze: 0.8 }', ''),
 ("auditorium", "w124873917", "Auditorium Building (Adler & Sullivan, 1889; Roosevelt University), 430 S Michigan, Michigan to Wabash, with its tower on Congress",
  '[{ top: 43.5 },\n            { y0: 43.5, top: 47.0, rect: [-87625100, 41875930, -87624530, 41876320] },\n            { y0: 43.5, top: 71.0, rect: [-87625640, 41875795, -87625385, 41875905] },\n            { y0: 71.0, top: 74.5, rect: [-87625575, 41875815, -87625450, 41875885], roof: { type: "hip", rise: 1.5 } }]',
  '{ stone: "limestone", base: "granite", back: "limestone", floors: 14, ground: 9.0, bay: 5.0, pier: [1.2, 0.4], arches: true, cornice: [1.0, 0.6] }', ''),
 ("art-institute", "r1870546", "The Art Institute of Chicago, 111 S Michigan: the Allerton Building (Shepley, Rutan & Coolidge, 1893), Gunsaulus Hall over the tracks (1916), the east wings (1958-88) and the Modern Wing (Renzo Piano, 2009)",
  '[{ top: 19.5, rect: [-87624005, 41879131, -87623810, 41880008] },          // Allerton: west range on Michigan\n'
  '            { top: 19.5, rect: [-87623560, 41879131, -87623345, 41880008] },          //   east range\n'
  '            { top: 19.5, rect: [-87623810, 41879860, -87623560, 41880008] },          //   north range\n'
  '            { top: 19.5, rect: [-87623810, 41879131, -87623560, 41879640] },          //   south range\n'
  '            { top: 11.0, rect: [-87623810, 41879640, -87623560, 41879860], style: { columns: null, arches: false } },   // over Fullerton Hall\n'
  '            { top: 21.0, rect: [-87624055, 41879437, -87623990, 41879687], roof: { type: "gable", rise: 2.5, along: "short" } }, // entrance pavilion\n'
  f'            {{ top: 16.5, rect: [-87623340, 41878570, -87623160, 41880580], style: {CARV} }},   // the wings along the tracks\n'
  f'            {{ top: 15.5, rect: [-87623165, 41879500, -87622410, 41879665], style: {{ ...{CARV}, arches: true }} }}, // Gunsaulus Hall, over the tracks\n'
  f'            {{ top: 19.0, rect: [-87622450, 41879500, -87622120, 41879940], style: {CARV} }},   // east wing, north\n'
  f'            {{ top: 13.5, rect: [-87622400, 41878480, -87621895, 41879500], style: {CARV} }},   // Rice Building\n'
  f'            {{ top: 13.5, rect: [-87622120, 41879735, -87621380, 41880125], style: {CARV} }},   // north of McKinlock Court\n'
  f'            {{ top: 10.5, rect: [-87621620, 41879395, -87621110, 41879735], style: {CARV} }},   // east of the court\n'
  f'            {{ top: 7.0, rect: [-87622090, 41879395, -87621620, 41879460], style: {CARV} }},    // south of the court\n'
  f'            {{ top: 19.5, rect: [-87622490, 41879940, -87622100, 41880585], style: {MW} }},   // Modern Wing, west pavilion (the bridgeway lands on its west wall)\n'
  f'            {{ top: 21.0, rect: [-87622100, 41880295, -87621390, 41880660], style: {MW} }}]', # Modern Wing, east pavilion
  '{ front: "west", stone: "limestone", base: "limestone", back: "limestone", floors: 1, ground: 8.5, bay: 6.5, pier: [1.4, 0.45], arches: true, cornice: [1.8, 1.0], frieze: 1.2, columns: { y0: 9.4, y1: 17.0, r: 0.45 } }',
  '[{ type: "hip", rect: [-87623985, 41879150, -87623830, 41879990], y0: 19.3, y1: 23.0, look: "skylight" },   // gallery skylights\n'
  '             { type: "hip", rect: [-87623540, 41879150, -87623365, 41879990], y0: 19.3, y1: 23.0, look: "skylight" },\n'
  '             { type: "hip", rect: [-87623985, 41879520, -87623365, 41879610], y0: 19.3, y1: 25.5, look: "skylight" },\n'
  '             { type: "carpet", rect: [-87622130, 41880150, -87621240, 41880690], y0: 24.6, y1: 25.2, look: "aluminium", blade: 1.6,\n'
  '               posts: { rect: [-87622060, 41880330, -87621430, 41880630], y0: 20.9, step: 12 } }]'),   # the flying carpet
 ("ai-columbus", "w1425661250", "The Art Institute's Columbus Drive building (Skidmore, Owings & Merrill, 1976; School of the Art Institute), 280 S Columbus",
  '[{ top: 18.0, rect: [-87621490, 41878500, -87621145, 41879390] },\n            { top: 4.5, rect: [-87621910, 41879060, -87621490, 41879390] },\n            { top: 14.5, rect: [-87621910, 41878890, -87621490, 41879060] },\n            { top: 7.5, rect: [-87621910, 41878485, -87621490, 41878890] }]',
  '{ stone: "cream", base: "cream", back: "cream", floors: 3, ground: 5.0, bay: 7.5, pier: [0.6, 0.3], spandrel: 1.6, cornice: null }', ''),
]
out = ["  // ---- Run 2: Monroe St to Congress Pkwy, west side, north to south (104 S Michigan, the Monroe Building, is run 1's);\n"
       "  //      then the Art Institute on the east side, whose Michigan front faces west (style.front) ----"]
for id_, k, name, parts, style, extras in E:
    osm = ("relation " if k[0] == "r" else "way ") + k[1:] if k != "straus" else "none (ring from the LiDAR)"
    s = f'  {{ id: "{id_}", seg: "monroe-congress", osm: "{osm}",\n    name: "{name}",\n    ring: {ring(k)},\n    parts: {parts},\n    style: {style}'
    if extras: s += f',\n    extras: {extras}'
    out.append(s + " },")
anchor = "\n];\n\n// ---- Geometry helpers ----"
assert src.count(anchor) == 1
src = src.replace(anchor, "\n" + "\n".join(out) + anchor)
open(MOD, "w").write(src)
print("added", len(E), "entries")
