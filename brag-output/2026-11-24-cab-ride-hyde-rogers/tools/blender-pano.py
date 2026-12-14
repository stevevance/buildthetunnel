"""
Render the web page's 360 view in Blender Cycles from the film's own scene (Part B of the platform-view plan).

  blender -b -P tools/blender-pano.py -- <scene.glb> <scene.json> <out-dir> [--size 2048] [--samples 128] [--cpu]

<scene.glb> and <scene.json> come from `node tools/cubemap.mjs <dir> --t .. --shot .. --at .. --glb <scene.glb>` (the
scene at that moment, shifted so the camera stands at x = z = 0, and the sidecar with the camera, the sun's direction,
the faces' directions, at and look). Writes front.png, right.png, back.png, left.png, top.png and bottom.png (the front
faces north, each a 90-degree square view, oriented exactly as cubemap.mjs's faces are, so the seams meet) and
faces.json (at and look, for `cubemap.mjs --from-faces`), then `node tools/cubemap.mjs <pano-dir> --from-faces <out-dir>`
tiles them for the page.

What Blender adds over the film's WebGL picture:
- Light: a physical (multiple-scattering) sky and a sun lamp from the film's SUN_DIR; Cycles bounces the light, so
  shadows, ambient occlusion and reflections come out of the render itself. No HDRI file.
- Materials, reworked by material name and base color: bevelled normals on hard edges; noise bump and roughness
  variation on grey, rough materials (concrete, ballast, asphalt); glass (transparent or dark, shiny window
  materials) with transmission and Fresnel; metals kept; emissive kept; a grime gradient a metre or two above the
  ground.
- Finish (compositor): the mist pass mixed toward the haze color (aerial perspective, as the film's FogExp2), fog glow
  on the brightest highlights only, a slight warm color balance and film grain. AgX view transform.
  No vignette: on a cube face it would darken every seam of the 360 view.
"""
import sys, json, math, os, time

# ---- the people on the platforms (--people), from the film's own kit (assets/people.js) ----
# Each: kind, seed, stride (0 standing, 1 or -1 mid-step), then where: which platform ("near": the one the camera stands
# on; "far": the next one across the tracks), u (metres along the platform from the camera, + toward the front face's
# side), w (across it: 0 at the track edge, 1 at the back), and facing (degrees from "along +u", turning toward the track
# edge). Named "<kind>-<seed>-<stride>" in the GLB, which is made with
#   node tools/people-lineup.mjs --glb <people.glb> --people "$(python3 tools/blender-pano.py --people-spec)"
PEOPLE = [
    ("commuter", 11, 0, "near", -3.4, 0.62, 80),          # waiting, on a phone, just behind on the left
    ("student", 23, 0, "near", 8.6, 0.72, 105),
    ("nurse", 37, 0, "near", 7.2, 0.42, 70),
    ("elder", 41, 0, "near", -6.5, 0.38, 95),
    ("wheelchair", 5, 0, "near", 5.6, 0.84, 100),          # seated
    ("commuter", 52, 1, "near", 11.5, 0.5, 185),           # walking toward the camera
    ("student", 64, -1, "near", -10.0, 0.55, -5),          # walking ahead, away from it
    ("dress", 71, 0, "near", 15.5, 0.3, 85),
    ("trades", 83, 0, "near", 21.0, 0.66, 60),
    ("family", 9, 0, "near", -15.5, 0.5, 90),
    ("dress", 97, 1, "near", 27.0, 0.45, 180),
    ("traveller", 13, 0, "near", -23.0, 0.6, 100),
    ("commuter", 105, 0, "far", -3.0, 0.5, 90),
    ("nurse", 117, 0, "far", 7.5, 0.55, 80),
    ("student", 129, 1, "far", 15.0, 0.5, 0),
]
if "--people-spec" in sys.argv:
    print(json.dumps([[f"{k}-{s}-{st}", k, s, st] for k, s, st, *_ in PEOPLE])); sys.exit(0)

import bpy, bmesh
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
if len(argv) < 3:
    sys.exit("usage: blender -b -P tools/blender-pano.py -- <scene.glb> <scene.json> <out-dir> [--size N] [--samples S] [--cpu]")
glb, sidecar, out = argv[0], argv[1], argv[2]
opt = lambda k, d: type(d)(argv[argv.index(k) + 1]) if k in argv else d
SIZE, SAMPLES, CPU = opt("--size", 2048), opt("--samples", 128), "--cpu" in argv
ONLY = opt("--only", "") or opt("--faces", "")            # e.g. --only front,top: just these faces (for tests)
PEOPLE_GLB = opt("--people", "")                          # the people (PEOPLE above), from tools/people-lineup.mjs --glb
MASK = "--mask" in argv                                   # just the sky mask: alpha only, quick (for tools/cloud-faces.mjs)
PLAIN = "--plain" in argv                                 # the first version: no aged concrete, no bins, no grading
os.makedirs(out, exist_ok=True)
meta = json.load(open(sidecar))

# glTF (three) axes to Blender's: three's x east, y up, z south -> Blender's x east, y north, z up
tb = lambda v: Vector((v[0], -v[2], v[1]))

# ---- an empty scene, then the film's scene ----
# (importing a big GLB takes minutes, so the imported scene is kept beside it as <scene>.import.blend and reused while
# it is newer than the GLB)
cache = os.path.splitext(glb)[0] + ".import.blend"
t0 = time.time()
if os.path.exists(cache) and os.path.getmtime(cache) > os.path.getmtime(glb):
    bpy.ops.wm.open_mainfile(filepath=cache)
else:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=glb, merge_vertices=False)
    bpy.ops.wm.save_as_mainfile(filepath=cache, compress=False)
print(f"imported {len(bpy.data.objects)} objects, {len(bpy.data.materials)} materials in {time.time() - t0:.0f} s")
scene = bpy.context.scene

# ---- render settings: Cycles on the Metal GPU, OpenImageDenoise ----
scene.render.engine = "CYCLES"
cy = scene.cycles
if not CPU:
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"; prefs.get_devices()
    for d in prefs.devices: d.use = d.type == "METAL"
    cy.device = "GPU"
