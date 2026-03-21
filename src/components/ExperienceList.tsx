"use client";

import { experiences } from "@/data/portfolio";
import ExperienceCard from "./ExperienceCard";

export default function ExperienceList() {
  // 古い順にソート
  const sortedExperiences = [...experiences].sort((a, b) => {
    return a.startDate.localeCompare(b.startDate);
  });

  return (
    <div className="space-y-4">
      {sortedExperiences.map((exp, idx) => (
        <ExperienceCard key={exp.id} experience={exp} index={idx} />
      ))}
    </div>
  );
}