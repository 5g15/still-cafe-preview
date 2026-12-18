import { STAGE_H, STAGE_W, eo, lerp, seg } from "./gummyMath";

/** 360 x 96 pill (radius 48) centred on the 640 x 260 stage */
export const BX = STAGE_W / 2;
export const BY = STAGE_H / 2 - 8;
export const BW = 360;
export const BH = 96;
export const BR = 48;

export function pill(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  c.beginPath();
  c.roundRect(x - w / 2, y - h / 2, w, h, r);
}

/** Signed distance from (px, py) to the pill's edge: negative inside */
export function sdPill(px: number, py: number) {
  const qx = Math.abs(px - BX) - (BW / 2 - BR);
  const qy = Math.abs(py - BY) - (BH / 2 - BR);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - BR;
}

export function label(
  c: CanvasRenderingContext2D,
  txt: string,
  x: number,
  y: number,
  font: string,
  col: string,
  a = 1
) {
  c.globalAlpha = a;
  c.font = font;
  c.fillStyle = col;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(txt, x, y);
  c.globalAlpha = 1;
}

/** Check mark drawn to progress p */
export function check(
  c: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  col: string,
  lw: number,
  p = 1
) {
  c.strokeStyle = col;
  c.lineWidth = lw;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.beginPath();
  const P: [number, number][] = [
    [x - s * 0.5, y],
    [x - s * 0.15, y + s * 0.36],
    [x + s * 0.55, y - s * 0.4],
  ];
  const L1 = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]);
  const L2 = Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1]);
  const Lt = (L1 + L2) * p;
  c.moveTo(...P[0]);
  if (Lt <= L1) {
    c.lineTo(lerp(P[0][0], P[1][0], Lt / L1), lerp(P[0][1], P[1][1], Lt / L1));
  } else {
    c.lineTo(...P[1]);
    const u = (Lt - L1) / L2;
    c.lineTo(lerp(P[1][0], P[2][0], u), lerp(P[1][1], P[2][1], u));
  }
  c.stroke();
}

/** Label a slides up and out while a check and label b slide in, e seconds after the press */
export function swapLabel(
  c: CanvasRenderingContext2D,
  a: string,
  b: string,
  e: number,
  font: string,
  col: string,
  y = BY,
  t0 = 0.3,
  d = 0.4,
  am = 1
) {
  const u = eo(seg(e, t0, d));
  if (u < 1 && am > 0.001) {
    label(c, a, BX, y - 14 * u, font, col, (1 - u) * am);
  }
  if (u > 0 && am > 0.001) {
    c.save();
    c.font = font;
    const tw = c.measureText(b).width;
    const w = tw + 30;
    const x0 = BX - w / 2;
    c.restore();

    c.save();
    c.translate(0, 14 * (1 - u));
    c.globalAlpha = u * am;
    check(c, x0 + 10, y, 18, col, 2.6, eo(seg(e, t0 + 0.15, 0.4)));
    c.globalAlpha = 1;
    c.font = font;
    c.fillStyle = col;
    c.textAlign = "left";
    c.textBaseline = "middle";
    c.globalAlpha = u * am;
    c.fillText(b, x0 + 30, y);
    c.globalAlpha = 1;
    c.restore();
  }
}
