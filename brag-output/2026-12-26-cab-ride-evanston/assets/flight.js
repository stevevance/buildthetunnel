/*
 * The last shot, flown like a drone (Steven, 2026-12-26): straight up over the train at Davis St; then off to the right, straight toward Ryan Hall, still
 * facing up the tracks; and only then it turns to face the campus. It settles high over the blocks west of Sheridan Rd, with the #201 bus on its way up the
 * street and Ryan Hall ahead (labeled), and doesn't go in close. at(t): [eye, a point it looks at], t seconds in.
 */
export const flight = (W, c1, FINAL, smooth) => {
  const S0 = W.at(c1 - 84, 9.5, 11), F0 = W.at(c1 + 4, 0, 3), LOOK = [-4575, 12, -21430], END = [-4865, 88, -21195];
  const v = (a, b) => [b[0] - a[0], b[1] - a[1], b[2] - a[2]], yaw = (d) => Math.atan2(d[0], -d[2]), pitch = (d) => Math.atan2(d[1], Math.hypot(d[0], d[2])), y0 = yaw(v(S0, F0)), p0 = pitch(v(S0, F0));
  const GO = 1.7, T = FINAL - GO, ease = (k) => { k = Math.min(Math.max(k, 0), 1); return k * k * k * (k * (k * 6 - 15) + 10); };
  return (t) => {
    const g = Math.min(Math.max((t - GO) / T, 0), 1), s = 0.6 * smooth(g) + 0.4 * ease(g), x = S0[0] + (END[0] - S0[0]) * s, z = S0[2] + (END[2] - S0[2]) * s;
    const y = S0[1] + 42 * smooth(t / 4.2) + 82 * smooth((t - 1.6) / 8) - (S0[1] + 124 - END[1]) * smooth((t - 10.5) / (FINAL - 10.5));      // straight up first, and on up as it goes
    const e = [x, y, z], d = v(e, LOOK), k = ease((t - 3.4) / 8), a = y0 + (yaw(d) - y0) * k, p = p0 + (pitch(d) - p0) * k;                 // it faces up the tracks as it sets off; then it turns
    return [e, [x + 100 * Math.sin(a) * Math.cos(p), y + 100 * Math.sin(p), z - 100 * Math.cos(a) * Math.cos(p)]];
  };
};
