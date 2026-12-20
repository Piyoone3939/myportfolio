"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { profile } from "@/data/portfolio";

export default function Footer() {
  // 連絡ページは全体がライムで、中身も同じなので出さない
  if (usePathname() === "/contact") return null;
  return (
    <footer id="contact" className="bg-lime px-5 py-14 text-charcoal md:px-10 md:py-20">
      <a
        href={`mailto:${profile.contact.email}`}
        className="display text-[clamp(1rem,4vw,4rem)] leading-tight hover:underline hover:underline-offset-8"
      >
        {profile.contact.email}
      </a>
      <div className="mt-16 flex items-end justify-between gap-6">
        <div className="flex gap-6">
          <a href={profile.contact.github} target="_blank" rel="noreferrer" className="hover:underline">
            GitHub
          </a>
          <a href={profile.contact.twitter} target="_blank" rel="noreferrer" className="hover:underline">
            X
          </a>
          <span>&copy; {new Date().getFullYear()} {profile.name}</span>
        </div>
        {/* 背景と同じライムのひよこなので、チャコールの丸に入れて見せる */}
        <Image
          src="/hero/icon.webp"
          alt=""
          width={256}
          height={256}
          unoptimized
          className="w-16 shrink-0 rounded-full bg-charcoal md:w-24"
        />
      </div>
    </footer>
  );
}
