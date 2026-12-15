# python3 -I model-library/uchicago-cancer-pavilion/refs/make_export.py: writes export-glb.mjs here from model-library/jw-marriott/refs/export-glb.mjs
s = open('model-library/jw-marriott/refs/export-glb.mjs').read()
for a, b in [
    ("// node model-library/jw-marriott/refs/export-glb.mjs", "// node model-library/uchicago-cancer-pavilion/refs/export-glb.mjs"),
    ("builds model-library/jw-marriott/jw-marriott.js", "builds model-library/uchicago-cancer-pavilion/uchicago-cancer-pavilion.js"),
    ("Adapted from model-library/federal-plaza/refs/export-glb.mjs.", "Adapted from model-library/jw-marriott/refs/export-glb.mjs."),
    ("/assets/jw-marriott.js", "/assets/uchicago-cancer-pavilion.js"),
    ("m.buildJwMarriott({ THREE, origin: m.JW_MARRIOTT_CENTRE", "m.buildUchicagoCancerPavilion({ THREE, origin: m.UCHICAGO_CANCER_PAVILION_CENTRE"),
    ("centre: m.JW_MARRIOTT_CENTRE, bbox: m.JW_MARRIOTT_BBOX, footprints: m.jwMarriottBuildingFootprints(m.JW_MARRIOTT_CENTRE).length",
     "centre: m.UCHICAGO_CANCER_PAVILION_CENTRE, bbox: m.UCHICAGO_CANCER_PAVILION_BBOX, footprints: m.uchicagoCancerPavilionBuildingFootprints(m.UCHICAGO_CANCER_PAVILION_CENTRE).length"),
    ('model: "jw-marriott"', 'model: "uchicago-cancer-pavilion"'),
    ("groundElevationNAVD88_m: 180.87", "groundElevationNAVD88_m: 180.45"),
    ("the model is turned 1.1 degrees clockwise inside", "y = 0 the 57th St sidewalk grade; the model is turned 0.9 degrees clockwise inside"),
]:
    assert a in s, a
    s = s.replace(a, b)
open('model-library/uchicago-cancer-pavilion/refs/export-glb.mjs', 'w').write(s)
print([l for l in s.splitlines() if 'jw' in l.lower() or 'marriott' in l.lower()])
