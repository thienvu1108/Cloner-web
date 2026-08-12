"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { BlogPost } from "@/types/cms";
import { MediaInput } from "@/components/admin/MediaInput";
import { SaveStatus, type SaveState } from "@/components/admin/SaveStatus";

const inputClass =
  "w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900";

function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function PostEditor({
  initial,
  mode,
}: {
  initial: BlogPost;
  /** "create" omits previousSlug so the API rejects a duplicate slug. */
  mode: "create" | "edit";
}) {
  const router = useRouter();
  const [post, setPost] = useState<BlogPost>(initial);
  const [state, setState] = useState<SaveState>({ kind: "idle" });
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [deleting, setDeleting] = useState(false);

  const dirty = JSON.stringify(post) !== JSON.stringify(initial);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = <K extends keyof BlogPost>(key: K, value: BlogPost[K]) =>
    setPost((current) => ({ ...current, [key]: value }));

  function setTitle(title: string) {
    setPost((current) => ({
      ...current,
      title,
      slug: slugTouched ? current.slug : slugify(title),
    }));
  }

  async function save() {
    if (!post.title.trim()) {
      setState({ kind: "error", message: "Title is required." });
      return;
    }
    if (!post.slug.trim()) {
      setState({ kind: "error", message: "Slug is required." });
      return;
    }

    setState({ kind: "saving" });
    try {
      const response = await fetch("/api/admin/posts", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          post,
          ...(mode === "edit" ? { previousSlug: initial.slug } : {}),
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        mode?: "github" | "local";
      };
      if (!response.ok) {
        setState({ kind: "error", message: data.error ?? "Save failed." });
        return;
      }
      setState({ kind: "saved", mode: data.mode ?? "local" });
      if (mode === "create" || post.slug !== initial.slug) {
        router.replace(`/admin/blog/${post.slug}`);
      }
      router.refresh();
    } catch {
      setState({ kind: "error", message: "Network error. Nothing was saved." });
    }
  }

  async function remove() {
    if (!window.confirm(`Delete “${initial.title}”? This cannot be undone.`)) return;
    setDeleting(true);
    try {
      const response = await fetch(
        `/api/admin/posts?slug=${encodeURIComponent(initial.slug)}`,
        { method: "DELETE" }
      );
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setState({ kind: "error", message: data.error ?? "Delete failed." });
        return;
      }
      router.replace("/admin/blog");
      router.refresh();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-neutral-900">
          {mode === "create" ? "New post" : "Edit post"}
        </h1>
        {mode === "edit" && (
          <button
            type="button"
            onClick={remove}
            disabled={deleting}
            className="rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 disabled:opacity-40"
          >
            {deleting ? "Deleting…" : "Delete post"}
          </button>
        )}
      </header>

      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-neutral-700">Title</span>
          <input
            type="text"
            value={post.title}
            onChange={(event) => setTitle(event.target.value)}
            className={inputClass}
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-neutral-700">
            Slug — the post URL will be /blog/{post.slug || "…"}
          </span>
          <input
            type="text"
            value={post.slug}
            onChange={(event) => {
              setSlugTouched(true);
              set("slug", slugify(event.target.value));
            }}
            className={`${inputClass} font-mono`}
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-neutral-700">
            Excerpt — shown on the blog list
          </span>
          <textarea
            value={post.excerpt}
            rows={3}
            onChange={(event) => set("excerpt", event.target.value)}
            className={`${inputClass} resize-y`}
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-neutral-700">Date</span>
            <input
              type="date"
              value={post.date}
              onChange={(event) => set("date", event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-neutral-700">
              Author
            </span>
            <input
              type="text"
              value={post.author}
              onChange={(event) => set("author", event.target.value)}
              className={inputClass}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-neutral-700">
              Status
            </span>
            <select
              value={post.status}
              onChange={(event) =>
                set("status", event.target.value === "draft" ? "draft" : "published")
              }
              className={inputClass}
            >
              <option value="published">Published</option>
              <option value="draft">Draft (hidden from the site)</option>
            </select>
          </label>
        </div>

        <div>
          <span className="mb-1 block text-sm font-medium text-neutral-700">
            Cover image
          </span>
          <MediaInput value={post.coverImage} onChange={(url) => set("coverImage", url)} />
        </div>

        <label className="block">
          <span className="mb-1 block text-sm font-medium text-neutral-700">
            Cover image alt text
          </span>
          <input
            type="text"
            value={post.coverAlt}
            onChange={(event) => set("coverAlt", event.target.value)}
            className={inputClass}
          />
        </label>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-neutral-900">
            Body <span className="font-normal text-neutral-400">(Markdown)</span>
          </h2>
          <div className="flex gap-1 rounded-lg bg-neutral-100 p-1">
            {(["write", "preview"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setTab(option)}
                className={
                  tab === option
                    ? "rounded-md bg-white px-3 py-1 text-sm font-medium text-neutral-900 shadow-sm"
                    : "rounded-md px-3 py-1 text-sm text-neutral-500 hover:text-neutral-900"
                }
              >
                {option === "write" ? "Write" : "Preview"}
              </button>
            ))}
          </div>
        </div>

        {tab === "write" ? (
          <textarea
            value={post.body}
            rows={20}
            onChange={(event) => set("body", event.target.value)}
            placeholder={"## A heading\n\nParagraph text. **Bold**, *italic*, [links](/pest-control).\n\n- Bullet one\n- Bullet two"}
            className={`${inputClass} resize-y font-mono leading-relaxed`}
          />
        ) : (
          <div className="prose-post min-h-[20rem] rounded-lg border border-neutral-200 bg-neutral-50 p-5">
            {post.body.trim() ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
            ) : (
              <p className="text-neutral-400">Nothing to preview yet.</p>
            )}
          </div>
        )}
      </section>

      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6">
        <h2 className="text-base font-semibold text-neutral-900">Search engine listing</h2>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-neutral-700">
            SEO title — falls back to the post title
          </span>
          <input
            type="text"
            value={post.seo.title}
            onChange={(event) =>
              set("seo", { ...post.seo, title: event.target.value })
            }
            className={inputClass}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-neutral-700">
            SEO description — falls back to the excerpt
          </span>
          <textarea
            value={post.seo.description}
            rows={2}
            onChange={(event) =>
              set("seo", { ...post.seo, description: event.target.value })
            }
            className={`${inputClass} resize-y`}
          />
        </label>
      </section>

      <div className="sticky bottom-0 flex flex-wrap items-center gap-3 rounded-2xl border border-neutral-200 bg-white/95 p-4 backdrop-blur">
        <button
          type="button"
          onClick={save}
          disabled={state.kind === "saving" || (mode === "edit" && !dirty)}
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700 disabled:opacity-40"
        >
          {state.kind === "saving"
            ? "Saving…"
            : mode === "create"
              ? "Create post"
              : "Save changes"}
        </button>
        <SaveStatus state={state} dirty={dirty} />
      </div>
    </div>
  );
}
