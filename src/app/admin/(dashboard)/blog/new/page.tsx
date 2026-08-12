import { getSite } from "@/lib/cms";
import { PostEditor } from "@/components/admin/PostEditor";
import type { BlogPost } from "@/types/cms";

export const dynamic = "force-dynamic";

export default async function AdminNewPostPage() {
  const site = await getSite();

  // Computed on the server so the client does not hydrate a different date.
  const today = new Date().toISOString().slice(0, 10);

  const blank: BlogPost = {
    slug: "",
    title: "",
    excerpt: "",
    coverImage: "",
    coverAlt: "",
    date: today,
    author: `${site.brand.name} Team`,
    status: "draft",
    body: "",
    seo: { title: "", description: "" },
  };

  return <PostEditor initial={blank} mode="create" />;
}
