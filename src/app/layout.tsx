import type { Metadata } from "next";
import "./globals.css";
import { getSite, getTheme } from "@/lib/cms";
import { themeFontClasses, themeToCss } from "@/lib/theme";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: site.seo.title,
    description: site.seo.description,
    icons: {
      icon: [
        { url: "/seo/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/seo/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: "/seo/apple-touch-icon.png",
      shortcut: "/favicon.ico",
    },
    openGraph: {
      title: site.seo.title,
      description: site.seo.description,
      type: "website",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = await getTheme();

  return (
    <html lang="en" className={`${themeFontClasses(theme)} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* React 19 hoists this into <head>; it overrides the defaults in globals.css. */}
        <style href="vx-theme-tokens" precedence="high">
          {themeToCss(theme)}
        </style>
        {children}
      </body>
    </html>
  );
}
