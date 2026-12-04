"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import type { BlogPost } from "@/lib/blog";
import SketchBg from "@/components/sketch/SketchBg";

// ノートの切れ端のような記事カード（トップとブログ一覧で共用）
export default function BlogCard({ post, index, showTags = false }: { post: BlogPost; index: number; showTags?: boolean }) {
  const seed = (Number(post.id) || index + 1) + 200;
  const tilt = ["-0.8deg", "0.6deg", "-0.3deg"][index % 3];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * (index % 3), duration: 0.5 }}
      viewport={{ once: true }}
      className={`group relative isolate flex flex-col h-full p-4 ${post.locked ? "opacity-70" : "sketch-card"}`}
      style={{ rotate: tilt }}
    >
      <SketchBg fill="var(--paper-card)" shadow seed={seed} />

      <div className="relative w-full aspect-video overflow-hidden shrink-0">
        {post.coverImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.coverImage}
            alt={post.title}
            className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${post.locked ? "" : "group-hover:scale-105"}`}
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full font-hand text-xl text-muted">no image</div>
        )}
        <SketchBg front strokeWidth={1.4} inset={1} seed={seed + 50} />
        {post.draft && (
          <span className="absolute top-3 left-3 z-20 text-xs font-bold px-3 py-1 rounded bg-ink/80 text-paper">一時非公開</span>
        )}
      </div>

      <div className="flex-1 flex flex-col pt-5 px-2">
        <div className="flex items-center gap-2 text-muted mb-3">
          <Calendar className="w-3.5 h-3.5" />
          <span className="font-hand text-lg">{post.date}</span>
        </div>

        <h3 className="text-xl font-semibold mb-3 line-clamp-2 min-h-[2lh] leading-snug">
          <span className={post.locked ? "" : "group-hover:marker"}>{post.title}</span>
        </h3>

        <p className="text-muted text-sm leading-relaxed mb-5 line-clamp-3 min-h-[3lh]">{post.excerpt}</p>

        {showTags ? (
          <div className="flex flex-wrap gap-x-3 mt-auto font-hand text-lg text-accent">
            {post.tags?.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
        ) : (
          <div className="flex items-center text-accent font-semibold text-sm mt-auto group-hover:translate-x-2 transition-transform">
            記事を読む <ArrowRight className="w-4 h-4 ml-2" />
          </div>
        )}
      </div>

      {!post.locked && (
        <Link href={`/blog/${post.id}`} className="absolute inset-0 z-30" aria-label={`Read more about ${post.title}`} />
      )}
    </motion.article>
  );
}
