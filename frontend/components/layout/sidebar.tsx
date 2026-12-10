"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SunMedium, Camera, BookOpen, Apple, BarChart3 } from "lucide-react";
import { clsx } from "clsx";

export const navItems = [
  { label: "Today", href: "/dashboard", icon: SunMedium },
  { label: "Scan Meal", href: "/scan", icon: Camera },
  { label: "Food Diary", href: "/diary", icon: BookOpen },
  { label: "Explore Foods", href: "/foods", icon: Apple },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  return (
    <aside className="w-60 border-r border-border bg-card p-4 space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors",
              active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"
            )}
          >
            <Icon className="h-4 w-4" />
            {item.label}
          </Link>
        );
      })}
    </aside>
  );
};
