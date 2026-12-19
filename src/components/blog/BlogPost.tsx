import type { BlogPost } from "@/lib/blog";
import ReactMarkdown from "react-markdown";
import BackLink from "@/components/ui/BackLink";

export default function BlogPostView({ post }: { post: BlogPost }) {
  return (
    <main className="min-h-screen">
      <BackLink href="/blog">Blog</BackLink>

      <article className="mx-auto max-w-3xl px-5 pt-8 pb-24 md:pt-16">
        <h1 className="text-3xl leading-snug font-medium md:text-5xl md:leading-snug">{post.title}</h1>
        <p className="mt-5 flex flex-wrap gap-x-6 text-sm text-muted">
          <span>{post.date}</span>
          {post.tags && <span>{post.tags.join(", ")}</span>}
        </p>
        {post.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.coverImage} alt="" className="mt-10 aspect-video w-full object-cover" />
        )}
        <div className="article prose prose-lg mt-12 max-w-none">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>
    </main>
  );
}
