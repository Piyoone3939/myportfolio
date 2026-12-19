import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";
import BackLink from "@/components/ui/BackLink";

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <main className="min-h-screen">
      <BackLink href="/works">Works</BackLink>

      <div className="mx-auto max-w-6xl px-5 pt-8 pb-24 md:px-10 md:pt-12">
        <div className="min-w-0">
          <h1 className="display text-3xl leading-tight md:text-[4.4vw]">{project.title}</h1>
          {project.award && <p className="mt-4 text-lg font-medium text-lime">{project.award}</p>}

          <div className="relative mt-8 aspect-video w-full overflow-hidden">
            <Image src={project.thumbnail} alt={`${project.title}の画面`} fill sizes="(max-width: 768px) 100vw, 75vw" className="object-cover object-left-top" />
          </div>

          <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-[1fr_15rem]">
            <div className="max-w-[40em]">
              <p className="text-lg">{project.description}</p>
              {project.story && <p lang="en" className="mt-6 text-muted">{project.story}</p>}
            </div>
            <dl className="space-y-5 text-sm">
              <div>
                <dt className="text-muted">Period</dt>
                <dd>{project.period}</dd>
              </div>
              <div>
                <dt className="text-muted">Stack</dt>
                <dd>{project.techStack.join(", ")}</dd>
              </div>
              <div className="flex flex-col items-start gap-2 text-base">
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="-mx-2 px-2 display text-lg hover:bg-lime hover:text-charcoal">
                  Live site
                </a>
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="-mx-2 px-2 display text-lg hover:bg-lime hover:text-charcoal">
                  Source code
                </a>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}
