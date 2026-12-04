import type { SVGProps } from "react";
import { pen, type SketchPath } from "@/lib/sketch";
import { Boil, Ink, memo } from "./Ink";

/*
 * PIYOONE のアイコン（Downloads/piyoone_icon.jpg の線を写したもの）。
 * 座標は元画像（681×733）のピクセル。viewBox で鳥のまわりだけを切り出す。
 * 歩く・寝る・よろこぶは、コマを切り替えて動かす（4コマで1周）。
 */

type Pt = [number, number];
export type PiyoMood = "walk" | "idle" | "sleep" | "happy";

export const PIYO_VIEWBOX = "100 95 490 520";

// 体（脚と目以外）
const BODY: { pts: Pt[]; smooth?: boolean }[] = [
  // とさか（四角い帽子のような形）
  { pts: [[200, 186], [198, 118], [208, 118], [209, 136], [250, 140], [252, 160], [247, 186]] },
  // 頭のてっぺんから後ろ頭
  { pts: [[150, 250], [149, 212], [160, 193], [200, 188], [247, 186], [258, 215], [268, 244]], smooth: true },
  // くちばしから胸
  { pts: [[186, 270], [128, 312], [162, 312]] },
  { pts: [[162, 312], [164, 360], [170, 392], [186, 418], [212, 430], [242, 432]], smooth: true },
  // 背中からしっぽ、おなか
  {
    pts: [[300, 290], [335, 298], [400, 283], [470, 273], [520, 276], [545, 305], [562, 340]],
    smooth: true,
  },
  { pts: [[562, 340], [522, 342], [498, 356], [482, 372], [502, 383], [512, 396], [508, 406]], smooth: true },
  { pts: [[508, 406], [470, 418], [400, 432], [330, 440], [255, 443]], smooth: true },
  // はね
  { pts: [[328, 374], [432, 378]] },
  { pts: [[330, 395], [433, 392]] },
  { pts: [[398, 388], [428, 382], [404, 396]], smooth: true },
];

const EYE: Pt = [205, 252];

// 背景に埋もれないよう体の中を塗るときの外形
const SILHOUETTE: Pt[] = [
  [150, 250], [149, 212], [160, 193], [247, 186], [268, 244], [300, 290], [400, 283], [520, 276],
  [562, 340], [482, 372], [508, 406], [400, 432], [255, 443], [212, 430], [170, 392], [162, 312],
  [128, 312], [186, 270],
];

// 脚（腰の位置と、腰から先の線）
const LEGS: { hip: Pt; lines: Pt[][] }[] = [
  {
    hip: [290, 478],
    lines: [
      [[290, 478], [268, 540], [263, 590]],
      [[268, 540], [238, 580]],
      [[268, 540], [290, 548], [295, 586]],
    ],
  },
  {
    hip: [487, 470],
    lines: [
      [[487, 470], [480, 540], [482, 595]],
      [[480, 540], [450, 590]],
      [[480, 540], [520, 566]],
    ],
  },
];

function rotate(pts: Pt[], [cx, cy]: Pt, deg: number): Pt[] {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
}
const shift = (pts: Pt[], dx: number, dy: number): Pt[] => pts.map(([x, y]) => [x + dx, y + dy]);

type Pose = "stand" | "stepA" | "stepB" | "sit";

function piyoFrame(seed: number, pose: Pose, eye: "open" | "closed" | "smile", sw: number, fill?: string): SketchPath[] {
  const p = pen(seed, { strokeWidth: sw, roughness: 0.7, bowing: 0.6, disableMultiStroke: true });
  // 歩いているときは体を少し上下させ、座るときは下げる
  const dy = pose === "sit" ? 62 : pose === "stand" ? 0 : -6;
  const out: SketchPath[] = [];
  if (fill) out.push(...p.poly(shift(SILHOUETTE, 0, dy), { fill, fillStyle: "solid", stroke: "none", roughness: 0.4 }));

  for (const s of BODY) {
    const pts = shift(s.pts, 0, dy);
    out.push(...(s.smooth ? p.curve(pts) : p.lines(pts)));
  }

  const [ex, ey] = [EYE[0], EYE[1] + dy];
  if (eye === "open") out.push(...p.circle(ex, ey, sw * 1.7, { fill: "var(--ink)", fillStyle: "solid", stroke: "none" }));
  else if (eye === "closed") out.push(...p.curve([[ex - 14, ey - 2], [ex, ey + 5], [ex + 14, ey - 2]]));
  else out.push(...p.curve([[ex - 13, ey + 5], [ex, ey - 8], [ex + 13, ey + 5]]));

  if (pose === "sit") {
    // 脚をたたんで、足先だけ見せる
    out.push(...p.lines([[285, 512], [262, 520]]), ...p.lines([[285, 512], [300, 522]]));
    out.push(...p.lines([[470, 505], [450, 515]]), ...p.lines([[470, 505], [488, 516]]));
  } else {
    LEGS.forEach((leg, i) => {
      // 左向きの鳥なので、角度がプラスだと足先が前（左）に出る
      const deg = pose === "stepA" ? (i === 0 ? 14 : -10) : pose === "stepB" ? (i === 0 ? -10 : 14) : 0;
      for (const l of leg.lines) out.push(...p.lines(rotate(shift(l, 0, dy), [leg.hip[0], leg.hip[1] + dy], deg)));
    });
  }
  return out;
}

export function piyoFrames(mood: PiyoMood, sw = 9, seed = 1, fill?: string): SketchPath[][] {
  return memo(`piyo-${mood}-${sw}-${seed}-${fill}`, () => {
    const s = (i: number) => seed * 31 + i * 7;
    switch (mood) {
      case "walk":
        return (["stepA", "stand", "stepB", "stand"] as Pose[]).map((pose, i) => piyoFrame(s(i), pose, "open", sw, fill));
      case "sleep":
        return [0, 1, 2, 3].map((i) => piyoFrame(s(i), "sit", "closed", sw, fill));
      case "happy":
        return [0, 1, 2, 3].map((i) => piyoFrame(s(i), "stand", "smile", sw, fill));
      default:
        return [0, 1, 2, 3].map((i) => piyoFrame(s(i), "stand", "open", sw, fill));
    }
  });
}

// 単体のアイコン。sw は線の太さ（元画像の座標での値）。小さく出すときは太くする
export function Piyo({
  mood = "idle",
  sw = 9,
  seed = 1,
  still = false,
  ...svg
}: { mood?: PiyoMood; sw?: number; seed?: number; still?: boolean } & SVGProps<SVGSVGElement>) {
  const frames = piyoFrames(mood, sw, seed);
  return (
    <svg viewBox={PIYO_VIEWBOX} aria-hidden {...svg}>
      {still ? <Ink paths={frames[0]} /> : <Boil frames={frames} />}
    </svg>
  );
}
