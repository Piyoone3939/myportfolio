import { pen, type SketchPath } from "@/lib/sketch";
import { cn } from "@/lib/utils";
import { Ink, memo } from "./Ink";

/* ------------------------------------------------------------------ */
/* 見出し用の小さな落書き。viewBox 0 0 64 64                             */
/* ------------------------------------------------------------------ */

export type DoodleName = "bulb" | "flag" | "pencil" | "note" | "plane" | "star" | "tools";

const doodles: Record<DoodleName, (seed: number) => SketchPath[]> = {
  bulb: (s) => {
    const p = pen(s);
    return [
      ...p.circle(32, 26, 30, { fill: "var(--chick)", hachureGap: 4 }),
      ...p.rect(25, 40, 14, 10),
      ...p.line(25, 45, 39, 45, { strokeWidth: 1.2 }),
      ...p.line(32, 4, 32, -2),
      ...p.line(10, 12, 6, 8),
      ...p.line(54, 12, 58, 8),
      ...p.line(4, 28, -1, 28),
      ...p.line(60, 28, 65, 28),
      ...p.curve([[27, 30], [30, 22], [34, 30], [37, 22]], { strokeWidth: 1.4 }),
    ];
  },
  flag: (s) => {
    const p = pen(s);
    return [
      ...p.line(16, 58, 16, 6, { strokeWidth: 2.4 }),
      ...p.poly([[16, 8], [52, 14], [16, 30]], { fill: "var(--red)", hachureGap: 4 }),
      ...p.curve([[4, 60], [20, 56], [40, 62], [60, 56]], { strokeWidth: 1.4 }),
    ];
  },
  pencil: (s) => {
    const p = pen(s);
    return [
      ...p.poly([[12, 46], [44, 14], [52, 22], [20, 54]], { fill: "var(--chick)", hachureGap: 4 }),
      ...p.poly([[12, 46], [20, 54], [6, 60]], { fill: "#e9c9a0", fillStyle: "solid" }),
      ...p.poly([[44, 14], [49, 9], [57, 17], [52, 22]], { fill: "var(--pink)", fillStyle: "solid" }),
    ];
  },
  note: (s) => {
    const p = pen(s);
    return [
      ...p.rect(12, 8, 40, 50, { fill: "var(--paper-card)", fillStyle: "solid" }),
      ...p.line(20, 22, 44, 22, { strokeWidth: 1.2 }),
      ...p.line(20, 32, 44, 32, { strokeWidth: 1.2 }),
      ...p.line(20, 42, 36, 42, { strokeWidth: 1.2 }),
      ...p.line(12, 8, 12, 58, { stroke: "var(--red)", strokeWidth: 1.4 }),
    ];
  },
  tools: (s) => {
    const p = pen(s);
    return [
      ...p.rect(6, 28, 52, 28, { fill: "var(--red)", hachureGap: 5 }),
      ...p.lines([[22, 28], [22, 18], [42, 18], [42, 28]], { strokeWidth: 2.2 }),
      ...p.line(6, 38, 58, 38, { strokeWidth: 1.4 }),
      ...p.rect(28, 34, 8, 8, { fill: "var(--paper-card)", fillStyle: "solid" }),
    ];
  },
  plane: (s) => {
    const p = pen(s);
    return [
      ...p.poly([[4, 30], [60, 8], [36, 56], [28, 36]], { fill: "var(--paper-card)", fillStyle: "solid" }),
      ...p.line(28, 36, 60, 8, { strokeWidth: 1.4 }),
      ...p.poly([[28, 36], [30, 50], [36, 42]], { fill: "var(--blue)", fillStyle: "solid" }),
    ];
  },
  star: (s) => {
    const p = pen(s);
    const pts: [number, number][] = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 === 0 ? 28 : 12;
      pts.push([32 + Math.cos(a) * r, 34 + Math.sin(a) * r]);
    }
    return p.poly(pts, { fill: "var(--chick)", hachureGap: 3.5 });
  },
};

export function Doodle({ name, className, seed = 3 }: { name: DoodleName; className?: string; seed?: number }) {
  const paths = memo(`doodle-${name}-${seed}`, () => doodles[name](seed));
  return (
    <svg viewBox="-4 -4 72 72" className={cn("overflow-visible", className)} aria-hidden>
      <Ink paths={paths} draw />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 線の飾り（横に伸ばして使う）                                          */
/* ------------------------------------------------------------------ */

// マーカーで引いたような下線
export function Scribble({ className, seed = 5, color = "var(--accent)" }: { className?: string; seed?: number; color?: string }) {
  const paths = memo(`scribble-${seed}-${color}`, () =>
    pen(seed).curve(
      [[2, 8], [60, 4], [120, 9], [180, 5], [238, 8]],
      { stroke: color, strokeWidth: 3, roughness: 1.6 },
    ),
  );
  return (
    <svg viewBox="0 0 240 14" preserveAspectRatio="none" className={cn("overflow-visible", className)} aria-hidden>
      <Ink paths={paths} draw />
    </svg>
  );
}

// くるっと曲がった矢印（右下向き）
export function CurlyArrow({ className, seed = 9 }: { className?: string; seed?: number }) {
  const paths = memo(`arrow-${seed}`, () => {
    const p = pen(seed, { strokeWidth: 1.8 });
    return [
      ...p.curve([[4, 6], [30, 2], [44, 20], [30, 30], [22, 22], [36, 14], [56, 30], [60, 50]]),
      ...p.lines([[50, 42], [60, 52], [66, 40]]),
    ];
  });
  return (
    <svg viewBox="0 0 72 60" className={cn("overflow-visible", className)} aria-hidden>
      <Ink paths={paths} draw />
    </svg>
  );
}
