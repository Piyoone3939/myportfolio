import Link from "next/link";
import { cn } from "@/lib/utils";
import SketchBg from "./SketchBg";

// 手描きの枠と影のボタン
export default function Btn({
  href,
  children,
  primary = false,
  seed = 1,
  className,
}: {
  href: string;
  children: React.ReactNode;
  primary?: boolean;
  seed?: number;
  className?: string;
}) {
  const external = /^(https?:|mailto:)/.test(href);
  const inner = (
    <>
      <SketchBg fill={primary ? "var(--chick)" : "var(--paper-card)"} shadow seed={seed} />
      {children}
    </>
  );
  const cls = cn("btn relative isolate", primary && "text-[#2b2a28]", className);
  if (external) {
    return (
      <a href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noreferrer" className={cls}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
