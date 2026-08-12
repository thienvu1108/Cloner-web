import Link from "next/link";
import { getPosts } from "@/lib/cms";
import { formatPostDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminBlogListPage() {
  const posts = await getPosts(true);

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Blog posts</h1>
          <p className="mt-1 text-sm text-neutral-500">
            {posts.length} post{posts.length === 1 ? "" : "s"}, newest first.
          </p>
        </div>
        <Link
          href="/admin/blog/new"
          className="rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700"
        >
          New post
        </Link>
      </header>

      {posts.length === 0 ? (
        <p className="rounded-xl border border-dashed border-neutral-300 p-8 text-center text-sm text-neutral-500">
          No posts yet. Create your first one.
        </p>
      ) : (
        <ul className="space-y-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/admin/blog/${post.slug}`}
                className="flex items-center gap-4 rounded-xl border border-neutral-200 bg-white p-4 transition-colors hover:border-neutral-900"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-neutral-900">{post.title}</p>
                  <p className="mt-0.5 truncate text-sm text-neutral-500">
                    {formatPostDate(post.date)} · /blog/{post.slug}
                  </p>
                </div>
                <span
                  className={
                    post.status === "published"
                      ? "shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"
                      : "shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700"
                  }
                >
                  {post.status === "published" ? "Published" : "Draft"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
