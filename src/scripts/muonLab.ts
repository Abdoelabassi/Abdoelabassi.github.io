// The controls of the "learn" stop: starts the worker, draws what the network sees and how it learns,
// and sends every event to the 3D scene as a 'muonlab' event on the journey element.
import type { Answer, Ask } from './muonnet/worker';
import type { LabEvent } from './neutrinoJourney';

const ROWS = 26, COLS = 48;

export function mountMuonLab(root: HTMLElement) {
  const lab = root.querySelector<HTMLElement>('[data-lab]')!;
  const $ = <T extends HTMLElement>(name: string) => lab.querySelector<T>(`[data-lab-${name}]`)!;
  const status = $('status'), next = $<HTMLButtonElement>('next'), trainBtn = $<HTMLButtonElement>('train'), why = $<HTMLButtonElement>('why');
  const image = $<HTMLCanvasElement>('image'), plot = $<HTMLCanvasElement>('plot'), caption = $('caption');
  const worker = new Worker(new URL('./muonnet/worker.ts', import.meta.url), { type: 'module' });
  const ask = (m: Ask) => worker.postMessage(m);
  let last: Extract<Answer, { type: 'event' }> | null = null, fresh = true, showWhy = false, training = false;
  let curve: { done: number; error: number }[] = [], best = 0;

  const colour = (f: number) => { // early blue → late red, like the hits in the tank
    const stops = [[45, 116, 255], [51, 214, 255], [110, 240, 160], [255, 200, 90], [255, 84, 64]];
    const x = Math.max(0, Math.min(0.999, f)) * 4, i = Math.floor(x), k = x - i;
    return stops[i].map((c, j) => c + (stops[i + 1][j] - c) * k);
  };
  function drawImage() {
    if (!last) return;
    const g = image.getContext('2d')!, px = g.createImageData(COLS, ROWS);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c, o = 4 * ((ROWS - 1 - r) * COLS + c); // bottom row at the bottom
      const q = last.image[2 * i], t = last.image[2 * i + 1];
      const lit = Math.min(1, 0.12 + q * 1.1), rgb = q ? colour(0.5 + t / 2.6).map((v) => v * lit) : [14, 18, 34];
      const s = showWhy ? Math.sqrt(last.saliency[i]) : 0;
      for (let k = 0; k < 3; k++) px.data[o + k] = showWhy ? rgb[k] * 0.22 + [255, 189, 87][k] * s : rgb[k];
      px.data[o + 3] = 255;
    }
    g.putImageData(px, 0, 0);
    caption.textContent = showWhy
      ? 'Bright: the pixels that change the answer most (gradient × input).'
      : 'What the network sees: the unrolled tank, 48 × 26 pixels. Colour is time, brightness is charge.';
  }
  function drawPlot() {
    const ratio = Math.min(2, window.devicePixelRatio || 1), w = plot.clientWidth, h = plot.clientHeight;
    if (!w) return;
    plot.width = w * ratio; plot.height = h * ratio;
    const g = plot.getContext('2d')!;
    g.scale(ratio, ratio);
    g.font = '10px "JetBrains Mono", monospace';
    const L = 34, B = h - 16, T = 8, lo = Math.log10(0.4), hi = Math.log10(100);
    const y = (deg: number) => B - ((Math.log10(Math.max(0.4, deg)) - lo) / (hi - lo)) * (B - T), x = (done: number) => L + done * (w - L - 6);
    g.textAlign = 'right';
    for (const d of [1, 10, 100]) {
      g.strokeStyle = 'rgb(255 255 255 / .12)'; g.beginPath(); g.moveTo(L, y(d)); g.lineTo(w - 6, y(d)); g.stroke();
      g.fillStyle = '#a3abc4'; g.fillText(`${d}°`, L - 6, y(d) + 3);
    }
    if (best) {
      g.setLineDash([4, 4]); g.strokeStyle = '#3dffa0'; g.beginPath(); g.moveTo(L, y(best)); g.lineTo(w - 6, y(best)); g.stroke(); g.setLineDash([]);
    }
    g.textAlign = 'left';
    g.fillText('training →', L, h - 3);
    if (!curve.length) return;
    g.strokeStyle = '#ffbd57'; g.lineWidth = 2.5; g.lineJoin = 'round'; g.beginPath();
    curve.forEach((c, i) => (i ? g.lineTo(x(c.done), y(c.error)) : g.moveTo(x(c.done), y(c.error))));
    g.stroke();
  }

  worker.onmessage = ({ data: m }: MessageEvent<Answer>) => {
    if (m.type === 'ready') {
      best = m.error;
      status.textContent = `${m.params.toLocaleString('en-US')} weights, running on your ${m.backend === 'webgl' ? 'graphics card' : 'processor'}. Typical error on 400 unseen muons: ${m.error.toFixed(1)}°.`;
      for (const b of [next, trainBtn, why]) b.disabled = false;
      drawPlot();
    } else if (m.type === 'event') {
      last = m;
      const detail: LabEvent = {
        q: m.q, t: m.t, dir: m.muon.dir, entry: m.muon.entry, length: m.muon.length,
        netDir: m.dir as LabEvent['netDir'], near: m.near.map((v) => v * 34) as LabEvent['near'], error: m.error, fresh,
      };
      root.dispatchEvent(new CustomEvent('muonlab', { detail }));
      fresh = false;
      drawImage();
    } else if (m.type === 'progress') {
      if (m.error !== undefined) { curve.push({ done: m.done, error: m.error }); drawPlot(); }
      const now = curve.at(-1);
      status.textContent = `Learning from ${(m.step * 48).toLocaleString('en-US')} new muons, ${m.seconds.toFixed(0)} s.${now ? ` Typical error on unseen muons: ${now.error.toFixed(1)}°.` : ''}`;
    } else if (m.type === 'trained') {
      training = false;
      trainBtn.textContent = 'Train again from zero';
      status.textContent = `${m.stopped ? 'Stopped' : 'Done'}. This network was trained in your browser. Typical error on 400 unseen muons: ${m.error.toFixed(1)}°.`;
    } else {
      status.textContent = 'The network could not start in this browser.';
      for (const b of [next, trainBtn, why]) b.disabled = true;
      console.warn('muon lab:', m.message);
    }
  };
  worker.onerror = () => { status.textContent = 'The network could not start in this browser.'; };

  next.addEventListener('click', () => { fresh = true; ask({ type: 'event' }); });
  why.addEventListener('click', () => { showWhy = !showWhy; why.setAttribute('aria-pressed', String(showWhy)); drawImage(); });
  trainBtn.addEventListener('click', () => {
    if (training) return ask({ type: 'stop' });
    training = true;
    curve = [];
    trainBtn.textContent = 'Stop';
    drawPlot();
    status.textContent = 'All weights are random now. Simulating muons to learn from…';
    ask({ type: 'train' });
  });
  new ResizeObserver(drawPlot).observe(plot);
}
