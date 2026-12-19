import { projects } from "@/data/portfolio";
import ProjectRow from "./ProjectRow";
import Section from "./layout/Section";

export default function Projects({ as }: { as?: "h1" | "h2" }) {
  return (
    <Section id="projects" title="Works" tone="mist" as={as}>
      <div className="space-y-16">
        {projects.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
