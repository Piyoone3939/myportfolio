"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeroHeader, Wordmark } from "./parts";

// 絵は public/hero/ のひよこ。4枚とも同じ枠で切り抜いてあり、切り替えても体の位置が動かない
const menu = [
  { label: "Works", href: "/works", image: "/hero/works.webp" },
  { label: "About", href: "/about", image: "/hero/about.webp" },
  { label: "Blog", href: "/blog", image: "/hero/blog.webp" },
  { label: "Contact", href: "/contact", image: "/hero/contact.webp" },
];

// 4つの行き先。触れると左のひよこのポーズが替わる。ページの移り方は PageWipe が受け持つ
export default function TypeHero() {
  const [active, setActive] = useState(0);

  return (
    <div className="flex min-h-svh flex-col px-5 md:px-10">
      <HeroHeader />
      <div className="grid flex-1 items-end gap-8 md:grid-cols-2 md:gap-10">
        <div>
          <p className="mb-5 text-base md:text-xl">「挑戦」と「人のため」を技術で形に。</p>
          <div aria-hidden className="relative aspect-[16/10] md:aspect-auto md:h-[calc(100svh-14vw-13rem)] md:min-h-56">
            {menu.map((item, i) => (
              <Image
                key={item.href}
                src={item.image}
                alt=""
                fill
                loading="eager"
                unoptimized
                className={`object-contain object-left-bottom ${i === active ? "" : "invisible"}`}
              />
            ))}
          </div>
        </div>
        <nav>
          {menu.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              data-wipe-label
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`display block px-4 py-2 text-[8.4vw] leading-tight whitespace-nowrap md:text-[3.8vw] ${i === active ? "bg-lime text-charcoal" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <Wordmark />
    </div>
  );
}
