import { useEffect, useState } from "react";

interface LoaderProps {
  videoReady: boolean;
}

const RADIUS = 48;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const MAX_WAIT_MS = 1800;

export function Loader({ videoReady }: LoaderProps) {
  const [fontsReady, setFontsReady] = useState(() => !("fonts" in document));
  const [timedOut, setTimedOut] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let active = true;

    if ("fonts" in document) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    }

    const fallbackTimer = window.setTimeout(() => {
      if (active) setTimedOut(true);
    }, MAX_WAIT_MS);

    return () => {
      active = false;
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const assetsReady = (videoReady && fontsReady) || timedOut;

  useEffect(() => {
    const target = assetsReady ? 100 : videoReady || fontsReady ? 72 : 42;
    let frameId = 0;

    const tick = () => {
      setProgress((prev) => {
        if (prev >= target) return prev;
        const step = assetsReady
          ? Math.max(3, (target - prev) * 0.24)
          : Math.max(1, (target - prev) * 0.08);
        return Math.min(target, prev + step);
      });
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [assetsReady, videoReady, fontsReady]);

  useEffect(() => {
    if (progress < 99.5) return;
    const hideTimer = window.setTimeout(() => setDone(true), 220);
    return () => window.clearTimeout(hideTimer);
  }, [progress]);

  const rounded = Math.round(progress);
  const dashOffset = CIRCUMFERENCE * (1 - progress / 100);

  return (
    <div
      className={`loader${done ? " loader--done" : ""}`}
      aria-hidden={done}
      role="status"
      aria-live="polite"
    >
      <div className="loader__inner">
        <span className="wordmark" aria-hidden="true">
          st·ll
        </span>
        <div className="loader__ring-wrap">
          <svg className="loader__svg" viewBox="0 0 104 104" aria-hidden="true">
            <circle className="loader__track" cx="52" cy="52" r={RADIUS} />
            <circle
              className="loader__arc"
              cx="52"
              cy="52"
              r={RADIUS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <span className="loader__pct">{rounded}%</span>
        </div>
        <p className="loader__label">Preparing your pour</p>
      </div>
    </div>
  );
}
