// "Follow a neutrino": the scroll-driven 3D journey on the home page.
//
// One continuous world, one camera. Scrolling moves the camera along the chapters:
//   0 cover            the Galactic Centre
//   1 galactic centre  dark matter halo, annihilation flashes, Sgr A*
//   2 sun              captured dark matter annihilating in the core
//   3 earth            the neutrino crosses the planet and changes flavour
//   4 ATLAS            a Higgs boson that decays to nothing visible (my MSc)
//   5 event            scroll = time: the muon crosses the tank
//   6 calibration      a light source in the empty tank
//   7 reconstruction   the tank unrolls into the image a network reads
//   8 learn            a neural network reconstructs new muons, live (TensorFlow.js)
//   9 trace back       from the muon to its possible sources
// In the code V is this chapter number plus the progress through it. U is the same without the
// ATLAS and learn stops: it waits at 3.8 and at 6.95 meanwhile, so event = 4, calibration = 5, ...
// Sizes and distances between the sets are not to scale. The detector event is the toy
// simulation in hyperk.ts.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CatmullRomCurve3, CircleGeometry, ConeGeometry, CylinderGeometry, DoubleSide,
  DynamicDrawUsage, Group, InstancedBufferAttribute, InstancedBufferGeometry, LineBasicMaterial, LineSegments,
  Mesh, MeshBasicMaterial, Object3D, PerspectiveCamera, PlaneGeometry, Points, Scene, ShaderMaterial, SphereGeometry, TubeGeometry,
  Vector3, WebGLRenderer,
} from 'three';
import {
  AZ, C, DIR, ENTRY, HH, N_WATER, R, S_OUT, S_VERTEX, TRACK, ZENITH, along, coneDir, cross, rand, simulate,
  timeColour, toWall, unit, type Pmt, type V3,
} from './hyperk';
import { LAND_BITS, LAND_H, LAND_W } from '../data/landMask';

// ---- the world ----
const RE = 900; // Earth
const EARTH: V3 = [0, 0, HH + 25 - RE]; // the tank sits just under the surface
const CHORD = 2 * RE * Math.cos(ZENITH); // path of the neutrino inside the Earth
const S_SUN = -2700;
const SUN = along(S_SUN);
const SUN_R = 150;
/** An event from the network's stop (see muonLab.ts), in detector coordinates. */
export type LabEvent = { q: Float32Array; t: Float32Array; dir: V3; entry: V3; length: number; netDir: V3; near: V3; error: number; fresh: boolean };
const polar = (az: number, el: number, r: number): V3 => [r * Math.cos(el) * Math.cos(az), r * Math.cos(el) * Math.sin(az), r * Math.sin(el)];
const GC = polar(AZ + Math.PI - 0.34, -0.2, 15000);
const BH_R = 70; // drawn radius of the shadow of Sgr A*

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ramp = (x: number, a: number, b: number) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const window4 = (x: number, a: number, b: number, c: number, d: number) => ramp(x, a, b) * (1 - ramp(x, c, d));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const gauss = () => Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());

// ---- camera stops: what to frame, and from where ----
// phone: [share of the height for the picture, how far it is moved up, and right] in portrait
// w, h: size that has to fit (world units); side: where the text is, so the subject moves away from it
type Stop = { target: V3; az: number; el: number; w: number; h: number; side: 1 | -1; phone?: [number, number, number?]; dive?: boolean; hop?: boolean };
const flatCentre: V3 = [R * Math.cos(AZ), R * Math.sin(AZ), 0];
const STOPS: Stop[] = [
  { target: GC, az: AZ + 0.55, el: 0.5, w: 960, h: 960, side: 1, phone: [0.52, 0.3, 0.27] },
  { target: GC, az: AZ + 0.1, el: 0.32, w: 600, h: 600, side: 1 },
  { target: SUN, az: AZ + 2.5, el: -0.2, w: 480, h: 480, side: -1 },
  { target: [EARTH[0], EARTH[1], EARTH[2] + 30], az: AZ + 1.7, el: 0.12, w: 2050, h: 2250, side: 1 },
  { target: [0, 0, 0], az: AZ + 1.75, el: 0.24, w: 66, h: 40, side: -1, phone: [0.36, 0.235], dive: true }, // ATLAS, placed below
  { target: [-4, 6, -8], az: AZ + 2.28, el: 0.2, w: 108, h: 122, side: 1, hop: true },
  { target: [0, 0, 0], az: AZ + 2.8, el: 0.34, w: 94, h: 108, side: -1 },
  { target: flatCentre, az: AZ + Math.PI, el: 0, w: 232, h: 240, side: 1, phone: [0.34, 0.255] },
  { target: [0, 0, 0], az: AZ + 2 * Math.PI - 1.5, el: 0.3, w: 98, h: 108, side: -1, phone: [0.36, 0.25] },
  { target: [-140 * DIR[0], -140 * DIR[1], -60], az: AZ + 2 * Math.PI - 0.27, el: 0.34, w: 520, h: 620, side: 1, phone: [0.34, 0.17] },
];

// ---- shaders ----
// Discs lying on the detector wall. uRoll: 0 = tank, 1 = flat image. The barrel unbends like a
// sheet of paper around the muon's heading while the caps swing open on their hinges.
const PMT_VERT = /* glsl */ `
  attribute vec4 iPos;      // barrel: angle from the heading, z, 0, 0 · caps: distance from the hinge, sideways, side, 1
  attribute vec3 iColor; attribute float iT, iQ, iD;
  uniform float uT, uHits, uHalo, uRoll, uCal, uCalT, uR; uniform vec2 uAz; uniform float uH;
  varying vec2 vUv; varying vec3 vColor; varying float vLit, vFlash, vFacing;
  void main() {
    vec3 ahead = vec3(uAz, 0.), side = vec3(-uAz.y, uAz.x, 0.), up = vec3(0., 0., 1.);
    vec3 p, n, t1;
    if (iPos.w < .5) {
      float k = max(1. - uRoll, 1e-3), a = iPos.x * k, r = uR / k;
      p = ahead * (uR - r * (1. - cos(a))) + side * r * sin(a) + up * iPos.y;
      n = -(ahead * cos(a) + side * sin(a)); t1 = up;
    } else {
      float b = uRoll * 1.5707963;
      p = ahead * (uR - iPos.x * cos(b)) + side * iPos.y + up * iPos.z * (uH + iPos.x * sin(b));
      n = -(up * iPos.z * cos(b) + ahead * sin(b)); t1 = side;
    }
    vec3 t2 = normalize(cross(n, t1));
    float hit = iQ > 0. ? smoothstep(iT, iT + 4., uT) * uHits : 0.;
    float age = uCalT - iD;
    float cal = uCal * smoothstep(0., 3., age) * exp(-max(age, 0.) / 55.);
    vLit = max(hit, cal);
    vFlash = hit * exp(-max(uT - iT, 0.) / 14.) + cal * exp(-max(age, 0.) / 12.);
    vColor = mix(iColor, mix(vec3(.55, .95, 1.), vec3(.3, .45, 1.), clamp(age / 90., 0., 1.)), step(hit, cal));
    float q = cal > hit ? .5 : iQ;
    float r = mix(.42, .5 + .62 * sqrt(q), vLit) * (1. + .5 * min(vFlash, 1.));
    if (uHalo > .5) r = vLit * (1.2 + 2.6 * sqrt(q)) * (1. + .6 * min(vFlash, 1.));
    vUv = position.xy;
    vFacing = dot(n, normalize(cameraPosition - p));
    gl_Position = projectionMatrix * viewMatrix * vec4(p + n * .1 + (t1 * position.x + t2 * position.y) * r, 1.);
  }`;
const PMT_FRAG = /* glsl */ `
  uniform float uHalo, uAlpha;
  varying vec2 vUv; varying vec3 vColor; varying float vLit, vFlash, vFacing;
  void main() {
    float d = length(vUv), near = smoothstep(-.12, .12, vFacing); // the near wall stays faint
    if (uHalo > .5) {
      gl_FragColor = vec4(vColor, uAlpha * (1. - d) * (1. - d) * (.18 + .4 * vFlash) * vLit * mix(.1, 1., near));
      return;
    }
    float dome = .72 + .28 * sqrt(max(0., 1. - d * d)) + .25 * smoothstep(.5, 0., length(vUv - vec2(-.3, .35)));
    vec3 lit = mix(vColor, vec3(1.), .35 * min(vFlash, 1.)) * dome;
    gl_FragColor = vec4(mix(vec3(.75, .85, 1.), lit, vLit), uAlpha * mix(mix(.06, .22, near), mix(.16, .95, near), vLit));
  }`;

// Glowing round points, sized in world units
const DOT_FRAG = /* glsl */ `
  varying vec4 vC;
  void main() {
    float d = length(gl_PointCoord - .5) * 2.;
    if (d > 1.) discard;
    float core = smoothstep(.42, .2, d);
    gl_FragColor = vec4(mix(vC.rgb, vec3(1.), core * .5), vC.a * max(core, (1. - d) * (1. - d) * .7));
  }`;
