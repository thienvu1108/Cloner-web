import { getTheme } from "@/lib/cms";
import { FONT_REGISTRY } from "@/lib/fonts";
import { DesignForm, type FontOption } from "@/components/admin/DesignForm";

export const dynamic = "force-dynamic";

// Loaded only on this admin page so the font picker can preview families the
// public site is not currently using.
const GOOGLE_FONTS_PREVIEW =
  "https://fonts.googleapis.com/css2" +
  "?family=Anton" +
  "&family=Archivo:wght@400;700" +
  "&family=Bebas+Neue" +
  "&family=Be+Vietnam+Pro:wght@400;700" +
  "&family=Hanken+Grotesk:wght@400;700" +
  "&family=Inter:wght@400;700" +
  "&family=Lora:wght@400;700" +
  "&family=Montserrat:wght@400;700" +
  "&family=Open+Sans:wght@400;700" +
  "&family=Oswald:wght@400;700" +
  "&family=Playfair+Display:wght@400;700" +
  "&family=Roboto:wght@400;700" +
  "&display=swap";

export default async function AdminDesignPage() {
  const theme = await getTheme();

  const fonts: FontOption[] = Object.values(FONT_REGISTRY).map((font) => ({
    name: font.name,
    category: font.category,
    vietnamese: font.vietnamese,
    previewStack: font.previewStack,
  }));

  return (
    <>
      <link rel="stylesheet" href={GOOGLE_FONTS_PREVIEW} />
      <DesignForm initial={theme} fonts={fonts} />
    </>
  );
}
