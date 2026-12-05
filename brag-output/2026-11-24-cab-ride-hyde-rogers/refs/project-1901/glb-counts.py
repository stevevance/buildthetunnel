# Count a GLB's triangles, meshes and materials from its JSON chunk:  python3 -I glb-counts.py file.glb
import json, struct, sys
b = open(sys.argv[1], "rb").read()
n = struct.unpack("<I", b[12:16])[0]
j = json.loads(b[20:20 + n])
tris = 0
for m in j["meshes"]:
    for p in m["primitives"]:
        a = j["accessors"][p["indices"]] if "indices" in p else j["accessors"][p["attributes"]["POSITION"]]
        tris += a["count"] // 3
print(json.dumps({"triangles": tris, "meshes": len(j["meshes"]), "materials": len(j.get("materials", [])), "textures": len(j.get("textures", [])), "bytes": len(b)}))