cy.samples = SAMPLES; cy.use_adaptive_sampling = True; cy.adaptive_threshold = 0.02
cy.use_denoising = True; cy.denoiser = "OPENIMAGEDENOISE"
cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 3; cy.transmission_bounces = 6; cy.transparent_max_bounces = 8
cy.caustics_reflective = cy.caustics_refractive = False
cy.sample_clamp_indirect = 8
scene.render.use_persistent_data = True                   # six renders of one scene: build the BVH once
scene.render.resolution_x = scene.render.resolution_y = SIZE; scene.render.resolution_percentage = 100
scene.render.film_transparent = True                      # the sky comes back from the environment pass (below)
scene.render.image_settings.file_format = "PNG"; scene.render.image_settings.color_depth = "8"
try:
    scene.view_settings.view_transform = "AgX"; scene.view_settings.look = "AgX - Medium High Contrast"
except TypeError:
    try: scene.view_settings.view_transform = "Filmic"
    except TypeError: print("no AgX or Filmic view transform here; Standard")
scene.view_settings.exposure = -0.35

# ---- sky and sun ----
sun_dir = tb(meta["sunDir"]).normalized()
world = bpy.data.worlds.new("sky"); scene.world = world; world.use_nodes = True
wn = world.node_tree.nodes; wn.clear()
sky = wn.new("ShaderNodeTexSky"); sky.sky_type = "MULTIPLE_SCATTERING"
sky.sun_disc = False                                      # the sun lamp is the sun; the sky just its glow
sky.sun_elevation = math.asin(max(-1, min(1, sun_dir.z)))
sky.sun_rotation = math.atan2(sun_dir.x, sun_dir.y) % (2 * math.pi)   # (clockwise from north, as Cycles reads it)
sky.altitude = 180.0; sky.air_density = 1.0; sky.aerosol_density = 1.0   # (the haze comes from the mist pass)
if not PLAIN: sky.air_density = 1.15; sky.aerosol_density = 0.55   # clearer air: a deeper blue overhead
bg = wn.new("ShaderNodeBackground"); bg.inputs["Strength"].default_value = 0.32 if PLAIN else 0.28   # (less blue fill)
wo = wn.new("ShaderNodeOutputWorld")
world.node_tree.links.new(sky.outputs["Color"], bg.inputs["Color"]); world.node_tree.links.new(bg.outputs[0], wo.inputs["Surface"])
world.mist_settings.start = 30; world.mist_settings.depth = 9000; world.mist_settings.falloff = "QUADRATIC"
sun = bpy.data.lights.new("sun", "SUN"); sun.energy = 3.8; sun.angle = math.radians(0.6); sun.color = (1.0, 0.96, 0.9)
so = bpy.data.objects.new("sun", sun); scene.collection.objects.link(so)
so.rotation_euler = sun_dir.to_track_quat("Z", "Y").to_euler()   # a sun lamp shines down its -Z: so +Z toward the sun

# ---- materials ----
def classify(m, bsdf):
    n = m.name.lower()
    bc = bsdf.inputs["Base Color"]; col = bc.default_value
    r, g, b = col[0], col[1], col[2]; mx, mn = max(r, g, b), min(r, g, b)
    sat = (mx - mn) / mx if mx > 1e-4 else 0
    rough = bsdf.inputs["Roughness"].default_value; metal = bsdf.inputs["Metallic"].default_value
    alpha = bsdf.inputs["Alpha"].default_value
    em = bsdf.inputs["Emission Strength"].default_value * max(bsdf.inputs["Emission Color"].default_value[:3])
    if em > 0.05 or bsdf.inputs["Emission Color"].is_linked: return "emissive"
    if any(k in n for k in ("glass", "glaz", "window", "pane")) or alpha < 0.85: return "glass"
    if metal > 0.5 or any(k in n for k in ("steel", "metal", "chrome", "alum", "rail")): return "metal"
    if any(k in n for k in ("concrete", "ballast", "asphalt", "road", "street", "stone", "gravel", "pavement", "sidewalk", "brick", "ground")):
        return "rough"
    if sat < 0.18 and rough > 0.6: return "rough"
    return "plain"

