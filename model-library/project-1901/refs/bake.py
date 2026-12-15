"""
Bake the 1901 Project's light into a GLB: the "Blender look" of tools/blender-pano.py, for the Development Map.

  blender -b -P model-library/project-1901/refs/bake.py -- <in.glb> <out.glb> [--size 2048] [--samples 96] [--atlases 5]
                                             [--quality 85] [--exposure 0.0]

<in.glb> is the module exported for the bake (model-library/project-1901/refs/views.mjs --flat: the trees' instances expanded, the
module's painted-in shading dropped). The steps:

1. Import; every mesh's transform applied, so its vertices are local metres about PROJECT_1901_CENTRE (three's x east,
   y up, z south; Blender's x east, y north, z up), and the export puts them back the same way.
2. Materials rebuilt as Principled BSDFs on the module's own textures, with blender-pano.py's treatments: bevelled
   normals on hard edges, noise in the roughness and a fine noise bump on the concrete and masonry, a slight patchiness
   in the plazas' and sidewalks' colour, and a grime gradient on walls the bottom 1.6 m above the street.
3. Light as blender-pano.py's: a physical sky (multiple scattering where this Blender has it, else Nishita) and a sun
   lamp from the module's SUN (0.42, 0.78, 0.46), 1 degree wide (soft shadows). AO and bounce light come with Cycles.
4. The buildings and the ground: the meshes split into --atlases groups of about equal area (each mesh whole), each
   group joined into one object with a second UV set (smart UV project, with margin), and Cycles' Combined pass (diffuse
   and transmission, direct and indirect, no view-dependent gloss) baked into a float image, then denoised
   (OpenImageDenoise, with a baked albedo as its guide) and written through AgX as a JPEG.
5. The trees: baked into their vertex colours instead (a canopy's few triangles need no texture), through AgX the same
   way.
6. Every material made unlit (KHR_materials_unlit): the atlas texture on the lightmap UVs, or the trees' vertex colours.
   The module's UV set and textures are dropped. Writes <out.glb> and <out>.json (counts, sizes, times).

CPU only. Prints the time of each step.
"""
import bpy, json, math, os, sys, time
import numpy as np
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
if len(argv) < 2:
    sys.exit("usage: blender -b -P bake.py -- <in.glb> <out.glb> [--size 2048] [--samples 96] [--atlases 5] [--quality 85] [--exposure 0]")
src, dst = os.path.abspath(argv[0]), os.path.abspath(argv[1])
def opt(name, default):
    return type(default)(argv[argv.index(name) + 1]) if name in argv else default
SIZE, SAMPLES, ATLASES = opt("--size", 2048), opt("--samples", 96), opt("--atlases", 5)
QUALITY, EXPOSURE = opt("--quality", 85), opt("--exposure", 0.0)
assert SIZE <= 2048 and ATLASES <= 6
SUN = (0.42, 0.78, 0.46)                                   # project-1901.js's SUN, three's axes
tb = lambda v: Vector((v[0], -v[2], v[1]))                 # three's axes to Blender's
T0 = time.time(); times = {}
def lap(name):
    times[name] = round(time.time() - T0, 1); print(f"[{times[name]:7.1f} s] {name}", flush=True)
outdir = os.path.dirname(dst); stem = os.path.splitext(os.path.basename(dst))[0]
os.makedirs(outdir, exist_ok=True)

# ---- 1. import, transforms applied ----
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src, merge_vertices=False)
scene = bpy.context.scene
meshes = [o for o in scene.objects if o.type == "MESH"]
for o in meshes:
    o.data = o.data.copy() if o.data.users > 1 else o.data
    o.data.transform(o.matrix_world); o.parent = None; o.matrix_world.identity()
for o in [o for o in scene.objects if o.type != "MESH"]: bpy.data.objects.remove(o)
lap(f"imported {len(meshes)} meshes, {len(bpy.data.materials)} materials")

