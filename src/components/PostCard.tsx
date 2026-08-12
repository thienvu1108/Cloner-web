import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/cms";
import { formatPostDate } from "@/lib/format";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-shadow hover:shadow-lg">
      <Link href={`/blog/${post.slug}`} className="relative block aspect-[3/2] overflow-hidden">
        {post.coverImage ? (
          <Image
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-grey-section" />
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium tracking-wide text-neutral-500 uppercase">
          {formatPostDate(post.date)}
          {post.status === "draft" && (
            <span className="ml-2 rounded bg-brand/10 px-1.5 py-0.5 text-brand">
              Draft
            </span>
          )}
        </p>
        <h2 className="headline-display mt-2 text-2xl text-ink">
          <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-brand">
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-neutral-600">
          {post.excerpt}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-5 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
}
