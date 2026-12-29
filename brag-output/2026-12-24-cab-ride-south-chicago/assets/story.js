/*
 * The story cards, in the Woodlawn to Rogers Park film's style (its drawStory). Wording: Steven, 2026-12-25.
 * Trip times: the CrossTowner Trip Planner's 8 AM figures, station to station (planner/data/matrix). Frequency: the proposed
 * schedule (crosstowner-xroutes-gtfs). Thrive Exchange: its contractor and the owner's representative (model-library/thrive-exchange).
 */
const TEAL = "#15a3bb", GOLD = "#f4a300", SANS = "Helvetica, Arial, sans-serif", NOTE = "CrossTowner Trip Planner, 8 AM, station to station";
export function createStory({ ctx, width, smooth, S, joined = false }) {           // S: [{ name, arrive, leave }]
  const at = (n) => S.find((s) => s.name.startsWith(n)), c93 = S[0], c63 = S.at(-1), c67 = at("67th"), st = at("Stony"), ss = at("South Shore"), wp = at("Windsor"), c79 = at("79th"), c83 = at("83rd"), c87 = at("87th");
  const CARDS = [                                                 // (turned round for the northbound ride, 2026-12-26: the wording marked * is new, not yet reviewed)
    { from: 0.8, to: 7, kicker: "SOUTH WORKS", color: TEAL, text: "The Illinois Quantum and Microelectronics Park is going up on the old U.S. Steel site by the lake. The first building is under construction." },   // *
    { from: 7.6, to: 14.4, kicker: "THE X1", color: TEAL, text: "This is the X1, one of six proposed CrossTowner lines. It would run from South Chicago to Highland Park, through a new downtown tunnel." },   // *
    { from: c93.leave + 2, to: c93.leave + 9.2, kicker: "TIME SAVED", color: GOLD, trip: { from: "93rd St", to: "Union Station", today: 67, with: 49 }, note: NOTE },
    { from: c87.leave + 1.6, to: c87.leave + 8.8, kicker: "ALL-DAY SERVICE", color: TEAL, text: "X1 and X2 trains would share this line, with a train every 15 minutes from morning to night." },
    { from: c79.arrive - 5.6, to: c79.arrive + 1.8, kicker: "NEW HOMES", color: GOLD, text: "Thrive Exchange opened beside this stop in 2026, with 43 homes over shops and offices." },
    { from: ss.arrive - 5, to: ss.arrive + 0.8, kicker: "ON THE LAKE", color: TEAL, text: "The South Shore Cultural Center: a public park with a golf course and a beach." },
    { from: ss.arrive + 2.6, to: ss.leave + 3.4, kicker: "TIME SAVED", color: GOLD, trip: { from: "South Shore", to: "Chicago/Halsted", today: 60, with: 43 }, note: NOTE },
    { from: at("Bryn").leave + 1.4, to: at("Bryn").leave + 8.6, kicker: "NO TRANSFER", color: TEAL, text: "The X1 would run direct to Union Station, the West Loop and the North Side. Today those train trips take a transfer." },   // *
    { from: st.leave + 2.4, to: st.leave + 10, kicker: "UNDER THE MAIN LINE", color: TEAL, text: "Here the tracks leave the middle of 71st St and pass under the Metra Electric's main line." },   // *
    { from: c67.arrive + 0.4, to: c67.leave + 4.4, kicker: "A NEW STOP", color: GOLD, text: "67th St would be a new stop. Metra's South Chicago trains don't stop here today." },
    ...(joined ? [] : [{ from: c63.arrive + 1.2, to: c63.arrive + 8.4, kicker: "WOODLAWN CENTRAL", color: TEAL, text: "The Apostolic Church of God plans homes, a hotel and shops around its church, beside the 63rd St station." }]),      // (joined: the Rogers Park film says it)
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
      ctx.fillStyle = "rgba(8,14,18,0.79)"; box(470 * K, 192 * K); text(from + " → " + to, 19, 700, "#fff", L, y + 50 * K);
      [["Today", today, "#6b7a82", 700], ["CrossTowner", ct, TEAL, 800]].forEach(([l, min, color, weight], row) => { const by = y + (80 + row * 34) * K, bw = 250 * K * min / today * grow; text(l, 14, 600, "rgba(255,255,255,0.75)", L, by); ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(L + 92 * K, by - 10 * K, Math.max(bw, 1), 20 * K, 10 * K); ctx.fill(); text(min + " min", 16, weight, "#fff", L + 102 * K + bw, by + K); });
      ctx.save(); ctx.globalAlpha = a * pop; ctx.font = "800 " + 18 * K + "px " + SANS; const pw = ctx.measureText(label).width + 52 * K, ph = 30 * K, px = L - 2 * K, py = y + 150 * K;
      ctx.translate(px, py); ctx.scale(sc, sc); ctx.translate(-px, -py); ctx.shadowColor = "rgba(53,208,127,0.55)"; ctx.shadowBlur = 16 * K; ctx.fillStyle = "#3ee08a"; ctx.beginPath(); ctx.roundRect(px, py - ph / 2, pw, ph, ph / 2); ctx.fill(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = "#05331a"; ctx.lineWidth = 3.2 * K; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(px + 13 * K, py); ctx.lineTo(px + 19 * K, py + 6 * K); ctx.lineTo(px + 30 * K, py - 6 * K); ctx.stroke(); text(label, 18, 800, "#05331a", px + 38 * K, py + K); ctx.restore();
      text(card.note, 12, 500, "rgba(255,255,255,0.6)", L, y + 177 * K); ctx.restore(); return;
    }
    ctx.font = "600 " + 19 * K + "px " + SANS;
    const wrap = (most) => { const l = []; for (const w of card.text.split(" ")) { const s = l.length ? l[l.length - 1] + " " + w : w; if (l.length && ctx.measureText(s).width <= most) l[l.length - 1] = s; else l.push(w); } return l; }, alone = (l) => l.length > 1 && !l[l.length - 1].includes(" ");
    let lines = wrap(390 * K); for (let f = 0.995; alone(lines) && f > 0.7; f -= 0.005) { const l = wrap(390 * K * f); if (l.length > lines.length) break; if (!alone(l)) lines = l; }      // (no last line of one word)
    const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + PAD * 2 + 10 * K, h = (44 + lines.length * 25 + 8) * K;
    ctx.fillStyle = "rgba(8,14,18,0.88)"; box(w, h); lines.forEach((l, i) => text(l, 19, 600, "#fff", L, y + (51 + i * 25) * K)); ctx.restore();
  };
  return { draw, cards: CARDS };
}