"""
Turn every face toward the open air (coordinator's fix, 2026-12-13). The module winds many faces backward (most roofs and
ground faces point down); Three.js draws both sides, so the map never shows it, but a Cycles bake lights a face only from
the side its normal points to, so the first bake came out lit by the blue sky alone. For each face, cast a ray each way
from just off its centre: the side that escapes (no hit within 300 m) or runs farther is outside, and the normal is
flipped to point there. Faces whose two sides tie (thin parts in the open, like signs and the terrace's guard) are kept.
"""
deps = bpy.context.evaluated_depsgraph_get()
flipped = 0
for o in meshes:
    me = o.data; to_flip = []
    for p in me.polygons:
        c, n = p.center, p.normal
        if n.length < 0.5: continue
        def reach(d):
            hit, loc, *_ = scene.ray_cast(deps, c + d * 0.02, d, distance=300.0)
            return 300.0 if not hit else (loc - c).length
        # Ground-level horizontal faces (paving, lawns, grates, beds) always face up: nothing is below them, so the
        # rays can't tell, and a tree's crown above one would otherwise turn it down
        if abs(n.z) > 0.7 and c.z < 0.6:
            if n.z < 0: to_flip.append(p.index)
            continue
        out, back = reach(n), reach(-n)
        if back > out + 0.5: to_flip.append(p.index)
    if to_flip:
        for i in to_flip: me.polygons[i].flip()
        me.update(); flipped += len(to_flip)
lap(f"normals: {flipped} faces turned toward the open air")

# ---- 2. materials ----
def kind_of(name):
    n = name.lower()
    if n.startswith("trees-"): return "tree"
    if any(k in n for k in ("lawn", "sedum", "bed")): return "plant"
    if any(k in n for k in ("plaza", "walk", "paver")): return "paving"
    if any(k in n for k in ("glass", "sign", "soffit")): return "plain"
    if any(k in n for k in ("roof", "gdeck", "ucflat")): return "roof"
    if any(k in n for k in ("rail", "screen", "ribs", "panel", "grate")): return "metal"
    return "masonry"                                        # the precast, brick, cores, storefront frames

def node_tex(m):
    return next((n.image for n in m.node_tree.nodes if n.type == "TEX_IMAGE" and n.image), None) if m.use_nodes else None

