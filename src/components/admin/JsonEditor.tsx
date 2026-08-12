"use client";

import { useRef } from "react";
import { MediaInput } from "@/components/admin/MediaInput";

export type JsonValue =
  | string
  | number
  | boolean
  | JsonValue[]
  | { [key: string]: JsonValue };

const IMAGE_KEY = /(image|icon|logo|favicon|cover|src|photo|badge)/i;
const LONG_TEXT_KEY =
  /(description|body|answer|desc|text|intro|excerpt|tagline|copyright|content)/i;
const URL_KEY = /^(href|url|link)$/i;

/** "textBeforePhone" -> "Text before phone" */
function labelize(key: string): string {
  const spaced = key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[-_]+/g, " ")
    .trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function isLongText(key: string, value: string): boolean {
  return value.length > 90 || value.includes("\n") || LONG_TEXT_KEY.test(key);
}

/** An empty value of the same shape, used as the template for "Add item". */
function blankLike(value: JsonValue): JsonValue {
  if (Array.isArray(value)) return [];
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, inner]) => [key, blankLike(inner)])
    );
  }
  if (typeof value === "number") return 0;
  if (typeof value === "boolean") return false;
  return "";
}

/** Short preview used as an array item's heading. */
function summarise(value: JsonValue): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return `${value.length} items`;
  const candidate = ["label", "title", "heading", "name", "question", "headline"]
    .map((key) => value[key])
    .find((entry) => typeof entry === "string" && entry.trim() !== "");
  return typeof candidate === "string" ? candidate : "";
}

const inputClass =
  "w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900";

function ScalarField({
  fieldKey,
  value,
  onChange,
}: {
  fieldKey: string;
  value: string | number | boolean;
  onChange: (next: JsonValue) => void;
}) {
  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-2 text-sm text-neutral-700">
        <input
          type="checkbox"
          checked={value}
          onChange={(event) => onChange(event.target.checked)}
          className="h-4 w-4 rounded border-neutral-300"
        />
        {value ? "On" : "Off"}
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <input
        type="number"
        value={value}
        step="any"
        onChange={(event) => {
          const parsed = Number(event.target.value);
          onChange(Number.isFinite(parsed) ? parsed : 0);
        }}
        className={inputClass}
      />
    );
  }

  if (IMAGE_KEY.test(fieldKey)) {
    return <MediaInput value={value} onChange={onChange} />;
  }

  if (isLongText(fieldKey, value)) {
    return (
      <textarea
        value={value}
        rows={Math.min(10, Math.max(3, Math.ceil(value.length / 70)))}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} resize-y leading-relaxed`}
      />
    );
  }

  return (
    <input
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={URL_KEY.test(fieldKey) ? "/path or https://…" : undefined}
      className={URL_KEY.test(fieldKey) ? `${inputClass} font-mono` : inputClass}
    />
  );
}

function ArrayEditor({
  fieldKey,
  value,
  onChange,
  depth,
}: {
  fieldKey: string;
  value: JsonValue[];
  onChange: (next: JsonValue) => void;
  depth: number;
}) {
  // Captured once so removing every item still leaves a shape to add from.
  const template = useRef<JsonValue>(
    value.length > 0 ? blankLike(value[0]) : ""
  );

  const replace = (index: number, next: JsonValue) => {
    const copy = [...value];
    copy[index] = next;
    onChange(copy);
  };

  const remove = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const move = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= value.length) return;
    const copy = [...value];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  };

  const add = () => {
    onChange([...value, structuredClone(template.current)]);
  };

  return (
    <div className="space-y-2">
      {value.map((item, index) => {
        const scalar = typeof item !== "object" || item === null;
        return (
          <div
            key={index}
            className="rounded-lg border border-neutral-200 bg-neutral-50 p-3"
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="min-w-0 flex-1 truncate text-xs font-medium text-neutral-500">
                {index + 1}. {summarise(item)}
              </span>
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                aria-label="Move up"
                className="rounded px-1.5 py-0.5 text-xs text-neutral-500 hover:bg-neutral-200 disabled:opacity-30"
              >
                ↑
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                disabled={index === value.length - 1}
                aria-label="Move down"
                className="rounded px-1.5 py-0.5 text-xs text-neutral-500 hover:bg-neutral-200 disabled:opacity-30"
              >
                ↓
              </button>
              <button
                type="button"
                onClick={() => remove(index)}
                className="rounded px-1.5 py-0.5 text-xs font-medium text-red-600 hover:bg-red-50"
              >
                Remove
              </button>
            </div>

            {scalar ? (
              <ScalarField
                fieldKey={fieldKey}
                value={item as string | number | boolean}
                onChange={(next) => replace(index, next)}
              />
            ) : (
              <JsonEditor
                value={item}
                onChange={(next) => replace(index, next)}
                depth={depth + 1}
              />
            )}
          </div>
        );
      })}

      <button
        type="button"
        onClick={add}
        className="rounded-lg border border-dashed border-neutral-300 px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:border-neutral-500 hover:text-neutral-900"
      >
        + Add item
      </button>
    </div>
  );
}

/**
 * Renders a form for any nested JSON content object. Field types are inferred
 * from the value and the key name, so new content fields get an editor for
 * free once they exist in the JSON file.
 */
export function JsonEditor({
  value,
  onChange,
  depth = 0,
}: {
  value: JsonValue;
  onChange: (next: JsonValue) => void;
  depth?: number;
}) {
  if (typeof value !== "object" || value === null) {
    return <ScalarField fieldKey="" value={value} onChange={onChange} />;
  }

  if (Array.isArray(value)) {
    return (
      <ArrayEditor fieldKey="" value={value} onChange={onChange} depth={depth} />
    );
  }

  const entries = Object.entries(value);

  return (
    <div className="space-y-4">
      {entries.map(([key, child]) => {
        const set = (next: JsonValue) => onChange({ ...value, [key]: next });
        const isBranch = typeof child === "object" && child !== null;

        if (Array.isArray(child)) {
          return (
            <details key={key} open={depth < 1} className="group">
              <summary className="cursor-pointer list-none text-sm font-semibold text-neutral-900 marker:content-none">
                <span className="mr-1.5 inline-block transition-transform group-open:rotate-90">
                  ›
                </span>
                {labelize(key)}
                <span className="ml-2 text-xs font-normal text-neutral-400">
                  {child.length} item{child.length === 1 ? "" : "s"}
                </span>
              </summary>
              <div className="mt-2 pl-4">
                <ArrayEditor
                  fieldKey={key}
                  value={child}
                  onChange={set}
                  depth={depth + 1}
                />
              </div>
            </details>
          );
        }

        if (isBranch) {
          return (
            <details key={key} open={depth < 1} className="group">
              <summary className="cursor-pointer list-none text-sm font-semibold text-neutral-900 marker:content-none">
                <span className="mr-1.5 inline-block transition-transform group-open:rotate-90">
                  ›
                </span>
                {labelize(key)}
              </summary>
              <div className="mt-3 border-l-2 border-neutral-200 pl-4">
                <JsonEditor value={child} onChange={set} depth={depth + 1} />
              </div>
            </details>
          );
        }

        // A div rather than a label: some scalar editors render their own
        // label or a button, and nested labels are invalid.
        return (
          <div key={key}>
            <span className="mb-1 block text-sm font-medium text-neutral-700">
              {labelize(key)}
            </span>
            <ScalarField fieldKey={key} value={child} onChange={set} />
          </div>
        );
      })}
    </div>
  );
}
