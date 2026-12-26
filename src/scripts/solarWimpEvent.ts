// 3D event display of a dark-matter signal from the Sun in Hyper-Kamiokande
// (toy Monte Carlo + WebGL, everything is computed in the browser).
//
// The chain that is animated:
//  1. WIMPs (χ) captured by the Sun sink to its core and annihilate, χχ → W⁺W⁻.
//  2. Of the products only neutrinos escape. A ν_μ crosses to the Earth; the Sun is
//     below the horizon, so the ν_μ also crosses the Earth and arrives from below.
//  3. It interacts in the rock under the detector (ν_μ + N → μ⁻ + X).
//  4. The muon keeps the neutrino's direction (the few-degree kinematic angle is
//     neglected), enters through the bottom of the tank and leaves through the barrel:
//     an "upward through-going" muon, pointing back at the Sun.
//
// Detector model: upright cylinder, Ø 68 m × 71 m, lined with PMTs. The muon radiates
// Cherenkov photons at cos θc = 1/(nβ), n = 1.34, β ≈ 1 → θc ≈ 41.7°. Photons are
// ray-traced to the wall; each PMT stores charge (attenuation × incidence angle) and the
// time of its first photon, t = s/c + n·d/c. A few dark-noise hits are added.
// The Sun–Earth distance, the Sun's size and the timing of steps 1–2 are not to scale.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CircleGeometry, CylinderGeometry, DoubleSide,
  DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedBufferGeometry, LineBasicMaterial, LineSegments,
  Mesh, MeshBasicMaterial, NormalBlending, PerspectiveCamera, PlaneGeometry, Points, Scene, ShaderMaterial,
  SphereGeometry, Vector3, WebGLRenderer,
} from 'three';

type V3 = [number, number, number];
type Pmt = { p: V3; n: V3; cap: 0 | 1 | -1; q: number; t: number };

// ---- detector & event parameters (metres, ns) ----
const R = 34;
const HH = 35.5;
const N_WATER = 1.34;
const C = 0.2998;
const THETA_C = Math.acos(1 / N_WATER);
const L_ATT = 90; // effective attenuation length
const SPACING = 2.2; // drawn PMT pitch (the real one is ~0.7 m; thinned for legibility)

const ZENITH = (57 * Math.PI) / 180; // muon angle from vertical, i.e. Sun 33° below the horizon
const AZ = (125 * Math.PI) / 180;
const DIR: V3 = [Math.sin(ZENITH) * Math.cos(AZ), Math.sin(ZENITH) * Math.sin(AZ), Math.cos(ZENITH)];
const ENTRY: V3 = [-17 * Math.cos(AZ), -17 * Math.sin(AZ), -HH];
const S_VERTEX = -16; // ν interaction point, in the rock upstream of the tank
const S_SUN = -60;
const SUN_R = 11;

const along = (s: number): V3 => [ENTRY[0] + DIR[0] * s, ENTRY[1] + DIR[1] * s, ENTRY[2] + DIR[2] * s];

// Seeded RNG so every visitor sees the same event
let seed = 20260611;
const rand = () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Distance from p (inside the tank) to the wall along the unit vector u. */
function toWall(p: V3, u: V3) {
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
const TRACK = toWall(ENTRY, DIR); // path length in water
const S_OUT = TRACK + 26; // the muon is drawn a little beyond the exit point

// orthonormal basis around the muon direction
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };
const E1 = unit(cross(DIR, [0, 0, 1]));
const E2 = cross(DIR, E1);
const coneDir = (psi: number): V3 => {
  const s = Math.sin(THETA_C), c = Math.cos(THETA_C), a = Math.cos(psi), b = Math.sin(psi);
  return [
    c * DIR[0] + s * (a * E1[0] + b * E2[0]),
    c * DIR[1] + s * (a * E1[1] + b * E2[1]),
    c * DIR[2] + s * (a * E1[2] + b * E2[2]),
  ];
};

