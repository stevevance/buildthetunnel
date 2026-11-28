#!/usr/bin/env python3
# What Claude Code runs really cost: sums the usage logged in their transcripts (deduped by message id) and prices it at
# Opus 5.5's API rates ($4 per million input, $20 output, $0.20 cache reads, $8 cache writes at the 1-hour TTL; $5 at 5
# minutes). Other models in a transcript are priced the same, so mixed runs are approximate. See MODELING.md, "Tiers".
#
#   python3 tools/agent-cost.py each ~/.claude/projects/<project>/<session>/subagents/agent-<id>.jsonl ...
#   python3 tools/agent-cost.py sum  ~/.claude/projects/<project>/<session>.jsonl
import json, os, sys

PRICE = dict(input_tokens=4, output_tokens=20, cache_read_input_tokens=0.20, cache_creation_input_tokens=8)

def usage(f):
    seen = {}
    for line in open(f):
        try: m = json.loads(line).get("message") or {}
        except Exception: continue
        if m.get("role") == "assistant" and m.get("usage") and m.get("id"): seen[m["id"]] = (m["usage"], m.get("model", ""))
    t = {k: sum((u.get(k) or 0) for u, _ in seen.values()) for k in PRICE}
    return t, len(seen), {mo for _, mo in seen.values()}

def cost(t): return sum(t[k] * PRICE[k] for k in PRICE) / 1e6

mode, files = sys.argv[1], sys.argv[2:]
tot = {k: 0 for k in PRICE}; models = set()
for f in files:
    t, calls, mo = usage(f); models |= mo
    for k in PRICE: tot[k] += t[k]
    if mode == "each":
        print(f"{os.path.basename(f)}  calls {calls:3d}  tokens {sum(t.values())/1e6:6.2f}M  (cache reads {t['cache_read_input_tokens']/1e6:5.2f}M, output {t['output_tokens']/1e3:5.0f}k)  ${cost(t):6.2f}")
if mode == "sum":
    print(f"{len(files)} files  tokens {sum(tot.values())/1e6:8.1f}M  cache reads {tot['cache_read_input_tokens']/1e6:8.1f}M  output {tot['output_tokens']/1e6:5.2f}M  ${cost(tot):9.2f}  models {sorted(m for m in models if m)}")
