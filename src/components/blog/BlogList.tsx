import type { BlogPost } from "@/lib/blog";
import Section from "@/components/layout/Section";
import BackLink from "@/components/ui/BackLink";
import BlogRow from "./BlogRow";

export default function BlogList({ blogPosts }: { blogPosts: BlogPost[] }) {
  return (
    <main className="min-h-screen">
      <BackLink href="/">Home</BackLink>
      <Section title="Blog" as="h1">
        <div className="space-y-12">
          {blogPosts.map((post) => (
            <BlogRow key={post.id} post={post} detailed />
          ))}
        </div>
      </Section>
    </main>
  );
}
