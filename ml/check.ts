// Two checks of the TensorFlow.js network without a browser (slow: it uses the plain CPU backend).
//   node ml/check.ts gradients <folder>   compares loss and gradients with ml/check_torch.py
//   node ml/check.ts train <seconds>      runs the browser's training recipe
import { readFileSync, writeFileSync } from 'node:fs';
import { tf } from './node-tf.ts';
import { MuonNet } from '../src/scripts/muonnet/model.ts';
import { angleDeg, makeBatch, median, rng } from '../src/scripts/muonnet/sim.ts';

const file = readFileSync(new URL('../public/models/muonnet.bin', import.meta.url));
const weights = new Float32Array(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
const [mode, arg] = process.argv.slice(2);
if (mode === 'gradients') {
  const { x, y } = makeBatch(4, rng(7)), net = new MuonNet(weights);
  const { value, grads } = tf.variableGrads(() => net.loss(tf.tensor4d(x, [4, 26, 48, 2]), tf.tensor2d(y, [4, 6])), net.weights);
  const flat = net.weights.flatMap((w) => [...grads[w.name].dataSync()]);
  writeFileSync(`${arg}/g.x.bin`, x); writeFileSync(`${arg}/g.y.bin`, y); writeFileSync(`${arg}/g.grad.bin`, new Float32Array(flat));
  console.log('tfjs loss', value.dataSync()[0]);
} else {
  const r = rng(5), exam = makeBatch(200, rng(99)), net = new MuonNet(), adam = tf.train.adam(3e-3), start = performance.now();
  for (let step = 0; step < 700 && (performance.now() - start) / 1000 < Number(arg); step++) {
    (adam as unknown as { learningRate: number }).learningRate = 1.5e-3 * (1 + Math.cos((Math.PI * step) / 700)) + 2e-5;
    const { x, y } = makeBatch(48, r);
    tf.tidy(() => { adam.minimize(() => net.loss(tf.tensor4d(x, [48, 26, 48, 2]), tf.tensor2d(y, [48, 6])), false, net.weights); });
    if (step === 4 || step % 50 === 49) {
      const { dir } = net.predict(exam.x);
      const err = median(Array.from({ length: 200 }, (_, i) => angleDeg(dir.subarray(3 * i, 3 * i + 3), exam.y.subarray(6 * i, 6 * i + 3))));
      console.log(`step ${step + 1}  ${((performance.now() - start) / 1000).toFixed(0)} s  median error ${err.toFixed(2)}°  tensors ${tf.memory().numTensors}`);
    }
  }
}
