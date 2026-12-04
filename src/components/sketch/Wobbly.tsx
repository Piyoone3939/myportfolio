import { cn } from "@/lib/utils";

// 1文字ずつ少し傾けて上下にずらし、手で書いた文字の不ぞろいさを出す。
// ずれは文字の位置と seed から決めるので、サーバーとブラウザで同じになる。
export default function Wobbly({ text, seed = 1, amount = 1, className }: { text: string; seed?: number; amount?: number; className?: string }) {
  return (
    <span className={cn("inline-block", className)} aria-label={text}>
      {Array.from(text).map((ch, i) => {
        const r = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
        const f = r - Math.floor(r); // 0〜1
        const g = (Math.sin((i + 1) * 4.1 + seed) + 1) / 2;
        const rot = ((f - 0.5) * 7 * amount).toFixed(1);
        const dy = ((g - 0.5) * 0.08 * amount).toFixed(3);
        return (
          <span
            key={i}
            aria-hidden
            className="inline-block whitespace-pre"
            style={{ transform: `translateY(${dy}em) rotate(${rot}deg)` }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
}
