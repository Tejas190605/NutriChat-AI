"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Camera,
  Check,
  MessageSquare,
  Pause,
  Play,
  SlidersHorizontal,
  Sparkles,
  BarChart3,
  ShieldCheck,
  Scale,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn, RevealOnScroll, AnimatedCounter } from "@/components/motion/MotionPrimitives";
import { useTheme } from "@/contexts/ThemeContext";
import { clsx } from "clsx";

const HERO_PLATES = [
  {
    id: "thali",
    label: "Indian Home Thali",
    image: "/media/foods/dal-rice.webp",
    alt: "Top-down Indian thali with yellow dal, steamed rice, vegetable sabzi, curry, and chapatis",
    calories: 590,
    protein: 22,
    carbs: 84,
    fat: 17,
    spots: [
      { id: "dal", name: "Yellow Dal Tarka", info: "180 kcal · 9.5g P", x: 31, y: 31 },
      { id: "rice", name: "Steamed Basmati", info: "205 kcal · 4.3g P", x: 34, y: 69 },
      { id: "roti", name: "2 Whole-Wheat Rotis", info: "210 kcal · 7g P", x: 63, y: 74 },
      { id: "curry", name: "Spiced Gravy", info: "175 kcal · 8.5g P", x: 53, y: 42 },
    ],
  },
  {
    id: "dosa",
    label: "Masala Dosa & Sambar",
    image: "/media/foods/masala-dosa.webp",
    alt: "Crispy South Indian masala dosa served with potato filling, sambar, and chutneys",
    calories: 517,
    protein: 14,
    carbs: 79,
    fat: 17,
    spots: [
      { id: "crepe", name: "Crispy Dosa Crepe", info: "225 kcal · 5.5g P", x: 46, y: 26 },
      { id: "masala", name: "Potato Masala", info: "115 kcal · 2.2g P", x: 40, y: 58 },
      { id: "sambar", name: "Toor Dal Sambar", info: "92 kcal · 4.8g P", x: 58, y: 53 },
    ],
  },
];

const GALLERY_DISHES = [
  { name: "Balanced Indian Thali", meta: "Dal, rice, curry & 2 rotis", kcal: 590, img: "/media/foods/dal-rice.webp" },
  { name: "Crispy Masala Dosa", meta: "With potato filling & sambar", kcal: 420, img: "/media/foods/masala-dosa.webp" },
  { name: "Salmon & Edamame Bowl", meta: "Brown rice & sesame greens", kcal: 630, img: "/media/foods/salmon-bowl.webp" },
  { name: "Rolled Oats & Berries", meta: "Chia seeds & almond milk", kcal: 320, img: "/media/foods/oatmeal-berries.webp" },
  { name: "Paneer Curry & Roti", meta: "Cottage cheese & whole grain", kcal: 510, img: "/media/foods/paneer-curry.webp" },
  { name: "Grilled Chicken Salad", meta: "Avocado, greens & tomato", kcal: 423, img: "/media/foods/chicken-salad.webp" },
];

