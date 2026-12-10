"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/brand/BrandMark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight } from "lucide-react";
import { clsx } from "clsx";

const PUBLIC_LINKS = [
  { label: "Features", href: "/features" },
  { label: "Scanner Flow", href: "/how-it-works" },
  { label: "WhatsApp Demo", href: "/whatsapp" },
  { label: "Case Study", href: "/case-study" },
  { label: "Methodology", href: "/about" },
];

export const PublicHeader: React.FC = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="focus-visible:outline-none">
          <BrandMark size="md" />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {PUBLIC_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "relative py-1 text-sm font-medium transition-colors",
                  active
                    ? "text-foreground font-semibold after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:bg-[#D96B27]"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>
          <Link href="/scan" className="hidden md:inline-flex">
            <Button variant="ghost" size="sm" className="rounded-full">
              Scanner
            </Button>
          </Link>
          <Link href="/dashboard?demo=1">
            <Button size="sm" className="gap-1.5 rounded-full bg-[#0F211B] text-[#FAF9F5] hover:bg-[#19352c] dark:bg-[#9AD18B] dark:text-[#0F211B]">
              Explore Live Demo <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden rounded-xl border border-border bg-card p-2 text-foreground"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-card px-4 py-4 space-y-2">
          {PUBLIC_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={clsx(
                "block rounded-xl px-3.5 py-2.5 text-sm font-medium",
                pathname === link.href
                  ? "bg-secondary text-foreground font-semibold"
                  : "text-muted-foreground hover:bg-secondary/60"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 flex items-center justify-between border-t border-border">
            <ThemeToggle />
            <Link href="/login" onClick={() => setMobileOpen(false)}>
              <Button variant="outline" size="sm">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
