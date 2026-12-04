"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Scribble } from "@/components/sketch/Doodles";

interface SectionContainerProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  noBorderBottom?: boolean;
}

export default function SectionContainer({ children, className, id, noBorderBottom = false }: SectionContainerProps) {
  return (
    <section id={id} className={cn("relative w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-24", className)}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, margin: "-10%" }}
        className={cn(className)}
      >
        {children}
      </motion.div>
      {/* 区切りはフリーハンドの線 */}
      {!noBorderBottom && (
        <div className="absolute bottom-0 left-4 right-4 md:left-8 md:right-8"><Scribble className="block w-full h-2 opacity-30" seed={(id?.length ?? 3) + 20} color="var(--ink)" /></div>
      )}
    </section>
  );
}
