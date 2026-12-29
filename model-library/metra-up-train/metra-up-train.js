/*
 * A Metra diesel train of the Union Pacific lines (UP-N, UP-NW, UP-W): one F40PH-3 locomotive, gallery coaches and a gallery
 * cab car, for the films and the model library.
 *
 *   const t = buildMetraUpTrain({ THREE, cars: 6, lead: "cab", livery: "current", number: 125, detail: "near" });
 *   scene.add(t);                          // or placeMetraTrain(t, at, s) every frame, on a curved track
 *
 * cars counts the passenger cars, the cab car included. The locomotive is at the outbound (north) end with its nose outward, so
 * a train to the Loop runs lead: "cab" and one from it lead: "loco". The leading end shows white lamps, the other end red.
 * livery is "current" (black over blue, as no. 125 in 2025) or "blue" (as nos. 133 and 161). No pantograph: it's a diesel.
 *
 * Conventions: metres, y up, y = 0 at the top of rail, on the track's centreline, centred on x = 0 and facing +x.
 * userData.length is end to end; userData.cars is the vehicle groups, front first, each with userData.offset, its centre's place
 * along the train. A train isn't a place, so there's no _CENTRE or Site export.
 *
 * Measured (published): gallery car 25.908 x 2.992 x 4.836 m, F40PH 17.12 x 3.23 x 4.76 m. By eye from photos: the rest.
 * detail "near" uses pictures 2048 px wide, over MODELING.md's 1024 px, because films pass close to the train; "far" stays
 * within 1024 px across. Nothing is random. Sources, assumptions, triangle and material counts: metra-up-train.md.
 */
import { placeCtaTrain } from "./kit.js";
import { lettering } from "./parts/common.js";
import { f40, F40PH, F40_LIVERIES } from "./parts/f40.js";
import { galleryCar, GALLERY_CAR } from "./parts/gallery-car.js";
export { F40PH, GALLERY_CAR };

const COACHES = [6149, 6190, 6057], CAB_CAR = 8532;                    // numbers read in photos of this body; later coaches count up from the last
const coachNumber = (i) => COACHES[i] ?? 6057 + i;
function check(THREE, detail, livery = "current") {
  if (!THREE) throw new Error("metra-up-train: pass { THREE }");
  if (detail !== "near" && detail !== "far") throw new Error('metra-up-train: detail is "near" or "far"');
  if (!F40_LIVERIES.includes(livery)) throw new Error("metra-up-train: livery is one of " + F40_LIVERIES.join(", "));
  return detail === "far";
}

export function buildMetraUpTrain({ THREE, cars = 6, lead = "cab", livery = "current", number = 125, detail = "near" } = {}) {
  const far = check(THREE, detail, livery);
  if (!(Number.isInteger(cars) && cars >= 1)) throw new Error("metra-up-train: cars counts the passenger cars, 1 or more, the cab car included");
  if (lead !== "cab" && lead !== "loco") throw new Error('metra-up-train: lead is "cab" or "loco"');
  const train = new THREE.Group(), cabFirst = lead === "cab", numbers = [CAB_CAR, ...Array.from({ length: cars - 1 }, (_, i) => coachNumber(i))];
  const letters = lettering(THREE, { loco: number, livery, cars: numbers, far });
  // from the cab car back to the locomotive, whose nose points away from the cars
  const list = numbers.map((n, i) => galleryCar(THREE, { cab: i === 0, far, letters, index: i, number: n, lead: cabFirst }));
  list.push(f40(THREE, { livery, far, letters, number, lead: !cabFirst })); if (!cabFirst) list.reverse();
  const total = list.reduce((sum, v) => sum + v.userData.length, 0); let front = total / 2;
  list.forEach((v) => {
    const car = new THREE.Group(), offset = front - v.userData.length / 2, turned = cabFirst === (v.userData.kind === "locomotive"); front -= v.userData.length;
    v.rotation.y = turned ? Math.PI : 0; car.add(v); car.name = v.name; v.name += "-body"; car.position.x = offset; car.userData = { ...v.userData, offset }; v.userData = {}; train.add(car);
  });
  train.name = "metra-up-train"; train.userData = { length: total, cars: undefined, lead, livery, number, detail };
  Object.defineProperty(train.userData, "cars", { value: [...train.children], enumerable: false });   // (hidden from GLB exports, as in cta-trains)
  return train;
}

/* Each vehicle on its own, facing +x */
const alone = (v) => { v.userData.offset = 0; return v; };
export function buildMetraF40({ THREE, livery = "current", number = 125, detail = "near", lit = true } = {}) { const far = check(THREE, detail, livery); return alone(f40(THREE, { livery, far, number, lead: lit, letters: lettering(THREE, { loco: number, livery, cars: [], far }) })); }
export function buildMetraCoach({ THREE, number = COACHES[0], detail = "near" } = {}) { const far = check(THREE, detail); return alone(galleryCar(THREE, { cab: false, far, index: 0, number, letters: lettering(THREE, { loco: 125, cars: [number], far }) })); }
export function buildMetraCabCar({ THREE, number = CAB_CAR, detail = "near", lit = true } = {}) { const far = check(THREE, detail); return alone(galleryCar(THREE, { cab: true, far, index: 0, number, lead: lit, letters: lettering(THREE, { loco: 125, cars: [number], far }) })); }

/*
 * Put a train on a curved track, vehicle by vehicle: at(s) gives the top of rail, as { x, y, z }, s metres along the track. The
 * train's middle goes to "s" and its front points toward larger s. The same function as placeCtaTrain.
 */
export const placeMetraTrain = (train, at, s) => placeCtaTrain(train, at, s);
