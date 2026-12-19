import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = { title: "Contact | Piyoone's Portfolio" };

const link = "-mx-2 px-2 hover:bg-charcoal hover:text-lime";

// 画面いっぱいのライム。トップから広がった色がそのままページになる
export default function ContactPage() {
  return (
    <main className="flex min-h-svh flex-col justify-between bg-lime px-5 pb-10 text-charcoal md:px-10" style={{ ["--accent" as string]: "#20252f" }}>
      <nav className="py-6 text-sm md:text-base">
        <Link href="/" className={link}>
          ← Home
        </Link>
      </nav>
      <div>
        <h1 className="display text-[9vw] leading-none md:text-[5vw]">Contact</h1>
        <p className="mt-6 md:text-xl">制作依頼を受け付けています。</p>
        <a
          href={`mailto:${profile.contact.email}`}
          className={`mt-2 inline-block display text-[clamp(1rem,4.4vw,5rem)] leading-tight ${link}`}
        >
          {profile.contact.email}
        </a>
      </div>
      <div className="flex gap-8 display text-lg">
        <a href={profile.contact.github} target="_blank" rel="noreferrer" className={link}>
          GitHub
        </a>
        <a href={profile.contact.twitter} target="_blank" rel="noreferrer" className={link}>
          X
        </a>
      </div>
    </main>
  );
}
