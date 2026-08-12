import { Suspense } from "react";
import { isAuthConfigured } from "@/lib/auth";
import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default function LoginPage() {
  const configured = isAuthConfigured();

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-semibold text-neutral-900">Dashboard login</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Enter the admin password to manage the site.
        </p>

        {configured ? (
          <Suspense fallback={<div className="mt-6 h-40" />}>
            <LoginForm />
          </Suspense>
        ) : (
          <div className="mt-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <p className="font-medium">Dashboard not configured</p>
            <p className="mt-1">
              Set <code className="font-mono">ADMIN_PASSWORD</code> and{" "}
              <code className="font-mono">AUTH_SECRET</code> in your environment,
              then reload this page.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
