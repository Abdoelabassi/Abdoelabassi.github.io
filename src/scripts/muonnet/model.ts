// The muon network in TensorFlow.js. It uses only the core package: every layer is written out.
// The same architecture is in ml/train.py, which made the pre-trained weights.
import * as tf from '@tensorflow/tfjs-core';
import { fastConv } from './fastConv.ts';
import { CHANNELS, COLS, ROWS } from './sim.ts';

// [height, width, channels in, channels out] and stride of each convolution
const LAYERS = [
  { shape: [5, 5, CHANNELS, 16], stride: 2, pad: 2 },
  { shape: [3, 3, 16, 32], stride: 2, pad: 1 },
  { shape: [3, 3, 32, 32], stride: 1, pad: 1 },
  { shape: [7, 1, 32, 48], stride: 1, pad: 0 }, // looks at a whole column of the detector
  { shape: [1, 1, 48, 6], stride: 1, pad: 0 },
] as { shape: [number, number, number, number]; stride: number; pad: number }[];
const COLUMNS = COLS / 4;
const size = (shape: number[]) => shape.reduce((a, b) => a * b, 1);
export const N_PARAMS = LAYERS.reduce((n, l) => n + size(l.shape) + l.shape[3], 0);

export class MuonNet {
  weights: tf.Variable[] = [];
  private cos = tf.tensor1d(Array.from({ length: COLUMNS }, (_, k) => Math.cos((2 * Math.PI * k) / COLUMNS)));
  private sin = tf.tensor1d(Array.from({ length: COLUMNS }, (_, k) => Math.sin((2 * Math.PI * k) / COLUMNS)));

  /** Pre-trained weights if given, random ones (He initialisation) otherwise. */
  constructor(pretrained?: Float32Array) {
    let at = 0;
    for (const { shape } of LAYERS) {
      const n = size(shape), nBias = shape[3];
      const std = Math.sqrt(1 / (shape[0] * shape[1] * shape[2]));
      const kernel = pretrained ? tf.tensor4d(pretrained.slice(at, at + n), shape) : tf.randomNormal(shape, 0, std);
      const bias = pretrained ? tf.tensor1d(pretrained.slice(at + n, at + n + nBias)) : tf.zeros([nBias]);
      at += n + nBias;
      this.weights.push(tf.variable(kernel), tf.variable(bias));
      kernel.dispose(); bias.dispose();
    }
  }

  /** Images → direction (unit vector) and nearest point to the tank centre (units of R). */
  forward(x: tf.Tensor4D) {
    return tf.tidy(() => {
      const conv = tf.getBackend() === 'cpu' ? fastConv : (a: tf.Tensor4D, k: tf.Tensor4D, s: number) => tf.conv2d(a, k, s, 'valid');
      let h = x;
      LAYERS.forEach(({ stride, pad }, i) => {
        if (pad) h = wrap(h, pad);
        h = tf.add(conv(h, this.weights[2 * i] as unknown as tf.Tensor4D, stride), this.weights[2 * i + 1]) as tf.Tensor4D;
        if (i < LAYERS.length - 1) h = tf.relu(h);
      });
      // Every column votes with a vector in its own frame: outward, sideways, up.
      // Adding the votes makes the answer turn with the event.
      const votes = tf.unstack(tf.squeeze(h, [1]), 2) as tf.Tensor2D[];
      const vector = ([a, b, g]: tf.Tensor2D[]) => tf.stack([
        tf.mean(tf.sub(tf.mul(a, this.cos), tf.mul(b, this.sin)), 1),
        tf.mean(tf.add(tf.mul(a, this.sin), tf.mul(b, this.cos)), 1),
        tf.mean(g, 1),
      ], 1) as tf.Tensor2D;
      const d = vector(votes.slice(0, 3)), near = vector(votes.slice(3));
      return { dir: tf.div(d, tf.sqrt(tf.add(tf.sum(tf.square(d), 1, true), 1e-12))) as tf.Tensor2D, near };
    });
  }

  loss(x: tf.Tensor4D, y: tf.Tensor2D) {
    return tf.tidy(() => {
      const { dir, near } = this.forward(x);
      const distance = (a: tf.Tensor2D, b: tf.Tensor) => tf.mean(tf.sqrt(tf.add(tf.sum(tf.square(tf.sub(a, b)), 1), 1e-8)));
      return tf.add(distance(dir, tf.slice(y, [0, 0], [-1, 3])), tf.mul(0.3, distance(near, tf.slice(y, [0, 3], [-1, 3])))) as tf.Scalar;
    });
  }

  predict(image: Float32Array) {
    const [dir, near] = tf.tidy(() => {
      const out = this.forward(tf.tensor4d(image, [image.length / (ROWS * COLS * CHANNELS), ROWS, COLS, CHANNELS]));
      return [out.dir, out.near];
    });
    const result = { dir: dir.dataSync() as Float32Array, near: near.dataSync() as Float32Array };
    dir.dispose(); near.dispose();
    return result;
  }

  /** Which pixels matter: |gradient of the answer with respect to the image × image|, summed over the outputs. */
  saliency(image: Float32Array) {
    return tf.tidy(() => {
      const x = tf.tensor4d(image, [1, ROWS, COLS, CHANNELS]);
      const total = [0, 1, 2].map((k) => {
        const g = tf.grad((v: tf.Tensor) => tf.sum(tf.slice(this.forward(v as tf.Tensor4D).dir, [0, k], [1, 1])))(x);
        return tf.sum(tf.abs(tf.mul(g, x)), 3);
      }).reduce((a, b) => tf.add(a, b));
      return tf.div(total, tf.add(tf.max(total), 1e-9)).dataSync() as Float32Array;
    });
  }

  dispose() { this.weights.forEach((w) => w.dispose()); this.cos.dispose(); this.sin.dispose(); }
}

/** Around the tank the image continues; above and below it ends. */
function wrap(x: tf.Tensor4D, p: number): tf.Tensor4D {
  const [n, h, w, c] = x.shape;
  const left = tf.slice(x, [0, 0, w - p, 0], [n, h, p, c]), right = tf.slice(x, [0, 0, 0, 0], [n, h, p, c]);
  return tf.pad4d(tf.concat([left, x, right], 2) as tf.Tensor4D, [[0, 0], [p, p], [0, 0], [0, 0]]);
}
