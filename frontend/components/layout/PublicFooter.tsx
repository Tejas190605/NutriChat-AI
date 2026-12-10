import React from "react";
import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";

export const PublicFooter: React.FC = () => {
  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <BrandMark size="md" showTagline />
            <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
              NutriChat AI is an interactive food intelligence platform built to make everyday
              nutrition visual, understandable, and approachable — without clinical jargon or
              sign-up friction.
            </p>
            <p className="text-[11px] text-muted-foreground">
              Nutritional outputs are estimates for informational &amp; portfolio demonstration
              only, not medical advice.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Explore Product
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link href="/dashboard?demo=1" className="hover:text-foreground transition-colors">
                  Interactive Demo
                </Link>
              </li>
              <li>
                <Link href="/scan" className="hover:text-foreground transition-colors">
                  AI Meal Scanner
                </Link>
              </li>
              <li>
                <Link href="/meal-lab" className="hover:text-foreground transition-colors">
                  Portion Lab &amp; 25 Scenarios
                </Link>
              </li>
              <li>
                <Link href="/whatsapp" className="hover:text-foreground transition-colors">
                  WhatsApp Workflow Demo
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="hover:text-foreground transition-colors">
                  Nutrition Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Project &amp; Legal
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <Link href="/case-study" className="hover:text-foreground transition-colors font-semibold text-foreground">
                  UI/UX Case Study
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-foreground transition-colors">
                  Methodology &amp; Pipeline
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  About NutriChat
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/Tejas190605/NutriChat-AI"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground transition-colors"
                >
                  GitHub Repository
                </a>
              </li>
              <li className="pt-1 flex flex-wrap gap-3">
                <Link href="/privacy" className="hover:text-foreground transition-colors">
                  Privacy
                </Link>
                <Link href="/terms" className="hover:text-foreground transition-colors">
                  Terms
                </Link>
                <Link href="/data-deletion" className="hover:text-foreground transition-colors">
                  Data Deletion
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© 2026 NutriChat AI · Built by Tejas Sawant</span>
          <span>Light-first editorial food intelligence · WCAG 2.2 AA conscious</span>
        </div>
      </div>
    </footer>
  );
};
