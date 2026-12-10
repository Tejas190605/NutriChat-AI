import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code2, Layers, Shield, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Motivation, methodology, and engineering stack behind NutriChat AI V2 by Tejas Sawant.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 botanical-surface py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-3">
            <Badge variant="neutral">About NutriChat AI</Badge>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-foreground">
              Making nutrition awareness calm, visual, and practical for everyday meals.
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Created by Tejas Sawant as a full-stack nutrition intelligence platform and redesigned
              in V2 to move away from cluttered admin tables toward a warm, consumer-grade food
              companion — with particular care for Indian home-cooked dishes alongside international
              meals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="editorial-card p-6 space-y-2">
              <Layers className="h-5 w-5 text-primary" />
              <h2 className="font-display text-xl font-semibold">Frontend Architecture</h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Next.js 15 App Router, React 19, TypeScript, Tailwind CSS with CSS custom
                properties, Framer Motion (respecting <code>prefers-reduced-motion</code>), Recharts,
                and centralized nutrition calculation utilities.
              </p>
            </div>
            <div className="editorial-card p-6 space-y-2">
              <Code2 className="h-5 w-5 text-tangerine" />
              <h2 className="font-display text-xl font-semibold">Backend Architecture</h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                FastAPI, async SQLAlchemy + Alembic PostgreSQL migrations, Redis caching and
                webhook deduplication, JWT RBAC, Gemini multimodal nutrition engine, and Meta
                WhatsApp Cloud API webhook handlers.
              </p>
            </div>
            <div className="editorial-card p-6 space-y-2">
              <Shield className="h-5 w-5 text-primary" />
              <h2 className="font-display text-xl font-semibold">Honest Portfolio Scope</h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Public demo data uses 3 synthetic user profiles, 25 nutrition scenarios, and 30
                days of generated history stored locally in your browser. Outbound WhatsApp delivery
                requires Business verification; an interactive simulator demonstrates the full flow.
              </p>
            </div>
            <div className="editorial-card p-6 space-y-2">
              <Sparkles className="h-5 w-5 text-tangerine" />
              <h2 className="font-display text-xl font-semibold">Design Case Study</h2>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Inspect the complete before-and-after UX audit, visual identity decisions, and
                AI-assisted engineering process on the public case study page.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard?demo=1">
              <Button size="lg" className="gap-2">
                Explore Live Demo <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/case-study">
              <Button variant="outline" size="lg">
                Read Case Study
              </Button>
            </Link>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
