// The kit's frames as JSON, for make-plan.py
import { RPM_SECTIONS, RPM_STREETS, sectionFrame, crossDims, RPM_STATIONS } from "../../rpm-kit/rpm-kit.js";
const sections = RPM_SECTIONS.map((q) => { const f = sectionFrame(q.id), n = (q.to - q.from) / (f.range[1] - f.range[0]); return { id: q.id, from: q.from, to: q.to, n, s0: f.s(0), zc: crossDims(q.id).zc, range: f.range, bearing: Math.atan2(f.axis[0], f.axis[1]) }; });
console.log(JSON.stringify({ zc: 6.5, sections, streets: RPM_STREETS }));
