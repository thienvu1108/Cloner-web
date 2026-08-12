import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getPost } from "@/lib/cms";
import { persist, toJsonFile } from "@/lib/persist";
import {
  ValidationError,
  assertNonEmptyString,
  assertObject,
  assertSlug,
} from "@/lib/validate";
import type { BlogPost } from "@/types/cms";

function postPath(slug: string): string {
  return `content/posts/${slug}.json`;
}

function parsePost(input: unknown): BlogPost {
  assertObject(input, "Post");

  const slug = assertSlug(input.slug);
  const title = assertNonEmptyString(input.title, "Title");

  const date = typeof input.date === "string" ? input.date : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new ValidationError("Date must be in YYYY-MM-DD format.");
  }

  const status = input.status === "draft" ? "draft" : "published";
  const seo = input.seo;
  assertObject(seo, "Post SEO");

  return {
    slug,
    title,
    excerpt: typeof input.excerpt === "string" ? input.excerpt : "",
    coverImage: typeof input.coverImage === "string" ? input.coverImage : "",
    coverAlt: typeof input.coverAlt === "string" ? input.coverAlt : "",
    date,
    author: typeof input.author === "string" ? input.author : "",
    status,
    body: typeof input.body === "string" ? input.body : "",
    seo: {
      title: typeof seo.title === "string" ? seo.title : "",
      description: typeof seo.description === "string" ? seo.description : "",
    },
  };
}

export async function PUT(request: Request) {
  let body: { post?: unknown; previousSlug?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  try {
    const post = parsePost(body.post);

    // Absent previousSlug means "create"; a different one means "rename". Both
    // must not clobber an existing post. Equal slugs are a plain update.
    const isUpdateInPlace = body.previousSlug === post.slug;
    const renamedFrom =
      typeof body.previousSlug === "string" && !isUpdateInPlace
        ? assertSlug(body.previousSlug)
        : null;

    if (!isUpdateInPlace && (await getPost(post.slug))) {
      throw new ValidationError(`A post with the slug "${post.slug}" already exists.`);
    }

    const result = await persist({
      changes: [{ path: postPath(post.slug), content: toJsonFile(post) }],
      deletions: renamedFrom ? [{ path: postPath(renamedFrom) }] : [],
      message: `content: save post "${post.title}" via dashboard`,
    });

    revalidatePath("/blog");
    revalidatePath(`/blog/${post.slug}`);

    return NextResponse.json({ ok: true, slug: post.slug, ...result });
  } catch (error) {
    if (error instanceof ValidationError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Save failed." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const slugParam = new URL(request.url).searchParams.get("slug");

  try {
    const slug = assertSlug(slugParam);

    if (!(await getPost(slug))) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    const result = await persist({
      deletions: [{ path: postPath(slug) }],
      message: `content: delete post "${slug}" via dashboard`,
    });

    revalidatePath("/blog");

    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    if (error instanceof ValidationError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Delete failed." },
      { status: 500 }
    );
  }
}
