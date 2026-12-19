import { experiences } from "@/data/portfolio";
import Section from "./layout/Section";

const kinds = { education: "学歴", internship: "インターン", work: "職歴" };

export default function ExperienceList() {
  const sorted = [...experiences].sort((a, b) => a.startDate.localeCompare(b.startDate));

  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-16">
        {sorted.map((exp) => (
          <li key={exp.id} className="grid gap-x-8 gap-y-2 lg:grid-cols-[11rem_1fr]">
            <p className="text-sm leading-7 text-muted">
              {exp.startDate} 〜 {exp.endDate ?? "現在"}
              <br />
              {kinds[exp.type]}
            </p>
            <div>
              <h3 className="text-2xl leading-tight font-medium md:text-3xl">{exp.position}</h3>
              <p className="mt-1 text-muted">{exp.institution}</p>
              <p className="mt-3 max-w-[40em]">{exp.description}</p>
              {exp.details && (
                <ul className="mt-2 max-w-[44em] list-disc pl-5 text-sm text-muted">
                  {exp.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
