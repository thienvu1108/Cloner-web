"use client";

import { useEffect, useState } from "react";
import { JsonEditor, type JsonValue } from "@/components/admin/JsonEditor";
import { SaveStatus, type SaveState } from "@/components/admin/SaveStatus";

export function ContentForm({
  target,
  initial,
  title,
  description,
}: {
  target: string;
  initial: JsonValue;
  title: string;
  description?: string;
}) {
  const [value, setValue] = useState<JsonValue>(initial);
  const [state, setState] = useState<SaveState>({ kind: "idle" });

  const dirty = JSON.stringify(value) !== JSON.stringify(initial);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function save() {
    setState({ kind: "saving" });
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, data: value }),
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
    } catch {
      setState({ kind: "error", message: "Network error. Nothing was saved." });
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-neutral-900">{title}</h1>
        {description && (
          <p className="mt-1 text-sm text-neutral-500">{description}</p>
        )}
      </header>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6">
        <JsonEditor value={value} onChange={setValue} />
      </div>

      <div className="sticky bottom-0 mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-neutral-200 bg-white/95 p-4 backdrop-blur">
        <button
          type="button"
          onClick={save}
          disabled={!dirty || state.kind === "saving"}
          className="rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-neutral-700 disabled:opacity-40"
        >
          {state.kind === "saving" ? "Saving…" : "Save changes"}
        </button>
        <button
          type="button"
          onClick={() => {
            setValue(initial);
            setState({ kind: "idle" });
          }}
          disabled={!dirty || state.kind === "saving"}
          className="rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 disabled:opacity-40"
        >
          Discard
        </button>
        <SaveStatus state={state} dirty={dirty} />
      </div>
    </div>
  );
}
