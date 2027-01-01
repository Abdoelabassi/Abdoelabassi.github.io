// Turns a page (rows of panels with slanted gutters) into boxes and outlines.
import type { Item, Page, Panel } from '../data/field-notes-comics';

export const W = 100, H = 150; // page units
const M = 3.4, GAP = 1.7;

export type Placed = Panel & {
  n: number;
  box: { x: number; y: number; w: number; h: number };
  /** Outline in percent of the box. */
  poly: [number, number][];
};

export function layout(page: Page, first: number): Placed[] {
  const total = page.rows.reduce((s, r) => s + r.h, 0);
  const inner = H - 2 * M - GAP * (page.rows.length - 1);
  const out: Placed[] = [];
  let y = M, tiltAbove = 0, n = first;
  page.rows.forEach((row, ri) => {
    const h = (row.h / total) * inner;
    const tilt = ri === page.rows.length - 1 ? 0 : (row.tilt ?? 0);
    const top = (x: number) => y + tiltAbove * ((x - W / 2) / W);
    const bottom = (x: number) => y + h + tilt * ((x - W / 2) / W);
    const span = W - 2 * M - GAP * (row.panels.length - 1);
    const sum = row.panels.reduce((s, p) => s + (p.w ?? 1), 0);
    let x = M, cutLeft = 0;
    row.panels.forEach((p, pi) => {
      const w = ((p.w ?? 1) / sum) * span;
      const cut = pi === row.panels.length - 1 ? 0 : (p.cut ?? 0);
      const xs = [x + cutLeft / 2, x + w + cut / 2, x + w - cut / 2, x - cutLeft / 2];
      const pts: [number, number][] = [[xs[0], top(xs[0])], [xs[1], top(xs[1])], [xs[2], bottom(xs[2])], [xs[3], bottom(xs[3])]];
      const x0 = Math.min(...pts.map((q) => q[0])), x1 = Math.max(...pts.map((q) => q[0]));
      const y0 = Math.min(...pts.map((q) => q[1])), y1 = Math.max(...pts.map((q) => q[1]));
      out.push({
        ...p, n: n++,
        box: { x: x0, y: y0, w: x1 - x0, h: y1 - y0 },
        poly: pts.map(([a, b]) => [+(((a - x0) / (x1 - x0)) * 100).toFixed(2), +(((b - y0) / (y1 - y0)) * 100).toFixed(2)]),
      });
      x += w + GAP; cutLeft = cut;
    });
    y += h + GAP; tiltAbove = tilt;
  });
  return out;
}

/** A curved balloon tail from inside the balloon to the speaker, in box units. */
export function tail(i: Extract<Item, { k: 'say' }>, box: { w: number; h: number }) {
  const sx = box.w / 100, sy = box.h / 100;
  const [fx, fy] = (i.from ?? [i.x + i.w / 2, i.y + 6]).map((v, k) => v * (k ? sy : sx));
  const [tx, ty] = [i.to[0] * sx, i.to[1] * sy];
  const L = Math.hypot(tx - fx, ty - fy) || 1, nx = -(ty - fy) / L, ny = (tx - fx) / L, b = 1.25;
  const mx = (fx + tx) / 2 + nx * L * 0.12, my = (fy + ty) / 2 + ny * L * 0.12;
  const f = (v: number) => v.toFixed(2);
  return `M${f(fx + nx * b)} ${f(fy + ny * b)}Q${f(mx + nx * b * 0.6)} ${f(my + ny * b * 0.6)} ${f(tx)} ${f(ty)}Q${f(mx - nx * b * 0.6)} ${f(my - ny * b * 0.6)} ${f(fx - nx * b)} ${f(fy - ny * b)}Z`;
}
