import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/portfolio";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <Link href={`/works/${project.id}`} className="group grid gap-x-8 gap-y-4 lg:grid-cols-[1.5fr_1fr]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.thumbnail}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover object-left-top"
        />
      </div>
      <div>
        <h3 className="display text-2xl leading-snug"><span className="box-decoration-clone px-2 -mx-2 group-hover:bg-lime group-hover:text-charcoal group-focus-visible:bg-lime group-focus-visible:text-charcoal">{project.title}</span></h3>
        {project.award && <p className="mt-2 text-sm font-medium">{project.award}</p>}
        <p className="mt-3 line-clamp-5 text-sm">{project.description}</p>
        <p className="mt-3 text-sm text-muted">{project.techStack.join(", ")}</p>
      </div>
    </Link>
  );
}
