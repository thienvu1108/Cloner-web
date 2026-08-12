// Writes content back to the GitHub repository. Every save is a single commit
// built through the Git Data API, so saving several files triggers exactly one
// Vercel deployment rather than one per file.

const API = "https://api.github.com";

export interface FileChange {
  /** Repo-relative path, e.g. "content/site.json". */
  path: string;
  /** File body. Base64 when `encoding` is "base64". */
  content: string;
  encoding?: "utf-8" | "base64";
}

export interface FileDeletion {
  path: string;
}

interface GithubConfig {
  token: string;
  owner: string;
  repo: string;
  branch: string;
}

export function isGithubConfigured(): boolean {
  return Boolean(
    process.env.GITHUB_TOKEN && process.env.GITHUB_OWNER && process.env.GITHUB_REPO
  );
}

function config(): GithubConfig {
  const token = process.env.GITHUB_TOKEN;
  const owner = process.env.GITHUB_OWNER;
  const repo = process.env.GITHUB_REPO;
  if (!token || !owner || !repo) {
    throw new Error(
      "GitHub is not configured. Set GITHUB_TOKEN, GITHUB_OWNER and GITHUB_REPO."
    );
  }
  return { token, owner, repo, branch: process.env.GITHUB_BRANCH || "master" };
}

async function gh<T>(
  cfg: GithubConfig,
  path: string,
  init?: { method?: string; body?: unknown }
): Promise<T> {
  const response = await fetch(`${API}/repos/${cfg.owner}/${cfg.repo}${path}`, {
    method: init?.method ?? "GET",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      "User-Agent": "vectorx-dashboard",
    },
    body: init?.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(
      `GitHub ${init?.method ?? "GET"} ${path} failed (${response.status}): ${detail.slice(0, 400)}`
    );
  }

  return (await response.json()) as T;
}

/**
 * Commits the given changes and deletions as one commit on the configured
 * branch. Returns the new commit SHA.
 */
export async function commitChanges({
  changes = [],
  deletions = [],
  message,
}: {
  changes?: FileChange[];
  deletions?: FileDeletion[];
  message: string;
}): Promise<string> {
  if (changes.length === 0 && deletions.length === 0) {
    throw new Error("Nothing to commit.");
  }

  const cfg = config();

  const ref = await gh<{ object: { sha: string } }>(
    cfg,
    `/git/ref/heads/${encodeURIComponent(cfg.branch)}`
  );
  const parentSha = ref.object.sha;

  const parentCommit = await gh<{ tree: { sha: string } }>(
    cfg,
    `/git/commits/${parentSha}`
  );

  const blobs = await Promise.all(
    changes.map(async (change) => {
      const blob = await gh<{ sha: string }>(cfg, "/git/blobs", {
        method: "POST",
        body: {
          content: change.content,
          encoding: change.encoding ?? "utf-8",
        },
      });
      return { path: change.path, sha: blob.sha };
    })
  );

  const tree = await gh<{ sha: string }>(cfg, "/git/trees", {
    method: "POST",
    body: {
      base_tree: parentCommit.tree.sha,
      tree: [
        ...blobs.map((blob) => ({
          path: blob.path,
          mode: "100644",
          type: "blob",
          sha: blob.sha,
        })),
        ...deletions.map((deletion) => ({
          path: deletion.path,
          mode: "100644",
          type: "blob",
          sha: null,
        })),
      ],
    },
  });

  const commit = await gh<{ sha: string }>(cfg, "/git/commits", {
    method: "POST",
    body: { message, tree: tree.sha, parents: [parentSha] },
  });

  await gh(cfg, `/git/refs/heads/${encodeURIComponent(cfg.branch)}`, {
    method: "PATCH",
    body: { sha: commit.sha },
  });

  return commit.sha;
}