def rebuild(m, obj):
    kind = kind_of(obj.name if obj.name.startswith("trees-") else m.name)
    img = node_tex(m)
    m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes, nt.links; N.clear()
    out = N.new("ShaderNodeOutputMaterial"); bs = N.new("ShaderNodeBsdfPrincipled"); L.new(bs.outputs[0], out.inputs["Surface"])
    bs.inputs["Roughness"].default_value = {"metal": 0.55, "plain": 0.5}.get(kind, 0.85)
    bs.inputs["Metallic"].default_value = 0.0
    if kind == "tree":
        ca = N.new("ShaderNodeVertexColor"); ca.layer_name = obj.data.color_attributes[0].name if len(obj.data.color_attributes) else ""
        base = ca.outputs["Color"]
    elif img is not None:
        uv = N.new("ShaderNodeUVMap"); uv.uv_map = obj.data.uv_layers[0].name
        t = N.new("ShaderNodeTexImage"); t.image = img; t.interpolation = "Linear"; L.new(uv.outputs[0], t.inputs["Vector"])
        base = t.outputs["Color"]
    else:
        base = None
    geo = N.new("ShaderNodeNewGeometry")
    nrm = None
    if kind not in ("tree", "plant"):                       # bevelled normals: hard edges catch a line of light
        bev = N.new("ShaderNodeBevel"); bev.samples = 4; bev.inputs["Radius"].default_value = 0.08 if kind != "plain" else 0.03
        nrm = bev.outputs["Normal"]
    if kind in ("paving", "masonry", "roof"):              # roughness varying over a metre or so, a fine noise bump
        nz = N.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 1.4; nz.inputs["Detail"].default_value = 6
        L.new(geo.outputs["Position"], nz.inputs["Vector"])
        mr = N.new("ShaderNodeMapRange"); mr.inputs["To Min"].default_value = 0.67; mr.inputs["To Max"].default_value = 0.93
        L.new(nz.outputs[0], mr.inputs["Value"]); L.new(mr.outputs["Result"], bs.inputs["Roughness"])
        fine = N.new("ShaderNodeTexNoise"); fine.inputs["Scale"].default_value = 60; fine.inputs["Detail"].default_value = 8
        L.new(geo.outputs["Position"], fine.inputs["Vector"])
        bump = N.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.25; bump.inputs["Distance"].default_value = 0.01
        L.new(fine.outputs[0], bump.inputs["Height"])
        if nrm is not None: L.new(nrm, bump.inputs["Normal"])
        nrm = bump.outputs["Normal"]
    if nrm is not None: L.new(nrm, bs.inputs["Normal"])
    if base is not None and kind == "paving":               # concrete: broad, gentle patches a few per cent lighter or darker
        pn = N.new("ShaderNodeTexNoise"); pn.inputs["Scale"].default_value = 0.12; pn.inputs["Detail"].default_value = 3
        L.new(geo.outputs["Position"], pn.inputs["Vector"])
        mix = N.new("ShaderNodeMix"); mix.data_type = "RGBA"; mix.blend_type = "OVERLAY"; mix.inputs["Factor"].default_value = 0.18
        L.new(base, mix.inputs["A"]); L.new(pn.outputs["Color"], mix.inputs["B"]); base = mix.outputs["Result"]
    if base is not None and kind in ("masonry", "metal", "plain", "paving"):
        # grime: darker toward the street on walls (the bottom 1.6 m), broken up by noise; none on flat ground
        sep = N.new("ShaderNodeSeparateXYZ"); L.new(geo.outputs["Position"], sep.inputs["Vector"])
        h = N.new("ShaderNodeMapRange"); h.inputs["From Min"].default_value = 0.0; h.inputs["From Max"].default_value = 1.6
        h.inputs["To Min"].default_value = 1.0; h.inputs["To Max"].default_value = 0.0; h.clamp = True
        L.new(sep.outputs["Z"], h.inputs["Value"])
        sn = N.new("ShaderNodeSeparateXYZ"); L.new(geo.outputs["Normal"], sn.inputs["Vector"])
        up = N.new("ShaderNodeMath"); up.operation = "ABSOLUTE"; L.new(sn.outputs["Z"], up.inputs[0])
        side = N.new("ShaderNodeMath"); side.operation = "SUBTRACT"; side.inputs[0].default_value = 1.0; L.new(up.outputs[0], side.inputs[1])
        gn = N.new("ShaderNodeTexNoise"); gn.inputs["Scale"].default_value = 3.0; L.new(geo.outputs["Position"], gn.inputs["Vector"])
        f = N.new("ShaderNodeMath"); f.operation = "MULTIPLY"; L.new(h.outputs["Result"], f.inputs[0]); L.new(gn.outputs[0], f.inputs[1])
        f2 = N.new("ShaderNodeMath"); f2.operation = "MULTIPLY"; L.new(f.outputs[0], f2.inputs[0]); L.new(side.outputs[0], f2.inputs[1])
        k = N.new("ShaderNodeMath"); k.operation = "MULTIPLY"; k.inputs[1].default_value = 0.5; L.new(f2.outputs[0], k.inputs[0])
        g = N.new("ShaderNodeMix"); g.data_type = "RGBA"; g.blend_type = "MULTIPLY"; g.inputs["B"].default_value = (0.32, 0.29, 0.25, 1)
        L.new(base, g.inputs["A"]); L.new(k.outputs[0], g.inputs["Factor"]); base = g.outputs["Result"]
    if base is not None: L.new(base, bs.inputs["Base Color"])
    return kind

kinds = {}
for o in meshes:
    for slot in o.material_slots:
        if slot.material and not slot.material.get("rebuilt"):
            k = rebuild(slot.material, o); slot.material["rebuilt"] = 1; kinds[k] = kinds.get(k, 0) + 1