def rework(m):
    if not m.use_nodes: return None
    nt = m.node_tree; N = nt.nodes; L = nt.links
    bsdf = next((x for x in N if x.type == "BSDF_PRINCIPLED"), None)
    if not bsdf: return None
    kind = classify(m, bsdf)
    if kind == "emissive": return kind
    # bevelled normals: hard box edges catch a line of light, as real ones do
    bev = N.new("ShaderNodeBevel"); bev.samples = 4; bev.inputs["Radius"].default_value = 0.03 if kind != "glass" else 0.01
    nrm = bsdf.inputs["Normal"]
    if nrm.is_linked: L.new(nrm.links[0].from_socket, bev.inputs["Normal"])
    L.new(bev.outputs["Normal"], nrm)
    if kind == "glass":
        bsdf.inputs["Roughness"].default_value = 0.04; bsdf.inputs["IOR"].default_value = 1.5
        a = bsdf.inputs["Alpha"].default_value
        if a < 0.85:                                      # see-through: real transmission, not alpha blending
            bsdf.inputs["Transmission Weight"].default_value = 1.0; bsdf.inputs["Alpha"].default_value = 1.0
        else:                                             # dark window glass: a dark, shiny surface (Fresnel does the rest)
            bsdf.inputs["Specular IOR Level"].default_value = 0.6
        return kind
    geo = N.new("ShaderNodeNewGeometry")
    if kind in ("rough", "metal", "plain"):
        # roughness varying over a metre or so, and (rough only) a fine noise bump
        nz = N.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 0.6 if kind != "rough" else 1.4
        nz.inputs["Detail"].default_value = 6
        L.new(geo.outputs["Position"], nz.inputs["Vector"])
        r0 = bsdf.inputs["Roughness"].default_value if not bsdf.inputs["Roughness"].is_linked else None
        if r0 is not None:
            mr = N.new("ShaderNodeMapRange"); mr.inputs["To Min"].default_value = max(0.02, r0 - (0.18 if kind == "rough" else 0.1))
            mr.inputs["To Max"].default_value = min(1.0, r0 + 0.08)
            L.new(nz.outputs["Factor"], mr.inputs["Value"]); L.new(mr.outputs["Result"], bsdf.inputs["Roughness"])
        if kind == "rough":
            fine = N.new("ShaderNodeTexNoise"); fine.inputs["Scale"].default_value = 60; fine.inputs["Detail"].default_value = 8
            L.new(geo.outputs["Position"], fine.inputs["Vector"])
            bump = N.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.25; bump.inputs["Distance"].default_value = 0.01
            L.new(fine.outputs["Factor"], bump.inputs["Height"]); L.new(bev.outputs["Normal"], bump.inputs["Normal"])
            L.new(bump.outputs["Normal"], nrm)
    if kind in ("rough", "plain"):
        # grime: darker toward the ground (the bottom metre and a half above the track bed / street), broken up by noise
        sep = N.new("ShaderNodeSeparateXYZ"); L.new(geo.outputs["Position"], sep.inputs["Vector"])
        h = N.new("ShaderNodeMapRange"); h.inputs["From Min"].default_value = 0.0; h.inputs["From Max"].default_value = 1.6
        h.inputs["To Min"].default_value = 1.0; h.inputs["To Max"].default_value = 0.0; h.clamp = True
        L.new(sep.outputs["Z"], h.inputs["Value"])
        gn = N.new("ShaderNodeTexNoise"); gn.inputs["Scale"].default_value = 3.0; L.new(geo.outputs["Position"], gn.inputs["Vector"])
        mul = N.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; L.new(h.outputs["Result"], mul.inputs[0]); L.new(gn.outputs["Factor"], mul.inputs[1])
        k = N.new("ShaderNodeMath"); k.operation = "MULTIPLY"; k.inputs[1].default_value = 0.55; L.new(mul.outputs[0], k.inputs[0])
        mix = N.new("ShaderNodeMix"); mix.data_type = "RGBA"; mix.blend_type = "MULTIPLY"
        bc = bsdf.inputs["Base Color"]
        if bc.is_linked: L.new(bc.links[0].from_socket, mix.inputs["A"])
        else: mix.inputs["A"].default_value = bc.default_value
        mix.inputs["B"].default_value = (0.32, 0.29, 0.25, 1)
        L.new(k.outputs[0], mix.inputs["Factor"]); L.new(mix.outputs["Result"], bc)
    return kind

kinds = {}
for m in bpy.data.materials:
    try: k = rework(m)
    except Exception as e: print("material", m.name, "left as it was:", e); k = "error"
    kinds[k] = kinds.get(k, 0) + 1
print("materials:", kinds)

# ==== platform dressing (not with --plain): aged concrete, a tactile edge strip, bins, people ====
# Everything is placed from the platform's own geometry: the deck is whatever lies under the camera, its long axis comes
# from its vertices near the camera, and its track edge is the side its yellow strip is on.
class NB:
    """A few shader-node shorthands: m (math), v (vector math), smooth (smoothstep map range), noise, white, vor, xyz, mix."""
    def __init__(s, nt): s.N, s.L = nt.nodes, nt.links
    def put(s, sock, x):
        if x is None: return
        if isinstance(x, bpy.types.NodeSocket): s.L.new(x, sock)
        elif isinstance(x, (int, float)) and sock.type in ("RGBA", "VECTOR"): sock.default_value = (x, x, x, 1)[:len(sock.default_value)]
        else: sock.default_value = x
    def m(s, op, a, b=0.0, c=None, clamp=False):
        n = s.N.new("ShaderNodeMath"); n.operation = op; n.use_clamp = clamp
        for i, x in enumerate((a, b, c)): s.put(n.inputs[i], x)
        return n.outputs[0]
    def v(s, op, a, b=None, scale=None):
        n = s.N.new("ShaderNodeVectorMath"); n.operation = op; s.put(n.inputs[0], a); s.put(n.inputs[1], b)
        if scale is not None: s.put(n.inputs["Scale"], scale)
        return n.outputs["Value"] if op in ("DOT_PRODUCT", "LENGTH", "DISTANCE") else n.outputs["Vector"]
    def smooth(s, x, a, b, lo=0.0, hi=1.0):               # smoothstep: x from a to b (a < b) onto lo..hi
        n = s.N.new("ShaderNodeMapRange"); n.interpolation_type = "SMOOTHSTEP"; s.put(n.inputs["Value"], x)
        n.inputs["From Min"].default_value, n.inputs["From Max"].default_value = a, b
        n.inputs["To Min"].default_value, n.inputs["To Max"].default_value = lo, hi
        return n.outputs["Result"]
    def noise(s, vec, scale, detail=4.0, rough=0.5):
        n = s.N.new("ShaderNodeTexNoise"); s.put(n.inputs["Vector"], vec); n.inputs["Scale"].default_value = scale
        n.inputs["Detail"].default_value = detail; n.inputs["Roughness"].default_value = rough
        return n.outputs["Factor"]
    def white(s, vec):
        n = s.N.new("ShaderNodeTexWhiteNoise"); n.noise_dimensions = "3D"; s.put(n.inputs["Vector"], vec); return n.outputs["Value"]
    def vor(s, vec, scale, dims="2D"):
        n = s.N.new("ShaderNodeTexVoronoi"); n.voronoi_dimensions = dims; s.put(n.inputs["Vector"], vec)
        n.inputs["Scale"].default_value = scale; return n.outputs["Distance"], n.outputs["Position"]
    def xyz(s, x, y, z=0.0):
        n = s.N.new("ShaderNodeCombineXYZ")
        for i, c in enumerate((x, y, z)): s.put(n.inputs[i], c)
        return n.outputs[0]
    def mix(s, a, b, f, blend="MIX"):
        n = s.N.new("ShaderNodeMix"); n.data_type = "RGBA"; n.blend_type = blend
        s.put(n.inputs[0], f)
        s.put([x for x in n.inputs if x.name == "A" and x.type == "RGBA"][0], a)
        s.put([x for x in n.inputs if x.name == "B" and x.type == "RGBA"][0], b)
        return [x for x in n.outputs if x.type == "RGBA"][0]

