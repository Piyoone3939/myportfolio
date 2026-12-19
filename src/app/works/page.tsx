import Projects from "@/components/Projects";
import BackLink from "@/components/ui/BackLink";

export default function WorksPage() {
  return (
    <main className="min-h-screen">
      <BackLink href="/">Home</BackLink>
      <Projects as="h1" />
    </main>
  );
}
