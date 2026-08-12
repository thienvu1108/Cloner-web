import type { ThemeContent } from "@/types/cms";
import { DEFAULT_BODY_FONT, DEFAULT_HEADING_FONT, resolveFont } from "@/lib/fonts";

/**
 * Turns theme.json into a `:root` override block. The defaults in globals.css
 * stay as a fallback so the site still renders if a value is missing.
 */
export function themeToCss(theme: ThemeContent): string {
  const heading = resolveFont(theme.fonts.heading, DEFAULT_HEADING_FONT);
  const body = resolveFont(theme.fonts.body, DEFAULT_BODY_FONT);
  const t = theme.typography;
  const c = theme.colors;

  const declarations: string[] = [
    `--brand: ${c.brand}`,
    `--brand-dark: ${c.brandDark}`,
    `--ink: ${c.ink}`,
    `--khaki: ${c.khaki}`,
    `--grey-section: ${c.greySection}`,
    `--background: ${c.background}`,
    `--foreground: ${c.foreground}`,
    `--border: ${c.border}`,
    `--input: ${c.input}`,
    `--muted: ${c.muted}`,
    `--muted-foreground: ${c.mutedForeground}`,
    // shadcn tokens that should track the brand colour
    `--primary: ${c.brand}`,
    `--ring: ${c.brand}`,
    `--card: ${c.background}`,
    `--card-foreground: ${c.foreground}`,
    `--popover: ${c.background}`,
    `--popover-foreground: ${c.foreground}`,
    `--secondary: ${c.greySection}`,
    `--secondary-foreground: ${c.foreground}`,
    `--accent: ${c.khaki}`,
    `--accent-foreground: ${c.foreground}`,
    `--radius: ${theme.radius}`,
    `--font-display: var(${heading.cssVar})`,
    `--font-body: var(${body.cssVar})`,
    `--heading-weight: ${t.headingWeight}`,
    `--heading-letter-spacing: ${t.headingLetterSpacing}`,
    `--heading-transform: ${t.headingUppercase ? "uppercase" : "none"}`,
  ];

  const rootBlock = `:root{${declarations.join(";")};}`;
  const scale = Number(t.baseScale);
  const scaleBlock =
    Number.isFinite(scale) && scale > 0 && scale !== 1
      ? `html{font-size:${(scale * 100).toFixed(2)}%;}`
      : "";

  return rootBlock + scaleBlock;
}

/** Classes that must be on <html> for the selected font variables to resolve. */
export function themeFontClasses(theme: ThemeContent): string {
  const heading = resolveFont(theme.fonts.heading, DEFAULT_HEADING_FONT);
  const body = resolveFont(theme.fonts.body, DEFAULT_BODY_FONT);
  return heading.variableClass === body.variableClass
    ? heading.variableClass
    : `${heading.variableClass} ${body.variableClass}`;
}
