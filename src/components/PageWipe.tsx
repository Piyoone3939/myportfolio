"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const EASE = "cubic-bezier(0.7, 0, 0.2, 1)";
const COVER = 550; // 押したところから画面いっぱいに広がる
const GATHER = 420; // 文字が真ん中へ寄る
const REVEAL = 600; // ライムが真ん中に集まって消え、次のページが見える

// サイトの中のページ移動はすべて：押したリンクからライムが広がる → 真ん中に集まる → 次のページ。
// ブラウザの戻る・進むでも、ライムで覆ってから真ん中に集めて見せる。
// アニメーションの終わりの合図は、タブが裏にあると届かないので、時間で区切る。
export default function PageWipe() {
  const router = useRouter();
  const pathname = usePathname();
  const coverRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);
  const timer = useRef(0);
  const readyAt = useRef(0); // 覆い終わって、集め始めてよい時刻

  // 移った先で、ライムを真ん中に集めて消す
  useEffect(() => {
    const cover = coverRef.current;
    const label = labelRef.current;
    if (!busy.current || !cover || !label) return;
    busy.current = false;
    clearTimeout(timer.current);

    setTimeout(
      () => {
        const shrink = { duration: REVEAL, easing: EASE, fill: "forwards" as const };
        cover.animate([{ clipPath: "inset(0)" }, { clipPath: "inset(50% 50% 50% 50%)" }], shrink);
        const moved = label.getAnimations().at(-1);
        const from = moved ? getComputedStyle(label).transform : "none";
        label.animate([{ transform: from, opacity: 1 }, { transform: `${from === "none" ? "" : from} scale(0)`, opacity: 0 }], shrink);
        setTimeout(() => {
          cover.style.display = "none";
          cover.getAnimations().forEach((a) => a.cancel());
          label.getAnimations().forEach((a) => a.cancel());
          label.textContent = "";
        }, REVEAL);
      },
      Math.max(30, readyAt.current - performance.now()),
    );
  }, [pathname]);

  useEffect(() => {
    const cover = coverRef.current!;
    const label = labelRef.current!;
    const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    const waitForPage = () => {
      busy.current = true;
      // 移動できなかったときに覆ったままにしない
      timer.current = window.setTimeout(() => {
        busy.current = false;
        cover.style.display = "none";
      }, 15000);
    };
    const reset = () => {
      cover.getAnimations().forEach((a) => a.cancel());
      label.getAnimations().forEach((a) => a.cancel());
      label.textContent = "";
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced()) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || busy.current) return;

      e.preventDefault();
      reset();
      busy.current = true;
      const r = a.getBoundingClientRect();
      const { clientWidth: w, clientHeight: h } = document.documentElement;

      // トップのメニューは、文字ごと同じ場所に置いて、帯がそのまま広がるように見せ、そのあと真ん中へ寄せる
      if (a.hasAttribute("data-wipe-label")) {
        const css = getComputedStyle(a);
        label.textContent = a.textContent;
        Object.assign(label.style, {
          left: `${r.left}px`,
          top: `${r.top}px`,
          padding: css.padding,
          fontFamily: css.fontFamily,
          fontSize: css.fontSize,
          lineHeight: css.lineHeight,
          letterSpacing: css.letterSpacing,
        });
      }
      cover.style.display = "block";
      const start = `inset(${Math.max(r.top, 0)}px ${Math.max(w - r.right, 0)}px ${Math.max(h - r.bottom, 0)}px ${Math.max(r.left, 0)}px)`;
      cover.animate([{ clipPath: start }, { clipPath: "inset(0)" }], { duration: COVER, easing: EASE, fill: "forwards" });

      let wait = COVER;
      if (label.textContent) {
        const lr = label.getBoundingClientRect();
        const dx = w / 2 - (lr.left + lr.width / 2);
        const dy = h / 2 - (lr.top + lr.height / 2);
        label.animate([{ transform: "none" }, { transform: `translate(${dx}px, ${dy}px)` }], {
          duration: GATHER,
          delay: COVER,
          easing: EASE,
          fill: "forwards",
        });
        wait += GATHER;
      }
      readyAt.current = performance.now() + wait;
      setTimeout(() => {
        waitForPage();
        router.push(url.pathname + url.search + url.hash);
      }, COVER);
    };

    // 戻る・進む：移動は止められないので、まず一瞬で覆う
    const onPop = () => {
      if (reduced()) return;
      reset();
      cover.style.display = "block";
      readyAt.current = performance.now() + 150;
      waitForPage();
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, [router]);

  return (
    <div ref={coverRef} aria-hidden className="fixed inset-0 z-50 bg-lime text-charcoal" style={{ display: "none" }}>
      <span ref={labelRef} className="absolute whitespace-nowrap" />
    </div>
  );
}
