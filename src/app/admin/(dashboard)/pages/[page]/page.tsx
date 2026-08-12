import { notFound } from "next/navigation";
import { getBlogIndex, getHome, getPestControl } from "@/lib/cms";
import { ContentForm } from "@/components/admin/ContentForm";
import type { JsonValue } from "@/components/admin/JsonEditor";

export const dynamic = "force-dynamic";

const PAGES = {
  home: {
    load: getHome,
    title: "Home page",
    description: "Every section of the landing page, in the order it appears.",
  },
  "pest-control": {
    load: getPestControl,
    title: "Pest control page",
    description: "Content for /pest-control, including the pest grid and FAQ.",
  },
  blog: {
    load: getBlogIndex,
    title: "Blog index",
    description: "Heading and intro shown above the list of posts.",
  },
} as const;

type PageKey = keyof typeof PAGES;

export default async function AdminPageEditor({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  if (!(page in PAGES)) notFound();

  const entry = PAGES[page as PageKey];
  const data = await entry.load();

  return (
    <ContentForm
      target={page}
      initial={data as unknown as JsonValue}
      title={entry.title}
      description={entry.description}
    />
  );
}
