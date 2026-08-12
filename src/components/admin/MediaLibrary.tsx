"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

export function MediaLibrary({ images }: { images: string[] }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  const filtered = query.trim()
    ? images.filter((image) => image.toLowerCase().includes(query.trim().toLowerCase()))
    : images;

  async function upload(files: FileList) {
    setUploading(true);
    setError(null);
    try {
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.append("file", file);
        const response = await fetch("/api/admin/media", { method: "POST", body: form });
        if (!response.ok) {
          const data = (await response.json().catch(() => ({}))) as { error?: string };
          setError(`${file.name}: ${data.error ?? "upload failed"}`);
          break;
        }
      }
      router.refresh();
    } catch {
      setError("Network error during upload.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  async function copy(image: string) {
    try {
      await navigator.clipboard.writeText(image);
      setCopied(image);
      window.setTimeout(() => setCopied(null), 1500);
    } catch {
      setError("Could not copy to the clipboard.");
    }
  }

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Media</h1>
          <p className="mt-1 text-sm text-neutral-500">
            Upload images, then copy a path to paste into any image field.
          </p>
        </div>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="rounded-lg bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700 disabled:opacity-40"
        >
          {uploading ? "Uploading…" : "Upload images"}
        </button>
      </header>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(event) => {
          if (event.target.files?.length) void upload(event.target.files);
        }}
      />

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Filter by name…"
        className="mb-5 w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
      />

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-neutral-300 p-8 text-center text-sm text-neutral-500">
          {images.length === 0 ? "No images yet." : "No images match that filter."}
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((image) => (
            <li
              key={image}
              className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
            >
              {/* Admin-only thumbnail of an arbitrary path; next/image is not wanted here. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt=""
                loading="lazy"
                className="h-28 w-full bg-neutral-50 object-contain"
              />
              <div className="border-t border-neutral-200 p-2">
                <p className="truncate font-mono text-[11px] text-neutral-500" title={image}>
                  {image}
                </p>
                <button
                  type="button"
                  onClick={() => copy(image)}
                  className="mt-1.5 w-full rounded-md border border-neutral-300 px-2 py-1 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100"
                >
                  {copied === image ? "Copied" : "Copy path"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