const SIZE = /* glsl */ `
  uniform float uPx;
  float px(float size, float depth, float lo, float hi, inout float a) {
    float s = size * uPx / max(depth, 1e-3);
    if (s < lo) { a *= max(.25, s / lo); s = lo; }
    return min(s, hi);
  }`;
const DOT_VERT = /* glsl */ `
  attribute vec4 aColor; attribute float aSize; varying vec4 vC; ${SIZE}
  void main() {
    vC = aColor; vec4 mv = viewMatrix * vec4(position, 1.);
    gl_PointSize = px(aSize, -mv.z, 3., 220., vC.a);
    gl_Position = projectionMatrix * mv;
  }`;
const GALAXY_VERT = /* glsl */ `
  attribute vec4 aColor; attribute float aSize, aPhase; uniform float uTime, uAlpha, uDark; varying vec4 vC; ${SIZE}
  void main() {
    vC = aColor; vec3 p = position; float r = length(p.xy), size = aSize;
    if (aPhase < 0.) {                                   // stars: the inner Galaxy turns faster
      float a = uTime * 6. / (r + 260.); p.xy = mat2(cos(a), sin(a), -sin(a), cos(a)) * p.xy;
      vC.a *= uAlpha;
    } else {                                             // dark matter: faint, with annihilation flashes
      float f = exp(-fract(uTime * .11 + aPhase) * 34.);
      p += 14. * sin(uTime * .25 + aPhase * vec3(40., 71., 97.));
      vC.rgb = mix(vC.rgb, vec3(1., .85, .6), f); size *= 1. + 3.5 * f;
      vC.a = uDark * uAlpha * mix(vC.a, 1., f);
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    vC.a *= smoothstep(20., 300., -mv.z);
    gl_PointSize = px(size, -mv.z, 1.4, 30., vC.a);
    gl_Position = projectionMatrix * mv;
  }`;
const RAY_VERT = /* glsl */ `
  attribute float aPhase, aSpeed; uniform float uTime, uAlpha, uIn, uOut; varying vec4 vC; ${SIZE}
  void main() {
    float f = fract(aPhase + uTime * aSpeed);
    vec4 mv = modelViewMatrix * vec4(position * mix(uIn, uOut, f), 1.);
    vC = vec4(1., .74, .34, uAlpha * smoothstep(0., .08, f) * (1. - f));
    gl_PointSize = px(uOut * .012, -mv.z, 2., 26., vC.a);
    gl_Position = projectionMatrix * mv;
  }`;
// The collision in ATLAS: everything appears as the particles reach it
const HIT_VERT = /* glsl */ `
  attribute vec4 aColor; attribute float aSize, aS; uniform float uAlpha, uHead; varying vec4 vC; ${SIZE}
  void main() {
    vC = aColor; vec4 mv = modelViewMatrix * vec4(position, 1.);
    float age = uHead - aS;
    vC.a *= uAlpha * smoothstep(0., .6, age);
    vC.rgb = mix(vC.rgb, vec3(1.), .6 * exp(-max(age, 0.) / 3.));
    gl_PointSize = px(aSize * (1. + .8 * exp(-max(age, 0.) / 3.)), -mv.z, 1.6, 60., vC.a);
    gl_Position = projectionMatrix * mv;
  }`;
// The neutrino's path; inside the Earth its colour follows the muon/tau flavour content
const PATH_VERT = /* glsl */ `
  attribute float aS; uniform float uTime, uAlpha, uChord, uLen, uOsc, uPulse, uGrow; varying vec4 vC; ${SIZE}
  void main() {
    float x = clamp((aS + uChord) / uChord, 0., 1.), tau = uOsc * pow(sin(x * 9.424778), 2.);
    vec4 mv = modelViewMatrix * vec4(position, 1.);
    float w = fract((aS / uLen + 1.) - uTime * .16);
    float pulse = uPulse * exp(-min(w, 1. - w) * 90.);
    vC = vec4(mix(vec3(1., .74, .34), vec3(.72, .42, 1.), tau), uAlpha * (.6 + .4 * pulse) * step((aS + uLen) / uLen, uGrow));
    gl_PointSize = px((aS > -uChord && uOsc > 0. ? 17. : 7.) + 34. * pulse, -mv.z, 2.4 + 8. * pulse, uOsc > 0. ? 20. + 20. * pulse : 6., vC.a);
    gl_Position = projectionMatrix * mv;
  }`;
const GLOBE_VERT = /* glsl */ `
  uniform float uAlpha; varying vec4 vC; ${SIZE}
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.), mv = viewMatrix * w;
    float f = dot(normalize(mat3(modelMatrix) * position), normalize(cameraPosition - w.xyz));
    vC = vec4(mix(vec3(.2, .34, .8), vec3(.5, .82, 1.), smoothstep(-.1, .5, f)), uAlpha * mix(.2, .95, smoothstep(-.15, .3, f)));
    gl_PointSize = px(15., -mv.z, 1.6, 14., vC.a);
    gl_Position = projectionMatrix * mv;
  }`;