def new_material(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    bs = nt.nodes.new("ShaderNodeBsdfPrincipled"); out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(bs.outputs[0], out.inputs["Surface"])
    return m, bs, NB(nt)

def principled(name, color, rough, metal=0.0, **extra):
    m, bs, _ = new_material(name)
    bs.inputs["Base Color"].default_value = tuple(color) + (1,); bs.inputs["Roughness"].default_value = rough
    bs.inputs["Metallic"].default_value = metal
    for k, x in extra.items(): bs.inputs[k.replace("_", " ")].default_value = x
    return m

def mat_color(m):
    """A material's flat color: its principled base color, or an unlit (emission) one's color; None if neither."""
    if not m or not m.use_nodes: return None
    for n in m.node_tree.nodes:
        if n.type == "BSDF_PRINCIPLED": return tuple(n.inputs["Base Color"].default_value[:3])
    for n in m.node_tree.nodes:
        if n.type == "EMISSION": return tuple(n.inputs["Color"].default_value[:3])
    return None
is_yellow = lambda c: c is not None and c[0] > 0.5 and 0.25 < c[1] < 0.85 and c[2] < 0.15
is_unlit = lambda m: m and m.use_nodes and not any(n.type == "BSDF_PRINCIPLED" for n in m.node_tree.nodes) and any(n.type == "EMISSION" for n in m.node_tree.nodes)

def world_bounds(o):
    bb = [o.matrix_world @ Vector(c) for c in o.bound_box]
    return Vector((min(v.x for v in bb), min(v.y for v in bb), min(v.z for v in bb))), Vector((max(v.x for v in bb), max(v.y for v in bb), max(v.z for v in bb)))

def near_verts(o, c, r=45.0):
    vs = [o.matrix_world @ v.co for v in o.data.vertices]
    return [v for v in vs if (v.xy - c).length < r]

def deck_frame(deck, c):
    """The deck's frame near the camera: A along it (north-ish), B across, its v range on B, its height, which side is
    the track edge (edge = +1: at vmax), and its kit (the objects built with it: strip, faces, wall, coping)."""
    near = near_verts(deck, c) or [deck.matrix_world @ v.co for v in deck.data.vertices]
    n = len(near); mx = sum(v.x for v in near) / n; my = sum(v.y for v in near) / n
    cxx = sum((v.x - mx) ** 2 for v in near); cyy = sum((v.y - my) ** 2 for v in near); cxy = sum((v.x - mx) * (v.y - my) for v in near)
    ang = 0.5 * math.atan2(2 * cxy, cxx - cyy)
    A = Vector((math.cos(ang), math.sin(ang), 0));  A = -A if A.y < 0 else A
    B = Vector((A.y, -A.x, 0))
    vv = [(v.xy - c).dot(B.xy) for v in near]; vmin, vmax = min(vv), max(vv)
    F = dict(deck=deck, A=A, B=B, vmin=vmin, vmax=vmax, z=max(v.z for v in near), edge=1, strip=None, d0=0.6, kit=[])
    lo, hi = world_bounds(deck)
    for o in scene.objects:
        if o.type != "MESH" or o is deck: continue
        a, b = world_bounds(o)
        if max(abs(a.x - lo.x), abs(a.y - lo.y), abs(b.x - hi.x), abs(b.y - hi.y)) > 6: continue
        F["kit"].append(o)
        if any(is_yellow(mat_color(sl.material)) for sl in o.material_slots):
            sv = [(v.xy - c).dot(B.xy) for v in near_verts(o, c)]
            if sv:
                F["strip"] = o; F["edge"] = 1 if sum(sv) / len(sv) > (vmin + vmax) / 2 else -1
                F["d0"] = max(0.3, min(0.9, max(sv) - min(sv)))
    F["v_edge"] = vmax if F["edge"] > 0 else vmin
    F["width"] = vmax - vmin
    return F

def frame_point(F, c, u, d):
    """World point u metres along the deck from the camera and d metres in from its track edge, on its surface."""
    xy = c + F["A"].xy * u + F["B"].xy * (F["v_edge"] - d * F["edge"])
    return Vector((xy.x, xy.y, F["z"]))

def frame_uvd(b, F, c):
    """Shader sockets u (along) and d (in from the edge) for frame F."""
    P = b.N.new("ShaderNodeNewGeometry").outputs["Position"]
    rel = b.v("SUBTRACT", P, Vector((c.x, c.y, 0)))
    u = b.v("DOT_PRODUCT", rel, F["A"]); vb = b.v("DOT_PRODUCT", rel, F["B"])
    d = b.m("MULTIPLY_ADD", vb, -F["edge"], F["v_edge"] * F["edge"])
    return P, u, vb, d

def aged_concrete(F, c):
    """Old broom-finished concrete: saw-cut joints on a ~1.5 m grid, panels a little different, grime by the edge and
    down the walking line, a few stains and gum spots, fine aggregate."""
    m, bs, b = new_material("aged-concrete-" + F["deck"].name)
    P, u, vb, d = frame_uvd(b, F, c)
    J, d0, W = 1.5, F["d0"], F["width"]
    dj = b.m("SUBTRACT", d, d0)
    # distance to the nearest joint, along and across (the strip's inner edge is a joint too)
    ju = b.m("MULTIPLY", b.m("ABSOLUTE", b.m("SUBTRACT", b.m("FRACT", b.m("MULTIPLY_ADD", u, 1 / J, 0.5)), 0.5)), J)
    jd = b.m("MULTIPLY", b.m("ABSOLUTE", b.m("SUBTRACT", b.m("FRACT", b.m("MULTIPLY_ADD", dj, 1 / J, 0.5)), 0.5)), J)
    joint = b.smooth(b.m("MINIMUM", ju, jd), 0.003, 0.009, 1.0, 0.0)
    # each panel a little lighter or darker
    pid = b.white(b.xyz(b.m("FLOOR", b.m("MULTIPLY", u, 1 / J)), b.m("FLOOR", b.m("MULTIPLY", dj, 1 / J)), 7.0))
    tone = b.m("MULTIPLY_ADD", pid, 0.24, 0.88)
    tone = b.m("MULTIPLY", tone, b.m("MULTIPLY_ADD", b.noise(P, 0.6, 5), 0.7, 0.65))        # mottling, a metre across
    tone = b.m("MULTIPLY", tone, b.m("MULTIPLY_ADD", b.noise(P, 240, 2), 0.25, 0.875))       # aggregate specks
    uv = b.xyz(u, d)
    edge_g = b.m("MULTIPLY", b.smooth(d, d0, d0 + 1.7, 1.0, 0.0), b.smooth(b.noise(P, 1.6, 4), 0.3, 0.65, 0.45, 1.0))
    mid = d0 + (W - d0) * 0.45
    path = b.m("MULTIPLY", b.smooth(b.m("ABSOLUTE", b.m("SUBTRACT", d, mid)), 0.2, 1.0, 1.0, 0.0),
               b.smooth(b.noise(b.xyz(b.m("MULTIPLY", u, 0.4), d), 1.0, 3), 0.35, 0.6, 0.25, 1.0))
    sd, sp = b.vor(uv, 0.4)                                                                  # stains: a few cells of ~2.5 m
    stain = b.m("MULTIPLY", b.smooth(sd, 0.08, 0.3, 1.0, 0.0), b.smooth(b.white(sp), 0.45, 0.47))
    stain = b.m("MULTIPLY", stain, b.smooth(b.noise(P, 5, 4), 0.35, 0.7, 0.3, 1.0))
    gd, gp = b.vor(uv, 2.2)                                                                  # gum: 1 to 2 cm dark dots
    gum = b.m("MULTIPLY", b.smooth(gd, 0.022, 0.034, 1.0, 0.0), b.smooth(b.white(gp), 0.85, 0.86))
    dark = b.m("MULTIPLY", b.m("MULTIPLY_ADD", edge_g, -0.6, 1.0), b.m("MULTIPLY_ADD", path, -0.28, 1.0))
    dark = b.m("MULTIPLY", dark, b.m("MULTIPLY_ADD", stain, -0.6, 1.0))
    dark = b.m("MULTIPLY", dark, b.m("MULTIPLY_ADD", joint, -0.55, 1.0))
    col = b.v("SCALE", Vector((0.215, 0.198, 0.172)), scale=b.m("MULTIPLY", tone, dark))
    col = b.mix(col, (0.03, 0.028, 0.026, 1), gum)
    b.put(bs.inputs["Base Color"], col)
    rough = b.m("MULTIPLY_ADD", path, -0.16, 0.92)
    b.put(bs.inputs["Roughness"], b.m("MULTIPLY_ADD", gum, -0.35, rough))
    # bump: aggregate, broom lines across the platform, the joints cut in, gum standing up
    agg, _ = b.vor(P, 140, "3D")
    brush = b.noise(b.xyz(b.m("MULTIPLY", u, 110), b.m("MULTIPLY", d, 1.5)), 1.0, 2)
    h = b.m("MULTIPLY_ADD", agg, 0.5, b.m("MULTIPLY", brush, 0.45))
    h = b.m("MULTIPLY_ADD", joint, -1.6, h); h = b.m("MULTIPLY_ADD", gum, 0.5, h)
    bump = b.N.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.55; bump.inputs["Distance"].default_value = 0.004
    b.put(bump.inputs["Height"], h); b.put(bs.inputs["Normal"], bump.outputs["Normal"])
    return m

def tactile_strip(F, c):
    """The yellow edge strip as a raised tactile (truncated dome) warning strip, lit rather than unlit, a bit dirty."""
    m, bs, b = new_material("tactile-strip")
    P, u, vb, d = frame_uvd(b, F, c)
    S = 0.06                                                  # dome spacing
    fu = b.m("SUBTRACT", b.m("FRACT", b.m("MULTIPLY", u, 1 / S)), 0.5); fv = b.m("SUBTRACT", b.m("FRACT", b.m("MULTIPLY", vb, 1 / S)), 0.5)
    r = b.m("MULTIPLY", b.v("LENGTH", b.xyz(fu, fv)), S)
    dome = b.smooth(r, 0.009, 0.0125, 1.0, 0.0)
    dirt = b.smooth(b.noise(P, 2.5, 5), 0.3, 0.7, 0.72, 1.0)
    col = b.v("SCALE", Vector((0.86, 0.55, 0.02)), scale=b.m("MULTIPLY", dirt, b.m("MULTIPLY_ADD", dome, 0.08, 0.92)))
    b.put(bs.inputs["Base Color"], col); bs.inputs["Roughness"].default_value = 0.55
    bump = b.N.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.9; bump.inputs["Distance"].default_value = 0.005
    b.put(bump.inputs["Height"], dome); b.put(bs.inputs["Normal"], bump.outputs["Normal"])
    return m

def unlit_to_paint(m):
    """An unlit (emission) platform material as matte paint of the same color, so it takes light and shadow."""
    col = mat_color(m); nm = principled(m.name + "-paint", col, 0.6)
    return nm

def age_vertical(m):
    """Weather streaks running down a wall or a platform face (on top of rework()'s grime)."""
    if not m or not m.use_nodes: return
    bs = next((x for x in m.node_tree.nodes if x.type == "BSDF_PRINCIPLED"), None)
    if not bs: return
    b = NB(m.node_tree); bc = bs.inputs["Base Color"]
    src = bc.links[0].from_socket if bc.is_linked else tuple(bc.default_value)
    P = b.N.new("ShaderNodeNewGeometry").outputs["Position"]
    sep = b.N.new("ShaderNodeSeparateXYZ"); b.put(sep.inputs[0], P)
    streak = b.noise(b.xyz(b.m("MULTIPLY", sep.outputs[0], 7), b.m("MULTIPLY", sep.outputs[1], 7), b.m("MULTIPLY", sep.outputs[2], 0.4)), 1.0, 5)
    f = b.smooth(streak, 0.42, 0.72, 1.0, 0.72)
    b.put(bc, b.mix(src, (0, 0, 0, 1), b.m("SUBTRACT", 1.0, f)))

# ---- bins: a trash and a recycling receptacle, side by side ----
def bin_kind(label, accent):
    """One receptacle as a collection (built at the origin, facing -Y, base at z = 0): a powder-coated steel housing, a
    stainless dome top with a front opening, a colored band with its label in plain text."""
    col = bpy.data.collections.new("bin-" + label)
    W, D = 0.56, 0.5
    housing = principled("bin-housing", (0.03, 0.033, 0.037), 0.42, 0.6, Coat_Weight=0.25)
    steel = principled("bin-stainless", (0.48, 0.48, 0.47), 0.36, 1.0, Anisotropic=0.6)
    black = principled("bin-liner", (0.008, 0.008, 0.008), 0.7)
    paint = principled("bin-label", (0.82, 0.82, 0.8), 0.45)
    band = principled("bin-band-" + label, accent, 0.4, 0.3, Coat_Weight=0.3)
    def box(name, size, loc, mat, bevel=0.0, seg=3):
        me = bpy.data.meshes.new(name); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
        bmesh.ops.scale(bm, vec=size, verts=bm.verts); bmesh.ops.translate(bm, vec=loc, verts=bm.verts); bm.to_mesh(me); bm.free()
        me.materials.append(mat); o = bpy.data.objects.new(name, me); col.objects.link(o)
        if bevel: md = o.modifiers.new("bevel", "BEVEL"); md.width = bevel; md.segments = seg
        return o
    box("plinth", (W - 0.06, D - 0.06, 0.05), (0, 0, 0.025), black)
    box("housing", (W, D, 0.82), (0, 0, 0.46), housing, 0.022, 4)
    box("band", (W + 0.008, D + 0.008, 0.12), (0, 0, 0.64), band, 0.02, 3)
    # the dome: a half cylinder (axis front to back), its lower half inside the housing
    me = bpy.data.meshes.new("dome"); bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=48, radius1=W / 2, radius2=W / 2, depth=D + 0.01)
    bmesh.ops.rotate(bm, verts=bm.verts, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, "X"))
    bmesh.ops.scale(bm, vec=(1, 1, 0.5), verts=bm.verts); bmesh.ops.translate(bm, vec=(0, 0, 0.87), verts=bm.verts)
    bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    me.materials.append(steel); dome = bpy.data.objects.new("dome", me); col.objects.link(dome)
    cut = box("opening-cut", (0.36, 0.24, 0.12), (0, -D / 2, 0.955), black); cut.hide_render = True; cut.display_type = "WIRE"
    bo = dome.modifiers.new("opening", "BOOLEAN"); bo.operation = "DIFFERENCE"; bo.object = cut; bo.solver = "EXACT"
    box("opening-dark", (0.35, 0.02, 0.115), (0, -D / 2 + 0.11, 0.955), black)
    # the label: plain text, painted on the band
    cu = bpy.data.curves.new("label", "FONT"); cu.body = label; cu.align_x = "CENTER"; cu.align_y = "CENTER"
    cu.size = 0.07; cu.extrude = 0.0008; cu.materials.append(paint)
    t = bpy.data.objects.new("label", cu); t.rotation_euler = (math.pi / 2, 0, 0); t.location = (0, -(D / 2 + 0.0055), 0.64)
    col.objects.link(t)
    return col

