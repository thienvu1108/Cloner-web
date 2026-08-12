"use client";

export type SaveState =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "saved"; mode: "github" | "local" }
  | { kind: "error"; message: string };

export function SaveStatus({ state, dirty }: { state: SaveState; dirty: boolean }) {
  if (state.kind === "error") {
    return <p className="text-sm text-red-600">{state.message}</p>;
  }

  if (state.kind === "saved" && !dirty) {
    return (
      <p className="text-sm text-emerald-700">
        {state.mode === "github"
          ? "Committed. The live site updates once the deployment finishes (usually under a minute)."
          : "Saved to local files. Reload the site to see the change."}
      </p>
    );
  }

  if (dirty) {
    return <p className="text-sm text-amber-700">Unsaved changes</p>;
  }

  return <p className="text-sm text-neutral-400">No changes</p>;
}
