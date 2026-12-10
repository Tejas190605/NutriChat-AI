"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { ShieldAlert } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <AppShell>
        <div className="py-20 text-center text-sm text-muted-foreground">
          Verifying administrative permissions...
        </div>
      </AppShell>
    );
  }

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <AppShell>
        <div className="mx-auto max-w-lg py-16 text-center editorial-card p-8 space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-foreground">
            Administrator access required
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Operational telemetry and user management are restricted to authenticated
            administrators. Guest demo sessions do not have access to administrative operations.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link href="/dashboard?demo=1">
              <Button variant="outline">Return to Today</Button>
            </Link>
            <Link href="/login">
              <Button>Sign In as Admin</Button>
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  return <AppShell>{children}</AppShell>;
}
