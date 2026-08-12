import Link from "next/link";

export const dynamic = "force-dynamic";

const PAGES = [
  {
    slug: "home",
    title: "Home page",
    body: "Hero, promo banner, services, guarantee, reviews and closing call to action.",
  },
  {
    slug: "pest-control",
    title: "Pest control page",
    body: "Hero, intro, pest grid, process steps, guarantee stats and FAQ.",
  },
  {
    slug: "blog",
    title: "Blog index",
    body: "Heading, intro text and SEO for the /blog listing page.",
  },
];

export default function AdminPagesIndex() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold text-neutral-900">Page content</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Pick a page to edit its text, links and images.
      </p>

      <div className="mt-6 grid gap-4">
        {PAGES.map((page) => (
          <Link
            key={page.slug}
            href={`/admin/pages/${page.slug}`}
            className="rounded-xl border border-neutral-200 bg-white p-5 transition-colors hover:border-neutral-900"
          >
            <p className="font-semibold text-neutral-900">{page.title}</p>
            <p className="mt-1 text-sm text-neutral-500">{page.body}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