print("materials:", kinds)
lap("materials rebuilt")

# ---- 3. render settings, sky and sun ----
scene.render.engine = "CYCLES"
cy = scene.cycles
cy.device = "CPU"; cy.samples = SAMPLES
cy.max_bounces = 6; cy.diffuse_bounces = 3; cy.glossy_bounces = 2; cy.transmission_bounces = 4
cy.caustics_reflective = cy.caustics_refractive = False; cy.sample_clamp_indirect = 8
try:
    scene.view_settings.view_transform = "AgX"; scene.view_settings.look = "AgX - Medium High Contrast"
except TypeError:
    try: scene.view_settings.view_transform = "Filmic"
    except TypeError: print("no AgX or Filmic view transform here; Standard")
scene.view_settings.exposure = EXPOSURE
sun_dir = tb(SUN).normalized()
world = bpy.data.worlds.new("sky"); scene.world = world; world.use_nodes = True
wn = world.node_tree.nodes; wn.clear()
sky = wn.new("ShaderNodeTexSky")
for t in ("MULTIPLE_SCATTERING", "NISHITA"):
    try: sky.sky_type = t; break
    except TypeError: pass
sky.sun_disc = False
sky.sun_elevation = math.asin(max(-1, min(1, sun_dir.z)))
sky.sun_rotation = math.atan2(sun_dir.x, sun_dir.y) % (2 * math.pi)
sky.altitude = 180.0; sky.air_density = 1.15
if hasattr(sky, "aerosol_density"): sky.aerosol_density = 0.55
elif hasattr(sky, "dust_density"): sky.dust_density = 0.55
bg = wn.new("ShaderNodeBackground"); bg.inputs["Strength"].default_value = 0.28
wo = wn.new("ShaderNodeOutputWorld")
world.node_tree.links.new(sky.outputs["Color"], bg.inputs["Color"]); world.node_tree.links.new(bg.outputs[0], wo.inputs["Surface"])
sun = bpy.data.lights.new("sun", "SUN"); sun.energy = 3.8; sun.angle = math.radians(1.0); sun.color = (1.0, 0.96, 0.9)
so = bpy.data.objects.new("sun", sun); scene.collection.objects.link(so)
so.rotation_euler = sun_dir.to_track_quat("Z", "Y").to_euler()
bk = scene.render.bake
bk.use_pass_direct = bk.use_pass_indirect = True
bk.use_pass_diffuse = bk.use_pass_transmission = bk.use_pass_emit = True; bk.use_pass_glossy = False
bk.margin = 6; bk.use_clear = True

def select_only(objs):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]

def join(objs, name):
    if len(objs) > 1:
        select_only(objs); bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active if len(objs) > 1 else objs[0]
    o.name = o.data.name = name
    return o

def through_agx(pixels_rgba, w, h, path, fmt="JPEG"):
    """A float RGBA buffer (scene-linear) written through the scene's view transform (AgX), denoised first if albedo given."""
    img = bpy.data.images.new("tmp-" + os.path.basename(path), w, h, float_buffer=True)
    img.pixels.foreach_set(pixels_rgba)
    s = scene.render.image_settings; s.file_format = fmt; s.color_mode = "RGB"
    if fmt == "JPEG": s.quality = QUALITY
    else: s.color_depth = "16"
    img.save_render(path, scene=scene)
    bpy.data.images.remove(img)

