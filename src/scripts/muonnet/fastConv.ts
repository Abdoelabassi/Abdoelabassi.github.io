// A convolution for the plain-processor backend, with its gradient written by hand.
// TensorFlow.js's own CPU version of the gradient visits every number through slow, general code.
// These loops do the same sums over typed arrays in memory order.
import * as tf from '@tensorflow/tfjs-core';

type Dims = { n: number; h: number; w: number; cin: number; kh: number; kw: number; cout: number; oh: number; ow: number; stride: number };

/** Calls step(x offset, kernel offset, output offset) for every pair of input and kernel pixel. */
function each(d: Dims, step: (xi: number, ki: number, oi: number) => void) {
  for (let b = 0; b < d.n; b++) for (let r = 0; r < d.oh; r++) for (let c = 0; c < d.ow; c++) {
    const oi = ((b * d.oh + r) * d.ow + c) * d.cout;
    for (let i = 0; i < d.kh; i++) for (let j = 0; j < d.kw; j++) {
      step(((b * d.h + r * d.stride + i) * d.w + c * d.stride + j) * d.cin, (i * d.kw + j) * d.cin * d.cout, oi);
    }
  }
}

/** Same result as tf.conv2d(x, kernel, stride, 'valid'). */
export function fastConv(x: tf.Tensor4D, kernel: tf.Tensor4D, stride: number): tf.Tensor4D {
  const [n, h, w, cin] = x.shape, [kh, kw, , cout] = kernel.shape;
  const d: Dims = { n, h, w, cin, kh, kw, cout, stride, oh: Math.floor((h - kh) / stride) + 1, ow: Math.floor((w - kw) / stride) + 1 };
  const op = tf.customGrad((...args) => {
    const [X, K] = args as [tf.Tensor, tf.Tensor], save = args[2] as unknown as tf.GradSaveFunc;
    save([X, K]);
    const xv = X.dataSync(), kv = K.dataSync(), out = new Float32Array(n * d.oh * d.ow * cout);
    each(d, (xi, ki, oi) => {
      for (let a = 0; a < cin; a++) {
        const v = xv[xi + a];
        if (v !== 0) for (let o = 0, k = ki + a * cout; o < cout; o++) out[oi + o] += v * kv[k + o];
      }
    });
    return {
      value: tf.tensor4d(out, [n, d.oh, d.ow, cout]),
      // out = Σ x·k, so ∂/∂x collects k·(gradient of out) and ∂/∂k collects x·(gradient of out)
      gradFunc: (dy: tf.Tensor, saved: tf.Tensor[]) => {
        const g = dy.dataSync(), xs = saved[0].dataSync(), ks = saved[1].dataSync();
        const dx = new Float32Array(xs.length), dk = new Float32Array(ks.length);
        each(d, (xi, ki, oi) => {
          for (let a = 0; a < cin; a++) {
            const v = xs[xi + a], k = ki + a * cout;
            let sum = 0;
            for (let o = 0; o < cout; o++) { const go = g[oi + o]; sum += go * ks[k + o]; dk[k + o] += go * v; }
            dx[xi + a] += sum;
          }
        });
        return [tf.tensor(dx, X.shape), tf.tensor(dk, K.shape)];
      },
    };
  });
  return op(x, kernel) as tf.Tensor4D;
}
