import { getSite } from "@/lib/cms";
import { ContentForm } from "@/components/admin/ContentForm";
import type { JsonValue } from "@/components/admin/JsonEditor";

export const dynamic = "force-dynamic";

export default async function AdminSitePage() {
  const site = await getSite();

  return (
    <ContentForm
      target="site"
      initial={site as unknown as JsonValue}
      title="Brand & navigation"
      description="Applies to every page: the wordmark, phone number, header menu, footer and default SEO."
    />
  );
}
