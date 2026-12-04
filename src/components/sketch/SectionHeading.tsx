import { cn } from "@/lib/utils";
import { Doodle, Scribble, type DoodleName } from "./Doodles";
import Wobbly from "./Wobbly";

// セクションの見出し：小さな英字ラベル＋手書きの大見出し＋マーカーの下線
export default function SectionHeading({
  label,
  title,
  description,
  doodle,
  seed = 5,
  as: Tag = "h2",
  className,
}: {
  label: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  doodle?: DoodleName;
  seed?: number;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-start mb-14", className)}>
      <span className="font-hand text-xl text-accent mb-1 -rotate-2">{label}</span>
      <div className="flex items-end gap-3">
        <Tag
          className={cn(
            "font-display relative tracking-wide",
            Tag === "h1" ? "text-6xl md:text-8xl" : "text-5xl md:text-6xl",
          )}
        >
          {typeof title === "string" ? <Wobbly text={title} seed={seed} /> : title}
          <Scribble className="absolute -bottom-3 left-0 w-full h-3" seed={seed} color="var(--chick)" />
        </Tag>
        {doodle && <Doodle name={doodle} className="w-12 h-12 md:w-14 md:h-14 mb-2 rotate-6" seed={seed} />}
      </div>
      {description && <p className="mt-8 text-lg md:text-xl text-muted max-w-2xl leading-relaxed">{description}</p>}
    </div>
  );
}
