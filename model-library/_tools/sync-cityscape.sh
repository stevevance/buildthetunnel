#!/usr/bin/env bash
# Copy model modules from model-library/<slug>/, and shared kits from model-library/_lib/<f>.js, to Chicago Cityscape's
# js/models/.
#   bash model-library/_tools/sync-cityscape.sh [--apply] [slug|kit ...]
# Without --apply, lists what differs and changes nothing. Only models Cityscape already has are synced (adding a new
# model to the Development Map is a separate, reviewed step). There a model is one of:
#   js/models/<slug>.js           a single file
#   js/models/<slug>/<slug>.js    a model with its own files: parts/*.js, or files beside the module (Bally's); all are synced
#   js/models/<slug>/index.js     the same, under the name Bally's has there
#   js/models/rle/<slug>.js       the Red Line Extension stations and their kits
# Imports are rewritten to wherever js/models/ keeps the file they name. A file whose imports js/models/ doesn't have is
# skipped, with the file to copy there first. A file only Cityscape has is never deleted, just named.
# Cityscape is its own repo with its own deploy: review and commit there.
set -euo pipefail
export LIB="$(cd "$(dirname "$0")/.." && pwd)"
export DEST="${CITYSCAPE_MODELS:-$HOME/Sites/Chicago Cityscape/js/models}"
[ -d "$DEST" ] || { echo "no $DEST" >&2; exit 1; }
exec python3 - "$@" <<'PY'
import difflib, os, re, sys
LIB, DEST = os.environ["LIB"], os.environ["DEST"]
apply = "--apply" in sys.argv[1:]
names = [a for a in sys.argv[1:] if a != "--apply"]
read = lambda p: open(p, encoding="utf-8").read()

def source(name):
    """Where the library keeps a model or kit: (its folder, its main file), or None."""
    for d in (os.path.join(LIB, name), os.path.join(LIB, "_lib")):
        if os.path.isfile(os.path.join(d, name + ".js")): return d, os.path.join(d, name + ".js")

def target(name):
    """Where Cityscape keeps it, or None."""
    for p in (name + ".js", f"{name}/{name}.js", f"rle/{name}.js", f"{name}/index.js"):
        if os.path.isfile(os.path.join(DEST, p)): return os.path.join(DEST, p)

if not names:
    kits = os.path.join(LIB, "_lib")
    names = sorted(f[:-3] for f in os.listdir(kits) if f.endswith(".js")) if os.path.isdir(kits) else []
    names += sorted(d for d in os.listdir(LIB) if d[0] not in "_." and os.path.isdir(os.path.join(LIB, d)))

# Imports of other models and kits: from "../<slug>/<slug>.js" or "../_lib/<f>.js" (and one level deeper, from parts/)
IMPORT = re.compile(r'((?:from\s*|import\s*\(?\s*))"(?:\.\./)+(?:_lib/|[a-z0-9-]+/)([A-Za-z0-9_.-]+)\.js"')

def convert(src, dst):
    """The source as Cityscape should have it, and the imports js/models/ lacks."""
    missing = []
    def fix(m):
        t = target(m.group(2))
        if not t: missing.append(m.group(2) + ".js"); return m.group(0)
        rel = os.path.relpath(t, os.path.dirname(dst))
        return f'{m.group(1)}"{rel if rel.startswith(".") else "./" + rel}"'
    out = []
    for line in read(src).splitlines(keepends=True):
        n = len(missing); new = IMPORT.sub(fix, line)
        if re.match(r"\s*(//|\*|/\*)", line): del missing[n:]       # (an import in a comment needn't exist)
        out.append(new)
    text = "".join(out)
    # Keep Cityscape's own header ("// A copy of BuildTheTunnel's ..." up to its first bare "//"), pointing at the library
    if os.path.isfile(dst):
        old = read(dst).splitlines(keepends=True)
        if old and old[0].startswith("// A copy of BuildTheTunnel's "):
            head = []
            for i, l in enumerate(old):
                head.append(l)
                if i and l.rstrip("\n") == "//": break
            head[0] = re.sub(r"BuildTheTunnel's [^ ,]+", "BuildTheTunnel's model-library/" + os.path.relpath(src, LIB), head[0])
            text = "".join(head) + text
    return text, missing

for name in names:
    s, t = source(name), target(name)
    if not s: print(f"skip {name}: no model-library/{name}/{name}.js or _lib/{name}.js"); continue
    if not t: print(f"skip {name}: not in Cityscape's js/models"); continue
    folder, main = s
    pairs = [(main, t)]
    own = os.path.basename(os.path.dirname(t)) == name          # a model with its own folder there: its other files too
    extra = [] if os.path.basename(folder) == "_lib" else [f for f in sorted(os.listdir(folder)) if f.endswith(".js") and f != name + ".js"]
    if os.path.isdir(os.path.join(folder, "parts")): extra += [f"parts/{f}" for f in sorted(os.listdir(os.path.join(folder, "parts"))) if f.endswith(".js")]
    if own:
        pairs += [(os.path.join(folder, f), os.path.join(os.path.dirname(t), f)) for f in extra]
        for d in ("", "parts"):
            p = os.path.join(os.path.dirname(t), d)
            for f in sorted(os.listdir(p)) if os.path.isdir(p) else []:
                if f.endswith(".js") and os.path.join(p, f) != os.path.join(os.path.dirname(t), d, os.path.basename(t)) and not os.path.isfile(os.path.join(folder, d, f)): print(f"note {name}: only Cityscape has {os.path.join(d, f)}")
    elif extra:
        print(f"skip {name}: it has its own files ({', '.join(extra)}) now; move Cityscape's copy to js/models/{name}/{name}.js, and its path in js/devmap-models-src.js"); continue
    changed, lacking = [], []
    for src, dst in pairs:
        text, missing = convert(src, dst); lacking += missing
        old = read(dst) if os.path.isfile(dst) else None
        if text != old:
            d = difflib.unified_diff((old or "").splitlines(), text.splitlines(), lineterm="", n=0)
            changed.append((dst, text, sum(1 for l in d if l[:1] in "+-" and l[:3] not in ("+++", "---"))))
    if lacking: print(f"skip {name}: imports {', '.join(sorted(set(lacking)))}, which js/models/ doesn't have; copy it there first"); continue
    if not changed: print(f"same {name}"); continue
    print(f"DIFF {name} ({', '.join(f'{os.path.relpath(d, DEST)} {n} lines' for d, _, n in changed)})")
    if apply:
        for dst, text, _ in changed:
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            with open(dst, "w", encoding="utf-8") as f: f.write(text)
        print("  copied")
if not apply: print("(dry run; --apply to copy)")
PY
