"use client";

import { Experience } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Calendar, Building2, Award, Briefcase } from "lucide-react";
import SketchBg from "./sketch/SketchBg";

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const kind = {
    education: { label: "学歴", icon: Award, dot: "var(--chick)" },
    internship: { label: "インターン", icon: Briefcase, dot: "var(--red)" },
    work: { label: "職歴", icon: Building2, dot: "var(--blue)" },
  }[experience.type];
  const Icon = kind.icon;
  const tilt = index % 2 === 0 ? "-0.4deg" : "0.5deg";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative"
    >
      {/* 年表の丸印 */}
      <span className="absolute -left-[1.85rem] md:-left-[2.6rem] top-7 isolate w-5 h-5">
        <SketchBg shape="circle" fill={kind.dot} fillStyle="solid" seed={60 + index} inset={0} />
      </span>

      <div className="sketch-card relative isolate p-6 md:p-7" style={{ rotate: tilt }}>
        <SketchBg fill="var(--paper-card)" shadow="var(--line)" seed={70 + index} />
        <div className="flex items-start gap-4">
          <div className="text-accent mt-1">
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <div className="flex flex-wrap items-baseline gap-2 mb-2">
              <h3 className="font-display text-2xl">{experience.position}</h3>
              <span className="font-hand text-lg text-muted -rotate-3">{kind.label}</span>
            </div>

            <p className="font-semibold mb-2">{experience.institution}</p>

            <div className="flex items-center gap-2 text-muted text-sm mb-4">
              <Calendar className="w-4 h-4" />
              <span className="font-hand text-lg">
                {experience.startDate} 〜 {experience.endDate ?? "現在"}
              </span>
            </div>

            <p className="leading-relaxed">{experience.description}</p>

            {experience.details && experience.details.length > 0 && (
              <ul className="mt-3 space-y-1 text-muted text-sm">
                {experience.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
