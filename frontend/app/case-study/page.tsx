import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, AlertTriangle, Layers, Cpu } from "lucide-react";

export const metadata: Metadata = {
  title: "UI/UX Design Case Study",
  description:
    "Complete before-and-after UI/UX redesign case study for NutriChat AI V2 by Tejas Sawant: research, visual identity, Meal Scanner, Portion Lab, accessibility, and engineering.",
};

const COLOR_SWATCHES = [
  { name: "Warm Ivory", hex: "#F8F6EF", role: "Editorial light canvas" },
  { name: "Forest Green", hex: "#183E32", role: "Primary brand & actions" },
  { name: "Fresh Sage", hex: "#B6D7A8", role: "Botanical accents & highlights" },
  { name: "Tangerine", hex: "#D96B27", role: "Energy & warm emphasis" },
  { name: "Soft Lavender", hex: "#8F82D1", role: "Dietary fat & secondary" },
  { name: "Midnight Forest", hex: "#101C18", role: "Dark-mode background" },
];

export default function CaseStudyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 botanical-surface py-12 sm:py-16">
        <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 1. Introduction */}
          <header className="space-y-4">
            <Badge variant="success">Vibe Coder Portfolio · UI/UX &amp; Frontend Case Study</Badge>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-foreground leading-tight">
              Transforming NutriChat AI from an administrative dashboard into a warm food intelligence companion.
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed max-w-3xl">
              By <strong className="text-foreground">Tejas Sawant</strong> · Inspecting the original
              dark-slate dashboard, diagnosing real usability bottlenecks, and shipping a multi-route
              consumer experience with interactive computer vision review, Portion Lab, and
              honest nutrition transparency.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/dashboard?demo=1">
                <Button className="gap-2">
                  Explore Live V2 Demo <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/scan">
                <Button variant="outline">Try Meal Scanner</Button>
              </Link>
            </div>
          </header>

          {/* 2. Personal Motivation & 3-4. Original UX Audit */}
          <section className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              1. Motivation &amp; Original Dashboard Audit
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Everyday Indian meals — dal, sabzi, chapatis, dosa, rajma chawal — are rarely well
              represented in Western calorie trackers, and cooking oil or katori size can shift
              totals dramatically. NutriChat V1 solved the backend engineering (FastAPI, PostgreSQL,
              Redis, Gemini, Meta WhatsApp webhooks), but its frontend looked like a dark developer
              admin console.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="editorial-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-secondary">
                  <Image
                    src="/case-study/before/02-dashboard-desktop.png"
                    alt="Original NutriChat V1 desktop dashboard showing dark admin styling and overloaded cards"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs font-semibold text-foreground">
                    Before (V1 Desktop Dashboard)
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Showed &ldquo;Tejas Admin / Administrator&rdquo; to guest visitors, fake
                    notification badge &ldquo;2&rdquo;, and crammed scenarios, food search, and
                    comparison tables onto one long scrolling screen.
                  </p>
                </div>
              </div>

              <div className="editorial-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-secondary">
                  <Image
                    src="/case-study/before/07-dashboard-mobile.png"
                    alt="Original NutriChat V1 mobile screen with horizontal profile selector overflow"
                    fill
                    className="object-contain bg-[#0b1120]"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs font-semibold text-foreground">
                    Before (V1 Mobile 390×844)
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Profile select input clipped off the right viewport edge, top search was
                    compressed, and Admin Operations sat inside consumer navigation.
                  </p>
                </div>
              </div>
            </div>

            <div className="editorial-card p-6 space-y-3">
              <h3 className="font-display text-xl font-semibold">Core UX Problems Identified</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-muted-foreground">
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-tangerine shrink-0 mt-0.5" />
                  <span>Unrelated workflows (25 scenarios, food search, comparison, tables) stacked in one route.</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-tangerine shrink-0 mt-0.5" />
                  <span>V1 Meal Analysis used a mock 1.5s timeout without editable ingredients, oil sliders, or sample plates.</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-tangerine shrink-0 mt-0.5" />
                  <span>V1 Analytics rendered an empty chart container when unauthenticated in demo mode.</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-tangerine shrink-0 mt-0.5" />
                  <span>Generic dark slate/neon-cyan aesthetic lacked food photography, warmth, and editorial rhythm.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* 5-6. Design Objectives & Information Architecture */}
          <section className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              2. Design Objectives &amp; Information Architecture
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Instead of forcing every module onto <code>/dashboard</code>, V2 separates public
              storytelling routes from focused, calm application workspaces backed by a shared
              client nutrition engine (<code>NutritionStateContext</code>).
            </p>

            {/* Original Inline SVG Information Architecture & Flow Diagram */}
            <div className="editorial-card p-6 space-y-3 overflow-x-auto">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                NutriChat V2 Route &amp; State Flow
              </p>
              <svg viewBox="0 0 860 220" className="w-full min-w-[640px] h-auto" role="img" aria-label="NutriChat V2 user flow diagram">
                <rect x="10" y="75" width="145" height="68" rx="14" fill="#183E32" />
                <text x="82" y="104" textAnchor="middle" fill="#F8F6EF" fontSize="13" fontWeight="600">Landing /</text>
                <text x="82" y="124" textAnchor="middle" fill="#B6D7A8" fontSize="11">1-Click Live Demo</text>

                <line x1="155" y1="109" x2="195" y2="109" stroke="#5F6E56" strokeWidth="2" />

                <rect x="195" y="75" width="150" height="68" rx="14" fill="#FFFDF8" stroke="#D5CEB8" strokeWidth="2" />
                <text x="270" y="104" textAnchor="middle" fill="#17221D" fontSize="13" fontWeight="600">Today /dashboard</text>
                <text x="270" y="124" textAnchor="middle" fill="#5F6E56" fontSize="11">Calorie Ring &amp; Meals</text>

                <line x1="345" y1="95" x2="395" y2="46" stroke="#5F6E56" strokeWidth="2" />
                <line x1="345" y1="109" x2="395" y2="109" stroke="#5F6E56" strokeWidth="2" />
                <line x1="345" y1="124" x2="395" y2="172" stroke="#5F6E56" strokeWidth="2" />

                <rect x="395" y="12" width="195" height="58" rx="14" fill="#EAF3E4" stroke="#B6D7A8" strokeWidth="2" />
                <text x="492" y="38" textAnchor="middle" fill="#183E32" fontSize="13" fontWeight="600">Scan Meal /scan</text>
                <text x="492" y="56" textAnchor="middle" fill="#47554C" fontSize="11">Hotspots + Oil &amp; Gram Review</text>

                <rect x="395" y="80" width="195" height="58" rx="14" fill="#FFFDF8" stroke="#D5CEB8" strokeWidth="2" />
                <text x="492" y="106" textAnchor="middle" fill="#17221D" fontSize="13" fontWeight="600">Portion Lab /meal-lab</text>
                <text x="492" y="124" textAnchor="middle" fill="#47554C" fontSize="11">25 Scenarios + Builder</text>

                <rect x="395" y="148" width="195" height="58" rx="14" fill="#FFFDF8" stroke="#D5CEB8" strokeWidth="2" />
                <text x="492" y="174" textAnchor="middle" fill="#17221D" fontSize="13" fontWeight="600">WhatsApp /whatsapp</text>
                <text x="492" y="192" textAnchor="middle" fill="#47554C" fontSize="11">7-Step Workflow Simulator</text>

                <line x1="590" y1="41" x2="645" y2="109" stroke="#D96B27" strokeWidth="2" />
                <line x1="590" y1="109" x2="645" y2="109" stroke="#D96B27" strokeWidth="2" />

                <rect x="645" y="70" width="200" height="78" rx="14" fill="#183E32" />
                <text x="745" y="100" textAnchor="middle" fill="#F8F6EF" fontSize="13" fontWeight="600">Shared Diary &amp; Analytics</text>
                <text x="745" y="120" textAnchor="middle" fill="#B6D7A8" fontSize="11">/diary · /analytics · /compare</text>
                <text x="745" y="136" textAnchor="middle" fill="#F2E6A5" fontSize="10">Instant recalculation</text>
              </svg>
            </div>
          </section>

          {/* 8-12. Visual Identity, Color, Typography & Media */}
          <section className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              3. Visual Identity, Typography &amp; Food Photography
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Drawing structural clarity from nutrition companions like Lifesum, MacroFactor, and
              Foodvisor while avoiding clinical diet culture, NutriChat pairs <strong>Fraunces</strong>{" "}
              display serif headlines with <strong>Plus Jakarta Sans</strong> and tabular numerals on
              a light-first Warm Ivory (<code>#F8F6EF</code>) and Forest Green (<code>#183E32</code>)
              palette. A rich Midnight Forest (<code>#101C18</code>) dark theme provides an organic
              evening alternative.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {COLOR_SWATCHES.map((s) => (
                <div key={s.hex} className="editorial-card p-3 space-y-2">
                  <div
                    className="h-14 w-full rounded-xl border border-border"
                    style={{ backgroundColor: s.hex }}
                  />
                  <p className="text-xs font-semibold text-foreground">{s.name}</p>
                  <p className="text-[11px] font-mono text-muted-foreground">{s.hex}</p>
                  <p className="text-[10px] text-muted-foreground">{s.role}</p>
                </div>
              ))}
            </div>

            <div className="editorial-card p-5 space-y-2 text-xs text-muted-foreground">
              <p className="font-semibold text-foreground">Non-Judgmental Design Rule</p>
              <p>
                Calories above a target never turn bright red, and foods are never labeled
                &ldquo;good&rdquo;, &ldquo;bad&rdquo;, or &ldquo;guilty&rdquo;. All 23 food photographs and
                the salad preparation video are bundled locally as optimized WebP &amp; SD MP4 assets
                (documented in <code>docs/ASSET_CREDITS.md</code>).
              </p>
            </div>
          </section>

          {/* 13-17. Scanner, Portion Lab, Analytics, Mobile & Accessibility */}
          <section className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              4. Key Product Workflows &amp; Engineering Decisions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  title: "Interactive Meal Scanner (/scan)",
                  body: "Pre-annotated Indian Thali and Masala Dosa samples feature verified coordinate hotspots synced bi-directionally with editable dish cards, gram sliders, and a 0–3 tsp cooking oil slider. Arbitrary uploaded photos never fabricate bounding boxes.",
                },
                {
                  title: "Portion Lab (/meal-lab)",
                  body: "Allows users to assemble ingredients, test household unit conversions only where density/piece weights are documented, compare 1 vs 2 chapatis or added ghee, and save directly to their diary.",
                },
                {
                  title: "Analytics Studio (/analytics)",
                  body: "Loads Recharts only on dedicated analytics routes (keeping the landing page fast) and renders 12 interactive charts + accessible data tables + CSV export computed live from shared diary state.",
                },
                {
                  title: "Accessibility & Reduced Motion",
                  body: "WCAG AA contrast-checked tokens, keyboard-focusable controls, aria-live scanner status, accessible table toggles, and full prefers-reduced-motion support both via OS settings and Settings.",
                },
              ].map((item) => (
                <div key={item.title} className="editorial-card p-5 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" /> {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 18. Before & After Comparison */}
          <section className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              5. Before &amp; After Visual Comparison
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="editorial-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-secondary">
                  <Image
                    src="/case-study/before/01-landing-desktop.png"
                    alt="V1 dark landing page"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold">V1 Landing Page</p>
                  <p className="text-xs text-muted-foreground">
                    Generic dark slate card grid with no food imagery or interactive preview.
                  </p>
                </div>
              </div>
              <div className="editorial-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-secondary">
                  <Image
                    src="/case-study/after/01-landing-desktop.png"
                    alt="V2 warm editorial landing page"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold">V2 Editorial Landing Page</p>
                  <p className="text-xs text-muted-foreground">
                    Warm ivory editorial canvas with interactive Indian Thali plate markers and
                    1-click live demo access.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 19-24. Role, AI Workflow, Limitations & Roadmap */}
          <section className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-foreground">
              6. Role, AI-Assisted Workflow &amp; Honest Limitations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="editorial-card p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Cpu className="h-4 w-4 text-primary" /> My Role &amp; AI-Assisted Development
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Product direction, architecture, security boundaries, design-system decisions,
                  and verification were guided and audited with AI-assisted coding workflows —
                  iterating against real browser screenshots, TypeScript/Vitest/Pytest suites, and
                  production deployments rather than accepting unverified drafts.
                </p>
              </div>
              <div className="editorial-card p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Layers className="h-4 w-4 text-tangerine" /> Remaining Limitations &amp; Roadmap
                </div>
                <ul className="text-xs leading-relaxed text-muted-foreground space-y-1">
                  <li>• Public demo uses synthetic profiles &amp; local browser persistence without login.</li>
                  <li>• Outbound WhatsApp Cloud API delivery awaits Business verification; interactive simulator covers the flow.</li>
                  <li>• Photo nutrition cannot measure hidden oils or trace allergens reliably.</li>
                  <li>• Roadmap: live barcode scanning, ICMR-NIN licensed Indian food table expansion, and server-synced meal plans.</li>
                </ul>
              </div>
            </div>
          </section>

          <footer className="editorial-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="font-display text-xl font-semibold text-foreground">
                Ready to test every feature live?
              </p>
              <p className="text-xs text-muted-foreground">
                No sign-up required — explore Today, Meal Scanner, Portion Lab, and Analytics.
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/dashboard?demo=1">
                <Button>Open Live Demo</Button>
              </Link>
              <a
                href="https://github.com/Tejas190605/NutriChat-AI"
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="outline">GitHub Repo</Button>
              </a>
            </div>
          </footer>
        </article>
      </main>
      <PublicFooter />
    </div>
  );
}
