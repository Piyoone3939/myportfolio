import Link from "next/link";
import type { BlogPost } from "@/lib/blog";

// 記事の1行（トップとブログ一覧で共用）
export default function BlogRow({ post, detailed = false }: { post: BlogPost; detailed?: boolean }) {
  const body = (
    <>
      <div className="relative aspect-video w-full overflow-hidden bg-ink/10">
        {post.coverImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.coverImage} alt="" className="h-full w-full object-cover" />
        )}
      </div>
      <div>
        <p className="text-sm text-muted">
          {post.date}
          {post.draft && "（一時非公開）"}
        </p>
        <h3 className="mt-1 text-lg leading-snug font-medium md:text-2xl md:leading-snug">
          <span className={post.locked ? undefined : "box-decoration-clone px-2 -mx-2 group-hover:bg-lime group-hover:text-charcoal group-focus-visible:bg-lime group-focus-visible:text-charcoal"}>{post.title}</span>
        </h3>
        {detailed && <p className="mt-2 line-clamp-2 max-w-[44em] text-sm text-muted">{post.excerpt}</p>}
      </div>
    </>
  );
  const cls = "group grid grid-cols-[7rem_1fr] items-start gap-5 md:grid-cols-[12rem_1fr] md:gap-8";

  return post.locked ? (
    <article className={`${cls} opacity-60`}>{body}</article>
  ) : (
    <Link href={`/blog/${post.id}`} className={cls}>
      {body}
    </Link>
  );
}
