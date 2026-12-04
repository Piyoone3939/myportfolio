"use client";

import SectionContainer from "@/components/layout/SectionContainer";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";
import BackLink from "@/components/sketch/BackLink";
import SectionHeading from "@/components/sketch/SectionHeading";

export default function WorksPage() {
  return (
    <div className="min-h-screen">
      <BackLink href="/">HOME</BackLink>

      <SectionContainer className="pt-32 pb-16" noBorderBottom>
        <SectionHeading
          as="h1"
          label="all projects"
          title={<>SELECTED <span className="text-accent">WORKS</span></>}
          doodle="star"
          seed={17}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </SectionContainer>
    </div>
  );
}
