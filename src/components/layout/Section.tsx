import { cn } from "@/lib/utils";

// 上に大きな見出し、中身は右に寄せる
export default function Section({
  id,
  title,
  tone = "charcoal",
  as: Tag = "h2",
  children,
  className,
}: {
  id?: string;
  title: string;
  tone?: "charcoal" | "mist";
  as?: "h1" | "h2";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn(tone === "mist" && "tone-mist", className)}>
      <div className="px-5 py-20 md:px-10 md:py-28">
        <Tag className="display mb-12 text-[9vw] leading-none md:mb-20 md:text-[5vw]">{title}</Tag>
        <div className="md:ml-[25%]">{children}</div>
      </div>
    </section>
  );
}
