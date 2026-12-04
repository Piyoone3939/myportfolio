"use client";

import { Project } from "@/data/portfolio";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import SketchBg from "./sketch/SketchBg";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

// 写真をマスキングテープで貼ったポラロイド風のカード
export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const seed = Number(project.id) || index + 1;
  const tilt = index % 2 === 0 ? "-1deg" : "0.8deg";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <Link href={`/works/${project.id}`} className="sketch-card group relative isolate block p-4 pb-6" style={{ rotate: tilt }}>
        <SketchBg fill="var(--paper-card)" shadow seed={80 + seed} />
        <span className="tape left-1/2 -translate-x-1/2" style={{ rotate: index % 2 === 0 ? "-4deg" : "3deg" }} />

        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <SketchBg front fill={undefined} strokeWidth={1.6} inset={1} seed={90 + seed} />
          {project.award && (
            <span className="absolute top-3 right-3 z-20 max-w-[75%] isolate px-3 py-1 rotate-3 text-[#2b2a28]">
              <SketchBg fill="var(--chick)" fillStyle="solid" strokeWidth={1.2} seed={100 + seed} inset={0} />
              <span className="text-xs font-semibold block truncate">🏆 {project.award}</span>
            </span>
          )}
        </div>

        <div className="pt-5 px-1">
          <h3 className="font-display text-3xl mb-2">
            <span className="group-hover:marker">{project.title}</span>
          </h3>
          <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3 font-hand text-lg text-accent">
            {project.techStack.map((tech) => (
              <span key={tech}>#{tech}</span>
            ))}
          </div>
          <p className="text-muted text-sm leading-relaxed line-clamp-2">{project.description}</p>
        </div>
      </Link>
    </motion.div>
  );
}
