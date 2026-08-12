import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import type {
  BlogIndexContent,
  BlogPost,
  HomeContent,
  PestControlContent,
  SiteContent,
  ThemeContent,
} from "@/types/cms";

export const CONTENT_DIR = path.join(process.cwd(), "content");
export const POSTS_DIR = path.join(CONTENT_DIR, "posts");

async function readJson<T>(relativePath: string): Promise<T> {
  const raw = await readFile(path.join(CONTENT_DIR, relativePath), "utf8");
  return JSON.parse(raw) as T;
}

export const getSite = cache(() => readJson<SiteContent>("site.json"));
export const getTheme = cache(() => readJson<ThemeContent>("theme.json"));
export const getHome = cache(() => readJson<HomeContent>("pages/home.json"));
export const getPestControl = cache(() =>
  readJson<PestControlContent>("pages/pest-control.json")
);
export const getBlogIndex = cache(() => readJson<BlogIndexContent>("pages/blog.json"));

/**
 * All posts, newest first. Drafts are excluded unless `includeDrafts` is set —
 * the dashboard passes true so authors can see unpublished work.
 */
export const getPosts = cache(async (includeDrafts = false): Promise<BlogPost[]> => {
  let files: string[];
  try {
    files = await readdir(POSTS_DIR);
  } catch {
    return [];
  }

  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith(".json"))
      .map((file) => readJson<BlogPost>(path.join("posts", file)))
  );

  return posts
    .filter((post) => includeDrafts || post.status === "published")
    .sort((a, b) => b.date.localeCompare(a.date));
});

export const getPost = cache(async (slug: string): Promise<BlogPost | null> => {
  try {
    return await readJson<BlogPost>(path.join("posts", `${slug}.json`));
  } catch {
    return null;
  }
});
