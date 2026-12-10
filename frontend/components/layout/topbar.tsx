"use client";

import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { ThemeToggle } from "./theme-toggle";
import { LogOut, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Topbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="h-16 border-b border-border bg-background/90 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="text-xs font-semibold text-muted-foreground">
        NutriChat Workspace
      </div>
      <div className="flex items-center gap-3">
        <ThemeToggle />
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-1.5 text-xs">
          <UserIcon className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="font-semibold text-foreground">
            {isAuthenticated ? user?.full_name || "Account User" : "Guest Demo"}
          </span>
        </div>
        {isAuthenticated && (
          <Button variant="outline" size="sm" onClick={() => logout()} className="gap-1.5">
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </Button>
        )}
      </div>
    </header>
  );
};
