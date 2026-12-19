/*
 * PIYOONE のアイコン（自作の鳥）をなめらかな線で描く。座標は元画像（681×733）のピクセル。
 */
type Pt = [number, number];

// 点を通るなめらかな曲線（Catmull-Rom → ベジェ）
function smooth(pts: Pt[]): string {
  const n = (v: number) => v.toFixed(1);
  let d = `M${pts[0].join(" ")}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b, c, e] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${c[0]} ${c[1]}`;
  }
  return d;
}

const HEAD: Pt[] = [[150, 250], [149, 212], [160, 193], [200, 188], [247, 186], [258, 215], [268, 244], [300, 290]];
const BACK: Pt[] = [[300, 290], [335, 298], [400, 283], [470, 273], [520, 276], [545, 305], [562, 340]];
const TAIL: Pt[] = [[562, 340], [522, 342], [498, 356], [482, 372], [502, 383], [512, 396], [508, 406]];
const BELLY: Pt[] = [[508, 406], [470, 418], [400, 432], [330, 440], [255, 443], [212, 430], [186, 418], [170, 392], [164, 360], [162, 312]];

const join = (d: string) => d.replace(/^M/, "L");
const BODY = `${smooth(HEAD)}${join(smooth(BACK))}${join(smooth(TAIL))}${join(smooth(BELLY))}L128 312L186 270L150 250Z`;
const LEGS = [
  "M290 440L268 540L263 590M268 540L238 580M268 540L290 548L295 586",
  "M487 412L480 540L482 595M480 540L450 590M480 540L520 566",
];
const DETAILS = [
  "M200 186L198 118L208 118L209 136L250 140L252 160L247 186", // とさか
  "M162 312L186 270", // くちばし
  "M328 374L432 378M330 395L433 392", // はね
];

export function PiyoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="100 95 490 520"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={14}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {[BODY, ...LEGS, ...DETAILS].map((d) => (
        <path key={d} d={d} />
      ))}
      <circle cx="205" cy="246" r="18" fill="currentColor" stroke="none" />
    </svg>
  );
}
