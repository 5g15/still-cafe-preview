import { useEffect, useRef, useState } from "react";
import { drawGummy } from "../lib/gummyDraw";
import { jNew, jPress, jStep } from "../lib/gummyJelly";
import { DPR, STAGE_H, STAGE_W, cl } from "../lib/gummyMath";
import { BH, BW, BX, BY, sdPill } from "../lib/gummyShape";

const RUN = 3.6;

interface GummyOrderButtonProps {
  href: string;
  idleLabel?: string;
  doneLabel?: string;
}

export function GummyOrderButton({
  href,
  idleLabel = "Order on WhatsApp",
  doneLabel = "Opening WhatsApp",
}: GummyOrderButtonProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pressRef = useRef<(() => void) | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const now = () => performance.now() / 1000;
    const J = jNew();
    const state = { cx: BX, cy: -200, h: 0, pressT: -9 };
    let raf = 0;
    let last = now();
    let doneTimer = 0;

    const triggerPress = (x: number, y: number) => {
      const n = now();
      if (n - state.pressT <= RUN) return;
      state.pressT = n;
      jPress(J, x, y);
      setDone(true);
      window.clearTimeout(doneTimer);
      doneTimer = window.setTimeout(() => setDone(false), RUN * 1000);
      window.open(href, "_blank", "noopener,noreferrer");
    };

    const loop = () => {
      const n = now();
      const dt = Math.min(0.05, n - last);
      last = n;

      const target = cl(1 - sdPill(state.cx, state.cy) / 50);
      state.h += (target - state.h) * (1 - Math.exp(-dt * 9));

      const e = n - state.pressT < RUN ? n - state.pressT : -1;
      let steps = Math.round(dt * 240);
      while (steps-- > 0) {
        jStep(J, 1 / 240, { cx: state.cx, cy: state.cy, h: state.h });
      }

      drawGummy(ctx, {
        J,
        cx: state.cx,
        cy: state.cy,
        h: state.h,
        e,
        idleLabel,
        doneLabel,
      });

      raf = window.requestAnimationFrame(loop);
    };

    const start = () => {
      last = now();
      raf = window.requestAnimationFrame(loop);
    };

    if ("fonts" in document) {
      document.fonts.load('500 22px "Geist"').finally(start);
    } else {
      start();
    }

    const toStage = (ev: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return [
        ((ev.clientX - r.left) / r.width) * STAGE_W,
        ((ev.clientY - r.top) / r.height) * STAGE_H,
      ] as const;
    };

    const onMove = (ev: PointerEvent) => {
      const [x, y] = toStage(ev);
      state.cx = x;
      state.cy = y;
      canvas.style.cursor = sdPill(x, y) < 0 ? "pointer" : "default";
    };

    const onLeave = () => {
      state.cy = -200;
      canvas.style.cursor = "default";
    };

    const onDown = (ev: PointerEvent) => {
      const [x, y] = toStage(ev);
      state.cx = x;
      state.cy = y;
      if (sdPill(x, y) < 0) {
        triggerPress(x, y);
      }
    };

    pressRef.current = () => triggerPress(BX + 20, BY + 4);

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(doneTimer);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
    };
  }, [href, idleLabel, doneLabel]);

  return (
    <div className="gummy-wrap">
      <canvas
        ref={canvasRef}
        className="gummy-cv"
        width={STAGE_W * DPR}
        height={STAGE_H * DPR}
        aria-hidden="true"
      />
      <button
        type="button"
        className="gummy-btn"
        style={{
          left: `${((BX - BW / 2) / STAGE_W) * 100}%`,
          top: `${((BY - BH / 2) / STAGE_H) * 100}%`,
          width: `${(BW / STAGE_W) * 100}%`,
          height: `${(BH / STAGE_H) * 100}%`,
        }}
        onClick={(ev) => {
          if (ev.detail === 0) pressRef.current?.();
        }}
      >
        {done ? doneLabel : idleLabel}
      </button>
      <span className="gummy-sr" aria-live="polite">
        {done ? doneLabel : ""}
      </span>
    </div>
  );
}
