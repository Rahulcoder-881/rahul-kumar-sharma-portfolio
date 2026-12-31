import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { isDatabaseConfigured, isSessionSecretConfigured } from "@/lib/env";

export const metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--bg-primary)] px-4 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[580px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/15 blur-[130px]"
      />
      <div className="relative mb-6 w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[#8B5CF6]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>
      </div>
      <div className="relative flex w-full justify-center">
        <React.Suspense
          fallback={
            <div className="card-premium h-80 w-full max-w-md animate-pulse rounded-2xl" />
          }
        >
          <LoginForm
            dbConfigured={isDatabaseConfigured()}
            authConfigured={isSessionSecretConfigured()}
          />
        </React.Suspense>
      </div>
    </main>
  );
}
