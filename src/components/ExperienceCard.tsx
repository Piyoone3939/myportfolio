"use client";

import { Experience } from "@/data/portfolio";
import { motion } from "framer-motion";
import { Calendar, Building2, Award } from "lucide-react";

interface ExperienceCardProps {
  experience: Experience;
  index: number;
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const formatDate = (endDate?: string) => {
    return endDate ? `${endDate}` : "現在";
  };

  const icon = experience.type === "education" ? (
    <Award className="w-5 h-5" />
  ) : (
    <Building2 className="w-5 h-5" />
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="border border-gray-200 dark:border-gray-800 rounded-lg p-6 hover:shadow-lg dark:hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-900"
    >
      <div className="flex items-start gap-4">
        <div className="text-blue-500 dark:text-blue-400 mt-1">
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-baseline gap-2 mb-2">
            <h3 className="text-xl font-bold text-black dark:text-white">
              {experience.position}
            </h3>
            <span className="text-sm font-mono text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
              {experience.type === "education" ? "学歴" : "職歴"}
            </span>
          </div>
          
          <p className="text-gray-700 dark:text-gray-300 mb-3 font-mono text-sm">
            {experience.institution}
          </p>

          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm mb-4">
            <Calendar className="w-4 h-4" />
            <span>
              {experience.startDate} 〜 {formatDate(experience.endDate)}
            </span>
          </div>

          <p className="text-gray-600 dark:text-gray-300">
            {experience.description}
          </p>

          {experience.details && experience.details.length > 0 && (
            <ul className="mt-3 space-y-1 text-gray-600 dark:text-gray-400 text-sm">
              {experience.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
}