const SPHERE_VERT = /* glsl */ `
  varying vec3 vP, vN, vV;
  void main() {
    vP = normalize(position); vec4 w = modelMatrix * vec4(position, 1.);
    vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;
const RIM_FRAG = /* glsl */ `
  uniform vec3 uColor; uniform float uAlpha, uPow; varying vec3 vP, vN, vV;
  void main() { gl_FragColor = vec4(uColor, uAlpha * pow(1. - abs(dot(vN, vV)), uPow)); }`;
const NOISE = /* glsl */ `
  float h(vec3 p) { p = fract(p * .3183 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n(vec3 x) {
    vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
    return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p) { return .5 * n(p) + .27 * n(p * 2.1 + 3.) + .15 * n(p * 4.3 + 7.) + .08 * n(p * 8.7); }`;
const SUN_FRAG = /* glsl */ `
  uniform float uTime, uFlash; varying vec3 vP, vN, vV; ${NOISE}
  void main() {
    float mu = max(0., dot(vN, vV)), g = fbm(vP * 6. + vec3(0., uTime * .05, uTime * .08));
    vec3 c = mix(vec3(.8, .22, .03), vec3(1., .66, .16), smoothstep(.25, .75, g));
    c = mix(c, vec3(1., .93, .68), smoothstep(.62, .82, g) * .7);
    c *= .4 + .7 * pow(mu, .6);
    c = mix(c, vec3(1., .96, .85), smoothstep(.9, 1., mu) * (.25 + .75 * uFlash)); // the core, seen through the surface
    gl_FragColor = vec4(c, 1.);
  }`;
const QUAD_VERT = /* glsl */ `varying vec2 vUv; void main() { vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const GLOW_FRAG = /* glsl */ `
  uniform vec3 uColor; uniform float uAlpha, uPow; varying vec2 vUv;
  void main() { gl_FragColor = vec4(uColor, uAlpha * pow(max(0., 1. - length(vUv)), uPow)); }`;
// The disc of the Galaxy seen as light: four arms with the same winding as the stars
const ARMS_FRAG = /* glsl */ `
  uniform float uAlpha; varying vec2 vUv; ${NOISE}
  void main() {
    vec2 p = vUv * 5500.; float r = length(p), a = atan(p.y, p.x);
    float cloud = fbm(vec3(p * .0021, 1.)), fine = fbm(vec3(p * .0075, 5.));
    float wind = a - log(max(r, 40.) / 300.) / .24;
    float arm = mix(.42, pow(.5 + .5 * cos(4. * wind + 5. * (cloud - .5) + 1.6 * (fine - .5)), 1.8), smoothstep(150., 900., r));
    float dust = pow(.5 + .5 * cos(4. * (wind + .32) + 3. * (fine - .5)), 5.) * smoothstep(200., 900., r);
    float fall = exp(-r / 1250.) * smoothstep(5500., 3600., r);
    float light = (.12 + 1.15 * arm * (.1 + 1.3 * cloud)) * fall * (1. - .75 * dust * fine * 1.6);
    vec3 col = mix(vec3(1., .66, .36), vec3(.42, .55, 1.), smoothstep(350., 1900., r));
    col = mix(col, vec3(1., .4, .55), .45 * arm * smoothstep(.55, .75, fine) * smoothstep(400., 1200., r));
    gl_FragColor = vec4(col, clamp(light, 0., 1.) * uAlpha);
  }`;
// An artist's view of Sgr A*: shadow, photon ring, and an accretion disc whose far side is bent
// over the top and under the bottom by gravity. The side turning towards us is brighter.
const HOLE_FRAG = /* glsl */ `
  uniform float uTime, uAlpha; varying vec2 vUv; ${NOISE}
  vec3 heat(float x) { return mix(vec3(.75, .16, .03), mix(vec3(1., .55, .14), vec3(1., .93, .78), smoothstep(.45, 1., x)), smoothstep(0., .5, x)); }
  float gas(float r, float a) { return .45 + .9 * fbm(vec3(cos(a + uTime * .5 / r) * r * 2.2, sin(a + uTime * .5 / r) * r * 2.2, r * 3.)); }
  void main() {
    vec2 p = vUv * 5.4; float c0 = .966, s0 = .259; p = mat2(c0, s0, -s0, c0) * p;
    float r = length(p), beam = 1. + .55 * clamp(-p.x / 2.4, -1., 1.);
    vec2 q = vec2(p.x, p.y / .2); float rd = length(q);
    float disc = smoothstep(1.35, 1.7, rd) * pow(clamp((4.9 - rd) / 3.4, 0., 1.), 1.7) * gas(rd, atan(q.y, q.x));
    float hidden = p.y > 0. ? smoothstep(.98, 1.06, r) : 1.;
    float bent = smoothstep(1.03, 1.16, r) * exp(-(r - 1.1) * mix(3.4, 2., smoothstep(-.6, .6, p.y))) * gas(r * 1.6, atan(p.y, p.x) * 2.) * mix(.35, .95, smoothstep(-1., 1., p.y));
    float ring = exp(-pow((r - 1.045) / .022, 2.));
    float e = (disc * hidden * 1.25 + bent) * beam;
    vec3 col = heat(clamp(e * .85, 0., 1.)) * e + vec3(1., .88, .66) * ring * beam * .9;
    float shadow = 1. - smoothstep(.99, 1.03, r);
    float edge = smoothstep(5.4, 4., r);
    gl_FragColor = vec4(col * edge, clamp(max(shadow, max(e * .9, ring) * edge), 0., 1.)) * uAlpha;
  }`;

export function mountNeutrinoJourney(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>('[data-stage]')!;
  const canvas = stage.querySelector('canvas')!;
  const sections = [...root.querySelectorAll<HTMLElement>('[data-chapter]')];
  const bodies = sections.map((s) => s.querySelector<HTMLElement>('[data-body]'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const small = window.matchMedia('(max-width: 767px)').matches;
  const { pmts, hits, nSignal, tMin, tMax } = simulate();
  root.querySelectorAll('[data-hits]').forEach((el) => (el.textContent = String(nSignal)));

  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x04060c, 1);
  root.classList.add('is-live');
  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 1, 60000);
  camera.up.set(0, 0, 1);
  const K = 2 * Math.tan((camera.fov * Math.PI) / 360);

  const num = (v: number) => ({ value: v });
  const uTime = num(0), uPx = num(1);
  const glowing = { transparent: true, depthWrite: false, depthTest: false, blending: AdditiveBlending } as const;
  const add = <T extends Object3D>(o: T, order: number, parent: Object3D = scene): T => {
    o.renderOrder = order; o.frustumCulled = false; parent.add(o); return o;
  };
  const geo = (attrs: Record<string, [number[] | Float32Array, number]>) => {
    const g = new BufferGeometry();
    for (const [k, [a, n]] of Object.entries(attrs)) g.setAttribute(k, new BufferAttribute(a instanceof Float32Array ? a : new Float32Array(a), n));
    return g;
  };
  const billboard = (size: number, rgb: V3, pow: number, order: number, parent: Object3D = scene) =>
    add(new Mesh(new PlaneGeometry(size, size), new ShaderMaterial({ ...glowing, vertexShader: QUAD_VERT, fragmentShader: GLOW_FRAG, uniforms: { uColor: { value: new Vector3(...rgb) }, uAlpha: num(1), uPow: num(pow) } })), order, parent);
  const faceCamera: { m: Mesh; parent: Object3D }[] = [];
  const facing = (m: Mesh, parent: Object3D = scene) => { faceCamera.push({ m, parent }); return m; };

  // ---- far stars (travel with the camera) ----
  const sky: number[] = [], skyC: number[] = [], skyS: number[] = [];
  for (let i = 0; i < 2600; i++) {
    const v = unit([gauss(), gauss(), gauss()]);
    sky.push(v[0] * 30000, v[1] * 30000, v[2] * 30000);
    const b = 0.15 + 0.6 * rand() ** 4;
    skyC.push(0.75 + 0.25 * rand(), 0.85, 1, b);
    skyS.push(20 + 60 * rand() ** 6);
  }
  const dotMat = () => new ShaderMaterial({ ...glowing, vertexShader: DOT_VERT.replace('viewMatrix *', 'modelViewMatrix *'), fragmentShader: DOT_FRAG, uniforms: { uPx } });
  const stars = add(new Points(geo({ position: [sky, 3], aColor: [skyC, 4], aSize: [skyS, 1] }), dotMat()), 0);

  // ---- the Galaxy, its centre and its dark matter ----
  const galaxy = new Group();
  galaxy.position.set(...GC);
  galaxy.rotation.set(0.24, -0.16, 0);
  scene.add(galaxy);
  {
    const pos: number[] = [], col: number[] = [], size: number[] = [], phase: number[] = [];
    const N = small ? 15000 : 34000;
    for (let i = 0; i < N; i++) {
      const u = rand();
      if (u < 0.36) { // bulge and bar
        const r = 620 * rand() ** 1.5, v = unit([gauss() * 1.7, gauss(), gauss() * 0.75]);
        pos.push(v[0] * r * 1.25, v[1] * r, v[2] * r);
        const w = rand();
        col.push(1, 0.72 + 0.2 * w, 0.42 + 0.36 * w, 0.3 + 0.4 * rand());
        size.push(5 + 7 * rand());
      } else { // four logarithmic arms, plus a smooth disc
        const r = 420 + 5000 * rand() ** 1.35, arm = u < 0.86;
        const a = arm ? Math.log(r / 300) / 0.24 + Math.floor(rand() * 4) * (Math.PI / 2) + gauss() * (0.15 + 60 / r) : rand() * 2 * Math.PI;
        pos.push(r * Math.cos(a), r * Math.sin(a), gauss() * (30 + r * 0.008));
        const w = rand();
        if (arm && w < 0.05) { col.push(1, 0.42, 0.55, 0.42); size.push(16 + 14 * rand()); } // star-forming regions
        else if (arm && w < 0.6) { col.push(0.55, 0.74, 1, 0.45); size.push(9 + 14 * rand()); }
        else { col.push(1, 0.86, 0.7, 0.28); size.push(8 + 9 * rand()); }
      }
      phase.push(-1);
    }
    for (let i = 0; i < (small ? 500 : 1100); i++) { // dark matter: densest at the centre
      const r = 90 + 1500 * rand() ** 2, v = unit([gauss(), gauss(), gauss()]);
      pos.push(v[0] * r, v[1] * r, v[2] * r);
      col.push(0.66, 0.46, 1, 0.5); size.push(7 + 5 * rand()); phase.push(rand());
    }
    const m = new ShaderMaterial({ ...glowing, vertexShader: GALAXY_VERT, fragmentShader: DOT_FRAG, uniforms: { uTime, uPx, uAlpha: num(1), uDark: num(0) } });
    galaxy.userData.mat = add(new Points(geo({ position: [pos, 3], aColor: [col, 4], aSize: [size, 1], aPhase: [phase, 1] }), m), 1, galaxy).material;
  }
  // glowing gas and dust lanes along the arms
  const gasDisc = add(new Mesh(new PlaneGeometry(11000, 11000), new ShaderMaterial({
    ...glowing, side: DoubleSide, vertexShader: QUAD_VERT, fragmentShader: ARMS_FRAG, uniforms: { uAlpha: num(1) },
  })), 1, galaxy);
  const bulge = facing(billboard(2600, [1, 0.58, 0.24], 2.6, 1, galaxy), galaxy);
  const violet = facing(billboard(3400, [0.4, 0.22, 0.9], 1.8, 1, galaxy), galaxy);
  const hole = facing(add(new Mesh(new PlaneGeometry(BH_R * 10.8, BH_R * 10.8), new ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, premultipliedAlpha: true, vertexShader: QUAD_VERT, fragmentShader: HOLE_FRAG, uniforms: { uTime, uAlpha: num(1) },
  })), 3, galaxy) as Mesh, galaxy) as Mesh<PlaneGeometry, ShaderMaterial>;

  // Neutrinos leaving a source in every direction
  const rays = (n: number, uIn: number, uOut: number, at: V3) => {
    const pos: number[] = [], ph: number[] = [], sp: number[] = [];
    for (let i = 0; i < n; i++) {
      const v = unit([gauss(), gauss(), gauss()]), p0 = rand(), s = 0.05 + 0.04 * rand();
      for (let k = 0; k < 14; k++) { pos.push(...v); ph.push(p0 + k * 0.0028); sp.push(s); }
    }
    const p = add(new Points(geo({ position: [pos, 3], aPhase: [ph, 1], aSpeed: [sp, 1] }), new ShaderMaterial({
      ...glowing, vertexShader: RAY_VERT, fragmentShader: DOT_FRAG, uniforms: { uTime, uPx, uAlpha: num(0), uIn: num(uIn), uOut: num(uOut) },
    })), 4);
    p.position.set(...at);
    return p;
  };
  const gcRays = rays(80, BH_R * 1.2, 1300, GC), sunRays = rays(80, SUN_R, 900, SUN);

  // ---- the Sun ----
  const uFlash = num(0);
  const sun = add(new Mesh(new SphereGeometry(SUN_R, 64, 40), new ShaderMaterial({ vertexShader: SPHERE_VERT, fragmentShader: SUN_FRAG, uniforms: { uTime, uFlash }, transparent: true, depthTest: false, depthWrite: false })), 3);
  sun.position.set(...SUN);
  const corona = facing(billboard(SUN_R * 7, [1, 0.5, 0.14], 3, 2));
  corona.position.set(...SUN);
  const chi = Array.from({ length: 26 }, () => ({ r: 0.2 + 0.7 * rand(), a: unit([gauss(), gauss(), gauss()]), ph: rand() * 6.28, w: 0.4 + 0.5 * rand() }));
  // dark matter falling in from the halo
  const infall = Array.from({ length: 22 }, () => ({ v: unit([gauss(), gauss(), gauss()]), ph: rand(), sp: 0.05 + 0.05 * rand() }));

  // ---- the Earth: land as points, turned so that Kamioka is on top of the tank ----
  const earth = new Group();
  earth.position.set(...EARTH);
  scene.add(earth);
  const geoVec = (lat: number, lon: number): V3 => {
    const a = (lat * Math.PI) / 180, b = (lon * Math.PI) / 180;
    return [Math.cos(a) * Math.cos(b), Math.cos(a) * Math.sin(b), Math.sin(a)];
  };
  const top = geoVec(36.4, 137.3), kenitra = geoVec(34.26, -6.58);
  const ex = unit([kenitra[0] - top[0] * dot3(kenitra, top), kenitra[1] - top[1] * dot3(kenitra, top), kenitra[2] - top[2] * dot3(kenitra, top)]);
  const ey = cross(top, ex), KEN_AZ = STOPS[3].az - 0.5; // Morocco faces the camera
  const place = (v: V3, r = RE): V3 => {
    const x = dot3(v, ex), y = dot3(v, ey), z = dot3(v, top), c = Math.cos(KEN_AZ), s = Math.sin(KEN_AZ);
    return [r * (x * c - y * s), r * (x * s + y * c), r * z];
  };
  const bits = Uint8Array.from(atob(LAND_BITS), (c) => c.charCodeAt(0));
  const land: number[] = [];
  const NG = small ? 14000 : 24000;
  for (let i = 0; i < NG; i++) {
    const z = 1 - (2 * i + 1) / NG, lon = ((i * 137.50776405) % 360) - 180, lat = (Math.asin(z) * 180) / Math.PI;
    const cell = Math.min(LAND_H - 1, Math.floor((90 - lat) / 2)) * LAND_W + Math.min(LAND_W - 1, Math.floor((lon + 180) / 2));
    if (bits[cell >> 3] & (1 << (cell & 7))) land.push(...place(geoVec(lat, lon)));
  }
  const uEarth = num(0);
  add(new Points(geo({ position: [land, 3] }), new ShaderMaterial({ ...glowing, vertexShader: GLOBE_VERT, fragmentShader: DOT_FRAG, uniforms: { uPx, uAlpha: uEarth } })), 2, earth);
  const shell = (r: number, rgb: V3, a: number, pow: number) => {
    const m = add(new Mesh(new SphereGeometry(r, 64, 40), new ShaderMaterial({ ...glowing, vertexShader: SPHERE_VERT, fragmentShader: RIM_FRAG, uniforms: { uColor: { value: new Vector3(...rgb) }, uAlpha: num(a), uPow: num(pow) } })), 2, earth);
    m.userData.a = a;
    return m;
  };
  const shells = [shell(RE * 1.012, [0.25, 0.55, 1], 0.85, 3.2), shell(RE * 0.546, [1, 0.5, 0.2], 0.3, 2.4), shell(RE * 0.19, [1, 0.75, 0.4], 0.35, 1.8)];
  const KENITRA = place(kenitra).map((x, i) => x + EARTH[i]) as V3;
  const KAMIOKA: V3 = [0, 0, HH + 25];

  // ---- ATLAS at CERN, in metres (44 m long, 25 m high) ----
  // local axes: x along the beam, z up
  const CERN = place(geoVec(46.24, 6.05)).map((x, i) => x + EARTH[i]) as V3;
  const BEAM_AZ = STOPS[4].az + 1.05;
  STOPS[4].target = CERN;
  const atlas = new Group();
  atlas.position.set(...CERN);
  atlas.rotation.z = BEAM_AZ;
  scene.add(atlas);
  const inAtlas = ([x, y, z]: V3): V3 => [CERN[0] + x * Math.cos(BEAM_AZ) - y * Math.sin(BEAM_AZ), CERN[1] + x * Math.sin(BEAM_AZ) + y * Math.cos(BEAM_AZ), CERN[2] + z];
  const glass = (g: BufferGeometry, rgb: V3, a: number, pow: number) => {
    const m = add(new Mesh(g, new ShaderMaterial({ ...glowing, side: DoubleSide, vertexShader: SPHERE_VERT, fragmentShader: RIM_FRAG, uniforms: { uColor: { value: new Vector3(...rgb) }, uAlpha: num(a), uPow: num(pow) } })), 6, atlas);
    m.userData.a = a;
    return m;
  };
  const coil = (x0: number, x1: number, r0: number, r1: number, radius: number) => {
    const c = 1.1, p = [[x0 + c, r0], [x1 - c, r0], [x1, r0 + c], [x1, r1 - c], [x1 - c, r1], [x0 + c, r1], [x0, r1 - c], [x0, r0 + c]];
    return new TubeGeometry(new CatmullRomCurve3(p.map(([x, r]) => new Vector3(x, 0, r)), true, 'catmullrom', 0.12), 120, radius, 10, true);
  };
  const barrelCoil = coil(-12.6, 12.6, 4.9, 10, 0.5), endCoil = coil(13.4, 18, 1.2, 5.2, 0.28);
  const atlasParts: Mesh[] = [];
  for (let k = 0; k < 8; k++) {
    const m = glass(barrelCoil, [1, 0.62, 0.3], 0.62, 1.3);
    m.rotation.x = ((k + 0.5) * Math.PI) / 4;
    atlasParts.push(m);
    for (const s of [0, Math.PI]) {
      const e = glass(endCoil, [1, 0.62, 0.3], 0.4, 1.3);
      e.rotation.set((k * Math.PI) / 4, 0, s, 'ZXY');
      atlasParts.push(e);
    }
  }
  for (const [r, half, a, rgb] of [[1.15, 3, 0.7, [0.6, 0.9, 1]], [2.2, 6.4, 0.5, [0.35, 0.65, 1]], [4.25, 6.1, 0.5, [0.3, 0.5, 1]]] as [number, number, number, V3][]) {
    atlasParts.push(glass(new CylinderGeometry(r, r, 2 * half, 64, 1, true).rotateZ(Math.PI / 2), rgb, a, 1.7));
  }
  const wheel: number[] = [];
  const ringAt = (x: number, r: number, n = 16) => {
    for (let i = 0; i < n; i++) for (const j of [i, i + 1]) wheel.push(x, r * Math.cos((2 * Math.PI * j) / n), r * Math.sin((2 * Math.PI * j) / n));
  };
  for (const s of [-1, 1]) {
    for (const r of [1.6, 5, 8.5, 12]) ringAt(s * 21.5, r);
    for (let i = 0; i < 16; i++) for (const r of [1.6, 12]) wheel.push(s * 21.5, r * Math.cos((Math.PI * i) / 8), r * Math.sin((Math.PI * i) / 8));
    for (const [x, r] of [[3, 1.15], [6.4, 2.2], [6.1, 4.25]]) ringAt(s * x, r, 64);
  }
  const wheels = add(new LineSegments(geo({ position: [wheel, 3] }), new LineBasicMaterial({ ...glowing, color: 0x7fa8ff })), 6, atlas);

  // Vector boson fusion: two forward jets (|Δη| = 4) on one side, and a Higgs boson recoiling
  // on the other that decays to dark matter. Nothing is recorded there.
  const jetDir = (eta: number, phi: number): V3 => { const th = 2 * Math.atan(Math.exp(-eta)); return [Math.cos(th), Math.sin(th) * Math.cos(phi), Math.sin(th) * Math.sin(phi)]; };
  const JETS = [jetDir(2.1, -2.2), jetDir(-1.9, -1.3)], CHIS = [jetDir(0.45, 1.05), jetDir(-0.35, 1.75)];
  const atlasHits = (() => {
    const pos: number[] = [], col: number[] = [], size: number[] = [], s: number[] = [];
    const put = (d: V3, at: number, rgb: V3, a: number, sz: number, j = 0) => {
      pos.push(d[0] * at + j * gauss(), d[1] * at + j * gauss(), d[2] * at + j * gauss()); col.push(...rgb, a); size.push(sz); s.push(at);
    };
    for (const jet of JETS) for (let i = 0; i < 16; i++) {
      const d = unit([jet[0] + 0.05 * gauss(), jet[1] + 0.05 * gauss(), jet[2] + 0.05 * gauss()]);
      for (let at = 0.2; at < 7; at += 0.13) put(d, at, [1, 0.78, 0.36], 0.75, 0.2);
      const e = 3 + 7 * rand() ** 2; // energy left in the calorimeter
      for (let k = 0; k < 14; k++) put(d, 7 + (e * k) / 14, k < 6 ? [0.35, 1, 0.75] : [1, 0.5, 0.3], 0.7 * (1 - k / 16), 0.75, 0.1);
    }
    for (let i = 0; i < 26; i++) { // soft particles from the rest of the protons
      const d = jetDir(4 * rand() - 2, 2 * Math.PI * rand()), end = 0.8 + 1.6 * rand();
      for (let at = 0.1; at < end; at += 0.12) put(d, at, [0.5, 0.75, 1], 0.4, 0.12);
    }
    for (const d of CHIS) for (let at = 1; at < 34; at += 0.9) put(d, at, [0.66, 0.36, 1], 1, 0.75);
    return add(new Points(geo({ position: [pos, 3], aColor: [col, 4], aSize: [size, 1], aS: [s, 1] }), new ShaderMaterial({
      ...glowing, vertexShader: HIT_VERT, fragmentShader: DOT_FRAG, uniforms: { uPx, uAlpha: num(0), uHead: num(-1) },
    })), 9, atlas);
  })();
  const reach = (d: V3, r: number): V3 => inAtlas([d[0] * r, d[1] * r, d[2] * r]);

  // ---- the neutrino's path from the Sun, and the direction of the Galactic Centre ----
  const path = (from: V3, len: number, n: number, osc: number, pulse: number) => {
    const pos: number[] = [], s: number[] = [], d = unit([from[0] - ENTRY[0], from[1] - ENTRY[1], from[2] - ENTRY[2]]);
    for (let i = 0; i < n; i++) {
      const t = S_VERTEX - (len + S_VERTEX) * (i / (n - 1));
      pos.push(ENTRY[0] - d[0] * t, ENTRY[1] - d[1] * t, ENTRY[2] - d[2] * t); s.push(t);
    }
    return add(new Points(geo({ position: [pos, 3], aS: [s, 1] }), new ShaderMaterial({
      ...glowing, vertexShader: PATH_VERT, fragmentShader: DOT_FRAG,
      uniforms: { uTime, uPx, uAlpha: num(0), uChord: num(CHORD), uLen: num(len), uOsc: num(osc), uPulse: num(pulse), uGrow: num(1) },
    })), 5);
  };
  const nuPath = path(SUN, -S_SUN, 520, 1, 1), gcPath = path(GC, 15000, 420, 0, 0);

  // how well a muon remembers the neutrino's direction: a cone of a few degrees around the track
  const coneLen = -S_SUN * 1.15;
  const memory = add(new Mesh(new ConeGeometry(coneLen * Math.tan(0.06), coneLen, 48, 1, true).translate(0, -coneLen / 2, 0), new MeshBasicMaterial({ ...glowing, color: 0x4f93ff, side: DoubleSide })), 4);
  memory.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(...DIR));
  memory.position.set(...along(0));

  // ---- the detector ----
  const toSheet = ({ p, cap }: { p: V3; cap: number }): number[] => {
    if (cap === 0) {
      let d = Math.atan2(p[1], p[0]) - AZ;
      d = (((d + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
      return [d, p[2], 0, 0];
    }
    return [R - (p[0] * Math.cos(AZ) + p[1] * Math.sin(AZ)), -p[0] * Math.sin(AZ) + p[1] * Math.cos(AZ), cap, 1];
  };
  const disc = new CircleGeometry(1, 14);
  const u = { uT: num(-1), uHits: num(1), uRoll: num(0), uCal: num(0), uCalT: num(0), uAlpha: num(0), uR: num(R), uH: num(HH), uAz: { value: [Math.cos(AZ), Math.sin(AZ)] } };
  const sheet = (n: number, a: Record<string, [number[], number]>) => {
    const g = new InstancedBufferGeometry();
    g.index = disc.index;
    g.setAttribute('position', disc.getAttribute('position'));
    for (const [k, [v, s]] of Object.entries(a)) g.setAttribute(k, new InstancedBufferAttribute(new Float32Array(v), s));
    g.instanceCount = n;
    return g;
  };
  const pmtMat = (halo: number, over: Record<string, { value: unknown }> = {}) =>
    new ShaderMaterial({ ...glowing, side: DoubleSide, vertexShader: PMT_VERT, fragmentShader: PMT_FRAG, uniforms: { ...u, uHalo: num(halo), ...over } });
  const SRC: V3 = [0, 0, 6]; // calibration light source
  const tubes = sheet(pmts.length, {
    iPos: [pmts.flatMap(toSheet), 4],
    iT: [pmts.map((p) => (p.q > 0 ? p.t : 1e6)), 1],
    iQ: [pmts.map((p) => p.q), 1],
    iD: [pmts.map((p) => (N_WATER * Math.hypot(p.p[0] - SRC[0], p.p[1] - SRC[1], p.p[2] - SRC[2])) / C), 1],
    iColor: [pmts.flatMap((p) => timeColour(p.q > 0 ? (p.t - tMin) / (tMax - tMin) : 0).map((c) => c / 255)), 3],
  });
  const tank = [add(new Mesh(tubes, pmtMat(0)), 6), add(new Mesh(tubes, pmtMat(1)), 7)];

  // The fitted edge of the light: the Cherenkov cone from the entry point, projected on the wall
  const N_FIT = 420;
  const fit: { p: V3; cap: number }[] = [];
  for (let i = 0; i < N_FIT; i++) {
    const d = coneDir((i / N_FIT) * 2 * Math.PI), start = along(0.01), L = toWall(start, d);
    const p: V3 = [start[0] + d[0] * L, start[1] + d[1] * L, start[2] + d[2] * L];
    if (L > 3) fit.push({ p, cap: Math.abs(p[2]) > HH - 1e-3 ? Math.sign(p[2]) : 0 });
  }
  const uFit = num(0);
  const fitMesh = add(new Mesh(sheet(fit.length, {
    iPos: [fit.flatMap(toSheet), 4], iT: [fit.map(() => 0), 1], iQ: [fit.map(() => 0.02), 1], iD: [fit.map(() => 1e6), 1], iColor: [fit.flatMap(() => [1, 1, 1]), 3],
  }), pmtMat(0, { uAlpha: uFit, uHits: num(1), uT: num(1e3), uCal: num(0) })), 8);

  // The window a convolutional network slides over the image
  const windowPts: number[] = [];
  for (const s of [1, 0.985]) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]].map((p, i, l) => [p, l[(i + 1) % 4]])) windowPts.push(0, a[0] * s, a[1] * s, 0, b[0] * s, b[1] * s);
  for (let i = -2; i <= 2; i++) windowPts.push(0, i / 3, -1, 0, i / 3, 1, 0, -1, i / 3, 0, 1, i / 3);
  const scan = add(new LineSegments(geo({ position: [windowPts, 3] }), new LineBasicMaterial({ ...glowing, color: 0xffbd57 })), 9);
  scan.rotation.z = AZ;
  scan.scale.set(1, 15, 15);

  const wire: number[] = [];
  for (const z of [-HH, HH]) for (let i = 0; i < 96; i++) for (const j of [i, i + 1]) wire.push((R + 0.4) * Math.cos((j / 48) * Math.PI), (R + 0.4) * Math.sin((j / 48) * Math.PI), z);
  for (let i = 0; i < 12; i++) for (const z of [-HH, HH]) wire.push((R + 0.4) * Math.cos((i / 6) * Math.PI), (R + 0.4) * Math.sin((i / 6) * Math.PI), z);
  const frame = add(new LineSegments(geo({ position: [wire, 3] }), new LineBasicMaterial({ ...glowing, color: 0xffffff })), 5);

  const N_RAY = small ? 60 : 110;
  const coneGeo = geo({ position: [new Float32Array(N_RAY * 6), 3] });
  const conePos = (coneGeo.getAttribute('position') as BufferAttribute).setUsage(DynamicDrawUsage) as BufferAttribute;
  const cone = add(new LineSegments(coneGeo, new LineBasicMaterial({ ...glowing, color: 0x5aa2ff })), 8);

  const tube = (r: number) => {
    const m = add(new Mesh(new CylinderGeometry(r, r, 1, 8, 1, true).translate(0, 0.5, 0), new MeshBasicMaterial({ ...glowing, color: 0xffffff })), 9);
    m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(...DIR));
    return m;
  };
  const stretch = (m: Mesh, a: number, b: number) => {
    m.visible = b > a + 0.01;
    m.position.set(...along(a));
    m.scale.set(1, Math.max(0.01, b - a), 1);
  };
  const muRock = tube(0.2), muWater = tube(0.36), muOut = tube(0.2);
  // the network's stop: the true track (white) and the network's answer (green)
  const trueTube = tube(0.32), netTube = tube(0.5);
  netTube.material.color.set(0x3dffa0);
  const up = new Vector3(0, 1, 0), heading = new Vector3();
  const lay = (m: Mesh, from: V3, d: V3, a: number, b: number) => {
    m.quaternion.setFromUnitVectors(up, heading.set(...d));
    m.position.set(from[0] + d[0] * a, from[1] + d[1] * a, from[2] + d[2] * a);
    m.scale.set(1, Math.max(0.01, b - a), 1);
  };
  let lab: (LabEvent & { at: number }) | null = null, shownLab: LabEvent | null = null;
  const own = { t: tubes.getAttribute('iT').array.slice(), q: tubes.getAttribute('iQ').array.slice(), c: tubes.getAttribute('iColor').array.slice() };
  /** Puts an event from the lab into the tank, or the page's own event back (null). */
  function showEvent(e: LabEvent | null) {
    if (e === shownLab) return;
    shownLab = e;
    const [T, Q, Col] = ['iT', 'iQ', 'iColor'].map((k) => tubes.getAttribute(k) as InstancedBufferAttribute);
    if (!e) { T.array.set(own.t); Q.array.set(own.q); Col.array.set(own.c); }
    else for (let i = 0; i < pmts.length; i++) {
      T.array[i] = e.q[i] ? e.t[i] : 1e6;
      Q.array[i] = e.q[i] ? Math.min(1, Math.max(0.05, Math.sqrt(e.q[i] / 60))) : 0;
      const c = timeColour(e.q[i] ? clamp((e.t[i] + 10) / 370) : 0);
      Col.setXYZ(i, c[0] / 255, c[1] / 255, c[2] / 255);
    }
    for (const a of [T, Q, Col]) a.needsUpdate = true;
  }
  root.addEventListener('muonlab', (ev) => {
    const e = (ev as CustomEvent<LabEvent>).detail;
    // while it trains, the same event comes back with a new answer: do not replay the light
    lab = { ...e, at: !e.fresh && lab ? Math.min(lab.at, performance.now() - 2000) : performance.now() };
    if (!e.fresh && shownLab) shownLab = lab; // the hits are already in the tank
  });
  const calShell = add(new Mesh(new SphereGeometry(1, 48, 32), new ShaderMaterial({ ...glowing, vertexShader: SPHERE_VERT, fragmentShader: RIM_FRAG, uniforms: { uColor: { value: new Vector3(0.45, 0.85, 1) }, uAlpha: num(0), uPow: num(2.2) } })), 8);
  calShell.position.set(...SRC);

  // ---- glowing dots, rewritten every frame ----
  const MAX = 160;
  const dGeo = geo({ position: [new Float32Array(MAX * 3), 3], aColor: [new Float32Array(MAX * 4), 4], aSize: [new Float32Array(MAX), 1] });
  const [dPos, dCol, dSize] = ['position', 'aColor', 'aSize'].map((k) => (dGeo.getAttribute(k) as BufferAttribute).setUsage(DynamicDrawUsage) as BufferAttribute);
  add(new Points(dGeo, new ShaderMaterial({ ...glowing, vertexShader: DOT_VERT, fragmentShader: DOT_FRAG, uniforms: { uPx } })), 10);
  let nDots = 0;
  const dot = (p: V3, size: number, rgb: V3, a: number) => {
    if (nDots >= MAX || a < 0.01) return;
    dPos.setXYZ(nDots, ...p); dCol.setXYZW(nDots, ...rgb, a); dSize.setX(nDots++, size);
  };
  const AMBER: V3 = [1, 0.74, 0.34], CHI: V3 = [0.78, 0.58, 1], WHITE: V3 = [1, 1, 1], ICE: V3 = [0.6, 0.92, 1];

  // ---- labels that follow points of the scene ----
  const mid = along(-CHORD * 0.5);
  const LABELS: Record<string, { at: V3; from: number; to: number; atlas?: true }> = {
    // these two follow V instead of U
    jets: { at: reach(JETS[0], 14), from: 4.25, to: 4.8, atlas: true },
    missing: { at: reach(CHIS[0], 15), from: 4.25, to: 4.8, atlas: true },
    cern: { at: CERN, from: 3.2, to: 3.8 },
    sgr: { at: [GC[0], GC[1], GC[2] - BH_R * 1.6], from: 1.15, to: 1.8 },
    sun: { at: [SUN[0], SUN[1], SUN[2] - SUN_R * 1.12], from: 2.2, to: 2.8 },
    kenitra: { at: KENITRA, from: 3.2, to: 3.8 },
    kamioka: { at: KAMIOKA, from: 3.2, to: 3.8 },
    osc: { at: mid, from: 3.3, to: 3.8 },
    vertex: { at: along(S_VERTEX), from: 4.24, to: 4.85 },
    mu: { at: along(10), from: 4.34, to: 4.85 },
    source: { at: SRC, from: 5.2, to: 5.8 },
    backSun: { at: SUN, from: 7.3, to: 9 },
    backGc: { at: GC, from: 7.3, to: 9 },
    backTank: { at: [0, 0, HH], from: 7.3, to: 9 },
  };
  const labels = [...stage.querySelectorAll<HTMLElement>('[data-label]')].map((el) => ({ el, ...LABELS[el.dataset.label!] }));

  // ---- read-out: how far the camera's subject is from the detector, then what it is doing ----
  const readKey = root.querySelector('[data-read-key]'), readVal = root.querySelector('[data-read-val]');
  const LY = 9.461e15;
  const DIST = [26000 * LY, 26000 * LY, 1.496e11, 6.94e6, 20];
  const metres = (m: number) => {
    const f = (x: number) => (x >= 100 ? Math.round(x).toLocaleString('en-US') : x.toPrecision(2));
    if (m > 0.05 * LY) return `${f(m / LY)} light-years`;
    if (m > 1e9) return `${f(m / 1e9)} million km`;
    if (m > 1e3) return `${f(m / 1e3)} km`;
    return `${f(m)} m`;
  };
  const deg = Math.round((ZENITH * 180) / Math.PI);
  function readout(V: number, U: number, tau: number) {
    let k = 'Distance to the detector', v = '';
    if (V > 3.95 && V < 4.9) { k = 'LHC collision energy'; v = '13 TeV'; }
    else if (U < 4.12) {
      const i = Math.min(3, Math.max(0, Math.round(U) - 1)), w = blend(U, i + 1);
      v = metres(Math.exp(mix(Math.log(DIST[i]), Math.log(DIST[i + 1]), w)));
    } else if (U < 5.0) { k = 'Event clock · scroll = time'; v = `${tau < 0 ? '−' : '+'}${Math.abs(tau).toFixed(0)} ns`; }
    else if (U < 6.0) { k = 'Calibration pulse'; v = `${Math.max(0, u.uCalT.value).toFixed(0)} ns after the flash`; }
    else if (V < 8) { k = 'Unrolling the tank'; v = `${Math.round(u.uRoll.value * 100)} %`; }
    else if (V < 8.95) { k = 'Network against truth'; v = lab ? `${lab.error.toFixed(1)}° apart` : '…'; }
    else { k = 'Muon direction'; v = `${90 - deg}° below the horizon`; }
    if (readKey && readKey.textContent !== k) readKey.textContent = k;
    if (readVal && readVal.textContent !== v) readVal.textContent = v;
  }

  // ---- scroll → U: chapter number + how far through it we are ----
  let W = 0, H = 0;
  const scrollU = () => {
    const y = window.innerHeight / 2;
    for (let i = 0; i < sections.length; i++) {
      const r = sections[i].getBoundingClientRect();
      if (y < r.bottom || i === sections.length - 1) return i + clamp((y - r.top) / r.height, 0, 0.999);
    }
    return 0;
  };
  /** 0 → 1 while the camera flies from stop i−1 to stop i. */
  const blend = (U: number, i: number) => ramp(U, i - 0.2, i + 0.2);
  const withoutAtlas = (V: number) => (V < 3.8 ? V : V < 4.8 ? 3.8 : V < 7.95 ? V - 1 : V < 8.95 ? 6.95 : V - 2);

  let yaw = 0, pitch = 0;
  const target = new Vector3(), v = new Vector3();
  const wide = () => W / H > 0.95;
  const distFor = (s: Stop) => {
    const fw = wide() ? 0.58 : 0.96, fh = wide() ? 0.9 : s.phone?.[0] ?? 0.52;
    return Math.max(s.h / (K * fh), s.w / (K * (W / H) * fw));
  };
  function placeCamera(V: number, U: number, t: number) {
    const i = clamp(Math.round(V), 1, STOPS.length - 1);
    let w = V < i - 0.2 ? 0 : blend(V, i);
    if (reduced.matches) w = w < 0.5 ? 0 : 1;
    const a = STOPS[i - 1], b = STOPS[i];
    const da = distFor(a), db = distFor(b);
    let d = Math.exp(mix(Math.log(da), Math.log(db), w));
    let k = w;
    if (b.dive) k = 1 - (d - db) / (da - db); // keep the place we dive to in the picture
    if (b.hop) { k = ramp(w, 0.25, 0.75); d *= Math.exp(3 * Math.sin(Math.PI * w) ** 2); } // up, over and down again
    target.set(mix(a.target[0], b.target[0], k), mix(a.target[1], b.target[1], k), mix(a.target[2], b.target[2], k));
    // slow drift inside a chapter, so that nothing ever stands still
    const drift = reduced.matches ? 0 : 1;
    const local = V - Math.floor(V) - 0.5;
    const calm = 1 - window4(U, 5.95, 6.15, 6.75, 6.9); // face the flat image squarely
    const az = mix(a.az, b.az, w) + yaw + drift * calm * (0.05 * Math.sin(t * 0.21) + 0.16 * local * (1 - 4 * local * local));
    const el = clamp(mix(a.el, b.el, w) + pitch + drift * calm * 0.02 * Math.sin(t * 0.17), -1.4, 1.4);
    d *= 1 - 0.12 * drift * clamp(U - 0.5) * (1 - ramp(U, 1.8, 2.2)); // creep towards the black hole
    camera.position.set(target.x + d * Math.cos(el) * Math.cos(az), target.y + d * Math.cos(el) * Math.sin(az), target.z + d * Math.sin(el));
    camera.near = d * 0.02;
    camera.aspect = W / H;
    camera.lookAt(target);
    const side = mix(a.side, b.side, w);
    if (wide()) camera.setViewOffset(W, H, -side * W * 0.19, -26, W, H);
    else camera.setViewOffset(W, H, -W * mix(a.phone?.[2] ?? 0, b.phone?.[2] ?? 0, w), H * mix(a.phone?.[1] ?? 0.2, b.phone?.[1] ?? 0.2, w), W, H);
    camera.updateMatrixWorld();
    uPx.value = (H * renderer.getPixelRatio()) / K;
    return d;
  }

  const setAlpha = (m: Object3D, a: number) => {
    m.visible = a > 0.004;
    const mat = (m as Mesh).material as ShaderMaterial & MeshBasicMaterial;
    if (mat.uniforms?.uAlpha) mat.uniforms.uAlpha.value = a; else mat.opacity = a;
  };

  function draw(V: number, t: number) {
    if (!W || !H) return;
    if (reduced.matches) t = 12; // a still picture per chapter
    if (reduced.matches) V = Math.floor(V) + (Math.floor(V) === 0 ? 0.5 : 0.7);
    const U = withoutAtlas(V), away = 1 - ramp(V, 3.8, 3.95), back = ramp(V, 4.85, 5);
    uTime.value = t;
    placeCamera(V, U, t);
    stars.position.copy(camera.position);
    nDots = 0;

    // Galaxy
    const far = 1 - window4(U, 3.0, 3.6, 6.95, 7.2);
    galaxy.visible = far > 0.01;
    const gm = galaxy.userData.mat as ShaderMaterial;
    gm.uniforms.uAlpha.value = far;
    gm.uniforms.uDark.value = 0.35 * (1 - ramp(U, 0.8, 1.1)) + window4(U, 0.8, 1.15, 1.8, 2.2);
    setAlpha(hole, far);
    setAlpha(bulge, 0.6 * far);
    setAlpha(gasDisc, (0.95 - 0.45 * window4(U, 0.75, 1.1, 1.9, 2.3)) * far);
    setAlpha(violet, (0.05 + 0.1 * window4(U, 0.8, 1.2, 1.8, 2.2)) * far);
    setAlpha(gcRays, 0.9 * window4(U, 1.1, 1.4, 1.95, 2.3));

    // Sun: χ falls in, sinks to the core, annihilates every few seconds
    const s = 1 - window4(U, 3.7, 4.0, 6.95, 7.12);
    const sunNear = window4(U, 1.7, 2.05, 2.95, 3.2);
    sun.visible = corona.visible = s > 0.01 && U > 1.5;
    setAlpha(corona, 0.95 * s);
    const cyc = (t % 3.2) / 3.2;
    uFlash.value = reduced.matches ? 0.5 : sunNear * Math.exp(-Math.abs(cyc - 0.72) * (cyc < 0.72 ? 40 : 9));
    setAlpha(sunRays, sunNear);
    if (sunNear > 0.01) {
      for (const c of chi) {
        const e1 = unit(cross(c.a, [0.3, 0.5, 0.81])), e2 = cross(c.a, e1);
        const x = Math.cos(c.ph + c.w * t) * c.r * SUN_R, y = Math.sin(c.ph + c.w * t) * c.r * SUN_R * 0.7;
        dot([SUN[0] + e1[0] * x + e2[0] * y, SUN[1] + e1[1] * x + e2[1] * y, SUN[2] + e1[2] * x + e2[2] * y], 13, CHI, 0.8 * sunNear);
      }
      for (const f of infall) {
        const k = (f.ph + t * f.sp) % 1, r = SUN_R * mix(3.4, 0.7, k * k);
        for (let j = 0; j < 3; j++) dot([SUN[0] + f.v[0] * (r + j * 9), SUN[1] + f.v[1] * (r + j * 9), SUN[2] + f.v[2] * (r + j * 9)], 11 - 3 * j, CHI, 0.55 * sunNear * Math.min(1, k * 4));
      }
      dot(SUN, 40 + 200 * uFlash.value, [1, 0.95, 0.85], uFlash.value * 0.9);
    }

    // Earth
    const e = window4(V, 2.6, 3.0, 3.9, 4.1) + 0.8 * window4(V, 4.84, 4.94, 5.02, 5.14) + ramp(U, 6.95, 7.25) * 0.75;
    earth.visible = e > 0.004;
    uEarth.value = e;
    shells.forEach((m) => setAlpha(m, m.userData.a * e));
    const pin = window4(V, 3.05, 3.2, 3.8, 3.95), throb = 1 + 0.25 * Math.sin(t * 3);
    dot(KENITRA, 60 * throb, [1, 0.35, 0.3], pin);
    dot(CERN, 60 * throb, [0.4, 0.7, 1], pin);
    dot(KAMIOKA, 60 * throb, AMBER, pin);
    setAlpha(nuPath, window4(U, 2.5, 2.9, 5.0, 5.15) * (away + back) + ramp(U, 7.0, 7.3));
    (nuPath.material as ShaderMaterial).uniforms.uPulse.value = 1 - window4(U, 3.9, 4.0, 5, 5.2);
    (nuPath.material as ShaderMaterial).uniforms.uGrow.value = U < 4 ? ramp(U, 2.7, 3.35) : 1;
    setAlpha(gcPath, 0.6 * ramp(U, 7.15, 7.4));
    setAlpha(memory, 0.1 * ramp(U, 7.1, 7.4));

    // ATLAS: protons meet every five seconds
    const at = window4(V, 3.9, 4.12, 4.84, 4.93);
    atlas.visible = at > 0.004;
    if (atlas.visible) {
      const c = t % 5, seen = 1 - ramp(c, 4.3, 5), head = (c - 1) * 16;
      atlasParts.forEach((m) => setAlpha(m, m.userData.a * at));
      setAlpha(wheels, 0.3 * at);
      setAlpha(atlasHits, at * seen);
      (atlasHits.material as ShaderMaterial).uniforms.uHead.value = head;
      if (c < 1) for (const s of [-1, 1]) for (let j = 0; j < 8; j++) dot(inAtlas([s * ((1 - c) * 45 + j * 0.7), 0, 0]), 1.1 - 0.1 * j, WHITE, at * (1 - j / 8));
      else dot(CERN, 1.2 + 9 * Math.exp(-(c - 1) * 6), WHITE, at * seen);
    }

    // Detector
    const det = ramp(U, 3.8, 4.05);
    tank.forEach((m) => { m.visible = det > 0.004; });
    u.uAlpha.value = det;
    const tau0 = S_VERTEX / C;
    const tau = U < 5 ? mix(tau0, tMax * 1.02, clamp((U - 4.2) / 0.58)) : tMax * 1.02;
    // the hits fade out while the simulated event is exchanged for one from the network's lab
    const learn = window4(V, 7.94, 8.02, 8.9, 8.97);
    showEvent(V > 7.94 && V < 8.97 ? lab : null);
    const since = lab ? (reduced.matches ? 9 : (performance.now() - lab.at) / 1000) : 0;
    u.uT.value = shownLab ? mix(-40, 520, clamp(since / 1.4)) : tau;
    u.uHits.value = (1 - window4(U, 4.95, 5.12, 5.9, 6.05)) * (shownLab ? learn : 1 - window4(V, 7.86, 7.94, 8.97, 9.05));
    const answer = shownLab ? learn : 0;
    trueTube.visible = netTube.visible = answer > 0.01;
    if (answer > 0.01 && lab) {
      const grown = clamp(since / 1.1), told = clamp((since - (lab.fresh ? 1.3 : 0)) / 0.4);
      lay(trueTube, lab.entry, lab.dir, -14, mix(-14, lab.length + 14, grown));
      const s0 = dot3(lab.entry, lab.dir); // both tracks are drawn over the same stretch
      lay(netTube, lab.near, lab.netDir, s0 - 14, mix(s0 - 14, s0 + lab.length + 14, told));
      trueTube.material.opacity = 0.9 * answer;
      netTube.material.opacity = 0.85 * answer * told;
    }
    const roll = window4(U, 6.08, 6.42, 6.76, 6.93);
    u.uRoll.value = roll;
    setAlpha(frame, 0.16 * det * (1 - clamp(roll * 4)));

    const ev = window4(U, 4.0, 4.05, 4.95, 5.1) + ramp(U, 7.05, 7.2);
    const head = Math.min(S_OUT, C * tau);
    const shown = ev > 0.01 && U > 4.19;
    stretch(muRock, S_VERTEX, shown ? Math.min(0, head) : S_VERTEX);
    stretch(muWater, 0, shown ? Math.min(TRACK, head) : 0);
    stretch(muOut, TRACK, shown ? head : TRACK);
    muRock.material.opacity = muOut.material.opacity = 0.5 * ev;
    muWater.material.opacity = 0.95 * ev;
    if (shown) {
      dot(along(S_VERTEX), 4 + 12 * Math.exp(-(tau - tau0) / 25), AMBER, ev);
      if (head < S_OUT) dot(along(head), 4.5, WHITE, ev);
      if (head > 0) dot(ENTRY, 2.6, AMBER, ev);
      if (head > TRACK) dot(along(TRACK), 2.6, AMBER, ev);
    }
    cone.visible = shown && U < 5.1 && head > 0;
    if (cone.visible) {
      const sC = Math.min(head, TRACK - 0.5), p = along(sC);
      for (let i = 0; i < N_RAY; i++) {
        const d = coneDir((i / N_RAY) * 2 * Math.PI), L = Math.min(toWall(p, d), sC / N_WATER);
        conePos.setXYZ(2 * i, ...p);
        conePos.setXYZ(2 * i + 1, p[0] + d[0] * L, p[1] + d[1] * L, p[2] + d[2] * L);
      }
      conePos.needsUpdate = true;
      cone.material.opacity = 0.34 * ev * Math.exp(-Math.max(0, head - TRACK) / 12);
    }

    // Calibration: a light source in the empty tank flashes again and again
    const cal = window4(U, 5.05, 5.2, 5.82, 5.95);
    u.uCal.value = cal;
    u.uCalT.value = reduced.matches ? 185 : ((t * 75) % 330) - 10;
    const rc = (Math.max(0, u.uCalT.value) * C) / N_WATER;
    calShell.scale.setScalar(Math.max(0.01, rc));
    setAlpha(calShell, cal * 0.7 * clamp(1 - rc / 44));
    if (cal > 0.01) {
      dot(SRC, 5 + 14 * Math.exp(-Math.max(0, u.uCalT.value) / 18), ICE, cal);
      for (let z = SRC[2] + 3; z < HH + 12; z += 1.8) dot([0, 0, z], 0.7, ICE, 0.5 * cal);
    }

    // Reconstruction: the network's window, then the fitted edge of the light
    const flat = window4(U, 6.4, 6.46, 6.7, 6.76);
    uFit.value = window4(U, 6.5, 6.6, 6.7, 6.76);
    fitMesh.visible = uFit.value > 0.004;
    setAlpha(scan, 0.7 * flat);
    if (scan.visible) {
      const span = Math.PI * R - 15, k = reduced.matches ? 2.5 : (t * 0.32) % 4, row = Math.floor(k), f = k - row;
      const y = -mix(-span, span, row % 2 ? 1 - f : f), z = HH - 13 - row * 15;
      scan.position.set(flatCentre[0] - Math.sin(AZ) * y - Math.cos(AZ), flatCentre[1] + Math.cos(AZ) * y - Math.sin(AZ), Math.max(z, -HH + 15));
    }

    for (const { m, parent } of faceCamera) { // billboards, also inside the tilted Galaxy
      m.quaternion.copy(parent.quaternion).invert().multiply(camera.quaternion);
    }
    for (const a of [dPos, dCol, dSize]) a.needsUpdate = true;
    dGeo.setDrawRange(0, nDots);
    renderer.render(scene, camera);

    for (const l of labels) {
      const a = window4(l.atlas ? V : U, l.from, l.from + 0.08, l.to, l.to + 0.08) * (l.atlas || l.from > 3.8 ? 1 : away);
      l.el.style.opacity = a.toFixed(3);
      if (a < 0.01) continue;
      v.set(...l.at).project(camera);
      l.el.style.transform = `translate(${(((v.x + 1) / 2) * W).toFixed(1)}px, ${(((1 - v.y) / 2) * H).toFixed(1)}px)`;
    }
    readout(V, U, tau);
  }

  // ---- page: chapter text, rail, header ----
  const rail = [...root.querySelectorAll<HTMLElement>('[data-rail]')];
  let current = -1;
  function page(U: number) {
    const i = Math.floor(U);
    root.classList.toggle('is-over', root.getBoundingClientRect().bottom < window.innerHeight * 0.75);
    root.style.setProperty('--u', String(clamp((U - 0.5) / (sections.length - 0.5))));
    bodies.forEach((b, k) => {
      if (!b || k === 0) return;
      const q = U - k, a = k === sections.length - 1 ? ramp(q, 0.12, 0.28) : window4(q, 0.12, 0.28, 0.78, 0.9);
      b.style.opacity = a.toFixed(3);
      b.style.transform = `translateY(${((1 - a) * (q < 0.5 ? 28 : -28)).toFixed(1)}px)`;
      b.style.visibility = a < 0.01 ? 'hidden' : 'visible';
    });
    if (i !== current) {
      current = i;
      rail.forEach((r, k) => { r.classList.toggle('is-active', k === i); r.classList.toggle('is-past', k < i); if (k === i) r.setAttribute('aria-current', 'step'); else r.removeAttribute('aria-current'); });
      root.classList.toggle('is-reading', i > 0);
    }
  }

  // ---- loop ----
  const t0 = performance.now();
  let quality = 1, slow = 0;
  let U = scrollU(), visible = true, raf = 0, last = t0;
  const loop = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.5, (now - last) / 1000), goal = scrollU();
    last = now;
    // follow the scroll with a little inertia; jump if the visitor skipped several chapters
    U = reduced.matches || Math.abs(goal - U) > 2.5 ? goal : U + (goal - U) * (1 - Math.exp(-dt * 7));
    if (!dragging) { const back = Math.exp(-dt * 0.9); yaw *= back; pitch *= back; }
    // slow graphics card: draw fewer pixels
    slow = dt > 0.03 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 40 && quality > 0.5) { quality *= 0.75; slow = 0; resize(); }
    page(U);
    draw(U, (now - t0) / 1000);
    raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const resize = () => {
    W = stage.clientWidth;
    H = stage.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75) * quality);
    renderer.setSize(W, H, false);
    if (W && H) draw(U, uTime.value);
  };

  // drag to look around; the camera eases back afterwards. Vertical swipes still scroll.
  let dragging: { id: number; x: number; y: number } | null = null;
  root.style.touchAction = 'pan-y';
  root.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0 || (ev.target as Element).closest('a, button, canvas[data-lab-image], canvas[data-lab-plot], p, h1, h2, img, dl')) return;
    dragging = { id: ev.pointerId, x: ev.clientX, y: ev.clientY };
    if (ev.pointerType === 'mouse') ev.preventDefault();
    root.classList.add('is-dragging');
  });
  window.addEventListener('pointermove', (ev) => {
    if (!dragging || ev.pointerId !== dragging.id) return;
    yaw -= (ev.clientX - dragging.x) * 0.005;
    if (ev.pointerType === 'mouse') pitch = clamp(pitch + (ev.clientY - dragging.y) * 0.004, -0.9, 0.9);
    dragging.x = ev.clientX;
    dragging.y = ev.clientY;
  });
  const drop = () => { dragging = null; root.classList.remove('is-dragging'); };
  window.addEventListener('pointerup', drop);
  window.addEventListener('pointercancel', drop);

  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver((es) => { visible = es[es.length - 1].isIntersecting; kick(); }).observe(stage);
  document.addEventListener('visibilitychange', kick);
  resize();
  kick();
}

function dot3(a: V3, b: V3) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
