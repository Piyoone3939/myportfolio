"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { pen, type SketchPath } from "@/lib/sketch";
import { cn } from "@/lib/utils";
import { Ink } from "./Ink";

/*
 * 親要素いっぱいに、手で描いた枠・塗り・影を敷く。
 * 親には `relative isolate` を付ける（この SVG は z-index -1 で文字の後ろに回る）。
 * 大きさはブラウザで測るので、線はマウント後に出る。
 */

type Shape = "rect" | "circle" | "underline" | "vline";

export default function SketchBg({
  shape = "rect",
  fill,
  fillStyle = "solid",
  stroke = "var(--ink)",
  strokeWidth = 1.8,
  roughness = 1.3,
  dash,
  shadow = false,
  front = false,
  inset = 2,
  seed = 1,
  className,
}: {
  shape?: Shape;
  fill?: string;
  fillStyle?: "solid" | "hachure" | "zigzag" | "cross-hatch";
  stroke?: string;
  strokeWidth?: number;
  roughness?: number;
  dash?: number[];
  shadow?: boolean | string; // 右下にずらした手描きの影
  front?: boolean; // 中身より前に描く（写真の上の枠など）
  inset?: number;
  seed?: number;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = Math.round(e.contentRect.width);
      const h = Math.round(e.contentRect.height);
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const paths = useMemo<SketchPath[]>(() => {
    if (!size || size.w < 2 || size.h < 2) return [];
    const { w, h } = size;
    const p = pen(seed, {
      stroke,
      strokeWidth,
      roughness,
    });
    const i = inset;
    const out: SketchPath[] = [];
    const opts = fill ? { fill, fillStyle, hachureGap: 4, fillWeight: 1.6 } : {};
    const noStroke = stroke === "none" ? { stroke: "none" } : {};

    switch (shape) {
      case "circle": {
        if (shadow) out.push(...p.ellipse(w / 2 + 3, h / 2 + 4, w - i * 2, h - i * 2, { fill: shadowColor(shadow), fillStyle: "hachure", hachureGap: 3, stroke: "none" }));
        out.push(...p.ellipse(w / 2, h / 2, w - i * 2, h - i * 2, { ...opts, ...noStroke }));
        break;
      }
      case "underline":
        out.push(...p.line(i, h - i, w - i, h - i + (seed % 3) - 1));
        break;
      case "vline":
        out.push(...p.line(w / 2, i, w / 2 + (seed % 3) - 1, h - i));
        break;
      default: {
        if (shadow) {
          // 影は右と下にはみ出す細い帯だけを斜線で塗る（裏に隠れる部分まで塗ると線が何百本にもなって重い）
          const W = w - i * 2;
          const H = h - i * 2;
          if (W + H > 600) {
            // 大きいカードは太いマーカーで2本引く（斜線だと長さに比例して線が増える）
            const mk = { stroke: shadowColor(shadow), strokeWidth: 5, roughness: 0.9, disableMultiStroke: true };
            out.push(...p.line(i + W + 2, i + 8, i + W + 2, i + H + 2, mk));
            out.push(...p.line(i + 8, i + H + 2, i + W + 2, i + H + 2, mk));
          } else {
            const sh = { fill: shadowColor(shadow), fillStyle: "hachure" as const, hachureGap: 3.2, fillWeight: 1.4, stroke: "none" };
            out.push(...p.poly([[i + W - 3, i + 5], [i + W + 4, i + 5], [i + W + 4, i + H + 5], [i + W - 3, i + H + 5]], sh));
            out.push(...p.poly([[i + 4, i + H - 3], [i + W, i + H - 3], [i + W, i + H + 5], [i + 4, i + H + 5]], sh));
          }
        }
        out.push(...p.rect(i, i, w - i * 2, h - i * 2, { ...opts, ...noStroke }));
      }
    }
    return out;
  }, [size, shape, fill, fillStyle, stroke, strokeWidth, roughness, shadow, inset, seed]);

  return (
    <svg
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 h-full w-full overflow-visible", front ? "z-10" : "-z-10", className)}
    >
      <Ink paths={paths} dash={dash} />
    </svg>
  );
}

function shadowColor(shadow: boolean | string) {
  return typeof shadow === "string" ? shadow : "var(--ink)";
}
