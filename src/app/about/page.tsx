import Section from "@/components/layout/Section";
import Skills from "@/components/Skills";
import { profile } from "@/data/portfolio";
import BackLink from "@/components/ui/BackLink";

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <BackLink href="/">Home</BackLink>
      <Section title="About" as="h1">
        <p className="max-w-[26em] text-xl leading-relaxed md:text-3xl md:leading-relaxed">{profile.introduction}</p>
        <p lang="en" className="mt-8 max-w-[44em] text-muted">
          As a student engineer, I am constantly exploring new technologies and methodologies to build better software.
          My focus is not just on writing code, but on creating solutions that solve real-world problems with elegance and efficiency.
        </p>
        <p className="mt-8">{profile.location}</p>
      </Section>
      <Skills />
    </main>
  );
}
