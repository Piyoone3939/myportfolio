import { portfolioData } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";
import SectionContainer from "./layout/SectionContainer";
import SectionHeading from "./sketch/SectionHeading";
import Btn from "./sketch/Btn";
import { ArrowRight } from "lucide-react";

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <SectionContainer id="projects" className="max-w-full">
      <div className="md:px-10 lg:px-20">
        <SectionHeading
          label="selected works"
          title="Projects"
          doodle="tools"
          seed={8}
          description="ソフトウェアエンジニアリングとUIデザインの探求の中で制作してきた、これまでのプロジェクト実績です。"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Btn href="/works" seed={9}>
            すべての作品を見る <ArrowRight className="w-4 h-4" />
          </Btn>
        </div>
      </div>
    </SectionContainer>
  );
}
