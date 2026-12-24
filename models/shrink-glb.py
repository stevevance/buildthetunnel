#!/usr/bin/env python3
"""
Shrink a model's GLB for the gallery without changing how it looks or which programs can open it:

  uv run --no-project --with numpy python models/shrink-glb.py <in.glb> <out.glb>

The films' exporter writes every triangle with three vertices of its own and colors as 32-bit floats. This shares the
vertices that are identical (an index buffer), stores colors as 16-bit whole numbers, and leaves out data that repeats.
Core glTF only: no compression extension, so Blender, SketchUp and the rest still open the file. Prints the sizes and
checks that every triangle's positions, normals and texture coordinates are bit for bit the same as before. The exception is
a model placed more than 1 km from its own origin: its positions are moved to the origin first (rounded to 32-bit floats), and
the check compares with those moved positions, so it doesn't test the move itself.
"""
import json, struct, sys
import numpy as np

DT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
N = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT2": 4, "MAT3": 9, "MAT4": 16}

src = open(sys.argv[1], "rb").read()
jl = struct.unpack("<I", src[12:16])[0]
g = json.loads(src[20:20 + jl])
blob = src[20 + jl + 8:]
views, accs = g["bufferViews"], g["accessors"]


def read(i):
    a = accs[i]
    if "sparse" in a or "bufferView" not in a:
        raise SystemExit("sparse accessor: not handled")
    v, t, n = views[a["bufferView"]], np.dtype(DT[a["componentType"]]), N[a["type"]]
    off, step = v.get("byteOffset", 0) + a.get("byteOffset", 0), v.get("byteStride") or t.itemsize * n
    if step == t.itemsize * n:
        return np.frombuffer(blob, t, a["count"] * n, off).reshape(-1, n)
    raw = np.frombuffer(blob, np.uint8, (a["count"] - 1) * step + t.itemsize * n, off)
    at = np.arange(a["count"])[:, None] * step + np.arange(t.itemsize * n)
    return raw[at].copy().view(t).reshape(-1, n)


# A model drawn in its film's coordinates sits kilometres from its own origin, with one node to bring it back. Viewers that
# measure instanced pieces (trees) by their first copy then frame an empty field: move the numbers themselves instead.
moved, by = {}, None
for n in g["nodes"]:
    t = n["matrix"][12:15] if "matrix" in n else n.get("translation")
    if t and max(map(abs, t)) > 1000 and n.get("children"):
        if by is not None or "matrix" in n and n["matrix"][:12] != [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0] or "rotation" in n or "scale" in n:
            raise SystemExit("a far-off node that isn't a plain move: not handled")
        by = np.array(t)
        kids = [g["nodes"][c] for c in n["children"]]
        if any(set(c) & {"matrix", "translation", "rotation", "scale", "children"} for c in kids):
            raise SystemExit("far-off node's children are placed themselves: not handled")
        n.pop("matrix", None), n.pop("translation", None)
        for c in kids:
            inst = c.get("extensions", {}).get("EXT_mesh_gpu_instancing")
            for i in [inst["attributes"]["TRANSLATION"]] if inst else [p["attributes"]["POSITION"] for p in g["meshes"][c["mesh"]]["primitives"]]:
                moved[i] = by
_read = read


def read(i):
    x = _read(i)
    return (x.astype(np.float64) + moved[i]).astype(np.float32) if i in moved else x


out, nviews, naccs, seen = bytearray(), [], [], {}


def add_view(data, **extra):
    while len(out) % 4:
        out.append(0)
    key = (bytes(data), tuple(sorted(extra.items())))
    if key in seen:
        return seen[key]
    nviews.append({"buffer": 0, "byteOffset": len(out), "byteLength": len(data), **extra})
    out.extend(data)
    seen[key] = len(nviews) - 1
    return seen[key]


def add_acc(arr, typ, comp, view_extra, **extra):
    a = {"bufferView": add_view(arr.tobytes(), **view_extra), "componentType": comp, "count": len(arr), "type": typ, **extra}
    naccs.append(a)
    return len(naccs) - 1


kept = {}