def denoise(beauty, albedo):
    """OpenImageDenoise on a baked image, with the baked albedo as its guide, through the compositor (no 3D render:
    there is no Render Layers node). Returns the denoised float pixels, or the raw ones if this fails."""
    try:
        scene.use_nodes = True; ct = scene.node_tree; ct.nodes.clear()
        a = ct.nodes.new("CompositorNodeImage"); a.image = beauty
        b = ct.nodes.new("CompositorNodeImage"); b.image = albedo
        d = ct.nodes.new("CompositorNodeDenoise"); d.use_hdr = True
        if hasattr(d, "prefilter"): d.prefilter = "ACCURATE"
        v = ct.nodes.new("CompositorNodeViewer"); c = ct.nodes.new("CompositorNodeComposite")
        ct.links.new(a.outputs["Image"], d.inputs["Image"]); ct.links.new(b.outputs["Image"], d.inputs["Albedo"])
        ct.links.new(d.outputs[0], c.inputs[0]); ct.links.new(d.outputs[0], v.inputs[0])
        scene.render.resolution_x, scene.render.resolution_y = beauty.size; scene.render.resolution_percentage = 100
        bpy.ops.render.render(write_still=False)
        r = bpy.data.images["Viewer Node"]
        px = np.empty(beauty.size[0] * beauty.size[1] * 4, np.float32); r.pixels.foreach_get(px)
        if not px[0::4].any(): raise RuntimeError("empty viewer")
        return px
    except Exception as e:
        print("denoise skipped:", e)
        px = np.empty(beauty.size[0] * beauty.size[1] * 4, np.float32); beauty.pixels.foreach_get(px); return px

def area(o):
    return sum(p.area for p in o.data.polygons)

# ---- 4. the buildings and the ground: atlases ----
trees = [o for o in meshes if o.name.startswith("trees-")]
rest = sorted([o for o in meshes if o not in trees], key=area, reverse=True)
bins = [[[], 0.0] for _ in range(ATLASES)]
for o in rest:
    b = min(bins, key=lambda x: x[1]); b[0].append(o); b[1] += area(o)
print("atlas areas (m2):", [round(b[1]) for b in bins])
atlases, report = [], []
for i, (objs, a) in enumerate(bins):
    if not objs: continue
    names = [o.name for o in objs]
    o = join(objs, f"baked-{i + 1}")
    uv0 = o.data.uv_layers[0].name
    lm = o.data.uv_layers.new(name="lightmap"); o.data.uv_layers.active = lm
    select_only([o]); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.004, area_weight=0.0, correct_aspect=True, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    lap(f"atlas {i + 1}: {len(names)} meshes, {round(a)} m2, {len(o.data.polygons)} faces, UVs")
    beauty = bpy.data.images.new(f"bake-{i + 1}", SIZE, SIZE, float_buffer=True)
    albedo = bpy.data.images.new(f"albedo-{i + 1}", SIZE, SIZE, float_buffer=True)
    for img, typ in ((albedo, "DIFFUSE"), (beauty, "COMBINED")):
        for slot in o.material_slots:
            nt = slot.material.node_tree
            t = nt.nodes.get("bake-target") or nt.nodes.new("ShaderNodeTexImage"); t.name = "bake-target"; t.image = img
            for n in nt.nodes: n.select = False
            t.select = True; nt.nodes.active = t
        select_only([o])
        if typ == "DIFFUSE":
            cy.samples = 1
            bpy.ops.object.bake(type="DIFFUSE", pass_filter={"COLOR"}, uv_layer="lightmap", margin=6, use_clear=True)
        else:
            cy.samples = SAMPLES
            bpy.ops.object.bake(type="COMBINED", uv_layer="lightmap", margin=6, use_clear=True)
    lap(f"atlas {i + 1}: baked")
    px = denoise(beauty, albedo)
    jpg = os.path.join(outdir, f"{stem}-atlas-{i + 1}.jpg")
    through_agx(px, SIZE, SIZE, jpg)
    lap(f"atlas {i + 1}: denoised, written {os.path.getsize(jpg)} bytes")
    # unlit: the atlas straight to the output (the glTF exporter reads that as KHR_materials_unlit)
    m = bpy.data.materials.new(f"baked-{i + 1}"); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial"); uv = nt.nodes.new("ShaderNodeUVMap"); uv.uv_map = "lightmap"
    t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(jpg); t.image.colorspace_settings.name = "sRGB"
    nt.links.new(uv.outputs[0], t.inputs["Vector"]); nt.links.new(t.outputs["Color"], out.inputs["Surface"])
    o.data.materials.clear(); o.data.materials.append(m)
    o.data.uv_layers.remove(o.data.uv_layers[uv0])
    for ca in list(o.data.color_attributes): o.data.color_attributes.remove(ca)
    bpy.data.images.remove(beauty); bpy.data.images.remove(albedo)
    atlases.append(o); report.append({"atlas": jpg, "meshes": names, "area_m2": round(a), "bytes": os.path.getsize(jpg)})

