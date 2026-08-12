"use client";

import { useEffect, useState } from "react";
import type { ThemeContent } from "@/types/cms";
import { ColorField } from "@/components/admin/ColorField";
import { SaveStatus, type SaveState } from "@/components/admin/SaveStatus";

export interface FontOption {
  name: string;
  category: string;
  vietnamese: boolean;
  previewStack: string;
}

const COLOR_FIELDS: { key: keyof ThemeContent["colors"]; label: string }[] = [
  { key: "brand", label: "Brand (buttons, links, accents)" },
  { key: "brandDark", label: "Brand hover" },
  { key: "ink", label: "Ink (headings, dark sections)" },
  { key: "khaki", label: "Warm section background" },
  { key: "greySection", label: "Grey section background" },
  { key: "background", label: "Page background" },
  { key: "foreground", label: "Body text" },
  { key: "border", label: "Borders" },
  { key: "input", label: "Input borders" },
  { key: "muted", label: "Muted background" },
  { key: "mutedForeground", label: "Muted text" },
];

const WEIGHTS = [400, 500, 600, 700, 800, 900];

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-6">
      <h2 className="mb-4 text-base font-semibold text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}

export function DesignForm({
  initial,
  fonts,
}: {
  initial: ThemeContent;
  fonts: FontOption[];
}) {
  const [theme, setTheme] = useState<ThemeContent>(initial);
  const [state, setState] = useState<SaveState>({ kind: "idle" });

  const dirty = JSON.stringify(theme) !== JSON.stringify(initial);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const setColor = (key: keyof ThemeContent["colors"], value: string) =>
    setTheme((current) => ({
      ...current,
      colors: { ...current.colors, [key]: value },
    }));

  const setTypography = <K extends keyof ThemeContent["typography"]>(
    key: K,
    value: ThemeContent["typography"][K]
  ) =>
    setTheme((current) => ({
      ...current,
      typography: { ...current.typography, [key]: value },
    }));

  const headingStack =
    fonts.find((font) => font.name === theme.fonts.heading)?.previewStack ??
    "sans-serif";
  const bodyStack =
    fonts.find((font) => font.name === theme.fonts.body)?.previewStack ??
    "sans-serif";

  async function save() {
    setState({ kind: "saving" });
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: "theme", data: theme }),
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
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-neutral-900">Design & fonts</h1>
        <p className="mt-1 text-sm text-neutral-500">
          These values drive the whole site. Colours accept any CSS colour; the
          picker appears for 6-digit hex.
        </p>
      </header>

      {/* Live preview */}
      <section
        className="overflow-hidden rounded-2xl border border-neutral-200"
        style={{
          background: theme.colors.background,
          color: theme.colors.foreground,
          fontFamily: bodyStack,
        }}
      >
        <div className="p-8">
          <p
            style={{
              fontFamily: headingStack,
              color: theme.colors.brand,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontWeight: 600,
              fontSize: "0.875rem",
            }}
          >
            Preview
          </p>
          <p
            className="mt-2"
            style={{
              fontFamily: headingStack,
              fontWeight: theme.typography.headingWeight,
              letterSpacing: theme.typography.headingLetterSpacing,
              textTransform: theme.typography.headingUppercase ? "uppercase" : "none",
              lineHeight: 0.95,
              fontSize: `${2.75 * theme.typography.baseScale}rem`,
              color: theme.colors.ink,
            }}
          >
            The best in pests.
          </p>
          <p
            className="mt-4 max-w-md"
            style={{ fontSize: `${1.0625 * theme.typography.baseScale}rem` }}
          >
            Body copy renders in the body font. Adjust the base scale to make the
            whole site larger or smaller.
          </p>
          <span
            className="mt-5 inline-block px-6 py-2.5 text-sm font-semibold text-white"
            style={{
              background: theme.colors.brand,
              borderRadius: `calc(${theme.radius} * 4)`,
            }}
          >
            Get a Free Quote
          </span>
          <div
            className="mt-6 border p-4"
            style={{
              background: theme.colors.khaki,
              borderColor: theme.colors.border,
              borderRadius: theme.radius,
              color: theme.colors.mutedForeground,
            }}
          >
            A card on the warm section background.
          </div>
        </div>
      </section>

      <Section title="Colours">
        <div className="grid gap-4 sm:grid-cols-2">
          {COLOR_FIELDS.map((field) => (
            <ColorField
              key={field.key}
              label={field.label}
              value={theme.colors[field.key]}
              onChange={(value) => setColor(field.key, value)}
            />
          ))}
        </div>
      </Section>

      <Section title="Fonts">
        <div className="grid gap-4 sm:grid-cols-2">
          {(["heading", "body"] as const).map((slot) => (
            <label key={slot} className="block">
              <span className="mb-1 block text-sm font-medium text-neutral-700">
                {slot === "heading" ? "Heading font" : "Body font"}
              </span>
              <select
                value={theme.fonts[slot]}
                onChange={(event) =>
                  setTheme((current) => ({
                    ...current,
                    fonts: { ...current.fonts, [slot]: event.target.value },
                  }))
                }
                className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
              >
                {fonts.map((font) => (
                  <option key={font.name} value={font.name}>
                    {font.name} ({font.category})
                    {font.vietnamese ? "" : " — no Vietnamese"}
                  </option>
                ))}
              </select>
              <span
                className="mt-2 block truncate text-2xl text-neutral-900"
                style={{
                  fontFamily:
                    slot === "heading" ? headingStack : bodyStack,
                }}
              >
                Tiếng Việt · Aa Bb Cc 123
              </span>
            </label>
          ))}
        </div>
        <p className="mt-3 text-xs text-neutral-500">
          Fonts marked “no Vietnamese” lack Vietnamese glyphs — the browser will
          substitute another typeface for accented characters.
        </p>
      </Section>

      <Section title="Typography & shape">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-neutral-700">
              Heading weight
            </span>
            <select
              value={theme.typography.headingWeight}
              onChange={(event) =>
                setTypography("headingWeight", Number(event.target.value))
              }
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-neutral-900"
            >
              {WEIGHTS.map((weight) => (
                <option key={weight} value={weight}>
                  {weight}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-neutral-700">
              Heading letter spacing
            </span>
            <input
              type="text"
              value={theme.typography.headingLetterSpacing}
              onChange={(event) =>
                setTypography("headingLetterSpacing", event.target.value)
              }
              placeholder="0em"
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 font-mono text-sm outline-none focus:border-neutral-900"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-neutral-700">
              Corner radius
            </span>
            <input
              type="text"
              value={theme.radius}
              onChange={(event) =>
                setTheme((current) => ({ ...current, radius: event.target.value }))
              }
              placeholder="0.625rem"
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 font-mono text-sm outline-none focus:border-neutral-900"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-neutral-700">
              Base text scale — {theme.typography.baseScale.toFixed(2)}×
            </span>
            <input
              type="range"
              min={0.85}
              max={1.25}
              step={0.05}
              value={theme.typography.baseScale}
              onChange={(event) =>
                setTypography("baseScale", Number(event.target.value))
              }
              className="mt-3 w-full"
            />
          </label>

          <label className="flex items-center gap-2 text-sm font-medium text-neutral-700">
            <input
              type="checkbox"
              checked={theme.typography.headingUppercase}
              onChange={(event) =>
                setTypography("headingUppercase", event.target.checked)
              }
              className="h-4 w-4 rounded border-neutral-300"
            />
            Uppercase display headings
          </label>
        </div>
      </Section>

      <div className="sticky bottom-0 flex flex-wrap items-center gap-3 rounded-2xl border border-neutral-200 bg-white/95 p-4 backdrop-blur">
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
            setTheme(initial);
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
