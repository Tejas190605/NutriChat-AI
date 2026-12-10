"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";

export default function UsersProtectedPage() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="mx-auto max-w-lg py-14 text-center editorial-card p-8 space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="h-6 w-6" />
        </div>
        <h1 className="font-display text-2xl font-semibold text-foreground">
          Administrator access required
        </h1>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Registered user directories are restricted to authorized administrator sessions.
        </p>
        <div className="flex justify-center gap-3">
          <Link href="/dashboard?demo=1">
            <Button variant="outline" size="sm">Return to Today</Button>
          </Link>
          <Link href="/login">
            <Button size="sm">Sign In</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="editorial-card p-6 space-y-2">
      <h1 className="font-display text-2xl font-semibold">Users Directory</h1>
      <p className="text-xs text-muted-foreground">
        Authenticated as administrator ({user.email}). Query <code>/api/v1/users</code> via admin tools.
      </p>
    </div>
  );
}
