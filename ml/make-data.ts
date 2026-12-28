// Writes a data set made by the website's own simulation, for ml/train.py.
// node ml/make-data.ts <events> <seed> <output prefix>
import { writeFileSync } from 'node:fs';
import { CHANNELS, COLS, ROWS, angleDeg, median, randomMuon, rng, firstGuess, simulateMuon, toImage, toLabel } from '../src/scripts/muonnet/sim.ts';

const [n, seed, out] = [Number(process.argv[2]), Number(process.argv[3]), process.argv[4]];
const r = rng(seed), size = ROWS * COLS * CHANNELS;
const x = new Float16Array(n * size), y = new Float32Array(n * 6), one = new Float32Array(size), simple: number[] = [];
const t0 = performance.now();
for (let i = 0; i < n; i++) {
  const e = simulateMuon(randomMuon(r), r);
  x.set(toImage(e, one), i * size);
  toLabel(e.muon, y, i * 6);
  simple.push(angleDeg(firstGuess(e), e.muon.dir));
}
writeFileSync(`${out}.x.bin`, x);
writeFileSync(`${out}.y.bin`, y);
console.log(`${n} events, ${((performance.now() - t0) / n).toFixed(2)} ms each; first guess: median error ${median(simple).toFixed(2)}°`);
