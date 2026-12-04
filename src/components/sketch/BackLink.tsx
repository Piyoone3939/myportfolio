import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// 下層ページ左上の「戻る」
export default function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <nav className="fixed top-0 left-0 p-6 md:p-8 z-50">
      <Link
        href={href}
        className="group flex items-center gap-2 text-base font-semibold bg-paper/80 backdrop-blur-sm px-3 py-1 rounded-full hover:text-accent transition-colors"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="group-hover:marker">{children}</span>
      </Link>
    </nav>
  );
}
