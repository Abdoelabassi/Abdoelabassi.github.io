// Fast toy simulation of through-going muons, used to train and test the network.
//
// hyperk.ts traces every photon. Here the light is computed directly: for a straight track,
// each PMT is reached by Cherenkov light from exactly one point of the track. That is
// thousands of times faster, so a browser can make its own training data.
import { C, HH, N_WATER, R, layout, toWall, unit, type V3 } from '../hyperk.ts';

export const ROWS = 26, COLS = 48, CHANNELS = 2; // the image the network reads
const CAP_ROWS = 5, BARREL_ROWS = ROWS - 2 * CAP_ROWS;
const TAN = Math.sqrt(N_WATER ** 2 - 1), SIN = TAN / N_WATER; // tan θc and sin θc, for β = 1
const L_ATT = 90, LIGHT = 400, T_SMEAR = 2, N_NOISE = 40; // m, yield, ns, dark hits per event

export type Muon = { dir: V3; entry: V3; near: V3; length: number };
export type MuonEvent = { muon: Muon; q: Float32Array; t: Float32Array };

export const { pmts } = layout();
const N = pmts.length;
const px = Float32Array.from(pmts, (p) => p.p[0]), py = Float32Array.from(pmts, (p) => p.p[1]), pz = Float32Array.from(pmts, (p) => p.p[2]);
const nx = Float32Array.from(pmts, (p) => p.n[0]), ny = Float32Array.from(pmts, (p) => p.n[1]), nz = Float32Array.from(pmts, (p) => p.n[2]);

/** Which pixel each PMT belongs to. Rows: bottom cap from its centre out, barrel upwards, top cap back in. */
export const cellOf = Int32Array.from(pmts, ({ p, cap }) => {
  const col = Math.floor((((Math.atan2(p[1], p[0]) / (2 * Math.PI)) + 1) % 1) * COLS) % COLS;
  const ring = Math.min(CAP_ROWS - 1, Math.floor((Math.hypot(p[0], p[1]) / R) * CAP_ROWS));
  const row = cap === 0 ? CAP_ROWS + Math.min(BARREL_ROWS - 1, Math.floor(((p[2] + HH) / (2 * HH)) * BARREL_ROWS)) : cap < 0 ? ring : ROWS - 1 - ring;
  return row * COLS + col;
});

/** Seeded random numbers (mulberry32), so every result can be repeated. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type Rand = () => number;
const gauss = (r: Rand) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
function poisson(mu: number, r: Rand) {
  if (mu > 25) return Math.max(0, Math.round(mu + Math.sqrt(mu) * gauss(r)));
  const limit = Math.exp(-mu);
  let k = 0, p = r();
  while (p > limit) { k++; p *= r(); }
  return k;
}

/** An upward-going muon that crosses the whole tank: uniform in cos(zenith) and azimuth. */
export function randomMuon(r: Rand): Muon {
  for (;;) {
    const cos = 0.05 + 0.95 * r(), sin = Math.sqrt(1 - cos * cos), az = 2 * Math.PI * r();
    const dir: V3 = [sin * Math.cos(az), sin * Math.sin(az), cos];
    const rho = R * Math.sqrt(r()), a = 2 * Math.PI * r();
    const p: V3 = [rho * Math.cos(a), rho * Math.sin(a), HH * (2 * r() - 1)];
    const back = toWall(p, [-dir[0], -dir[1], -dir[2]]), length = back + toWall(p, dir);
    if (length < 20) continue; // too short to be selected as through-going
    const entry: V3 = [p[0] - dir[0] * back, p[1] - dir[1] * back, p[2] - dir[2] * back];
    const s = -(entry[0] * dir[0] + entry[1] * dir[1] + entry[2] * dir[2]);
    return { dir, entry, near: [entry[0] + dir[0] * s, entry[1] + dir[1] * s, entry[2] + dir[2] * s], length };
  }
}

