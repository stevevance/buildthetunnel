"""Plan and profile of the built model (from check.mjs's plan.json) and the measured bed, as one PNG for checking.
  python3 -I plot.py <out.png>"""
import json, os, sys
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
HERE = os.path.dirname(os.path.abspath(__file__)); DATA = os.path.join(HERE, "..", "data")
plan = json.load(open(os.path.join(DATA, "plan.json"))); md = json.load(open(os.path.join(DATA, "model-data.json")))
fig, ax = plt.subplots(1, 2, figsize=(14, 9), gridspec_kw={"width_ratios": [1.1, 1]})
col = {"slope": "#76805a", "wall": "#9d9e97", "top": "#6b6660", "girder": "#c0392b", "soffit": "#e67e22", "rail": "#2c3e50"}
for k in ["slope", "wall", "top", "soffit", "girder", "rail"]:
    p = plan.get(k, [])
    if p: ax[0].scatter([q[0] for q in p], [-q[1] for q in p], s=0.3 if k != "girder" else 1.5, c=col[k], label=k)
ax[0].set_aspect("equal"); ax[0].legend(markerscale=10, loc="lower left"); ax[0].set_title("Plan (m from the centre, north up): built model")
ax[0].grid(alpha=0.3)
for name, rows, br in [("Harvard Sub (UP N/NW)", md["harvard"], md["harvardBridges"]), ("Geneva Sub (UP W), offset +2000", md["geneva"], md["genevaBridges"])]:
    off = 2000 if "Geneva" in name else 0
    ax[1].plot([r[0] + off for r in rows], [r[5] for r in rows], label=name)
    for a, b, axis, y, nm in br:
        ax[1].fill_between([a + off, b + off], [y, y], [6.9 - 1.3] * 2, color="#e67e22", alpha=0.35)
        ax[1].text((a + b) / 2 + off, y - 0.4, nm.split(" ")[0], rotation=90, fontsize=7, ha="center", va="top")
ax[1].set_ylim(-4, 9); ax[1].set_xlabel("metres along the line from Lake St (Geneva: from its split, +2000)")
ax[1].set_ylabel("m above 180.6 NAVD88 (street level)"); ax[1].set_title("Bed (DSM) and the streets under it (bare earth)")
ax[1].legend(); ax[1].grid(alpha=0.3)
fig.tight_layout(); fig.savefig(sys.argv[1], dpi=100)
