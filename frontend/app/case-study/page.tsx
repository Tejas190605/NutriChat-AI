import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, AlertTriangle, Layers, Cpu } from "lucide-react";

export const metadata: Metadata = {
  title: "V3 UI/UX Design Case Study",
  description:
    "NutriChat AI V3 creative redesign case study by Tejas Sawant: critical audit of V2, food imagery integrity overhaul, visual research, 3 creative concepts, and final product architecture.",
};

const COLOR_SWATCHES = [
  { name: "Crisp Alabaster", hex: "#FAF9F5", role: "Primary paper canvas" },
  { name: "Botanical Obsidian", hex: "#0F211B", role: "Hero stages & rail dock" },
  { name: "Forest Green", hex: "#183E32", role: "Brand structural ink" },
  { name: "Fresh Sage", hex: "#9AD18B", role: "Protein & botanical highlight" },
  { name: "Spiced Terracotta", hex: "#D96B27", role: "Energy & primary action" },
  { name: "Deep Lavender", hex: "#8F82D1", role: "Fat & comparative focus" },
];

export default function CaseStudyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PublicHeader />
      <main className="flex-1 py-12 sm:py-16">
        <article className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <header className="mx-auto max-w-4xl text-center space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C85A24] dark:text-[#F49A55]">
              Vibe Coder Portfolio · V1 → V2 Audit → V3 Creative Direction
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-normal text-foreground leading-[1.02]">
              Transforming NutriChat AI from an administrative template into a{" "}
              <span className="italic text-[#C85A24] dark:text-[#F49A55]">food intelligence studio</span>.
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed max-w-3xl mx-auto">
              By <strong className="text-foreground">Tejas Sawant</strong> · Documenting how honest
              visual critique exposed broken food imagery and generic SaaS layout patterns in V2,
              leading to competitive visual study, 3 distinct rendered concepts, 30 audited food
              photographs, and the final NutriChat V3 architecture.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <Link href="/dashboard?demo=1">
                <Button className="gap-2 rounded-full bg-[#0F211B] text-[#FAF9F5] hover:bg-[#1a392f] px-6">
                  Explore Live V3 Demo <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/scan">
                <Button variant="outline" className="rounded-full px-6">
                  Try Optical Meal Scanner
                </Button>
              </Link>
            </div>
          </header>

          {/* 1. Honest Rejection of V2 */}
          <section className="space-y-6">
            <div className="border-b border-border pb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C85A24]">
                01 · Self-Critique &amp; Audit
              </p>
              <h2 className="font-display text-3xl font-normal text-foreground mt-1">
                Why V2 was rejected despite passing builds and automated checks
              </h2>
            </div>

            <div className="rounded-3xl bg-[#0F211B] text-[#FAF9F5] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-display text-xl text-[#F49A55] flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0" /> Food Image &amp; Surface Failures
                </h3>
                <ul className="text-xs leading-relaxed text-white/80 space-y-2">
                  <li>• <strong>Apple &amp; Banana</strong> both reused a photo of blackberries &amp; raspberries.</li>
                  <li>• <strong>Black Coffee</strong> showed frothy milk latte art instead of black coffee.</li>
                  <li>• <strong>Avocado</strong> showed avocado toast + eggs; <strong>Brown Rice</strong> showed salmon.</li>
                  <li>• <strong>Peanut Butter</strong> reused whole almonds; <strong>Egg Whites</strong> reused fried egg toast.</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-xl text-[#9AD18B] flex items-center gap-2">
                  <Layers className="h-4 w-4 shrink-0" /> Layout &amp; Visual Hierarchy Defects
                </h3>
                <ul className="text-xs leading-relaxed text-white/80 space-y-2">
                  <li>• Generic boxed <code className="text-[#9AD18B]">w-64</code> left-sidebar + uniform warm beige canvas lacking editorial contrast.</li>
                  <li>• Standard text-left / photo-right split hero on <code className="text-[#9AD18B]">/</code> felt like an AI template.</li>
                  <li>• Dashboard relied on basic single ring + boxed card tiles rather than an expressive visual focal plate.</li>
                  <li>• Food Explorer displayed oversized 3-column rectangular cards with repetitive badges.</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-secondary">
                  <Image
                    src="/case-study/before/02-dashboard-desktop.png"
                    alt="Original NutriChat V1 desktop dashboard"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold">V1 Baseline Dashboard</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Exposed &ldquo;Tejas Admin&rdquo; to unauthenticated visitors and crammed 25 scenarios + admin tables onto one route.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full bg-secondary">
                  <Image
                    src="/case-study/after/02-dashboard-desktop.png"
                    alt="Intermediate V2 dashboard before V3 overhaul"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold">V2 Iteration (Diagnosed &amp; Replaced)</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Improved routing and data honesty, but kept a conventional boxed sidebar and uniform beige cards.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Three Rendered Creative Concepts (Gate 1) */}
          <section className="space-y-6">
            <div className="border-b border-border pb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C85A24]">
                02 · Gate 1 Visual Prototyping
              </p>
              <h2 className="font-display text-3xl font-normal text-foreground mt-1">
                Three rendered directions before writing V3 production code
              </h2>
              <p className="text-sm text-muted-foreground mt-2 max-w-3xl">
                After inspecting live consumer products (Cal AI, MacroFactor, Lifesum, Foodvisor,
                Apple Health, Cronometer, YAZIO), three genuinely distinct HTML/CSS prototypes were
                rendered in headless Chromium across Hero, Dashboard, Food Explorer, and Scanner.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Concept A · Editorial Atelier",
                  img: "/case-study/v3/concept-a-editorial.png",
                  notes:
                    "Fraunces + Plus Jakarta Sans, crisp alabaster & dark obsidian bands, 5-column photo index, borderless hairline scanner ledger.",
                },
                {
                  title: "Concept B · AI Telemetry",
                  img: "/case-study/v3/concept-b-ai-telemetry.png",
                  notes:
                    "Space Grotesk + JetBrains Mono, 64px vertical icon rail, dark optical viewfinder HUD with monospace macro telemetry.",
                },
                {
                  title: "Concept C · Botanical Wellness",
                  img: "/case-study/v3/concept-c-wellness.png",
                  notes:
                    "Centered sweeping serif display hero above overhead thali canvas, Segmented Nutrition Orbit, floating pill dock & sticky category rail.",
                },
              ].map((c) => (
                <div key={c.title} className="rounded-2xl border border-border bg-card overflow-hidden flex flex-col">
                  <div className="relative aspect-[4/3] w-full bg-[#111D18]">
                    <Image src={c.img} alt={c.title} fill className="object-cover object-top" />
                  </div>
                  <div className="p-4 space-y-1.5 flex-1">
                    <h3 className="font-display text-lg font-medium text-foreground">{c.title}</h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">{c.notes}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-border bg-secondary/45 p-6 text-xs leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Selected V3 Synthesis:</strong> Combine{" "}
              <strong>Concept C&apos;s</strong> centered overhead plate hero, Segmented Nutrition Orbit, and sticky category explorer with{" "}
              <strong>Concept B&apos;s</strong> 68px Desktop Icon Rail + Optical Scanner HUD and{" "}
              <strong>Concept A&apos;s</strong> crisp Alabaster/Obsidian typographic contrast.
            </div>
          </section>

          {/* 3. Visual Identity & 30-Food Contact Sheet Proof */}
          <section className="space-y-6">
            <div className="border-b border-border pb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C85A24]">
                03 · Palette &amp; Verified Food Imagery
              </p>
              <h2 className="font-display text-3xl font-normal text-foreground mt-1">
                High-contrast palette &amp; 100% unique base food assets
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {COLOR_SWATCHES.map((s) => (
                <div key={s.hex} className="rounded-2xl border border-border bg-card p-3 space-y-2">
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="relative aspect-[4/3] w-full bg-[#111D18]">
                  <Image
                    src="/case-study/v3/food-contact-sheet-1.png"
                    alt="NutriChat V3 audited food contact sheet part 1"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold">Verified Contact Sheet (1/2)</p>
                  <p className="text-xs text-muted-foreground">
                    Audited individually: Apple, Banana, Avocado, Black Coffee, Boiled Eggs, Broccoli, Chapati, Egg Whites illustration.
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="relative aspect-[4/3] w-full bg-[#111D18]">
                  <Image
                    src="/case-study/v3/food-contact-sheet-2.png"
                    alt="NutriChat V3 audited food contact sheet part 2"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold">Verified Contact Sheet (2/2)</p>
                  <p className="text-xs text-muted-foreground">
                    Paneer cubes, Kanda Poha, Rajma Masala, Salmon fillet, Spinach greens, Sweet potato, Tofu cubes, Whey scoop.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Engineering Craft, Transparency & Limitations */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Cpu className="h-4 w-4 text-primary" /> Human Direction + AI-Assisted Craft
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Designed and engineered with iterative visual gates in Chromium alongside Vitest
                asset uniqueness tests (`30/30` unique base WebP files checked on disk), TypeScript,
                FastAPI/Pytest suites, and Vercel production checks.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <CheckCircle2 className="h-4 w-4 text-[#C85A24]" /> Clinical Boundary &amp; Disclosure
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                NutriChat estimates macronutrients cleanly for personal awareness without diagnostic
                claims, allergen guarantees, or punitive calorie red-alerts. Egg Whites (`BASE-03`)
                is explicitly disclosed as an illustrative dish graphic; all pre-annotated scan
                meals and WhatsApp threads clearly identify fixture mode.
              </p>
            </div>
          </section>
        </article>
      </main>
      <PublicFooter />
    </div>
  );
}