export const LandingShowcase: React.FC = () => {
  const { prefersReducedMotion } = useTheme();
  const [plateIdx, setPlateIdx] = useState(0);
  const [activeSpot, setActiveSpot] = useState<string>("dal");
  const [rotiCount, setRotiCount] = useState<number>(2);
  const [oilTsp, setOilTsp] = useState<number>(1);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [videoActivated, setVideoActivated] = useState(false);
  const videoContainerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoContainerRef.current;
    if (!el || videoActivated) return;
    if (typeof IntersectionObserver === "undefined") {
      setVideoActivated(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVideoActivated(true);
          if (!prefersReducedMotion) setVideoPlaying(true);
          obs.disconnect();
        }
      },
      { rootMargin: "120px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [videoActivated, prefersReducedMotion]);

  const plate = HERO_PLATES[plateIdx];
  const simCalories = 340 + rotiCount * 105 + oilTsp * 40;
  const simProtein = 16 + rotiCount * 3.5;
  const simCarbs = 38 + rotiCount * 21;
  const simFat = 7 + rotiCount * 0.8 + oilTsp * 4.5;

  const toggleVideo = () => {
    if (!videoActivated) {
      setVideoActivated(true);
      setVideoPlaying(true);
      return;
    }
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setVideoPlaying(true);
    } else {
      v.pause();
      setVideoPlaying(false);
    }
  };

  return (
    <div className="botanical-surface">
      {/* 1. HERO SECTION */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <FadeIn>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground shadow-subtle">
                <span className="h-2 w-2 rounded-full bg-tangerine dark:bg-tangerine-soft" />
                Food Intelligence · Indian &amp; Global Plates · No Sign-Up Required
              </div>
            </FadeIn>

            <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-6xl leading-[1.05]">
              Know what&apos;s on your plate.
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-xl">
              Snap a meal. Understand your nutrition. Build better habits, one plate at a time —
              with interactive portion sliders, 30-day diary analytics, and a transparent
              WhatsApp workflow demo.
            </p>

            <FadeIn delay={0.18}>
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link href="/dashboard?demo=1">
                  <Button size="lg" className="gap-2 px-6">
                    Explore Live Demo <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/scan">
                  <Button variant="outline" size="lg" className="gap-2">
                    <Camera className="h-4 w-4" /> See AI Meal Analysis
                  </Button>
                </Link>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Guest demo opens immediately with 30 days of synthetic logs, 25 nutrition scenarios,
                and pre-annotated sample plates. Estimates only — not medical advice.
              </p>
            </FadeIn>

            <FadeIn delay={0.24}>
              <div className="grid grid-cols-3 gap-4 border-t border-border pt-6 max-w-md">
                <div>
                  <p className="font-display text-2xl font-semibold text-foreground tabular-nums">30</p>
                  <p className="text-xs text-muted-foreground">Unique base foods</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-foreground tabular-nums">25</p>
                  <p className="text-xs text-muted-foreground">Meal scenarios</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-foreground tabular-nums">12+</p>
                  <p className="text-xs text-muted-foreground">Interactive charts</p>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Interactive Hero Plate Visual */}
          <div className="lg:col-span-6">
            <div className="editorial-card p-3 sm:p-4 relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 px-1">
                  <span className="text-xs font-semibold text-foreground">
                    Interactive Sample Plate · Tap a dish marker
                  </span>
                  <div className="inline-flex rounded-xl bg-secondary p-1 gap-1 self-start sm:self-auto">
                    {HERO_PLATES.map((p, i) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setPlateIdx(i);
                          setActiveSpot(p.spots[0].id);
                        }}
                        className={clsx(
                          "rounded-lg px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer",
                          plateIdx === i
                            ? "bg-card text-foreground shadow-subtle"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-secondary">
                  <Image
                    src={plate.image}
                    alt={plate.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 600px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                  {plate.spots.map((spot, idx) => {
                    const isSelected = activeSpot === spot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveSpot(spot.id)}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        aria-label={`Inspect ${spot.name}: ${spot.info}`}
                        className={clsx(
                          "absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer shadow-elevated",
                          isSelected
                            ? "bg-forest text-ivory scale-105 ring-2 ring-sage"
                            : "bg-card/95 text-foreground hover:scale-105"
                        )}
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-tangerine-soft text-charcoal text-[10px] font-bold">
                          {idx + 1}
                        </span>
                        <span className="hidden sm:inline">{spot.name}</span>
                      </button>
                    );
                  })}

                  {/* Bottom Plate Macro Pill */}
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-card/95 backdrop-blur-md px-3.5 py-2.5 border border-border">
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        {plate.spots.find((s) => s.id === activeSpot)?.name || plate.label}
                      </p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        {plate.spots.find((s) => s.id === activeSpot)?.info} · Sample fixture
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs tabular-nums">
                      <span>
                        <strong className="text-foreground">{plate.calories}</strong> kcal
                      </span>
                      <span className="text-muted-foreground">P {plate.protein}g</span>
                      <span className="text-muted-foreground">C {plate.carbs}g</span>
                      <span className="text-muted-foreground">F {plate.fat}g</span>
                    </div>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* 2. THREE-STEP EXPLANATION: SNAP, REVIEW, UNDERSTAND */}
      <section className="border-y border-border bg-card/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="max-w-2xl space-y-2 mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-tangerine dark:text-tangerine-soft">
                How NutriChat Works
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
                Snap, review, understand — without spreadsheet fatigue.
              </h2>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Snap or choose a meal",
                body: "Upload a food photo, capture from mobile, or inspect pre-annotated Indian & international sample plates immediately.",
                icon: Camera,
                href: "/scan",
                cta: "Try Meal Scanner",
              },
              {
                step: "02",
                title: "Review & adjust portions",
                body: "Nutrition estimates depend on serving size and cooking oil. Rename dishes, slide weights, or add missed items before saving.",
                icon: SlidersHorizontal,
                href: "/meal-lab",
                cta: "Open Portion Lab",
              },
              {
                step: "03",
                title: "Understand weekly patterns",
                body: "Watch your daily calorie arc, macro distribution, and 30-day trends update in real time across calm, readable charts.",
                icon: BarChart3,
                href: "/analytics",
                cta: "Explore Analytics",
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <RevealOnScroll key={card.step} delay={i * 0.08}>
                  <div className="editorial-card p-6 h-full flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage-soft text-forest dark:bg-forest-700 dark:text-sage">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-display text-xl font-semibold text-muted-foreground tabular-nums">
                          {card.step}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {card.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{card.body}</p>
                    </div>
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      {card.cta} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PORTION LAB TEASER + CULINARY PREP VIDEO */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Interactive Portion Simulator Preview */}
          <RevealOnScroll className="lg:col-span-6">
            <div className="editorial-card p-6 sm:p-8 h-full flex flex-col justify-between space-y-6">
              <div className="space-y-2">
                <Badge variant="success">Portion Lab Preview</Badge>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                  See how real portion choices shift your meal.
                </h2>
                <p className="text-sm text-muted-foreground">
                  Adjust chapatis or cooking oil on a Dal &amp; Sabzi plate to see transparent macro
                  recalculations.
                </p>
              </div>

              <div className="space-y-4 rounded-2xl bg-secondary/70 p-4 sm:p-5">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Whole-Wheat Chapatis</span>
                    <span className="tabular-nums text-foreground">{rotiCount} pieces ({rotiCount * 40}g)</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={4}
                    step={1}
                    value={rotiCount}
                    onChange={(e) => setRotiCount(Number(e.target.value))}
                    aria-label="Whole-wheat chapati count"
                    className="w-full accent-forest dark:accent-sage cursor-pointer"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>Assumed Cooking Oil / Ghee</span>
                    <span className="tabular-nums text-foreground">{oilTsp} tsp</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={3}
                    step={0.5}
                    value={oilTsp}
                    onChange={(e) => setOilTsp(Number(e.target.value))}
                    aria-label="Assumed cooking oil teaspoons"
                    className="w-full accent-tangerine cursor-pointer"
                  />
                </div>

                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-border text-center">
                  <div className="rounded-xl bg-card p-2.5 border border-border">
                    <p className="text-[11px] text-muted-foreground">Calories</p>
                    <p className="font-display text-lg font-semibold text-foreground">
                      <AnimatedCounter value={simCalories} />
                    </p>
                  </div>
                  <div className="rounded-xl bg-card p-2.5 border border-border">
                    <p className="text-[11px] text-muted-foreground">Protein</p>
                    <p className="font-display text-lg font-semibold text-foreground">
                      <AnimatedCounter value={simProtein} decimals={1} suffix="g" />
                    </p>
                  </div>
                  <div className="rounded-xl bg-card p-2.5 border border-border">
                    <p className="text-[11px] text-muted-foreground">Carbs</p>
                    <p className="font-display text-lg font-semibold text-foreground">
                      <AnimatedCounter value={simCarbs} suffix="g" />
                    </p>
                  </div>
                  <div className="rounded-xl bg-card p-2.5 border border-border">
                    <p className="text-[11px] text-muted-foreground">Fat</p>
                    <p className="font-display text-lg font-semibold text-foreground">
                      <AnimatedCounter value={simFat} decimals={1} suffix="g" />
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/meal-lab">
                  <Button className="gap-2">
                    Open Full Portion Lab <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/compare">
                  <Button variant="outline">Compare Meals</Button>
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          {/* Culinary Video Preview */}
          <RevealOnScroll delay={0.1} className="lg:col-span-6">
            <div className="editorial-card p-4 h-full flex flex-col justify-between space-y-3">
              <div
                ref={videoContainerRef}
                className="relative aspect-video w-full overflow-hidden rounded-xl bg-secondary"
              >
                {videoActivated ? (
                  <video
                    ref={videoRef}
                    src="/media/video/salad-prep.mp4"
                    poster="/media/foods/veggie-bowl.webp"
                    autoPlay={!prefersReducedMotion || videoPlaying}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                    aria-label="Fresh vegetable salad preparation clip"
                  />
                ) : (
                  <Image
                    src="/media/foods/veggie-bowl.webp"
                    alt="Fresh vegetable salad preparation preview"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={videoPlaying ? "Pause food preparation video" : "Play food preparation video"}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-card/90 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-foreground border border-border shadow-soft hover:bg-card cursor-pointer"
                >
                  {videoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {videoPlaying ? "Pause" : "Play"}
                </button>
              </div>

              <div className="px-2 pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Real food, honest estimations
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Built for home-cooked Indian meals and everyday global dishes — without moral
                    labels or hidden diet traps.
                  </p>
                </div>
                <Link href="/foods" className="shrink-0">
                  <Button variant="outline" size="sm">
                    Browse Food Library
                  </Button>
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. CURATED INDIAN & GLOBAL FOOD GALLERY */}
      <section className="border-y border-border bg-card/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-tangerine dark:text-tangerine-soft">
                Curated Meal &amp; Scenario Library
              </p>
              <h2 className="font-display text-3xl font-semibold text-foreground">
                From masala dosa to salmon bowls.
              </h2>
            </div>
            <Link href="/meal-lab">
              <Button variant="outline" size="sm" className="gap-1.5">
                Explore All 25 Scenarios <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_DISHES.map((dish, i) => (
              <RevealOnScroll key={dish.name} delay={i * 0.04}>
                <Link
                  href="/foods"
                  className="group editorial-card overflow-hidden block hover:shadow-elevated transition-shadow"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary">
                    <Image
                      src={dish.img}
                      alt={dish.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-sm text-foreground">{dish.name}</h3>
                      <p className="text-xs text-muted-foreground">{dish.meta}</p>
                    </div>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-foreground tabular-nums">
                      ~{dish.kcal} kcal
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHATSAPP SIMULATOR & METHODOLOGY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <RevealOnScroll>
            <div className="editorial-card p-6 sm:p-8 space-y-5 h-full flex flex-col justify-between">
              <div className="space-y-3">
                <Badge variant="info">WhatsApp Architecture Demo</Badge>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                  Log meals inside a chat thread — try the interactive simulator.
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  NutriChat includes a FastAPI Meta WhatsApp Cloud API webhook with HMAC SHA-256
                  verification and Redis session deduplication. Try the interactive workflow demo
                  right in your browser — no live messages sent.
                </p>
                <ul className="space-y-2 text-xs text-foreground pt-1">
                  {[
                    "Send a sample thali or dosa photo",
                    "Review detected foods & clarify ghee/portion size",
                    "Confirm log and inspect updated daily macro summary",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Link href="/whatsapp">
                  <Button variant="primary" className="gap-2">
                    <MessageSquare className="h-4 w-4" /> Launch WhatsApp Simulator
                  </Button>
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <div className="editorial-card p-6 sm:p-8 space-y-5 h-full flex flex-col justify-between">
              <div className="space-y-3">
                <Badge variant="neutral">Methodology &amp; Transparency</Badge>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                  Designed with honest AI boundaries.
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  No food photograph reveals hidden cooking oil, sodium, or exact grams with
                  certainty. NutriChat clearly separates reference data, AI estimates, user edits,
                  and demo fixtures — and presents neutral insights without clinical claims.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-1 text-xs">
                  <div className="rounded-xl bg-secondary/70 p-3 space-y-1">
                    <Scale className="h-4 w-4 text-primary" />
                    <p className="font-semibold text-foreground">Explainable Estimates</p>
                    <p className="text-muted-foreground">Shows assumptions &amp; missing nutrients</p>
                  </div>
                  <div className="rounded-xl bg-secondary/70 p-3 space-y-1">
                    <ShieldCheck className="h-4 w-4 text-primary" />
                    <p className="font-semibold text-foreground">Security Hardened</p>
                    <p className="text-muted-foreground">JWT RBAC, HMAC webhooks, SSRF checks</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/case-study">
                  <Button variant="outline" className="gap-2">
                    <Sparkles className="h-4 w-4" /> Read UI/UX Case Study
                  </Button>
                </Link>
                <Link href="/how-it-works">
                  <Button variant="ghost">Technical Pipeline</Button>
                </Link>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-forest text-ivory p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-elevated">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold">
              Explore the complete NutriChat V2 experience in under 60 seconds.
            </h2>
            <p className="text-sm text-ivory/80">
              Jump directly into the populated 30-day workspace, scan a sample meal, adjust
              portions, or inspect the interactive analytics studio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/dashboard?demo=1">
              <Button
                size="lg"
                className="bg-sage text-forest hover:bg-sage/90 gap-2"
              >
                Open Live Demo <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/case-study">
              <Button
                size="lg"
                variant="outline"
                className="border-ivory/30 bg-transparent text-ivory hover:bg-ivory/10"
              >
                View Case Study
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
