import Link from "next/link";
import { getSite } from "@/lib/cms";
import { persistMode } from "@/lib/persist";
import { AdminNav } from "@/components/admin/AdminNav";
import { LogoutButton } from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const site = await getSite();
  const mode = persistMode();

  return (
    <div className="flex flex-1 flex-col lg:flex-row">
      <aside className="shrink-0 border-b border-neutral-200 bg-white lg:w-64 lg:border-r lg:border-b-0">
        <div className="flex items-center justify-between p-5 lg:block">
          <div>
            <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase">
              Dashboard
            </p>
            <p className="mt-0.5 text-lg font-semibold text-neutral-900">
              {site.brand.name}
            </p>
          </div>
          <Link
            href="/"
            target="_blank"
            className="text-sm text-neutral-500 underline-offset-2 hover:text-neutral-900 hover:underline lg:mt-2 lg:block"
          >
            View site ↗
          </Link>
        </div>

        <AdminNav />

        <div className="space-y-3 p-5">
          <div
            className={
              mode === "github"
                ? "rounded-lg bg-emerald-50 p-3 text-xs text-emerald-900"
                : "rounded-lg bg-amber-50 p-3 text-xs text-amber-900"
            }
          >
            {mode === "github" ? (
              <>
                <p className="font-semibold">Publishing to GitHub</p>
                <p className="mt-1">
                  Saves commit to the repo. The live site updates after the
                  deployment finishes, usually under a minute.
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold">Local mode</p>
                <p className="mt-1">
                  Saves write to files on this machine. Set the GitHub env vars to
                  publish to the live site.
                </p>
              </>
            )}
          </div>
          <LogoutButton />
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 lg:p-10">{children}</main>
    </div>
  );
}
