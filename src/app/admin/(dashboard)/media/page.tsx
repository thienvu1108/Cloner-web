import { readdir } from "node:fs/promises";
import path from "node:path";
import { MediaLibrary } from "@/components/admin/MediaLibrary";

export const dynamic = "force-dynamic";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".svg"]);

async function listImages(dir: string, prefix: string): Promise<string[]> {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return [];
  }

  const results: string[] = [];
  for (const entry of entries) {
    if (entry.isDirectory()) {
      results.push(
        ...(await listImages(path.join(dir, entry.name), `${prefix}/${entry.name}`))
      );
    } else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      results.push(`${prefix}/${entry.name}`);
    }
  }
  return results;
}

export default async function AdminMediaPage() {
  const images = (
    await listImages(path.join(process.cwd(), "public", "images"), "/images")
  ).sort();

  return <MediaLibrary images={images} />;
}
