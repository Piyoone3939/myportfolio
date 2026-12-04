"use client";

import { experiences } from "@/data/portfolio";
import ExperienceCard from "./ExperienceCard";
import SectionContainer from "./layout/SectionContainer";
import SectionHeading from "./sketch/SectionHeading";

export default function ExperienceList() {
  const sortedExperiences = [...experiences].sort((a, b) => a.startDate.localeCompare(b.startDate));

  return (
    <SectionContainer id="experience" className="max-w-full">
      <div className="md:px-10 lg:px-20">
        <SectionHeading
          label="career"
          title="Experience"
          doodle="flag"
          seed={6}
          description="高校以降の学歴と、作品制作を通じた実践経験です。"
        />

        {/* 年表：左に縦の線、各カードに丸い印 */}
        <div className="relative pl-8 md:pl-12 space-y-8">
          <svg aria-hidden className="absolute left-2 md:left-4 top-2 bottom-2 w-3 h-[calc(100%-1rem)] overflow-visible" preserveAspectRatio="none" viewBox="0 0 10 100">
            <path d="M5 0 C 3 20, 7 40, 5 60 S 4 90, 5 100" stroke="var(--ink)" strokeWidth="1.6" fill="none" vectorEffect="non-scaling-stroke" strokeDasharray="6 6" />
          </svg>
          {sortedExperiences.map((exp, idx) => (
            <ExperienceCard key={exp.id} experience={exp} index={idx} />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
