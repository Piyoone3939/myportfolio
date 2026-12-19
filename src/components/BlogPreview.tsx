import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import Section from "./layout/Section";
import BlogRow from "./blog/BlogRow";

export default function BlogPreview({ posts }: { posts: BlogPost[] }) {
  return (
    <Section id="blog" title="Blog" className="border-t">
      <div className="space-y-8">
        {posts.map((post) => (
          <BlogRow key={post.id} post={post} />
        ))}
      </div>
      <Link href="/blog" className="mt-12 -mx-2 inline-block px-2 display text-xl hover:bg-lime hover:text-charcoal">
        All posts
      </Link>
    </Section>
  );
}
