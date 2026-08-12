import Link from "next/link";
import { getPosts, getSite, getTheme } from "@/lib/cms";
import { isGithubConfigured } from "@/lib/github";

export const dynamic = "force-dynamic";

const CARDS = [
  {
    href: "/admin/site",
    title: "Brand & navigation",
    body: "Site name, phone number, menus, footer links and social profiles.",
  },
  {
    href: "/admin/pages",
    title: "Page content",
    body: "Every heading, paragraph and button on the home and pest control pages.",
  },
  {
    href: "/admin/blog",
    title: "Blog posts",
    body: "Write, edit, publish and delete articles.",
  },
  {
    href: "/admin/design",
    title: "Design & fonts",
    body: "Brand colours, corner radius, heading and body typefaces.",
  },
  {
    href: "/admin/media",
    title: "Media",
    body: "Upload images and copy their paths for use in content fields.",
  },
];

export default async function AdminOverviewPage() {
  const [site, theme, posts, drafts] = await Promise.all([
    getSite(),
    getTheme(),
    getPosts(),
    getPosts(true),
  ]);

  const draftCount = drafts.length - posts.length;

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-semibold text-neutral-900">
        {site.brand.name} dashboard
      </h1>
      <p className="mt-1 text-sm text-neutral-500">
        Changes are written to the site&apos;s content files. Nothing here touches
        code.
      </p>

      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          <dt className="text-xs font-medium tracking-wide text-neutral-500 uppercase">
            Published posts
          </dt>
          <dd className="mt-1 text-2xl font-semibold text-neutral-900">
            {posts.length}
            {draftCount > 0 && (
              <span className="ml-2 text-sm font-normal text-neutral-500">
                +{draftCount} draft{draftCount === 1 ? "" : "s"}
              </span>
            )}
          </dd>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          <dt className="text-xs font-medium tracking-wide text-neutral-500 uppercase">
            Brand colour
          </dt>
          <dd className="mt-1 flex items-center gap-2">
            <span
              className="h-6 w-6 rounded border border-neutral-300"
              style={{ background: theme.colors.brand }}
            />
            <span className="font-mono text-sm text-neutral-900">
              {theme.colors.brand}
            </span>
          </dd>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-4">
          <dt className="text-xs font-medium tracking-wide text-neutral-500 uppercase">
            Fonts
          </dt>
          <dd className="mt-1 text-sm text-neutral-900">
            {theme.fonts.heading}
            <span className="text-neutral-400"> / </span>
            {theme.fonts.body}
          </dd>
        </div>
      </dl>

      {!isGithubConfigured() && (
        <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-semibold">Publishing is not connected</p>
          <p className="mt-1">
            Set <code className="font-mono">GITHUB_TOKEN</code>,{" "}
            <code className="font-mono">GITHUB_OWNER</code> and{" "}
            <code className="font-mono">GITHUB_REPO</code> so saves reach the live
            site. Until then, edits only change local files.
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {CARDS.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-900"
          >
            <p className="font-semibold text-neutral-900">{card.title}</p>
            <p className="mt-1 text-sm text-neutral-500">{card.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
