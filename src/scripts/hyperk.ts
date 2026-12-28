// Toy Monte Carlo of an upward through-going muon in Hyper-Kamiokande.
//
// Detector: upright cylinder, Ø 68 m × 71 m, lined with PMTs (thinned for legibility).
// The muon enters through the bottom cap and leaves through the barrel. It radiates
// Cherenkov photons at cos θc = 1/(nβ), n = 1.34, β ≈ 1 → θc ≈ 41.7°, which are ray-traced
// to the wall. Each PMT stores charge (attenuation × incidence angle) and the time of its
// first photon, t = s/c + n·d/c, with τ = 0 when the muon enters the water. A few
// dark-noise hits are added. Lengths are metres, times ns. The track direction is that of
// a neutrino from a source 33° below the horizon (the ν–μ angle is neglected).

export type V3 = [number, number, number];
export type Pmt = { p: V3; n: V3; cap: 0 | 1 | -1; q: number; t: number };

// ---- detector & event parameters (metres, ns) ----
export const R = 34;
export const HH = 35.5;
export const N_WATER = 1.34;
export const C = 0.2998;
export const THETA_C = Math.acos(1 / N_WATER);
const L_ATT = 90; // effective attenuation length
const SPACING = 2.2; // drawn PMT pitch (the real one is ~0.7 m; thinned for legibility)

export const ZENITH = (57 * Math.PI) / 180; // muon angle from vertical, i.e. Sun 33° below the horizon
export const AZ = (125 * Math.PI) / 180;
export const DIR: V3 = [Math.sin(ZENITH) * Math.cos(AZ), Math.sin(ZENITH) * Math.sin(AZ), Math.cos(ZENITH)];
export const ENTRY: V3 = [-17 * Math.cos(AZ), -17 * Math.sin(AZ), -HH];
export const S_VERTEX = -16; // ν interaction point, in the rock upstream of the tank

export const along = (s: number): V3 => [ENTRY[0] + DIR[0] * s, ENTRY[1] + DIR[1] * s, ENTRY[2] + DIR[2] * s];

// Seeded RNG so every visitor sees the same event
let seed = 20260611;
export const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Distance from p (inside the tank) to the wall along the unit vector u. */
export function toWall(p: V3, u: V3) {
  let t = Infinity;
  const a = u[0] * u[0] + u[1] * u[1];
  if (a > 1e-12) {
    const b = 2 * (p[0] * u[0] + p[1] * u[1]);
    const c = Math.min(0, p[0] * p[0] + p[1] * p[1] - R * R);
    t = (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a);
  }
  if (u[2] > 1e-9) t = Math.min(t, (HH - p[2]) / u[2]);
  if (u[2] < -1e-9) t = Math.min(t, (-HH - p[2]) / u[2]);
  return t;
}
export const TRACK = toWall(ENTRY, DIR); // path length in water
export const S_OUT = TRACK + 26; // the muon is drawn a little beyond the exit point

// orthonormal basis around the muon direction
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const E1 = unit(cross(DIR, [0, 0, 1]));
const E2 = cross(DIR, E1);
export const coneDir = (psi: number): V3 => {
  const s = Math.sin(THETA_C), c = Math.cos(THETA_C), a = Math.cos(psi), b = Math.sin(psi);
  return [
    c * DIR[0] + s * (a * E1[0] + b * E2[0]),
    c * DIR[1] + s * (a * E1[1] + b * E2[1]),
    c * DIR[2] + s * (a * E1[2] + b * E2[2]),
  ];
};