# ---- 5. the trees: baked into their vertex colours ----
if trees:
    t = join(trees, "baked-trees")
    tint = t.data.color_attributes[0].name if len(t.data.color_attributes) else None
    bake_attr = t.data.color_attributes.new("baked", "FLOAT_COLOR", "CORNER")
    t.data.color_attributes.active_color = bake_attr
    select_only([t]); cy.samples = SAMPLES
    bpy.ops.object.bake(type="COMBINED", target="VERTEX_COLORS")
    n = len(bake_attr.data); w = 1024; h = (n + w - 1) // w
    c = np.empty(n * 4, np.float32); bake_attr.data.foreach_get("color", c)
    px = np.ones(w * h * 4, np.float32); px[:n * 4] = c
    png = os.path.join(outdir, f"{stem}-trees-tmp.png")
    through_agx(px, w, h, png, "PNG")
    im = bpy.data.images.load(png); q = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(q)
    q = q[:n * 4]                                           # the PNG holds sRGB-encoded values: back to linear
    q = np.where(q <= 0.04045, q / 12.92, ((q + 0.055) / 1.055) ** 2.4).astype(np.float32); q[3::4] = 1.0
    bake_attr.data.foreach_set("color", q)
    bpy.data.images.remove(im); os.remove(png)
    if tint: t.data.color_attributes.remove(t.data.color_attributes[tint])
    for uvl in list(t.data.uv_layers): t.data.uv_layers.remove(uvl)
    t.data.color_attributes.active_color = t.data.color_attributes["baked"]
    t.data.color_attributes.render_color_index = t.data.color_attributes.active_color_index   # (the one exported as COLOR_0)
    m = bpy.data.materials.new("baked-trees"); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial"); ca = nt.nodes.new("ShaderNodeVertexColor"); ca.layer_name = "baked"
    nt.links.new(ca.outputs["Color"], out.inputs["Surface"])
    t.data.materials.clear(); t.data.materials.append(m)
    lap(f"trees: {len(t.data.polygons)} faces baked into vertex colours")

# ---- 6. export ----
for o in list(scene.objects):
    if o.type != "MESH": bpy.data.objects.remove(o)
for m in [m for m in bpy.data.materials if not m.name.startswith("baked")]: bpy.data.materials.remove(m)
kw = dict(filepath=dst, export_format="GLB", export_yup=True, export_apply=True, export_texcoords=True, export_normals=False,
          export_colors=True, export_image_format="AUTO", export_jpeg_quality=QUALITY)
try: bpy.ops.export_scene.gltf(**kw)
except TypeError:
    kw.pop("export_colors"); kw["export_vertex_color"] = "ACTIVE"; bpy.ops.export_scene.gltf(**kw)
lap("exported")
tris = sum(len(p.vertices) - 2 for o in scene.objects if o.type == "MESH" for p in o.data.polygons)
json.dump({"file": os.path.basename(dst), "bytes": os.path.getsize(dst), "triangles": tris, "materials": len(atlases) + (1 if trees else 0),
           "atlases": report, "atlas_px": SIZE, "samples": SAMPLES, "sun_three": SUN, "exposure": EXPOSURE,
           "view_transform": scene.view_settings.view_transform, "look": scene.view_settings.look, "seconds": times,
           "origin": [-87.674174, 41.880678], "axes": "x east, y up, z south; metres about PROJECT_1901_CENTRE; unlit (KHR_materials_unlit)"},
          open(os.path.splitext(dst)[0] + ".json", "w"), indent=1)
print("done", os.path.getsize(dst), "bytes,", tris, "triangles")
