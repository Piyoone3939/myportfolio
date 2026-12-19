import { profile } from "@/data/portfolio";

export function HeroHeader() {
  return (
    <header className="flex justify-between gap-6 py-6 text-sm md:text-base">
      <p>Student Engineer, Aichi</p>
      <p className="text-muted">Available for work</p>
    </header>
  );
}

// 幅いっぱいの名前
export function Wordmark() {
  return (
    <h1 className="py-5 md:py-8">
      <span className="sr-only">{profile.name}</span>
      <svg viewBox="0 0 1000 130" className="block w-full fill-mist" aria-hidden>
        <text
          x="0"
          y="126"
          textLength="1000"
          lengthAdjust="spacingAndGlyphs"
          fontSize="172"
          style={{ fontFamily: "var(--font-michroma)" }}
        >
          {profile.name}
        </text>
      </svg>
    </h1>
  );
}
