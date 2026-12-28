// Runs TensorFlow.js in a Web Worker, so that training never blocks the page or the 3D scene.
import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-core/dist/register_all_gradients'; // the core package leaves them out
import '@tensorflow/tfjs-backend-cpu';
import '@tensorflow/tfjs-backend-webgl';
import { MuonNet, N_PARAMS } from './model.ts';
import { CHANNELS, COLS, ROWS, angleDeg, makeBatch, median, randomMuon, rng, simulateMuon, toImage, type Muon, type MuonEvent } from './sim.ts';

export type Ask = { type: 'event' } | { type: 'train' } | { type: 'stop' } | { type: 'pretrained' };
export type Answer =
  | { type: 'ready'; backend: string; params: number; error: number }
  | { type: 'event'; muon: Muon; q: Float32Array; t: Float32Array; image: Float32Array; saliency: Float32Array; dir: number[]; near: number[]; error: number; ms: number }
  | { type: 'progress'; step: number; done: number; loss: number; error?: number; seconds: number }
  | { type: 'trained'; error: number; stopped: boolean }
  | { type: 'failed'; message: string };

const STEPS = 700, BATCH = 48, RATE = 3e-3, LIMIT = 120; // at most 2 minutes, also on slow devices
const say = (m: Answer) => (self as unknown as Worker).postMessage(m);
const live = rng((Date.now() ^ 0x5bd1e995) >>> 0);
let pretrained: Float32Array, net: MuonNet, current: MuonEvent, running = false, stop = false;

// 400 events that are never used for training: the honest test
const exam = (() => {
  const r = rng(20261228), events = Array.from({ length: 400 }, () => simulateMuon(randomMuon(r), r));
  const x = new Float32Array(events.length * ROWS * COLS * CHANNELS);
  events.forEach((e, i) => toImage(e, x, i * ROWS * COLS * CHANNELS));
  return { events, x };
})();
/** Median angular error on the first n exam events. */
function examine(n = exam.events.length) {
  const { dir } = net.predict(exam.x.subarray(0, n * ROWS * COLS * CHANNELS));
  return median(exam.events.slice(0, n).map((e, i) => angleDeg(dir.subarray(3 * i, 3 * i + 3), e.muon.dir)));
}

function reconstruct(event: MuonEvent) {
  const image = toImage(event), t0 = performance.now();
  const { dir, near } = net.predict(image), ms = performance.now() - t0;
  say({ type: 'event', muon: event.muon, q: event.q, t: event.t, image, saliency: net.saliency(image), dir: [...dir], near: [...near], error: angleDeg(dir, event.muon.dir), ms });
}

async function train() {
  running = true; stop = false;
  net.dispose();
  net = new MuonNet(); // forget everything
  reconstruct(current);
  const adam = tf.train.adam(RATE), start = performance.now();
  let checked = start;
  for (let step = 0, done = 0; done < 1 && !stop; step++) {
    // cosine schedule: large steps first, small ones at the end
    (adam as unknown as { learningRate: number }).learningRate = RATE * 0.5 * (1 + Math.cos(Math.PI * done)) + 2e-5;
    const { x, y } = makeBatch(BATCH, live); // new events every time, so nothing can be memorised
    const xs = tf.tensor4d(x, [BATCH, ROWS, COLS, CHANNELS]), ys = tf.tensor2d(y, [BATCH, 6]);
    const cost = adam.minimize(() => net.loss(xs, ys), true, net.weights) as tf.Scalar;
    const loss = (await cost.data())[0];
    tf.dispose([xs, ys, cost]);
    const now = performance.now();
    done = Math.min(1, Math.max((step + 1) / STEPS, (now - start) / 1000 / LIMIT));
    const check = step % 25 === 24 || step === 4 || now - checked > 6000;
    say({ type: 'progress', step: step + 1, done, loss, error: check ? examine(120) : undefined, seconds: (now - start) / 1000 });
    if (check) { reconstruct(current); checked = performance.now(); }
    await new Promise((r) => setTimeout(r)); // let messages in
  }
  adam.dispose();
  running = false;
  say({ type: 'trained', error: examine(), stopped: stop });
}

/** True if WebGL is drawn by a real graphics card. An emulated one is slower than the plain processor. */
function hasGraphicsCard() {
  try {
    const gl = new OffscreenCanvas(1, 1).getContext('webgl2');
    const info = gl?.getExtension('WEBGL_debug_renderer_info');
    const name = gl ? String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER)) : '';
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl && !/swiftshader|llvmpipe|software|basic render/i.test(name);
  } catch { return false; }
}

async function begin() {
  for (const name of hasGraphicsCard() ? ['webgl', 'cpu'] : ['cpu']) {
    try { if (await tf.setBackend(name)) break; } catch { /* try the next one */ }
  }
  await tf.ready();
  const file = await fetch('/models/muonnet.bin');
  if (!file.ok) throw new Error(`weights: HTTP ${file.status}`);
  pretrained = new Float32Array(await file.arrayBuffer());
  if (pretrained.length !== N_PARAMS) throw new Error('weights do not match the network');
  net = new MuonNet(pretrained);
  current = simulateMuon(randomMuon(live), live);
  reconstruct(current); // show something first, take the exam afterwards
  say({ type: 'ready', backend: tf.getBackend(), params: N_PARAMS, error: examine() });
}

const ready = begin();
ready.catch((e) => say({ type: 'failed', message: String(e) }));
self.onmessage = async ({ data }: MessageEvent<Ask>) => {
  try {
    await ready;
    if (data.type === 'stop') stop = true;
    if (data.type === 'event') { current = simulateMuon(randomMuon(live), live); reconstruct(current); }
    if (data.type === 'train' && !running) await train();
    if (data.type === 'pretrained' && !running) { net.dispose(); net = new MuonNet(pretrained); reconstruct(current); }
  } catch (e) { running = false; say({ type: 'failed', message: String(e) }); }
};