def place_instance(col, loc, facing_dir, name):
    e = bpy.data.objects.new(name, None); e.instance_type = "COLLECTION"; e.instance_collection = col
    e.location = loc; e.rotation_euler = (0, 0, math.atan2(facing_dir.x, -facing_dir.y))   # its -Y toward facing_dir
    scene.collection.objects.link(e); return e

def clear_at(p, z, up=2.3):
    """True if nothing stands above the deck at p (a pole, a sign post, a bench): a ray down from up metres above it."""
    dg = bpy.context.evaluated_depsgraph_get()
    ok, loc, *_ = scene.ray_cast(dg, Vector((p.x, p.y, z + up)), Vector((0, 0, -1)))
    return (not ok) or loc.z < z + 0.04

def place_on(F, c, u, d, col, facing_deg, name, step=0.7):
    for k in range(6):
        p = frame_point(F, c, u + k * step, d)
        if clear_at(p, F["z"]): break
    a = math.radians(facing_deg)
    fd = F["A"] * math.cos(a) + F["B"] * F["edge"] * math.sin(a)
    return place_instance(col, p, fd, name)

SKIN = {"f0c9ae", "e6b894", "d9a47c", "c68a5e", "a86b42", "8a5433", "6b3f26", "4a2c1b"}     # assets/people.js SKIN, HAIR, GREY
HAIR = {"17120f", "2e1f16", "5a3a22", "c9a25c", "7a3b1e", "0f0f12", "3b2a1e", "9a9a9a", "c8c8c8", "e0ddd5", "b0aca4"}

