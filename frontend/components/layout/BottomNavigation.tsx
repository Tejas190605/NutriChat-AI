"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SunMedium, BookOpen, Camera, Apple, BarChart3 } from "lucide-react";
import { clsx } from "clsx";

const mobileNavItems = [
  { label: "Today", href: "/dashboard", icon: SunMedium },
  { label: "Diary", href: "/diary", icon: BookOpen },
  { label: "Scan", href: "/scan", icon: Camera },
  { label: "Explore", href: "/foods", icon: Apple },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
];

export const BottomNavigation: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-border bg-card/95 backdrop-blur-xl flex items-center justify-around z-40 px-2">
      {mobileNavItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              "flex flex-col items-center justify-center w-full py-1 text-[10px] font-semibold transition-colors",
              isActive ? "text-primary font-bold" : "text-muted-foreground"
            )}
          >
            <Icon className="h-5 w-5 mb-0.5" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
