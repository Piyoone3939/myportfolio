"use client";

import SectionContainer from "@/components/layout/SectionContainer";
import { BlogPost } from "@/lib/blog";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import ReactMarkdown from "react-markdown";
import BackLink from "@/components/sketch/BackLink";
import SketchBg from "@/components/sketch/SketchBg";
import { Scribble } from "@/components/sketch/Doodles";

interface BlogPostProps {
  post: BlogPost;
}

export default function BlogPostView({ post }: BlogPostProps) {
  return (
    <div className="min-h-screen">
      <BackLink href="/blog">ブログ一覧に戻る</BackLink>

      <article className="pt-32 pb-20">
        <SectionContainer noBorderBottom className="pb-0 md:pb-0">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center gap-4 mb-6 text-muted">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span className="font-hand text-xl">{post.date}</span>
              </div>
              <div className="flex flex-wrap gap-x-3 font-hand text-xl text-accent">
                {post.tags?.map((tag) => (
                  <span key={tag}>#{tag}</span>
                ))}
              </div>
            </div>

            <h1 className="font-display text-4xl md:text-6xl mb-10 leading-tight">{post.title}</h1>

            {post.coverImage && (
              <div className="relative isolate p-3 mb-6 -rotate-1">
                <SketchBg fill="var(--paper-card)" shadow seed={300} />
                <span className="tape left-8" style={{ rotate: "-6deg" }} />
                <span className="tape right-8" style={{ rotate: "5deg", background: "rgba(61, 127, 214, 0.35)" }} />
                <div className="relative w-full aspect-video overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                </div>
              </div>
            )}
          </motion.div>
        </SectionContainer>

        <SectionContainer noBorderBottom>
          <Scribble className="block w-full max-w-3xl mx-auto h-2 opacity-40 mb-4" seed={33} color="var(--ink)" />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="sketch-prose max-w-3xl mx-auto py-8 prose prose-lg"
          >
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </motion.div>
        </SectionContainer>
      </article>
    </div>
  );
}
