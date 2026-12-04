"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Github, Twitter, ArrowRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import SketchBg from "@/components/sketch/SketchBg";
import Btn from "@/components/sketch/Btn";
import { Doodle, Scribble, CurlyArrow } from "@/components/sketch/Doodles";
import { Piyo } from "@/components/sketch/Piyo";
import Wobbly from "@/components/sketch/Wobbly";

// 時計だけが毎秒描き直されるよう、別のコンポーネントにする
function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  return <span className="font-hand text-3xl font-bold text-ink tabular-nums min-h-[2.25rem]">{time}</span>;
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const xRef = useRef<HTMLSpanElement>(null);
  const yRef = useRef<HTMLSpanElement>(null);

  // マウスとスクロールは React の state を通さず、要素を直接書き換える（動かすたびに全体を描き直さない）
  useEffect(() => {
    let frame = 0;
    let mx = 0;
    let my = 0;

    const apply = () => {
      frame = 0;
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = mx - rect.left;
      const y = my - rect.top;
      if (xRef.current) xRef.current.textContent = String(Math.round(x));
      if (yRef.current) yRef.current.textContent = String(Math.round(y));
      if (tiltRef.current && window.innerWidth >= 768) {
        const rx = ((y - window.innerHeight / 2) / 120) * 0.5;
        const ry = ((x - window.innerWidth / 2) / 120) * 0.5;
        tiltRef.current.style.transform = `perspective(1000px) rotateX(${-rx}deg) rotateY(${ry}deg)`;
      }
    };
    const onMouse = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? el.scrollTop / max : 0})`;
    };

    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full min-h-screen overflow-hidden">
      {/* スクロールの進み具合：蛍光ペンの線 */}
      <div
        ref={barRef}
        className="fixed top-0 left-0 w-full h-1.5 bg-chick/80 z-50 rounded-r-full origin-left"
        style={{ transform: "scaleX(0)" }}
      />

      {/* 紙の上の落書き */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-0 hidden md:block">
        <Doodle name="star" className="absolute top-[18%] left-[12%] w-10 h-10 -rotate-12 opacity-80" seed={2} />
        <Doodle name="bulb" className="absolute top-[22%] right-[14%] w-14 h-14 rotate-12 opacity-80" seed={4} />
        <Doodle name="pencil" className="absolute bottom-[26%] left-[16%] w-12 h-12 opacity-80" seed={6} />
        <Doodle name="plane" className="absolute bottom-[30%] right-[18%] w-14 h-14 -rotate-6 opacity-80" seed={8} />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen p-4 md:p-8">
        {/* 上のバー */}
        <header className="flex justify-between items-start mb-8 text-muted">
          <div className="flex flex-col leading-tight">
            <Clock />
            <span className="font-hand text-lg">Aichi, JP</span>
          </div>
          <nav className="hidden md:flex gap-8 font-hand text-2xl">
            {["WORK", "ABOUT", "BLOG", "CONTACT"].map((item) => (
              <Link
                key={item}
                href={item === "CONTACT" ? `mailto:${profile.contact.email}` : `/${item === "WORK" ? "works" : item.toLowerCase()}`}
                className="relative group text-ink hover:text-accent transition-colors"
              >
                {item}
                <Scribble
                  className="absolute -bottom-1 left-0 w-full h-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  seed={item.length}
                  color="var(--accent)"
                />
              </Link>
            ))}
          </nav>
          <div className="relative isolate flex items-center gap-2 px-3 py-1 text-sm text-ink -rotate-2">
            <SketchBg fill="var(--paper-card)" strokeWidth={1.4} seed={21} />
            <span className="w-2 h-2 rounded-full bg-green animate-pulse" />
            <span>制作依頼 受付中</span>
          </div>
        </header>

        {/* 左：マウスの座標（ノートの余白メモ） */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-8 font-hand text-lg text-muted">
          <div className="[writing-mode:vertical-rl] tracking-[0.2em]">x: <span ref={xRef}>0</span></div>
          <div className="[writing-mode:vertical-rl] tracking-[0.2em]">y: <span ref={yRef}>0</span></div>
        </div>

        {/* 右：SNS */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-6">
          {[
            { icon: Github, href: profile.contact.github, label: "GitHub" },
            { icon: Twitter, href: profile.contact.twitter, label: "X" },
          ].map((s, i) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="relative isolate p-3 transition-transform hover:scale-110 hover:rotate-6 group"
            >
              <SketchBg shape="circle" fill="var(--paper-card)" shadow seed={30 + i} />
              <s.icon className="w-5 h-5" />
              <span className="absolute right-14 top-1/2 -translate-y-1/2 px-2 py-0.5 font-hand text-lg bg-card border border-line rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {s.label} を見る
              </span>
            </a>
          ))}
        </div>

        {/* 中央 */}
        <main className="flex-1 flex flex-col justify-center items-center text-center">
          <div className="mb-6 flex items-center gap-4 w-full max-w-3xl">
            <Scribble className="h-2 flex-1 opacity-50" seed={11} color="var(--ink)" />
            <span className="font-hand text-2xl tracking-[0.3em] text-muted">PIYOONE</span>
            <Scribble className="h-2 flex-1 opacity-50" seed={12} color="var(--ink)" />
          </div>

          <div ref={tiltRef} className="relative transition-transform duration-100 ease-out">
            {/* 余白への書き込み */}
            <p
              aria-hidden
              className="hidden lg:block absolute -left-52 top-2 w-44 font-hand text-2xl leading-tight text-muted -rotate-6 text-left"
            >
              Go で
              <br />
              バックエンドを
              <br />
              つくるのが好き
              <span className="block text-right text-3xl text-accent">→</span>
            </p>
            <h1 className="flex flex-col font-display leading-[0.95] select-none">
              <span className="text-[clamp(3rem,11vw,9.5rem)] -rotate-2"><Wobbly text="STUDENT" seed={2} /></span>
              <span className="relative text-[clamp(3rem,11vw,9.5rem)] text-accent rotate-1">
                <span className="relative">
                  <Wobbly text="ENGINEER" seed={5} />
                  <Scribble className="absolute -bottom-2 left-0 w-full h-4" seed={7} color="var(--chick)" />
                </span>
                {/* ピヨ（自作アイコン）が ENGINEER の横を歩く */}
                <Piyo mood="walk" sw={11} className="absolute -right-6 md:-right-24 -bottom-6 w-14 h-14 md:w-24 md:h-24 text-ink" />
              </span>
            </h1>
          </div>

          <p className="mt-12 max-w-2xl text-lg md:text-xl">
            <span className="marker">「挑戦」と「人のため」</span>を技術で形に。
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <CurlyArrow className="absolute -left-20 -top-10 w-16 h-14 hidden md:block text-ink" />
              <Btn href="/works" primary seed={3}>
                制作実績を見る <ArrowRight className="w-4 h-4" />
              </Btn>
            </div>
            <Btn href={`mailto:${profile.contact.email}`} seed={4}>
              お問い合わせ
            </Btn>
          </div>
        </main>

        {/* 下の数字 */}
        <footer className="relative grid grid-cols-3 gap-4 md:gap-12 pt-8 pb-8 md:pb-0 mt-auto">
          <Scribble className="absolute top-0 left-0 w-full h-2 opacity-40" seed={13} color="var(--ink)" />
          {[
            { label: "実績数", value: "5+", color: "var(--blue)", width: "75%" },
            { label: "経験年数", value: "02", color: "var(--green)", width: "50%" },
            { label: "情熱", value: "∞", color: "var(--red)", width: "100%" },
          ].map((stat, i) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <div className="flex justify-between items-end">
                <span className="font-hand text-4xl md:text-5xl font-bold">{stat.value}</span>
                <span className="text-xs md:text-sm text-muted mb-1">{stat.label}</span>
              </div>
              <div className="relative isolate h-4">
                <div className="relative isolate h-full" style={{ width: stat.width }}>
                  <SketchBg fill={stat.color} fillStyle="hachure" stroke="none" inset={1} seed={40 + i} />
                </div>
                <SketchBg strokeWidth={1.3} inset={0} seed={50 + i} />
              </div>
            </div>
          ))}
        </footer>
      </div>
    </div>
  );
}