/** Charge (photoelectrons) and time (ns, 0 = the muon enters) of every PMT. */
export function simulateMuon(muon: Muon, r: Rand): MuonEvent {
  const q = new Float32Array(N), t = new Float32Array(N);
  const [ux, uy, uz] = muon.dir, [ex, ey, ez] = muon.entry;
  for (let i = 0; i < N; i++) {
    const x = px[i] - ex, y = py[i] - ey, z = pz[i] - ez;
    const along = x * ux + y * uy + z * uz;
    const b = Math.sqrt(Math.max(0, x * x + y * y + z * z - along * along)); // distance to the track
    const s = along - b / TAN; // where on the track the light was emitted
    if (s < 0 || s > muon.length) continue;
    const d = Math.max(0.3, b / SIN); // how far it travelled
    const cosInc = Math.abs((x - ux * s) * nx[i] + (y - uy * s) * ny[i] + (z - uz * s) * nz[i]) / d;
    q[i] = poisson((LIGHT * Math.min(1, cosInc) * Math.exp(-d / L_ATT)) / Math.max(1, b), r);
    if (q[i]) t[i] = (s + N_WATER * d) / C + (T_SMEAR * gauss(r)) / Math.sqrt(q[i]);
  }
  for (let k = 0; k < N_NOISE; k++) {
    const i = Math.floor(r() * N);
    if (!q[i]) { q[i] = 1; t[i] = 450 * r() - 30; }
  }
  return { muon, q, t };
}

/** Event → image: (log charge, arrival time) per pixel. Times are relative, as in real data. */
export function toImage({ q, t }: MuonEvent, out = new Float32Array(ROWS * COLS * CHANNELS), offset = 0) {
  const sumQ = new Float32Array(ROWS * COLS), sumT = new Float32Array(ROWS * COLS);
  let total = 0, mean = 0;
  for (let i = 0; i < N; i++) {
    if (!q[i]) continue;
    const w = Math.min(q[i], 20), c = cellOf[i];
    sumQ[c] += q[i]; sumT[c] += w * t[i]; total += w; mean += w * t[i];
  }
  mean /= total || 1;
  const w = new Float32Array(ROWS * COLS);
  for (let i = 0; i < N; i++) if (q[i]) w[cellOf[i]] += Math.min(q[i], 20);
  for (let c = 0; c < ROWS * COLS; c++) {
    out[offset + 2 * c] = Math.log1p(sumQ[c]) / 4;
    out[offset + 2 * c + 1] = w[c] ? (sumT[c] / w[c] - mean) / 100 : 0;
  }
  return out;
}

/** Labels: the direction (a unit vector) and the point of the track nearest the tank centre, in units of R. */
export function toLabel({ dir, near }: Muon, out = new Float32Array(6), offset = 0) {
  for (let k = 0; k < 3; k++) { out[offset + k] = dir[k]; out[offset + 3 + k] = near[k] / R; }
  return out;
}

export function makeBatch(n: number, r: Rand) {
  const x = new Float32Array(n * ROWS * COLS * CHANNELS), y = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    const e = simulateMuon(randomMuon(r), r);
    toImage(e, x, i * ROWS * COLS * CHANNELS);
    toLabel(e.muon, y, i * 6);
  }
  return { x, y };
}

/** A first guess without learning: the line from the earliest light to the brightest late light. */
export function firstGuess({ q, t }: MuonEvent): V3 {
  const hit: number[] = [];
  for (let i = 0; i < N; i++) if (q[i] > 3) hit.push(i); // the cut removes the dark noise
  const n = Math.max(5, Math.round(hit.length * 0.03));
  const centre = (ids: number[]) => {
    const c = [0, 0, 0];
    let w = 0;
    for (const i of ids) { c[0] += q[i] * px[i]; c[1] += q[i] * py[i]; c[2] += q[i] * pz[i]; w += q[i]; }
    return c.map((v) => v / w);
  };
  const first = centre([...hit].sort((a, b) => t[a] - t[b]).slice(0, n));
  const late = [...hit].sort((a, b) => t[b] - t[a]).slice(0, Math.round(hit.length * 0.6));
  const bright = centre(late.sort((a, b) => q[b] - q[a]).slice(0, n));
  return unit([bright[0] - first[0], bright[1] - first[1], bright[2] - first[2]]);
}

export const angleDeg = (a: ArrayLike<number>, b: ArrayLike<number>) =>
  (Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))) * 180) / Math.PI;
export const median = (v: number[]) => [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)];