def people_library(path):
    """The people GLB's figures, each as its own collection (not in the scene; placed as instances), with skin, hair and
    cloth shaded as such."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in bpy.data.objects if o not in before]
    lib = {}
    for top in [o for o in new if o.parent is None]:
        col = bpy.data.collections.new("ppl:" + top.name)
        for o in [top] + list(top.children_recursive):
            for uc in list(o.users_collection): uc.objects.unlink(o)
            col.objects.link(o)
        top.location = (0, 0, 0); lib[top.name] = col
    for m in bpy.data.materials:
        if not m.name.startswith("ppl-") or not m.use_nodes: continue
        bs = next((x for x in m.node_tree.nodes if x.type == "BSDF_PRINCIPLED"), None)
        if not bs: continue
        hx = m.name[4:10]
        if hx in SKIN:
            bs.inputs["Roughness"].default_value = 0.5; bs.inputs["Subsurface Weight"].default_value = 0.2
            bs.inputs["Subsurface Radius"].default_value = (1.0, 0.35, 0.2); bs.inputs["Subsurface Scale"].default_value = 0.008
        elif hx in HAIR:
            bs.inputs["Roughness"].default_value = 0.45; bs.inputs["Specular IOR Level"].default_value = 0.6
        else:                                                 # cloth: rough, with a soft sheen at grazing angles
            bs.inputs["Roughness"].default_value = 0.82; bs.inputs["Sheen Weight"].default_value = 0.45
            bs.inputs["Sheen Roughness"].default_value = 0.45
    return lib

if not PLAIN:
    c = tb(meta["camera"]).xy
    dg = bpy.context.evaluated_depsgraph_get()
    ok, hit, _, _, deck, _ = scene.ray_cast(dg, Vector((c.x, c.y, tb(meta["camera"]).z)), Vector((0, 0, -1)))
    if not ok: sys.exit("nothing under the camera: no platform to dress")
    deck_mat = deck.material_slots[0].material
    near = deck_frame(deck, c)
    frames = {"near": near}
    # the other decks of the same material near the camera: the far platform (the nearest one)
    others = [o for o in scene.objects if o.type == "MESH" and o is not deck and any(sl.material == deck_mat for sl in o.material_slots) and near_verts(o, c)]
    if others:
        far = min(others, key=lambda o: min((v.xy - c).length for v in near_verts(o, c)))
        frames["far"] = deck_frame(far, c)
        if frames["far"]["A"].dot(near["A"]) < 0: frames["far"]["A"] *= -1
    print("platform:", deck.name, "width %.2f" % near["width"], "edge", near["edge"], "strip", near["strip"] and near["strip"].name,
          "far:", frames.get("far", {}).get("deck") and frames["far"]["deck"].name)
    strip_mat = tactile_strip(near, c); painted = {}
    for F in frames.values():
        cm = aged_concrete(F, c)
        for sl in F["deck"].material_slots:
            if sl.material == deck_mat: sl.link = "OBJECT"; sl.material = cm
        for o in F["kit"]:
            for sl in o.material_slots:
                mm = sl.material
                if o is F["strip"] and is_yellow(mat_color(mm)): sl.link = "OBJECT"; sl.material = strip_mat; continue
                if is_unlit(mm):
                    if mm.name not in painted: painted[mm.name] = unlit_to_paint(mm)
                    sl.link = "OBJECT"; sl.material = painted[mm.name]
                elif mm and not mm.get("aged"):
                    lo, hi = world_bounds(o)
                    if hi.z - lo.z > 0.5: age_vertical(mm); mm["aged"] = 1
    # bins: a pair against the back of this platform a few metres behind the camera, and another farther ahead
    trash, recyc = bin_kind("Trash", (0.03, 0.03, 0.032)), bin_kind("Recycling", (0.01, 0.13, 0.5))
    back = near["width"] - 0.36
    for i, u in enumerate((-4.6, 19.5)):
        place_on(near, c, u, back, trash, 90, f"bin-trash-{i}")
        place_on(near, c, u + 0.64, back, recyc, 90, f"bin-recycling-{i}")
    if PEOPLE_GLB:
        lib = people_library(PEOPLE_GLB); n = 0
        for kind, seed, stride, which, u, w, face in PEOPLE:
            F = frames.get(which); col = lib.get(f"{kind}-{seed}-{stride}")
            if not F or not col: print("person left out:", kind, seed, which); continue
            d = F["d0"] + 0.35 + w * (F["width"] - F["d0"] - 0.7)
            place_on(F, c, u, d, col, face, f"person-{kind}-{seed}", 0.5); n += 1
        print("people placed:", n)

# ---- compositor: haze, glare, color, grain ----
view = scene.view_layers[0]; view.use_pass_mist = True; view.use_pass_environment = True
ct = bpy.data.node_groups.new("finish", "CompositorNodeTree"); scene.compositing_node_group = ct
C = ct.nodes; CL = ct.links
rl = C.new("CompositorNodeRLayers")
gout = C.new("NodeGroupOutput"); ct.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
def mixc(a, b, fac, blend="MIX"):
    m = C.new("ShaderNodeMix"); m.data_type = "RGBA"; m.blend_type = blend
    CL.new(a, m.inputs["A"]) if not isinstance(a, tuple) else setattr(m.inputs["A"], "default_value", a)
    CL.new(b, m.inputs["B"]) if not isinstance(b, tuple) else setattr(m.inputs["B"], "default_value", b)
    CL.new(fac, m.inputs["Factor"]) if not isinstance(fac, (int, float)) else setattr(m.inputs["Factor"], "default_value", fac)
    return m.outputs["Result"]
def math_(op, a, b):
    m = C.new("ShaderNodeMath"); m.operation = op
    for i, v in enumerate((a, b)):
        if isinstance(v, (int, float)): m.inputs[i].default_value = v
        else: CL.new(v, m.inputs[i])
    return m.outputs[0]
# the picture over the sky (the film is transparent; the environment pass is the sky behind it)
sky_bg = rl.outputs["Env"] if "Env" in rl.outputs else rl.outputs["Environment"]
if not PLAIN:
    # the sky a little deeper and more saturated (the picture over it is left alone)
    try:
        hs = C.new("CompositorNodeHueSat"); CL.new(sky_bg, hs.inputs["Image"])
        hs.inputs["Saturation"].default_value = 1.3; hs.inputs["Value"].default_value = 0.93
        sky_bg = hs.outputs["Image"]
    except Exception as e: print("sky grade skipped:", e)
over = mixc(sky_bg, rl.outputs["Image"], rl.outputs["Alpha"])
# aerial perspective: surfaces fade toward the haze with distance (the mist pass), the sky left alone
hz = meta.get("haze", {}).get("color", "#c4d3e0").lstrip("#")
srgb = [int(hz[i:i + 2], 16) / 255 for i in (0, 2, 4)]
lin = tuple(((c + 0.055) / 1.055) ** 2.4 if c > 0.04045 else c / 12.92 for c in srgb) + (1,)
fac = math_("MULTIPLY", math_("MULTIPLY", rl.outputs["Mist"], rl.outputs["Alpha"]), 0.6)
hazed = mixc(over, tuple(x * 0.9 for x in lin[:3]) + (1,), fac)
# fog glow on the brightest highlights only (lamps, sun glints)
gl = C.new("CompositorNodeGlare")
gl.inputs["Type"].default_value = "Fog Glow"; gl.inputs["Threshold"].default_value = 4.0
gl.inputs["Strength"].default_value = 0.6; gl.inputs["Size"].default_value = 0.5
CL.new(hazed, gl.inputs["Image"])
# a touch of warmth (lift / gamma / gain)
cb = C.new("CompositorNodeColorBalance")
graded = gl.outputs["Image"]
if not PLAIN:
    # more contrast: an S curve (darker darks, highlights held), and a touch more color
    try:
        cv = C.new("CompositorNodeCurveRGB"); CL.new(graded, cv.inputs["Image"])
        cc = cv.mapping.curves[3]; cc.points[0].location = (0, 0); cc.points[1].location = (1, 1)
        cc.points.new(0.22, 0.17); cc.points.new(0.7, 0.74); cv.mapping.update()
        graded = cv.outputs["Image"]
        hs2 = C.new("CompositorNodeHueSat"); CL.new(graded, hs2.inputs["Image"]); hs2.inputs["Saturation"].default_value = 1.08
        graded = hs2.outputs["Image"]
    except Exception as e: print("contrast curve skipped:", e)
CL.new(graded, cb.inputs["Image"]); cb.inputs["Factor"].default_value = 1.0
cols = [s for s in cb.inputs if s.type == "RGBA"]       # Lift, Gamma, Gain (then offset/power/slope)
for s in cols:
    if s.name == "Lift": s.default_value = (1.0, 0.995, 0.985, 1)
    if s.name == "Gamma": s.default_value = (1.01, 1.0, 0.985, 1)
    if s.name == "Gain": s.default_value = (1.02, 1.0, 0.97, 1)
# grain: fine noise, a different seed (W) per face so the faces don't repeat one pattern
noise = C.new("ShaderNodeTexNoise"); noise.noise_dimensions = "4D"
noise.inputs["Scale"].default_value = SIZE / 2.2; noise.inputs["Detail"].default_value = 0
grain = math_("MULTIPLY", math_("SUBTRACT", noise.outputs["Factor"], 0.5), 0.035)
final = mixc(cb.outputs["Image"], (0, 0, 0, 1), 1.0, "ADD")
add = final.node; CL.new(grain, add.inputs["B"])       # (a grey of value `grain` added to every channel)
CL.new(final, gout.inputs[0])

# ---- one-sided surfaces, as WebGL draws them ----
# The film's one-sided materials (three's FrontSide, glTF's doubleSided false) are drawn from the front only: WebGL
# culls back faces. Blender's backface culling is viewport-only, so Cycles drew them from behind too, and a sign made
# of two one-sided planes back to back (twoSided() in assets/cab-ride.js) read both ways at once, its text over its own
# mirror image (Steven, 2026-12-13, the Chicago/Halsted name signs). So every material the importer marked for culling
# turns into a Transparent BSDF on its back faces (Geometry > Backfacing), for camera and light rays alike.
def cull_backfaces(m):
    if not (m.use_nodes and getattr(m, "use_backface_culling", False)): return False
    N, L = m.node_tree.nodes, m.node_tree.links
    out = next((n for n in N if n.type == "OUTPUT_MATERIAL" and n.is_active_output), None)
    if not out or not out.inputs["Surface"].is_linked: return False
    src = out.inputs["Surface"].links[0].from_socket
    geo, see, mix = N.new("ShaderNodeNewGeometry"), N.new("ShaderNodeBsdfTransparent"), N.new("ShaderNodeMixShader")
    L.new(geo.outputs["Backfacing"], mix.inputs["Fac"])
    L.new(src, mix.inputs[1]); L.new(see.outputs["BSDF"], mix.inputs[2])
    L.new(mix.outputs["Shader"], out.inputs["Surface"])
    return True
print("one-sided materials:", sum(cull_backfaces(m) for m in bpy.data.materials))

# ---- --mask: the same scene and cameras, but only where the sky shows (the alpha; nothing lit, no compositor, a few
# samples), for laying the clouds into finished faces (tools/cloud-faces.mjs) without a new full render. Transparent
# surfaces (the one-sided materials' backs, cut-out textures) still let the sky through, as in the full render.
if MASK:
    cy.samples = opt("--samples", 16); cy.use_adaptive_sampling = False; cy.use_denoising = False
    cy.max_bounces = cy.diffuse_bounces = cy.glossy_bounces = cy.transmission_bounces = 0
    scene.render.use_compositing = False
    for o in bpy.data.objects:
        if o.type == "LIGHT": o.hide_render = True
# ---- the six cameras, as cubemap.mjs's FACES ----
cam_pos = tb(meta["camera"])
cd = bpy.data.cameras.new("face"); cd.type = "PERSP"; cd.angle = math.pi / 2; cd.sensor_fit = "HORIZONTAL"
cd.clip_start = 0.05; cd.clip_end = 15000
co = bpy.data.objects.new("face", cd); scene.collection.objects.link(co); scene.camera = co
times = {}
for i, (name, f) in enumerate(meta["faces"].items()):
    if ONLY and name not in ONLY.split(","): continue
    fwd, up = tb(f[:3]).normalized(), tb(f[3:]).normalized()
    right = fwd.cross(up).normalized()
    rot = Matrix((right, up, -fwd)).transposed()          # camera's local x, y, z as columns: it looks down -z, up is +y
    co.matrix_world = Matrix.Translation(cam_pos) @ rot.to_4x4()
    noise.inputs["W"].default_value = i * 7.3
    scene.render.filepath = os.path.join(out, name + ".png")
    t1 = time.time()
    bpy.ops.render.render(write_still=True)
    times[name] = round(time.time() - t1, 1)
    print(f"face {name}: {times[name]} s", flush=True)
json.dump({"at": meta["at"], "look": meta["look"], "size": SIZE, "samples": SAMPLES, "seconds": times}, open(os.path.join(out, "faces.json"), "w"), indent=1)
print("done", json.dumps(times))
