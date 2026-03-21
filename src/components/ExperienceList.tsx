"use client";

import { experiences } from "@/data/portfolio";
import ExperienceCard from "./ExperienceCard";
import SectionContainer from "./layout/SectionContainer";

export default function ExperienceList() {
  const sortedExperiences = [...experiences].sort((a, b) => {
    return a.startDate.localeCompare(b.startDate);
  });

  return (
    <SectionContainer id="experience" className="max-w-full">
      <div className="md:px-10 lg:px-20">
        <div className="flex flex-col items-start mb-16">
          <span className="text-blue-600 font-mono text-sm tracking-widest mb-4">CAREER</span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase relative">
            Experience
            <span className="absolute -bottom-4 left-0 w-1/3 h-2 bg-blue-600"></span>
          </h2>
          <p className="mt-8 text-xl text-gray-600 dark:text-gray-400 max-w-2xl font-light">
            高校以降の学歴と、作品制作を通じた実践経験です。
          </p>
        </div>

        <div className="space-y-6">
          {sortedExperiences.map((exp, idx) => (
            <ExperienceCard key={exp.id} experience={exp} index={idx} />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}