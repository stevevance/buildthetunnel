/*
 * The story cards, in the Rogers Park film's style. Trip times: the CrossTowner Trip Planner's 8 AM figures, station to station
 * (planner/data/matrix).
 */
const TEAL = "#15a3bb", GOLD = "#f4a300", SANS = "Helvetica, Arial, sans-serif", NOTE = "CrossTowner Trip Planner, 8 AM, station to station";
export function createStory({ ctx, width, smooth, S, joined = false }) {           // S: [{ name, arrive, leave }]
  const [hc, main, davis] = S;
  const CARDS = [                                                 // (new wording, 2026-12-26: not yet reviewed)
    ...(joined ? [{ from: -9, to: 5.6, kicker: "A NEW STOP", color: GOLD, text: "Howard/Clark would be a new stop, a short walk from the CTA's Howard station." }] : []),      // (begun in the Rogers Park film)
    { from: joined ? 6 : 0.8, to: joined ? 13 : 7.6, kicker: "INTO EVANSTON", color: TEAL, text: "North of Howard St, the X1 would run on the Union Pacific North tracks that Metra trains use today." },
    { from: main.leave + 1, to: main.leave + 8, kicker: "BESIDE THE PURPLE LINE", color: TEAL, text: "CTA's Purple Line runs beside these tracks to downtown Evanston." },
    { from: davis.leave + 2.6, to: davis.leave + 9.6, kicker: "NORTHWESTERN UNIVERSITY", color: GOLD, text: "The main campus begins less than half a mile from the Davis St station, and CTA's #201 bus connects them." },
    { from: davis.leave + 10, to: davis.leave + 14.2, kicker: "QUANTUM RESEARCH AT NORTHWESTERN", color: GOLD, text: "Ryan Hall is home to INQUIRE, the university's institute for quantum research." },
    { from: davis.leave + 14.6, to: davis.leave + (joined ? 21.4 : 23), kicker: "QUANTUM CAMPUS TO NORTHWESTERN, NO TRANSFER", color: GOLD, trip: { from: "93rd St", to: "Davis St", today: 97, with: 82, more: "Today's trip includes 2 transfers, which makes it less reliable." }, note: NOTE },
    ...(joined ? [{ from: davis.leave + 21.6, to: davis.leave + 27.6, kicker: "YOUR TURN", color: TEAL, cta: "Plan your own trip", url: "explore.buildthetunnelchicago.org" }] : []),
  ];
  const K = width / 1280 * 1.3, x0 = 28.7 * K, y = 104 * K, PAD = 15 * K;
  const draw = (t) => {
    const card = CARDS.find((q) => t >= q.from && t < q.to); if (!card) return;
    const a = Math.max(0, Math.min(1, (t - card.from) / 0.35, (card.to - t) / 0.35)), x = x0 - (1 - smooth((t - card.from) / 0.45)) * 22 * K, L = x + PAD + 8 * K;
    const text = (s, px, weight, fill, X, Y) => { ctx.font = weight + " " + px * K + "px " + SANS; ctx.fillStyle = fill; ctx.fillText(s, X, Y); };
    const box = (w, h) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, 14 * K); ctx.fill(); ctx.fillStyle = card.color; ctx.beginPath(); ctx.roundRect(x, y, 6 * K, h, [14 * K, 0, 0, 14 * K]); ctx.fill(); ctx.letterSpacing = 2 * K + "px"; text(card.kicker, 12, 700, card.color, L, y + 22 * K); ctx.letterSpacing = "0px"; };
    ctx.save(); ctx.globalAlpha = a; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    if (card.trip) {                                               // today and with CrossTowner: two bars, and the time saved
      ctx.translate(x, y); ctx.scale(0.9, 0.9); ctx.translate(-x, -y);
      const { from, to, today, with: ct } = card.trip, grow = smooth((t - card.from - 0.3) / 0.9), pop = smooth((t - card.from - 1.1) / 0.35), sc = 0.85 + 0.15 * pop, label = today - ct + " minutes faster";
      ctx.fillStyle = "rgba(8,14,18,0.79)"; const ex = card.trip.more ? 25 : 0; box(470 * K, (192 + ex) * K); text(from + " → " + to, 19, 700, "#fff", L, y + 50 * K);
      [["Today", today, "#6b7a82", 700], ["CrossTowner", ct, TEAL, 800]].forEach(([l, min, color, weight], row) => { const by = y + (80 + row * 34) * K, bw = 250 * K * min / today * grow; text(l, 14, 600, "rgba(255,255,255,0.75)", L, by); ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(L + 92 * K, by - 10 * K, Math.max(bw, 1), 20 * K, 10 * K); ctx.fill(); text(min + " min", 16, weight, "#fff", L + 102 * K + bw, by + K); });
      ctx.save(); ctx.globalAlpha = a * pop; ctx.font = "800 " + 18 * K + "px " + SANS; const pw = ctx.measureText(label).width + 52 * K, ph = 30 * K, px = L - 2 * K, py = y + 150 * K;
      ctx.translate(px, py); ctx.scale(sc, sc); ctx.translate(-px, -py); ctx.shadowColor = "rgba(53,208,127,0.55)"; ctx.shadowBlur = 16 * K; ctx.fillStyle = "#3ee08a"; ctx.beginPath(); ctx.roundRect(px, py - ph / 2, pw, ph, ph / 2); ctx.fill(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#05331a"; ctx.lineWidth = 3.2 * K; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(px + 13 * K, py); ctx.lineTo(px + 19 * K, py + 6 * K); ctx.lineTo(px + 30 * K, py - 6 * K); ctx.stroke(); text(label, 18, 800, "#05331a", px + 38 * K, py + K); ctx.restore();
      if (ex) text(card.trip.more, 14, 600, "#ffd27a", L, y + 180 * K); text(card.note, 12, 500, "rgba(255,255,255,0.6)", L, y + (177 + ex) * K); ctx.restore(); return;
    }
    if (card.cta) {                                                // the Rogers Park film's last card
      ctx.font = "700 " + 16 * K + "px " + SANS; const wu = ctx.measureText(card.url).width + 34 * K; ctx.font = "800 " + 34 * K + "px " + SANS; const w = Math.max(ctx.measureText(card.cta).width, wu) + PAD * 2 + 8 * K;
      ctx.fillStyle = "rgba(8,14,18,0.88)"; box(w, 150 * K); text(card.cta, 34, 800, "#fff", L - 2 * K, y + 66 * K);
      ctx.fillStyle = "#a8dcff"; ctx.beginPath(); ctx.roundRect(L, y + 94 * K, wu, 36 * K, 18 * K); ctx.fill(); text(card.url, 16, 700, "#06202e", L + 17 * K, y + 113 * K); ctx.restore(); return;
    }
    ctx.font = "600 " + 19 * K + "px " + SANS;
    const wrap = (most) => { const l = []; for (const w of card.text.split(" ")) { const s = l.length ? l[l.length - 1] + " " + w : w; if (l.length && ctx.measureText(s).width <= most) l[l.length - 1] = s; else l.push(w); } return l; }, alone = (l) => l.length > 1 && !l[l.length - 1].includes(" ");
    let lines = wrap(390 * K); for (let f = 0.995; alone(lines) && f > 0.7; f -= 0.005) { const l = wrap(390 * K * f); if (l.length > lines.length) break; if (!alone(l)) lines = l; }      // (no last line of one word)
    const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + PAD * 2 + 8 * K, h = (44 + lines.length * 25 + 8) * K;
    ctx.fillStyle = "rgba(8,14,18,0.88)"; box(w, h); lines.forEach((l, i) => text(l, 19, 600, "#fff", L, y + (51 + i * 25) * K)); ctx.restore();
  };
  return { draw, cards: CARDS };
}
