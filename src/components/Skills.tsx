import { skills } from "@/data/portfolio";
import Section from "./layout/Section";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="space-y-10">
        {skills.map((group) => (
          <div key={group.category}>
            <dt className="text-sm text-muted">{group.category}</dt>
            <dd className="mt-1 text-xl leading-relaxed md:text-3xl md:leading-relaxed">{group.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
