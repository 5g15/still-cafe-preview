import { DPR, STAGE_H, STAGE_W, cl, eo, seg } from "./gummyMath";
import { BH, BR, BW, BX, BY, label, pill, swapLabel } from "./gummyShape";
import { PP, type Jelly } from "./gummyJelly";

/** Paper theme tokens: ink body, warm shadow, ultramarine rings, warm paper-white label */
const ACCENT = "43,54,255";
const SHADOW = "40,34,20";
const TOP = "#3B3B42";
const MID = "#232327";
const BOT = "#141416";
const DEEP = "0,0,0";
const INK = "#F8F7F4";
const FONT = '500 22px "Geist", "Plus Jakarta Sans", system-ui, sans-serif';

export interface DrawState {
  J: Jelly;
  cx: number;
  cy: number;
  h: number;
  e: number;
  idleLabel: string;
  doneLabel: string;
}

export function drawGummy(c: CanvasRenderingContext2D, s: DrawState) {
  c.setTransform(DPR, 0, 0, DPR, 0, 0);
  c.clearRect(0, 0, STAGE_W, STAGE_H);

  const { J, e, h, idleLabel, doneLabel } = s;
  const sx = 1 - J.q * 0.55;
  const sy = 1 + J.q;

  // Expanding ultramarine press rings
  if (e >= 0) {
    for (let k = 0; k < 3; k++) {
      const u = e - k * 0.16;
      if (u < 0 || u > 1.4) continue;
      const g = eo(cl(u / 1.4));
      pill(c, BX + J.bx, BY + J.by, BW + g * 240, BH + g * 150, BR + g * 75);
      c.strokeStyle = `rgba(${ACCENT},${0.55 * (1 - g)})`;
      c.lineWidth = 1.5;
      c.stroke();
    }
  }

  // Soft body outline bent by the 200 springs
  const path = new Path2D();
  PP.forEach(([x, y, nx, ny], i) => {
    const X = BX + J.bx + x * sx + nx * J.o[i];
    const Y = BY + J.by + y * sy + ny * J.o[i];
    if (i) path.lineTo(X, Y);
    else path.moveTo(X, Y);
  });
  path.closePath();

  // Long soft warm shadow + tight contact shadow
  c.save();
  c.fillStyle = `rgba(${SHADOW},.34)`;
  c.filter = "blur(22px)";
  c.translate(0, 26 + 6 * h);
  c.fill(path);
  c.restore();

  c.save();
  c.fillStyle = `rgba(${SHADOW},.22)`;
  c.filter = "blur(4px)";
  c.translate(0, 4);
  c.fill(path);
  c.restore();
  c.filter = "none";

  // Ink-black body gradient
  const fg = c.createLinearGradient(0, BY - BH / 2, 0, BY + BH / 2);
  fg.addColorStop(0, TOP);
  fg.addColorStop(0.45, MID);
  fg.addColorStop(1, BOT);
  c.fillStyle = fg;
  c.fill(path);

  // Inner depth: darker core, blurred pale top rim, sliding highlight ellipse, cursor glow
  c.save();
  c.clip(path);

  const bs = c.createLinearGradient(0, BY + J.by - 10, 0, BY + J.by + (BH / 2) * sy);
  bs.addColorStop(0, `rgba(${DEEP},0)`);
  bs.addColorStop(1, `rgba(${DEEP},.4)`);
  c.fillStyle = bs;
  c.fillRect(BX - 300, BY - 120, 600, 260);

  c.filter = "blur(7px)";
  c.strokeStyle = "rgba(248,247,244,.26)";
  c.lineWidth = 14;
  c.save();
  c.translate(0, 7);
  c.stroke(path);
  c.restore();
  c.filter = "none";

  const lx = BX + J.bx - BW * 0.2 + (s.cx - BX) * 0.08 * h;
  const ly = BY + J.by - BH * sy * 0.27;
  c.filter = "blur(5px)";
  c.fillStyle = `rgba(248,247,244,${0.16 + 0.12 * h})`;
  c.beginPath();
  c.ellipse(lx, ly, 70 * sx, 9 * sy, 0, 0, 7);
  c.fill();
  c.filter = "none";

  const sh = c.createRadialGradient(s.cx, s.cy, 0, s.cx, s.cy, 150);
  sh.addColorStop(0, `rgba(248,247,244,${0.1 * h})`);
  sh.addColorStop(1, "rgba(248,247,244,0)");
  c.fillStyle = sh;
  c.fillRect(BX - 300, BY - 150, 600, 300);

  c.restore();

  // Label & animated check swap
  c.save();
  c.translate(BX + J.bx * 0.9, BY + J.by * 0.9);
  c.scale(1 - J.q * 0.3, 1 + J.q * 0.5);
  c.translate(-BX, -BY);
  if (e > 2.8) {
    const u = eo(seg(e, 2.8, 0.5));
    label(c, idleLabel, BX, BY + 14 * (1 - u), FONT, INK, u);
    c.save();
    c.translate(0, -14 * u);
    swapLabel(c, idleLabel, doneLabel, 9, FONT, INK, BY, 0.3, 0.4, 1 - u);
    c.restore();
  } else {
    swapLabel(c, idleLabel, doneLabel, e < 0 ? -1 : e, FONT, INK);
  }
  c.restore();
}