/** The PMTs on the wall: a (φ, z) grid on the barrel, a square grid on each cap. */
export function layout() {
  const pmts: Pmt[] = [];
  const nPhi = Math.round((2 * Math.PI * R) / SPACING);
  const nZ = Math.round((2 * HH) / SPACING);
  for (let iz = 0; iz < nZ; iz++) {
    for (let ip = 0; ip < nPhi; ip++) {
      const phi = ((ip + 0.5) / nPhi) * 2 * Math.PI;
      const c = Math.cos(phi), s = Math.sin(phi);
      pmts.push({ p: [R * c, R * s, -HH + ((iz + 0.5) / nZ) * 2 * HH], n: [-c, -s, 0], cap: 0, q: 0, t: Infinity });
    }
  }
  const caps = new Map<string, number>();
  const m = Math.floor(R / SPACING);
  for (const side of [1, -1] as const) {
    for (let i = -m; i <= m; i++) {
      for (let j = -m; j <= m; j++) {
        const x = i * SPACING, y = j * SPACING;
        if (x * x + y * y > (R - 0.8) ** 2) continue;
        caps.set(`${side}:${i}:${j}`, pmts.length);
        pmts.push({ p: [x, y, side * HH], n: [0, 0, -side], cap: side, q: 0, t: Infinity });
      }
    }
  }
  return { pmts, caps, nPhi, nZ };
}

export function simulate() {
  const { pmts, caps, nPhi, nZ } = layout();
  const pmtAt = (x: number, y: number, z: number) => {
    if (Math.abs(z) > HH - 1e-6) return caps.get(`${z > 0 ? 1 : -1}:${Math.round(x / SPACING)}:${Math.round(y / SPACING)}`);
    const phi = (Math.atan2(y, x) + 2 * Math.PI) % (2 * Math.PI);
    const ip = Math.min(nPhi - 1, Math.floor((phi / (2 * Math.PI)) * nPhi));
    const iz = Math.min(nZ - 1, Math.max(0, Math.floor(((z + HH) / (2 * HH)) * nZ)));
    return iz * nPhi + ip;
  };

  const N_AZ = 160;
  for (let s = 0; s < TRACK; s += 0.1) {
    const p = along(s);
    for (let k = 0; k < N_AZ; k++) {
      const u = coneDir(((k + rand()) / N_AZ) * 2 * Math.PI);
      const d = toWall(p, u);
      const id = pmtAt(p[0] + u[0] * d, p[1] + u[1] * d, p[2] + u[2] * d);
      if (id === undefined) continue;
      const pm = pmts[id];
      const cosInc = Math.abs(u[0] * pm.n[0] + u[1] * pm.n[1] + u[2] * pm.n[2]);
      pm.q += Math.exp(-d / L_ATT) * cosInc * (0.6 + 0.8 * rand());
      pm.t = Math.min(pm.t, (s + N_WATER * d) / C);
    }
  }
  // PMTs next to the track see enormous charge, so scale to a high percentile instead
  const qs = pmts.map((p) => p.q).filter((q) => q > 0).sort((a, b) => a - b);
  const qRef = qs[Math.floor(qs.length * 0.95)];
  for (const p of pmts) p.q = p.q > 0.04 * qRef ? Math.min(1, p.q / qRef) : 0;
  const hits = pmts.filter((p) => p.q > 0);
  const nSignal = hits.length;
  const tMin = hits.reduce((a, h) => Math.min(a, h.t), Infinity);
  const tMax = hits.reduce((a, h) => Math.max(a, h.t), 0);
  for (let i = 0; i < 70; i++) {
    const pm = pmts[Math.floor(rand() * pmts.length)];
    if (pm.q > 0) continue;
    pm.q = 0.05;
    pm.t = tMin + rand() * (tMax - tMin);
    hits.push(pm);
  }
  hits.sort((a, b) => a.t - b.t);
  return { pmts, hits, nSignal, tMin, tMax };
}

// ---- colours: hit time, early → late ----
const STOPS: [number, V3][] = [
  [0, [45, 116, 255]], [0.3, [51, 214, 255]], [0.55, [110, 240, 160]], [0.78, [255, 200, 90]], [1, [255, 84, 64]],
];
export function timeColour(f: number): V3 {
  f = Math.max(0, Math.min(1, f));
  const i = Math.max(1, STOPS.findIndex((s) => f <= s[0]));
  const [f0, a] = STOPS[i - 1], [f1, b] = STOPS[i];
  const k = (f - f0) / (f1 - f0);
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}
