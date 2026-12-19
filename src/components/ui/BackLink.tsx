import Link from "next/link";

// 下層ページの上の「戻る」。after は指で押しやすくするための見えない余白
export default function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <nav className="px-5 py-6 text-sm md:px-10 md:text-base">
      <Link href={href} className="relative -mx-2 px-2 after:absolute after:-inset-x-2 after:-inset-y-3.5 hover:bg-lime hover:text-charcoal">
        ← {children}
      </Link>
    </nav>
  );
}
