import { cl } from "./gummyMath";
import { BR, BW, BX, BY } from "./gummyShape";

/** 200 points round the pill's outline: position (x, y) from the centre and outward normal (nx, ny). */
export const NP = 200;
export const PP: [number, number, number, number][] = [];

for (let i = 0; i < NP; i++) {
  const u = i / NP;
  const L = 2 * (BW - 2 * BR) + 2 * Math.PI * BR;
  let d = u * L;
  let x: number;
  let y: number;
  let nx: number;
  let ny: number;
  const a = BW / 2 - BR;

  if (d < 2 * a) {
    x = -a + d;
    y = -BR;
    nx = 0;
    ny = -1;
  } else if ((d -= 2 * a) < Math.PI * BR) {
    const t = d / BR - Math.PI / 2;
    x = a + Math.cos(t) * BR;
    y = Math.sin(t) * BR;
    nx = Math.cos(t);
    ny = Math.sin(t);
  } else if ((d -= Math.PI * BR) < 2 * a) {
    x = a - d;
    y = BR;
    nx = 0;
    ny = 1;
  } else {
    d -= 2 * a;
    const t = Math.PI / 2 + d / BR;
    x = -a + Math.cos(t) * BR;
    y = Math.sin(t) * BR;
    nx = Math.cos(t);
    ny = Math.sin(t);
  }
  PP.push([x, y, nx, ny]);
}

export interface Jelly {
  o: Float32Array;
  v: Float32Array;
  bx: number;
  by: number;
  bvx: number;
  bvy: number;
  q: number;
  qv: number;
}

export function jNew(): Jelly {
  return {
    o: new Float32Array(NP),
    v: new Float32Array(NP),
    bx: 0,
    by: 0,
    bvx: 0,
    bvy: 0,
    q: 0,
    qv: 0,
  };
}

export interface JellyInput {
  cx: number;
  cy: number;
  h: number;
}

/** One step of dt: the body leans toward the cursor with lag and overshoot; the edge bulges under it and waves along */
export function jStep(J: Jelly, dt: number, inp: JellyInput) {
  const h = inp.h;
  const tx = h * cl((inp.cx - BX) * 0.1, -26, 26);
  const ty = h * cl((inp.cy - BY) * 0.14, -14, 14);
  J.bvx += (150 * (tx - J.bx) - 10 * J.bvx) * dt;
  J.bvy += (150 * (ty - J.by) - 10 * J.bvy) * dt;
  J.bx += J.bvx * dt;
  J.by += J.bvy * dt;

  J.qv += (-160 * J.q - 5.5 * J.qv) * dt;
  J.q += J.qv * dt;

  const o = J.o;
  const v = J.v;
  for (let i = 0; i < NP; i++) {
    const [x, y] = PP[i];
    const X = BX + J.bx + x;
    const Y = BY + J.by + y;
    const d2 = (X - inp.cx) ** 2 + (Y - inp.cy) ** 2;
    const tg = h * 16 * Math.exp(-d2 / (2 * 95 * 95));
    const lap = o[(i + 1) % NP] + o[(i + NP - 1) % NP] - 2 * o[i];
    v[i] += (220 * (tg - o[i]) - 7 * v[i] + 900 * lap) * dt;
  }
  for (let i = 0; i < NP; i++) {
    o[i] += v[i] * dt;
  }
}

/** A press at (px, py): the body squashes and the edge caves in round the press, with a wave along it */
export function jPress(J: Jelly, px: number, py: number) {
  J.qv -= 3.4;
  for (let i = 0; i < NP; i++) {
    const [x, y] = PP[i];
    const d = Math.hypot(BX + x - px, BY + y - py);
    J.v[i] += -160 * Math.exp((-d * d) / (2 * 120 * 120)) + 40 * Math.sin(i * 0.25);
  }
}
