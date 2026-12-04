// rough.js で手書き風の線を作るための小さなヘルパー。
// seed を固定するので、サーバーとブラウザで同じ線になる（hydration がずれない）。
import rough from "roughjs";
import type { Options } from "roughjs/bin/core";

export type SketchPath = { d: string; stroke: string; strokeWidth: number; fill?: string };
export type SketchOptions = Options;

const gen = rough.generator();

const base: Options = {
  stroke: "var(--ink)",
  strokeWidth: 1.8,
  roughness: 1.4,
  bowing: 1.2,
  fillStyle: "hachure",
  hachureGap: 5,
  fillWeight: 1.6,
  disableMultiStrokeFill: true,
};

type Drawable = ReturnType<typeof gen.rectangle>;

function paths(d: Drawable): SketchPath[] {
  return gen.toPaths(d).map((p) => ({
    // Node とブラウザで三角関数の末尾の桁がずれることがあるので、丸めて hydration を揃える
    d: p.d.replace(/-?\d+\.\d+(e-?\d+)?/g, (n) => {
      const r = Math.round(Number(n) * 100) / 100;
      return String(r === 0 ? 0 : r);
    }),
    stroke: p.stroke,
    strokeWidth: p.strokeWidth,
    fill: p.fill && p.fill !== "none" ? p.fill : undefined,
  }));
}

// seed ごとにペンを作る。図形ごとに seed をずらして、同じ形でも線の揺れを変える
export function pen(seed: number, defaults: Options = {}) {
  let n = 0;
  const o = (opts: Options = {}): Options => ({ ...base, ...defaults, ...opts, seed: seed * 97 + ++n });
  return {
    rect: (x: number, y: number, w: number, h: number, opts?: Options) => paths(gen.rectangle(x, y, w, h, o(opts))),
    circle: (cx: number, cy: number, d: number, opts?: Options) => paths(gen.circle(cx, cy, d, o(opts))),
    ellipse: (cx: number, cy: number, w: number, h: number, opts?: Options) => paths(gen.ellipse(cx, cy, w, h, o(opts))),
    line: (x1: number, y1: number, x2: number, y2: number, opts?: Options) => paths(gen.line(x1, y1, x2, y2, o(opts))),
    poly: (pts: [number, number][], opts?: Options) => paths(gen.polygon(pts, o(opts))),
    lines: (pts: [number, number][], opts?: Options) => paths(gen.linearPath(pts, o(opts))),
    curve: (pts: [number, number][], opts?: Options) => paths(gen.curve(pts, o(opts))),
    path: (d: string, opts?: Options) => paths(gen.path(d, o(opts))),
    arc: (x: number, y: number, w: number, h: number, start: number, stop: number, closed = false, opts?: Options) =>
      paths(gen.arc(x, y, w, h, start, stop, closed, o(opts))),
  };
}
