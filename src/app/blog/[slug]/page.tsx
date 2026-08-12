import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getPost, getPosts, getSite } from "@/lib/cms";
import { formatPostDate } from "@/lib/format";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PostCard } from "@/components/PostCard";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const title = post.seo.title || post.title;
  const description = post.seo.description || post.excerpt;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.date,
      images: post.coverImage ? [{ url: post.coverImage }] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const [site, post] = await Promise.all([getSite(), getPost(slug)]);

  if (!post || post.status !== "published") notFound();

  const related = (await getPosts())
    .filter((candidate) => candidate.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <Header site={site} />
      <main className="flex-1">
        <article>
          <header className="bg-grey-section">
            <div className="mx-auto max-w-[760px] px-4 py-14 sm:px-6 lg:py-20">
              <nav className="text-sm text-neutral-500">
                <Link href="/blog" className="hover:text-brand">
                  Blog
                </Link>
              </nav>
              <h1 className="headline-display mt-4 text-4xl text-ink sm:text-5xl lg:text-[56px]">
                {post.title}
              </h1>
              <p className="mt-5 text-sm text-neutral-600">
                {formatPostDate(post.date)}
                {post.author && <> · {post.author}</>}
              </p>
            </div>
          </header>

          {post.coverImage && (
            <div className="mx-auto max-w-[900px] px-4 sm:px-6">
              <div className="relative -mt-6 aspect-[16/9] overflow-hidden rounded-2xl shadow-lg lg:-mt-10">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt || post.title}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 900px"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div className="mx-auto max-w-[720px] px-4 py-14 sm:px-6 lg:py-20">
            <div className="prose-post">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="bg-khaki">
            <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:py-20">
              <h2 className="headline-display mb-8 text-3xl text-ink sm:text-4xl">
                More from the blog
              </h2>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <PostCard key={item.slug} post={item} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer site={site} />
    </>
  );
}
