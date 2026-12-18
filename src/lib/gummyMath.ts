export const STAGE_W = 640;
export const STAGE_H = 260;
export const DPR = 2;

export const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const seg = (t: number, a: number, d: number) => cl((t - a) / d);
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const eo = (x: number) => 1 - Math.pow(1 - x, 3);