def keep(i):  # an accessor that isn't a mesh's (instances' places): copied as it is
    if i not in kept:
        a, arr = accs[i], read(i)
        extra = {k: v for k, v in a.items() if k not in ("bufferView", "byteOffset", "componentType", "count", "type")}
        kept[i] = add_acc(arr, a["type"], a["componentType"], {}, **extra)
    return kept[i]


done = {}
for m in g["meshes"]:
    for p in m["primitives"]:
        if p.get("mode", 4) != 4 or p.get("targets"):
            raise SystemExit("only plain triangles are handled")
        sig = (tuple(sorted(p["attributes"].items())), p.get("indices"))
        if sig not in done:
            names = list(p["attributes"])
            arrs = {}
            for k in names:
                a = accs[p["attributes"][k]]
                x = read(p["attributes"][k])
                if k.startswith("COLOR") and a["componentType"] == 5126 and x.min() >= 0 and x.max() <= 1:
                    x = np.rint(x * 65535).astype(np.uint16)
                    x = np.hstack([x, np.full((len(x), 4 - x.shape[1]), 65535, np.uint16)])   # 4 parts, so it stays aligned
                arrs[k] = x
            idx = read(p["indices"]).ravel().astype(np.int64) if "indices" in p else np.arange(len(arrs["POSITION"]))
            rows = np.hstack([np.ascontiguousarray(arrs[k]).view(np.uint8).reshape(len(arrs[k]), -1) for k in names])
            used = rows[idx]
            keys = np.ascontiguousarray(used).view(np.dtype((np.void, used.shape[1]))).ravel()
            _, first, inv = np.unique(keys, return_index=True, return_inverse=True)
            order = np.argsort(first)                       # vertices stay in the order they first appear
            rank = np.empty(len(order), np.int64); rank[order] = np.arange(len(order))
            new_idx, pick = rank[inv.ravel()], idx[first[order]]
            attrs = {}
            for k in names:
                x = arrs[k][pick]
                if not np.array_equal(x[new_idx].view(np.uint8), arrs[k][idx].view(np.uint8)):
                    raise SystemExit(f"{m.get('name')} {k}: triangles changed")
                a = accs[p["attributes"][k]]
                if x.dtype == np.uint16 and a["componentType"] == 5126:
                    attrs[k] = add_acc(x, "VEC4", 5123, {"target": 34962}, normalized=True)
                else:
                    extra = {"normalized": True} if a.get("normalized") else {}
                    if k == "POSITION":
                        extra.update(min=x.min(0).tolist(), max=x.max(0).tolist())
                    attrs[k] = add_acc(x, a["type"], a["componentType"], {"target": 34962}, **extra)
            small = len(pick) < 65535
            done[sig] = (attrs, add_acc(new_idx.astype(np.uint16 if small else np.uint32), "SCALAR", 5123 if small else 5125, {"target": 34963}))
        p["attributes"], p["indices"] = dict(done[sig][0]), done[sig][1]

for n in g.get("nodes", []):
    inst = n.get("extensions", {}).get("EXT_mesh_gpu_instancing")
    if inst:
        inst["attributes"] = {k: keep(v) for k, v in inst["attributes"].items()}
if g.get("animations") or g.get("skins"):
    raise SystemExit("animations and skins aren't handled")
for im in g.get("images", []):
    if "bufferView" in im:
        v = views[im["bufferView"]]
        o = v.get("byteOffset", 0)
        im["bufferView"] = add_view(blob[o:o + v["byteLength"]])

while len(out) % 4:
    out.append(0)
g["bufferViews"], g["accessors"], g["buffers"] = nviews, naccs, [{"byteLength": len(out)}]
j = json.dumps(g, separators=(",", ":"), ensure_ascii=False).encode()
j += b" " * (-len(j) % 4)
total = 12 + 8 + len(j) + 8 + len(out)
with open(sys.argv[2], "wb") as f:
    f.write(struct.pack("<4sII", b"glTF", 2, total) + struct.pack("<I4s", len(j), b"JSON") + j + struct.pack("<I4s", len(out), b"BIN\0") + out)
print(f"{sys.argv[1].split('/')[-1]}: {len(src) / 1e6:.1f} MB -> {total / 1e6:.1f} MB")