function simulate() {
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
function timeColour(f: number): V3 {
  f = Math.max(0, Math.min(1, f));
  const i = Math.max(1, STOPS.findIndex((s) => f <= s[0]));
  const [f0, a] = STOPS[i - 1], [f1, b] = STOPS[i];
  const k = (f - f0) / (f1 - f0);
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

// ---- shaders ----
const PMT_VERT = /* glsl */ `
  attribute vec3 iPos, iNormal, iColor;
  attribute float iT, iQ;
  uniform float uT, uFade, uHalo;
  varying vec2 vUv; varying vec3 vColor; varying float vLit, vFlash, vFacing;
  void main() {
    vec3 a = abs(iNormal.z) > 0.9 ? vec3(1., 0., 0.) : vec3(0., 0., 1.);
    vec3 t1 = normalize(cross(a, iNormal)), t2 = cross(iNormal, t1);
    vLit = iQ > 0. ? smoothstep(iT, iT + 4., uT) * uFade : 0.;
    vFlash = vLit * exp(-max(uT - iT, 0.) / 14.);
    float r = mix(.42, .5 + .62 * sqrt(iQ), vLit) * (1. + .5 * vFlash);
    if (uHalo > .5) r = vLit * (1.2 + 2.6 * sqrt(iQ)) * (1. + .6 * vFlash);
    vUv = position.xy; vColor = iColor;
    vFacing = dot(iNormal, normalize(cameraPosition - iPos));
    gl_Position = projectionMatrix * viewMatrix * vec4(iPos + iNormal * .1 + (t1 * position.x + t2 * position.y) * r, 1.);
  }`;
const PMT_FRAG = /* glsl */ `
  uniform float uHalo, uDark; uniform vec3 uInk;
  varying vec2 vUv; varying vec3 vColor; varying float vLit, vFlash, vFacing;
  void main() {
    float d = length(vUv);
    // near wall is seen from behind: keep it faint so the inside stays readable
    float near = smoothstep(-.12, .12, vFacing);
    if (uHalo > .5) {
      float g = 1. - d;
      gl_FragColor = vec4(vColor, g * g * (.18 + .4 * vFlash) * vLit * mix(.12, 1., near));
      return;
    }
    float dome = .72 + .28 * sqrt(max(0., 1. - d * d)) + .25 * smoothstep(.5, 0., length(vUv - vec2(-.3, .35)));
    vec3 lit = mix(vColor * mix(.78, 1., uDark), vec3(1.), .35 * vFlash * uDark) * dome;
    float aOff = mix(.07, mix(.26, .2, uDark), near);
    float aOn = mix(mix(.3, .2, uDark), .95, near);
    gl_FragColor = vec4(mix(uInk, lit, vLit), mix(aOff, aOn, vLit));
  }`;

const DOT_VERT = /* glsl */ `
  attribute vec4 aColor; attribute float aSize; uniform float uPx; varying vec4 vC;
  void main() {
    vC = aColor;
    vec4 mv = viewMatrix * vec4(position, 1.);
    gl_PointSize = aSize * uPx / -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
const DOT_FRAG = /* glsl */ `
  uniform float uDark; varying vec4 vC;
  void main() {
    float d = length(gl_PointCoord - .5) * 2.;
    if (d > 1.) discard;
    float core = smoothstep(.42, .3, d), glow = pow(1. - d, 2.) * mix(.5, .7, uDark);
    gl_FragColor = vec4(mix(vC.rgb, vec3(1.), core * .55 * uDark), vC.a * max(core, glow));
  }`;

const SUN_VERT = /* glsl */ `
  varying vec3 vP, vN, vV;
  void main() {
    vP = normalize(position); vec4 w = modelMatrix * vec4(position, 1.);
    vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;
const SUN_FRAG = /* glsl */ `
  uniform float uTime, uFlash; varying vec3 vP, vN, vV;
  float h(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { return .5 * n(p) + .27 * n(p * 2.1 + 3.) + .15 * n(p * 4.3 + 7.) + .08 * n(p * 8.7); }
  void main() {
    float mu = max(0., dot(vN, vV));
    float g = fbm(vP * 5. + vec3(0., uTime * .05, uTime * .08));
    vec3 c = mix(vec3(.86, .27, .04), vec3(1., .72, .2), smoothstep(.25, .75, g));
    c = mix(c, vec3(1., .95, .72), smoothstep(.62, .82, g) * .7);
    c *= .5 + .6 * pow(mu, .55);                                  // limb darkening
    float core = smoothstep(.86, 1., mu);                         // glow of the core, seen through the surface
    c = mix(c, vec3(1., .96, .82), core * (.3 + .7 * uFlash));
    gl_FragColor = vec4(c, 1.);
  }`;
const GLOW_VERT = /* glsl */ `varying vec2 vUv; void main() { vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const GLOW_FRAG = /* glsl */ `
  uniform float uFlash, uDark; varying vec2 vUv;
  void main() {
    float d = length(vUv); if (d > 1.) discard;
    float g = pow(1. - d, 2.6) * (1.1 + .9 * uFlash) * mix(.75, 1., uDark);
    gl_FragColor = vec4(1., .58, .16, min(1., g));
  }`;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => { x = clamp01(x); return x * x * (3 - 2 * x); };

// ---- replay timing (ms) ----
const T_ANN = 1900; // χχ meet in the solar core
const T_NU = 3300; // ν_μ reaches the rock
const T_EVENT = 8300; // last light collected
const T_HOLD = 13300;
const T_CYCLE = 14200;

export function mountSolarWimpEvent(root: HTMLElement) {
  const { pmts, hits, nSignal, tMin, tMax } = simulate();
  const setText = (sel: string, txt: string) =>
    document.querySelectorAll<HTMLElement>(sel).forEach((el) => (el.textContent = txt));
  setText('[data-hk-hits]', String(nSignal));
  setText('[data-hk-span]', `${Math.round(tMax - tMin)} ns`);
  setText('[data-hk-theta]', `${((THETA_C * 180) / Math.PI).toFixed(1)}°`);
  setText('[data-hk-coszen]', `cos θ = −${Math.cos(ZENITH).toFixed(2)}`);

  const canvas = root.querySelector('canvas')!;
  const hero = root.closest<HTMLElement>('section') ?? root;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isDark = () => document.documentElement.classList.contains('dark');

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(24, 1, 10, 2000);
  camera.up.set(0, 0, 1);

  // ---- PMTs (one instanced disc per tube, lying on the wall) ----
  const disc = new CircleGeometry(1, 14);
  const pg = new InstancedBufferGeometry();
  pg.index = disc.index;
  pg.setAttribute('position', disc.getAttribute('position'));
  pg.instanceCount = pmts.length;
  const inst = (name: string, size: number, get: (p: Pmt) => number[]) =>
    pg.setAttribute(name, new InstancedBufferAttribute(new Float32Array(pmts.flatMap(get)), size));
  inst('iPos', 3, (p) => p.p);
  inst('iNormal', 3, (p) => p.n);
  inst('iT', 1, (p) => [p.q > 0 ? p.t : 1e6]);
  inst('iQ', 1, (p) => [p.q]);
  inst('iColor', 3, (p) => timeColour(p.q > 0 ? (p.t - tMin) / (tMax - tMin) : 0).map((c) => c / 255));
  const uT = { value: 0 }, uFade = { value: 1 }, uDark = { value: 1 }, uFlash = { value: 0 }, uTime = { value: 0 };
  const uInk = { value: new Vector3(1, 1, 1) }, uPx = { value: 1 };
  const flat = { transparent: true, depthWrite: false } as const;
  const pmtMat = (halo: number) => new ShaderMaterial({
    ...flat, side: DoubleSide, vertexShader: PMT_VERT, fragmentShader: PMT_FRAG,
    uniforms: { uT, uFade, uDark, uInk, uHalo: { value: halo } },
  });
  const tubes = new Mesh(pg, pmtMat(0));
  const halo = new Mesh(pg, pmtMat(1));
  halo.material.blending = AdditiveBlending;
  tubes.renderOrder = 2;
  halo.renderOrder = 3;

  // ---- tank wireframe ----
  const wire: number[] = [];
  const ring = (z: number) => {
    for (let i = 0; i < 96; i++) for (const j of [i, i + 1]) {
      const a = (j / 96) * 2 * Math.PI;
      wire.push((R + 0.4) * Math.cos(a), (R + 0.4) * Math.sin(a), z);
    }
  };
  [-HH, HH].forEach(ring);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 2 * Math.PI;
    for (const z of [-HH, HH]) wire.push((R + 0.4) * Math.cos(a), (R + 0.4) * Math.sin(a), z);
  }
  const lineGeo = (pts: number[]) => new BufferGeometry().setAttribute('position', new BufferAttribute(new Float32Array(pts), 3));
  const tankMat = new LineBasicMaterial({ ...flat });
  const tank = new LineSegments(lineGeo(wire), tankMat);

  // ---- Cherenkov cone (rays from the muon to the wall) ----
  const N_RAY = 72;
  const coneGeo = lineGeo(new Array(N_RAY * 6).fill(0));
  const conePos = coneGeo.getAttribute('position') as BufferAttribute;
  conePos.setUsage(DynamicDrawUsage);
  const coneMat = new LineBasicMaterial({ ...flat });
  const cone = new LineSegments(coneGeo, coneMat);
  cone.renderOrder = 4;

  // ---- muon track: a thin tube, dimmer in the rock than in the water ----
  const tube = (r: number) => {
    const g = new CylinderGeometry(r, r, 1, 8, 1, true).translate(0, 0.5, 0);
    const mesh = new Mesh(g, new MeshBasicMaterial({ ...flat }));
    mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(...DIR));
    mesh.renderOrder = 5;
    return mesh;
  };
  const stretch = (m: Mesh, a: number, b: number) => {
    m.visible = b > a + 0.01;
    m.position.set(...along(a));
    m.scale.set(1, Math.max(0.01, b - a), 1);
  };
  const muRock = tube(0.22), muWater = tube(0.38), muOut = tube(0.22);

  // ---- the Sun ----
  const SUN = along(S_SUN);
  const sun = new Group();
  sun.position.set(...SUN);
  const sunBall = new Mesh(new SphereGeometry(SUN_R, 48, 32), new ShaderMaterial({ vertexShader: SUN_VERT, fragmentShader: SUN_FRAG, uniforms: { uTime, uFlash } }));
  const glow = new Mesh(new PlaneGeometry(SUN_R * 5.6, SUN_R * 5.6), new ShaderMaterial({ ...flat, vertexShader: GLOW_VERT, fragmentShader: GLOW_FRAG, uniforms: { uFlash, uDark } }));
  glow.renderOrder = -1;
  sun.add(glow, sunBall);

  // ---- glowing dots: WIMPs, neutrino, vertex, muon head ----
  const MAX_DOTS = 96;
  const dotGeo = new BufferGeometry();
  const dPos = new BufferAttribute(new Float32Array(MAX_DOTS * 3), 3);
  const dCol = new BufferAttribute(new Float32Array(MAX_DOTS * 4), 4);
  const dSize = new BufferAttribute(new Float32Array(MAX_DOTS), 1);
  for (const [n, a] of [['position', dPos], ['aColor', dCol], ['aSize', dSize]] as const) dotGeo.setAttribute(n, a.setUsage(DynamicDrawUsage));
  const dots = new Points(dotGeo, new ShaderMaterial({ ...flat, depthTest: false, vertexShader: DOT_VERT, fragmentShader: DOT_FRAG, uniforms: { uPx, uDark } }));
  dots.renderOrder = 6;
  let nDots = 0;
  const dot = (p: V3, size: number, rgb: V3, alpha: number) => {
    if (nDots >= MAX_DOTS || alpha <= 0.01) return;
    dPos.setXYZ(nDots, ...p);
    dCol.setXYZW(nDots, rgb[0] / 255, rgb[1] / 255, rgb[2] / 255, alpha);
    dSize.setX(nDots++, size);
  };
  const wimps = Array.from({ length: 12 }, () => ({
    r: SUN_R * (0.25 + 0.55 * rand()), a: unit([rand() - 0.5, rand() - 0.5, rand() - 0.5]), ph: rand() * 6.28, w: 0.5 + 0.6 * rand(),
  }));

  for (const o of [tubes, halo, tank, cone, muRock, muWater, muOut, sun, dots]) {
    o.frustumCulled = false;
    scene.add(o);
  }

  // ---- labels (HTML, follow points of the scene) ----
  const labels = [...root.querySelectorAll<HTMLElement>('[data-hk-label]')].map((el) => ({ el, key: el.dataset.hkLabel! }));
  const anchors: Record<string, V3> = {
    sun: [SUN[0], SUN[1], SUN[2] - SUN_R * 1.15],
    nu: along((S_SUN + SUN_R + S_VERTEX) / 2),
    vertex: along(S_VERTEX),
    mu: along(9),
  };

  // ---- unrolled view in the HUD (top cap / barrel / bottom cap) ----
  const unrolled = document.querySelector<HTMLCanvasElement>('[data-hk-unrolled]');
  const uctx = unrolled?.getContext('2d');
  function drawUnrolled(tNow: number, fade: number, dark: boolean) {
    if (!unrolled || !uctx) return;
    const w = unrolled.clientWidth, h = unrolled.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (unrolled.width !== Math.round(w * dpr)) { unrolled.width = Math.round(w * dpr); unrolled.height = Math.round(h * dpr); }
    uctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    uctx.clearRect(0, 0, w, h);
    const k = Math.min(w / (2 * Math.PI * R), h / (2 * HH + 4 * R)) * 0.98;
    const cx = w / 2, barTop = h / 2 - HH * k;
    const topCy = barTop - R * k, botCy = barTop + 2 * HH * k + R * k;
    const ink = dark ? '255,255,255' : '19,22,35';
    const map = ({ p, cap }: Pmt) => {
      let d = Math.atan2(p[1], p[0]) - AZ; // barrel centred on the muon's heading
      d = (((d + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      if (cap === 0) return [cx + d * R * k, barTop + (HH - p[2]) * k];
      const r = Math.hypot(p[0], p[1]);
      return [cx + r * Math.sin(d) * k, cap === 1 ? topCy + r * Math.cos(d) * k : botCy - r * Math.cos(d) * k];
    };
    uctx.strokeStyle = `rgba(${ink},0.25)`;
    uctx.strokeRect(cx - Math.PI * R * k, barTop, 2 * Math.PI * R * k, 2 * HH * k);
    for (const cy of [topCy, botCy]) { uctx.beginPath(); uctx.arc(cx, cy, R * k, 0, Math.PI * 2); uctx.stroke(); }
    uctx.fillStyle = `rgba(${ink},0.12)`;
    for (const p of pmts) { const [x, y] = map(p); uctx.fillRect(x - 0.5, y - 0.5, 1, 1); }
    for (const hit of hits) {
      if (hit.t > tNow) break;
      const [x, y] = map(hit);
      const [r, g, b] = timeColour((hit.t - tMin) / (tMax - tMin));
      uctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${0.95 * fade})`;
      const s = 0.5 + 0.9 * Math.sqrt(hit.q);
      uctx.fillRect(x - s, y - s, 2 * s, 2 * s);
    }
  }

  // ---- camera: slow sway, plus drag to rotate ----
  const CAM_AZ = AZ - (229 * Math.PI) / 180; // Sun low on the right, light on the far wall
  let W = 0, H = 0, dragYaw = 0, dragElev = 0;
  const target = new Vector3();
  function placeCamera(ms: number) {
    const wide = W > 700;
    const yaw = CAM_AZ + dragYaw + (reduced.matches ? 0 : Math.sin(ms / 9000) * 0.16);
    const elev = 0.2 + dragElev;
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    // metres that must fit vertically / horizontally around the target
    const dist = Math.max(76 / tan, (wide ? 88 : 66) / (tan * camera.aspect));
    // aim between the tank and the Sun, then slide the picture so the HUD stays clear
    target.set(SUN[0] * 0.2, SUN[1] * 0.2, -29);
    camera.position.set(
      target.x + dist * Math.cos(elev) * Math.cos(yaw),
      target.y + dist * Math.cos(elev) * Math.sin(yaw),
      target.z + dist * Math.sin(elev),
    );
    camera.lookAt(target);
    camera.setViewOffset(W, H, wide ? -W * 0.015 : 0, 0, W, H);
    camera.updateMatrixWorld();
    uPx.value = (H * renderer.getPixelRatio()) / (2 * tan);
  }

  function applyTheme(dark: boolean) {
    uDark.value = dark ? 1 : 0;
    if (dark) uInk.value.set(1, 1, 1); else uInk.value.set(0.07, 0.09, 0.14);
    const blend = dark ? AdditiveBlending : NormalBlending;
    tubes.material.blending = blend;
    dots.material.blending = blend;
    glow.material.blending = blend;
    halo.visible = dark;
    tankMat.color.set(dark ? 0xffffff : 0x131623);
    tankMat.opacity = dark ? 0.16 : 0.2;
    coneMat.color.set(dark ? 0x5aa2ff : 0x1d58eb);
    for (const m of [muRock, muWater, muOut]) m.material.color.set(dark ? 0xffffff : 0x131623);
  }

  const start = performance.now();
  let frame = 0;
  const v = new Vector3();
  function draw(now: number) {
    if (!W || !H) return;
    const dark = isDark();
    applyTheme(dark);
    const still = reduced.matches;
    const ms = now - start;
    const el = still ? T_EVENT : ms % T_CYCLE;
    const fade = el > T_HOLD ? 1 - (el - T_HOLD) / (T_CYCLE - T_HOLD) : 1;
    const AMBER: V3 = dark ? [255, 189, 87] : [214, 110, 0];
    const CHI: V3 = dark ? [214, 170, 255] : [96, 30, 190];
    const INK: V3 = dark ? [255, 255, 255] : [19, 22, 35];
    placeCamera(ms);
    glow.quaternion.copy(camera.quaternion);
    uTime.value = still ? 0 : ms / 1000;

    // One physical clock from the vertex on: the muon moves at c and each PMT lights up
    // with its first photon. τ = 0 when the muon enters the water.
    const tau0 = S_VERTEX / C;
    const tau = tau0 + clamp01((el - T_NU) / (T_EVENT - T_NU)) * (tMax * 1.02 - tau0);
    const head = el < T_NU ? S_VERTEX : Math.min(S_OUT, C * tau);
    uT.value = el < T_NU ? -1 : tau;
    uFade.value = fade;
    uFlash.value = still ? 0.3 : el < T_ANN ? 0 : Math.exp(-(el - T_ANN) / 450);

    // WIMPs: a thermal cloud in the Sun; two of them meet in the core
    nDots = 0;
    const sec = uTime.value;
    for (const w of wimps) {
      const e1 = unit(cross(w.a, [0.3, 0.5, 0.81])), e2 = cross(w.a, e1);
      const c = Math.cos(w.ph + w.w * sec) * w.r, s = Math.sin(w.ph + w.w * sec) * w.r * 0.7;
      dot([SUN[0] + e1[0] * c + e2[0] * s, SUN[1] + e1[1] * c + e2[1] * s, SUN[2] + e1[2] * c + e2[2] * s], 2.3, CHI, 0.75);
    }
    if (!still && el < T_ANN) {
      const d = SUN_R * 0.9 * (1 - ease(el / T_ANN));
      for (const sgn of [1, -1]) {
        const a = el / 500 + (sgn > 0 ? 0 : Math.PI);
        dot([SUN[0] + E1[0] * d * Math.cos(a) + E2[0] * d * Math.sin(a), SUN[1] + E1[1] * d * Math.cos(a) + E2[1] * d * Math.sin(a), SUN[2] + E1[2] * d * Math.cos(a) + E2[2] * d * Math.sin(a)], 4.2, CHI, ease(el / 400));
      }
    }
    if (!still) dot(SUN, 6 + 26 * (1 - uFlash.value), dark ? [255, 240, 210] : [255, 250, 235], uFlash.value * 0.9);

    // neutrino path: dots from the Sun to the vertex
    const nuHead = S_SUN + (S_VERTEX - S_SUN) * clamp01((el - T_ANN) / (T_NU - T_ANN));
    if (el > T_ANN) {
      for (let s = S_SUN + SUN_R + 1; s < Math.min(nuHead, S_VERTEX - 1); s += 2) dot(along(s), 1.5, AMBER, 0.75 * fade);
      if (el < T_NU) dot(along(nuHead), 6, AMBER, 1);
    }
    if (el >= T_NU) {
      const f = still ? 0 : Math.exp(-(el - T_NU) / 350);
      dot(along(S_VERTEX), 4 + 14 * f, AMBER, fade);
      dot(along(head), head >= S_OUT ? 0 : 4.5, INK, fade);
      if (head > 0) dot(ENTRY, 2.8, AMBER, fade);
      if (head > TRACK) dot(along(TRACK), 2.8, AMBER, fade);
    }
    dPos.needsUpdate = dCol.needsUpdate = dSize.needsUpdate = true;
    dotGeo.setDrawRange(0, nDots);

    // muon
    stretch(muRock, S_VERTEX, Math.min(0, head));
    stretch(muWater, 0, Math.min(TRACK, head));
    stretch(muOut, TRACK, head);
    muRock.material.opacity = muOut.material.opacity = 0.5 * fade;
    muWater.material.opacity = 0.95 * fade;

    // Cherenkov cone while the muon is in the water; it stays put and dims after the exit
    const sC = Math.min(head, TRACK - 0.5);
    cone.visible = head > 0;
    if (cone.visible) {
      const p = along(sC);
      for (let i = 0; i < N_RAY; i++) {
        const u = coneDir((i / N_RAY) * 2 * Math.PI);
        // rays grow at c/n from the moment the muon enters
        const d = Math.min(toWall(p, u), sC / N_WATER);
        conePos.setXYZ(2 * i, ...p);
        conePos.setXYZ(2 * i + 1, p[0] + u[0] * d, p[1] + u[1] * d, p[2] + u[2] * d);
      }
      conePos.needsUpdate = true;
      coneMat.opacity = (dark ? 0.34 : 0.3) * fade * (still ? 0.6 : Math.exp(-Math.max(0, head - TRACK) / 12));
    }

    renderer.render(scene, camera);

    const show: Record<string, number> = {
      sun: 1,
      nu: el > T_ANN + 700 ? fade : 0,
      vertex: el > T_NU ? fade : 0,
      mu: head > 12 ? fade : 0,
    };
    for (const { el: node, key } of labels) {
      v.set(...anchors[key]).project(camera);
      node.style.opacity = String(show[key]);
      node.style.transform = `translate(${((v.x + 1) / 2) * W}px, ${((1 - v.y) / 2) * H}px)`;
    }
    if (frame++ % 3 === 0 || still) drawUnrolled(uT.value, fade, dark);
  }

  // ---- loop: ~30 fps, paused when off-screen or the tab is hidden ----
  let visible = true, raf = 0, last = 0;
  const running = () => visible && !document.hidden && !reduced.matches;
  const loop = (now: number) => {
    raf = 0;
    if (!running()) return;
    if (now - last > 30) { last = now; draw(now); }
    raf = requestAnimationFrame(loop);
  };
  const kick = () => {
    if (running()) { if (!raf) raf = requestAnimationFrame(loop); }
    else draw(performance.now());
  };
  const resize = () => {
    W = root.clientWidth;
    H = root.clientHeight;
    if (!W || !H) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    draw(performance.now());
  };

  // The display sits behind the hero text, so listen on the hero and ignore drags that
  // start on its content. Vertical swipes keep scrolling the page.
  let drag: { id: number; x: number; y: number } | null = null;
  const onDisplay = (e: PointerEvent) => {
    const b = root.getBoundingClientRect();
    return e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom
      && !(e.target as Element).closest('a, button, p, h1, h2, img');
  };
  hero.style.touchAction = 'pan-y';
  hero.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !onDisplay(e)) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    if (e.pointerType === 'mouse') e.preventDefault(); // no text selection while rotating
    hero.style.cursor = 'grabbing';
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) { if (e.pointerType === 'mouse') hero.style.cursor = onDisplay(e) ? 'grab' : ''; return; }
    if (e.pointerId !== drag.id) return;
    dragYaw -= (e.clientX - drag.x) * 0.006;
    if (e.pointerType === 'mouse') dragElev = Math.max(-0.7, Math.min(1.1, dragElev + (e.clientY - drag.y) * 0.005));
    drag.x = e.clientX;
    drag.y = e.clientY;
    if (!running()) draw(performance.now());
  });
  const drop = () => { drag = null; hero.style.cursor = ''; };
  window.addEventListener('pointerup', drop);
  window.addEventListener('pointercancel', drop);

  new ResizeObserver(resize).observe(root);
  new IntersectionObserver((e) => { visible = e[e.length - 1].isIntersecting; if (visible) kick(); }).observe(root);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
  reduced.addEventListener('change', kick);
  new MutationObserver(() => draw(performance.now())).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  resize();
  kick();
}
