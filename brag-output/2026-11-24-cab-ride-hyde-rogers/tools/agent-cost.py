#!/usr/bin/env python3
# What Claude Code runs really cost: sums the usage logged in their transcripts (deduped by message id), each message at
# its own model's API rates. A model missing from RATES is priced as Opus and named in a warning. See MODELING.md, "Tiers".
#
#   python3 tools/agent-cost.py each ~/.claude/projects/<project>/<session>/subagents/agent-<id>.jsonl ...
#   python3 tools/agent-cost.py sum  ~/.claude/projects/<project>/<session>.jsonl
#   python3 tools/agent-cost.py row  model-library/<slug>/private/agent-run     # a pulled run folder, or transcripts
#
# row prints a line per run for MODELING-LOG.md: date, run, model and effort, minutes, tool calls, peak context, cost,
# result. Minutes run from the transcript's first message to its last, because the result file of a resumed run times only
# its last stretch. They leave out what came before the launch (a new agent's transcript opens with older notes) and the waits
# between a finished run and the message that resumes it. Peak context is the biggest single request (input, cache reads and writes), what a tier's token cap means.
import glob, json, os, sys
from datetime import datetime

KEYS = ["input_tokens", "output_tokens", "cache_read_input_tokens", "cache_creation_input_tokens"]
# $ per million: input, output, cache reads, cache writes (1-hour TTL, twice the input rate; cost() corrects 5-minute ones). Checked 2026-12-21 for Opus and Sonnet 5.6.
# Haiku 5.5's rates are for prompts up to 100K tokens; its cache reads are taken as 10% of input.
RATES = {"opus": (4, 20, 0.20, 8), "sonnet": (2, 10, 0.10, 4), "haiku": (0.10, 0.50, 0.01, 0.20)}
unknown = set()

def rates(model):
    for k in RATES:
        if k in (model or ""): return RATES[k]
    if model and model != "<synthetic>": unknown.add(model)
    return RATES["opus"]

def read(f):
    """A transcript's messages (deduped by id), its tool calls and its [start, end] stretches of work."""
    seen, tools, work, done = {}, set(), [], True
    for line in open(f):
        try: d = json.loads(line)
        except Exception: continue
        m = d.get("message") or {}
        if d.get("timestamp") and m.get("role"):
            t = when(d["timestamp"])
            if done and m["role"] == "user": work.append([t, t])          # launched, or resumed after it had finished
            elif work: work[-1][1] = max(work[-1][1], t)
            else: work.append([t, t])
            # an answer that calls no tool ends a stretch; a tool's result never starts one
            done = m["role"] == "assistant" and m.get("stop_reason") == "end_turn"
        if m.get("role") != "assistant": continue
        if m.get("usage") and m.get("id"): seen[m["id"]] = (m["usage"], m.get("model", ""))
        for c in m.get("content") or []:
            if isinstance(c, dict) and c.get("type") == "tool_use": tools.add(c.get("id"))
    return seen, tools, work

def totals(seen): return {k: sum((u.get(k) or 0) for u, _ in seen.values()) for k in KEYS}
def cost(seen):
    usd = 0
    for u, mo in seen.values():
        r = rates(mo); usd += sum((u.get(k) or 0) * x for k, x in zip(KEYS, r))
        # 5-minute cache writes cost 1.25 times the input rate, not twice (API agents use them; the Mac's sessions, the 1-hour ones)
        usd -= ((u.get("cache_creation") or {}).get("ephemeral_5m_input_tokens") or 0) * (r[3] - 1.25 * r[0])
    return usd / 1e6
def when(t): return datetime.fromisoformat(t.replace("Z", "+00:00"))

def row(name, f, result=None, meta=None):
    seen, tools, work = read(f)
    if not seen: print(f"(no messages in {f})", file=sys.stderr); return
    result, meta = result or {}, meta or {}
    models = sorted({mo for _, mo in seen.values() if mo and mo != "<synthetic>"})
    peak = max(sum(u.get(k) or 0 for k in KEYS if k != "output_tokens") for u, _ in seen.values())
    mins = sum((b - a).total_seconds() for a, b in work) / 60
    # the result file also counts helper calls (Haiku reading web pages) that the transcript leaves out
    usd = max(cost(seen), result.get("total_cost_usd") or 0)
    ok = "" if not result else "failed" if result.get("is_error") or result.get("subtype") != "success" else "ok"
    clean = lambda s: str(s).replace("|", "/").replace("\n", " ")[:80]      # (an agent wrote these files)
    day = work[0][0].astimezone().date() if work else "?"
    print(f"| {day} | {clean(name)} | {clean(', '.join(models))}, {clean(meta.get('effort', 'effort ?'))} | {mins:.1f} | {len(tools)} | {peak/1e3:.0f}k | ${usd:.2f} | {ok} |")

def load(p):
    try:
        d = json.load(open(p)); return d[-1] if isinstance(d, list) else d
    except Exception: return {}

if len(sys.argv) < 3 or sys.argv[1] not in ("each", "sum", "row"):
    sys.exit("usage: agent-cost.py each|sum|row <transcript or run folder> ...")
mode, files = sys.argv[1], sys.argv[2:]
if mode == "row":
    for f in files:
        if not os.path.isdir(f): row(os.path.basename(f), f); continue
        for r in sorted(glob.glob(os.path.join(f, "runs", "*.json"))):
            res = load(r); sid = os.path.basename(str(res.get("session_id") or "none"))
            hits = glob.glob(os.path.join(f, ".claude/projects/*", sid + ".jsonl"))
            if hits: row(os.path.basename(r)[:-5], hits[0], res, load(r[:-5] + ".meta"))
            else: print(f"(no transcript for {os.path.basename(r)})", file=sys.stderr)
else:
    tot = {k: 0 for k in KEYS}; models = set(); usd = 0
    for f in files:
        seen, _, _ = read(f); t = totals(seen); c = cost(seen); usd += c; models |= {mo for _, mo in seen.values()}
        for k in KEYS: tot[k] += t[k]
        if mode == "each":
            print(f"{os.path.basename(f)}  calls {len(seen):3d}  tokens {sum(t.values())/1e6:6.2f}M  (cache reads {t['cache_read_input_tokens']/1e6:5.2f}M, output {t['output_tokens']/1e3:5.0f}k)  ${c:6.2f}")
    if mode == "sum":
        print(f"{len(files)} files  tokens {sum(tot.values())/1e6:8.1f}M  cache reads {tot['cache_read_input_tokens']/1e6:8.1f}M  output {tot['output_tokens']/1e6:5.2f}M  ${usd:9.2f}  models {sorted(m for m in models if m)}")
if unknown: print(f"priced as Opus, no rates for: {', '.join(sorted(unknown))}", file=sys.stderr)
