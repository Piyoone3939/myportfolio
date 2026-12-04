import type { SketchPath } from "@/lib/sketch";
import { cn } from "@/lib/utils";

// rough.js の線を <path> にする
export function Ink({ paths, draw = false, dash }: { paths: SketchPath[]; draw?: boolean; dash?: number[] }) {
  return (
    <>
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          stroke={p.fill ? "none" : p.stroke}
          strokeWidth={p.strokeWidth}
          fill={p.fill ?? "none"}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={draw && !p.fill ? 1 : undefined}
          strokeDasharray={dash && !p.fill ? dash.join(" ") : undefined}
          className={draw ? (p.fill ? "ink-fade" : "ink-draw") : undefined}
        />
      ))}
    </>
  );
}

// 同じ絵を seed 違いで数枚描いて切り替え、手描きアニメの「線のふるえ」を出す
export function Boil({ frames, className }: { frames: SketchPath[][]; className?: string }) {
  return (
    <g className={cn("boil", className)}>
      {frames.map((f, i) => (
        <g key={i} style={{ animationDelay: `${-i * 0.2}s` }}>
          <Ink paths={f} />
        </g>
      ))}
    </g>
  );
}

// 生成した線をキャッシュする（再描画のたびに作り直さない）
const cache = new Map<string, unknown>();
export function memo<T>(key: string, make: () => T): T {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key) as T;
}
