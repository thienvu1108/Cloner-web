import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  commitChanges,
  isGithubConfigured,
  type FileChange,
  type FileDeletion,
} from "@/lib/github";

export type PersistMode = "github" | "local";

/**
 * With a GitHub token configured, saves become commits and Vercel redeploys.
 * Without one (typical for `npm run dev`) they are written straight to disk so
 * the dashboard is usable locally.
 */
export function persistMode(): PersistMode {
  return isGithubConfigured() ? "github" : "local";
}

export interface PersistResult {
  mode: PersistMode;
  /** Present only in GitHub mode. */
  commit?: string;
}

function resolveInRepo(relativePath: string): string {
  // turbopackIgnore keeps the bundler from tracing the whole project because
  // of this dynamic path; the files that must ship are declared in
  // next.config.ts under outputFileTracingIncludes.
  const root = process.cwd();
  const resolved = path.resolve(/* turbopackIgnore: true */ root, relativePath);
  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
    throw new Error(`Refusing to write outside the project: ${relativePath}`);
  }
  return resolved;
}

export async function persist({
  changes = [],
  deletions = [],
  message,
}: {
  changes?: FileChange[];
  deletions?: FileDeletion[];
  message: string;
}): Promise<PersistResult> {
  if (persistMode() === "github") {
    const commit = await commitChanges({ changes, deletions, message });
    return { mode: "github", commit };
  }

  for (const change of changes) {
    const target = resolveInRepo(change.path);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(
      target,
      change.encoding === "base64"
        ? Buffer.from(change.content, "base64")
        : change.content,
      change.encoding === "base64" ? undefined : "utf8"
    );
  }

  for (const deletion of deletions) {
    await rm(resolveInRepo(deletion.path), { force: true });
  }

  return { mode: "local" };
}

/** Stable, readable JSON so diffs in the repo stay small. */
export function toJsonFile(value: unknown): string {
  return `${JSON.stringify(value, null, 2)}\n`;
}
