import {
  Anton,
  Archivo,
  Be_Vietnam_Pro,
  Bebas_Neue,
  Hanken_Grotesk,
  Inter,
  Lora,
  Montserrat,
  Open_Sans,
  Oswald,
  Playfair_Display,
  Roboto,
} from "next/font/google";

// next/font requires literal, module-scope declarations, so the set of
// selectable fonts is fixed at build time. Only the two fonts referenced by
// theme.json get their `variable` class applied, so unused families are never
// downloaded by the browser.

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin", "vietnamese"],
  weight: "400",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam-pro",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export interface FontEntry {
  /** Display name, also the key stored in theme.json. */
  name: string;
  /** The CSS variable the font is bound to, e.g. "--font-oswald". */
  cssVar: string;
  /** Class that must be on <html> for the variable to resolve. */
  variableClass: string;
  category: "display" | "sans" | "serif";
  /** Whether the family ships Vietnamese glyphs. */
  vietnamese: boolean;
  /** Used for the dashboard preview, which cannot use next/font. */
  previewStack: string;
}

export const FONT_REGISTRY: Record<string, FontEntry> = {
  Oswald: {
    name: "Oswald",
    cssVar: "--font-oswald",
    variableClass: oswald.variable,
    category: "display",
    vietnamese: true,
    previewStack: "'Oswald', sans-serif",
  },
  Anton: {
    name: "Anton",
    cssVar: "--font-anton",
    variableClass: anton.variable,
    category: "display",
    vietnamese: true,
    previewStack: "'Anton', sans-serif",
  },
  "Bebas Neue": {
    name: "Bebas Neue",
    cssVar: "--font-bebas-neue",
    variableClass: bebasNeue.variable,
    category: "display",
    vietnamese: false,
    previewStack: "'Bebas Neue', sans-serif",
  },
  Archivo: {
    name: "Archivo",
    cssVar: "--font-archivo",
    variableClass: archivo.variable,
    category: "sans",
    vietnamese: true,
    previewStack: "'Archivo', sans-serif",
  },
  "Playfair Display": {
    name: "Playfair Display",
    cssVar: "--font-playfair-display",
    variableClass: playfairDisplay.variable,
    category: "serif",
    vietnamese: true,
    previewStack: "'Playfair Display', serif",
  },
  "Hanken Grotesk": {
    name: "Hanken Grotesk",
    cssVar: "--font-hanken-grotesk",
    variableClass: hankenGrotesk.variable,
    category: "sans",
    vietnamese: false,
    previewStack: "'Hanken Grotesk', sans-serif",
  },
  Inter: {
    name: "Inter",
    cssVar: "--font-inter",
    variableClass: inter.variable,
    category: "sans",
    vietnamese: true,
    previewStack: "'Inter', sans-serif",
  },
  "Be Vietnam Pro": {
    name: "Be Vietnam Pro",
    cssVar: "--font-be-vietnam-pro",
    variableClass: beVietnamPro.variable,
    category: "sans",
    vietnamese: true,
    previewStack: "'Be Vietnam Pro', sans-serif",
  },
  Montserrat: {
    name: "Montserrat",
    cssVar: "--font-montserrat",
    variableClass: montserrat.variable,
    category: "sans",
    vietnamese: true,
    previewStack: "'Montserrat', sans-serif",
  },
  Roboto: {
    name: "Roboto",
    cssVar: "--font-roboto",
    variableClass: roboto.variable,
    category: "sans",
    vietnamese: true,
    previewStack: "'Roboto', sans-serif",
  },
  "Open Sans": {
    name: "Open Sans",
    cssVar: "--font-open-sans",
    variableClass: openSans.variable,
    category: "sans",
    vietnamese: true,
    previewStack: "'Open Sans', sans-serif",
  },
  Lora: {
    name: "Lora",
    cssVar: "--font-lora",
    variableClass: lora.variable,
    category: "serif",
    vietnamese: true,
    previewStack: "'Lora', serif",
  },
};

export const FONT_NAMES = Object.keys(FONT_REGISTRY);

export const DEFAULT_HEADING_FONT = "Oswald";
export const DEFAULT_BODY_FONT = "Hanken Grotesk";

export function resolveFont(name: string, fallback: string): FontEntry {
  return FONT_REGISTRY[name] ?? FONT_REGISTRY[fallback];
}
