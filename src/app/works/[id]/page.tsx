"use client";

import SectionContainer from "@/components/layout/SectionContainer";
import { projects } from "@/data/portfolio";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import { useParams } from "next/navigation";
import BackLink from "@/components/sketch/BackLink";
import SketchBg from "@/components/sketch/SketchBg";
import { Scribble } from "@/components/sketch/Doodles";

export default function ProjectDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center gap-4">
        <h1 className="font-display text-3xl">Project Not Found</h1>
        <Link href="/works" className="text-accent hover:marker">
          Back to Works
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <BackLink href="/works">作品一覧に戻る</BackLink>

      <SectionContainer className="pt-32 pb-16" noBorderBottom>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="max-w-4xl mx-auto">
          <div className="mb-10">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="font-hand text-2xl text-accent -rotate-2">project #{project.id}</span>
              {project.award && (
                <span className="relative isolate px-3 py-1 rotate-2 text-sm font-semibold text-[#2b2a28]">
                  <SketchBg fill="var(--chick)" fillStyle="solid" strokeWidth={1.2} inset={0} seed={400} />
                  🏆 {project.award}
                </span>
              )}
            </div>
            <h1 className="font-display text-5xl md:text-7xl mt-2 mb-6 relative inline-block">
              {project.title}
              <Scribble className="absolute -bottom-3 left-0 w-full h-3" seed={18} color="var(--chick)" />
            </h1>
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-hand text-xl text-accent">
              {project.techStack.map((tech) => (
                <span key={tech}>#{tech}</span>
              ))}
            </div>
          </div>

          <div className="relative isolate p-3 mb-14 -rotate-1">
            <SketchBg fill="var(--paper-card)" shadow seed={401} />
            <span className="tape left-10" style={{ rotate: "-6deg" }} />
            <span className="tape right-10" style={{ rotate: "4deg", background: "rgba(61, 127, 214, 0.35)" }} />
            <div className="relative w-full aspect-video overflow-hidden">
              <Image src={project.thumbnail} alt={project.title} fill sizes="(max-width: 1024px) 100vw, 900px" className="object-cover" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <h3 className="font-display text-2xl mb-4">
                <span className="marker">プロジェクト概要</span>
              </h3>
              <p className="leading-relaxed text-lg">{project.description}</p>
              {project.story && (
                <p className="mt-6 text-muted leading-relaxed relative pl-5">
                  <span className="absolute left-0 top-0 font-hand text-3xl text-accent leading-none">“</span>
                  {project.story}
                </p>
              )}
            </div>

            <div className="relative isolate p-6 rotate-1 self-start space-y-6">
              <SketchBg fill="var(--paper-card)" seed={402} />
              <div>
                <h3 className="font-hand text-xl text-accent mb-2">links</h3>
                <div className="flex flex-col gap-3">
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold hover:text-accent">
                    <Github className="w-4 h-4" /> <span className="hover:marker">ソースコード</span>
                  </a>
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-semibold hover:text-accent">
                    <ExternalLink className="w-4 h-4" /> <span className="hover:marker">デモサイトを見る</span>
                  </a>
                </div>
              </div>
              <div>
                <h3 className="font-hand text-xl text-accent mb-2">period</h3>
                <p>{project.period || "2024"}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </SectionContainer>
    </div>
  );
}
