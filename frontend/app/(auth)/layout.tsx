import React from "react";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col botanical-surface">
      <PublicHeader />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-5">
          <div className="text-center space-y-1.5">
            <h1 className="font-display text-3xl font-semibold text-foreground">
              Welcome to NutriChat
            </h1>
            <p className="text-xs text-muted-foreground">
              Sign in for backend persistence, or jump directly into the populated demo workspace.
            </p>
          </div>
          {children}
          <p className="text-center text-xs text-muted-foreground">
            <Link href="/dashboard?demo=1" className="text-primary font-semibold hover:underline">
              Continue without signing in →
            </Link>
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
