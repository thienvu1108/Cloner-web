import type { Metadata } from "next";
import { getBlogIndex, getPosts, getSite } from "@/lib/cms";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PostCard } from "@/components/PostCard";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getBlogIndex();
  return { title: seo.title, description: seo.description };
}

export default async function BlogIndexPage() {
  const [site, index, posts] = await Promise.all([
    getSite(),
    getBlogIndex(),
    getPosts(),
  ]);

  return (
    <>
      <Header site={site} />
      <main className="flex-1">
        <section className="bg-grey-section">
          <div className="mx-auto max-w-[820px] px-4 py-16 text-center sm:px-6 lg:py-20">
            <h1 className="headline-display text-4xl text-ink sm:text-5xl lg:text-[56px]">
              {index.heading}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-neutral-700">
              {index.intro}
            </p>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
            {posts.length === 0 ? (
              <p className="text-center text-neutral-600">
                No posts published yet. Check back soon.
              </p>
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer site={site} />
    </>
  );
}
