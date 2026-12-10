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
  ArrowUpRight,
  Crosshair,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/contexts/ThemeContext";
import { clsx } from "clsx";

const HERO_PLATES = [
  {
    id: "indian-thali",
    label: "Home Thali",
    cuisine: "North Indian",
    image: "/media/foods/dal-rice.webp",
    alt: "Overhead balanced Indian thali with dal, steamed rice, paneer curry, green sabzi and chapatis",
    calories: 590,
    protein: 22,
    carbs: 84,
    fat: 17,
    spots: [
      { id: "dal", name: "Toor Dal", x: 32, y: 31, info: "180g · 168 kcal · P 8.8g", pX: 16, pY: 16 },
      { id: "curry", name: "Paneer Sabzi", x: 56, y: 40, info: "110g · 195 kcal · P 9.2g", pX: 74, pY: 22 },
      { id: "rice", name: "Basmati Rice", x: 34, y: 66, info: "150g · 195 kcal · C 42g", pX: 16, pY: 74 },
      { id: "roti", name: "2 Chapatis", x: 64, y: 74, info: "80g · 210 kcal · F 1.6g", pX: 76, pY: 78 },
    ],
  },
  {
    id: "masala-dosa",
    label: "Masala Dosa",
    cuisine: "South Indian",
    image: "/media/foods/masala-dosa.webp",
    alt: "Crispy fermented Masala Dosa crepe served with potato masala, sambar and chutneys",
    calories: 517,
    protein: 14,
    carbs: 78,
    fat: 17,
    spots: [
      { id: "dosa", name: "Crispy Crepe", x: 46, y: 27, info: "130g · 225 kcal · C 39g", pX: 22, pY: 16 },
      { id: "potato", name: "Potato Bhaji", x: 39, y: 58, info: "90g · 115 kcal · C 19g", pX: 16, pY: 70 },
      { id: "sambar", name: "Dal Sambar", x: 56, y: 53, info: "160g · 92 kcal · P 4.8g", pX: 74, pY: 24 },
      { id: "chutney", name: "Chutneys", x: 58, y: 77, info: "50g · 85 kcal · F 7.2g", pX: 75, pY: 78 },
    ],
  },
  {
    id: "salmon-bowl",
    label: "Salmon Bowl",
    cuisine: "International",
    image: "/media/foods/salmon-bowl.webp",
    alt: "Seared Atlantic salmon rice bowl with edamame and greens",
    calories: 545,
    protein: 43.5,
    carbs: 46,
    fat: 20.5,
    spots: [
      { id: "salmon", name: "Seared Salmon", x: 54, y: 55, info: "150g · 280 kcal · P 35g", pX: 74, pY: 28 },
      { id: "edamame", name: "Rice & Edamame", x: 33, y: 54, info: "210g · 265 kcal · C 46g", pX: 18, pY: 32 },
    ],
  },
];

const CURATED_INGREDIENT_GALLERY = [
  { id: "01", name: "Fresh Apple", kcal: "95 kcal · 182g", img: "/media/foods/apple.webp", href: "/foods/BASE-18" },
  { id: "02", name: "Yellow Banana", kcal: "105 kcal · 118g", img: "/media/foods/banana.webp", href: "/foods/BASE-17" },
  { id: "03", name: "Halved Avocado", kcal: "120 kcal · 75g", img: "/media/foods/avocado.webp", href: "/foods/BASE-20" },
  { id: "04", name: "Black Coffee", kcal: "5 kcal · 240ml", img: "/media/foods/black-coffee.webp", href: "/foods/BASE-30" },
  { id: "05", name: "Kanda Poha", kcal: "245 kcal · 200g", img: "/media/foods/poha-breakfast.webp", href: "/scan" },
  { id: "06", name: "Yellow Dal Tadka", kcal: "212 kcal · 200g", img: "/media/foods/moong-dal.webp", href: "/foods/BASE-13" },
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
  const currentSpot = plate.spots.find((s) => s.id === activeSpot) || plate.spots[0];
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
    <div className="bg-background text-foreground">
      {/* CHAPTER 1: CENTERED EDITORIAL CULINARY HERO STAGE */}
      <section className="relative overflow-hidden border-b border-border/80">
        <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14 lg:pb-20">
          <div className="mx-auto max-w-4xl text-center space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-[#D96B27]" />
              Editorial Food Intelligence · Indian &amp; Global Plates · Guest Demo Open
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.6rem] font-normal tracking-tight text-foreground leading-[0.98]">
              Know what&apos;s <span className="italic text-[#C85A24] dark:text-[#F49A55]">on your plate.</span>
            </h1>

            <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground">
              Snap a meal, inspect individual dishes with spatial coordinate callouts, adjust ghee or
              roti portions live, and explore honest nutrition estimates — no sign-up required.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
              <Link href="/dashboard?demo=1">
                <Button
                  size="lg"
                  className="gap-2 rounded-full bg-[#0F211B] text-[#FAF9F5] hover:bg-[#19362C] dark:bg-[#9AD18B] dark:text-[#0F211B] px-7"
                >
                  Explore Live Demo <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/scan">
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 rounded-full border-foreground/25 px-6 hover:bg-secondary"
                >
                  <Camera className="h-4 w-4 text-[#D96B27]" /> Try AI Meal Scanner
                </Button>
              </Link>
            </div>
          </div>

          {/* EXPANSIVE OVERHEAD PLATE STAGE (CENTERPIECE VIEWFINDER) */}
          <div className="mt-10 mx-auto max-w-5xl rounded-[28px] overflow-hidden border border-border bg-[#0F211B] text-[#FAF9F5] shadow-elevated">
            {/* Viewfinder Top Control Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9AD18B]">
                <Crosshair className="h-3.5 w-3.5" />
                <span>Sample Pre-Annotated Plate · {plate.cuisine}</span>
              </div>
              <div className="inline-flex rounded-full bg-white/10 p-1 gap-1">
                {HERO_PLATES.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPlateIdx(i);
                      setActiveSpot(p.spots[0].id);
                    }}
                    className={clsx(
                      "rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                      plateIdx === i
                        ? "bg-[#FAF9F5] text-[#0F211B] font-semibold"
                        : "text-white/75 hover:text-white"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Plate Image + Architectural SVG Connector Overlay */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 relative aspect-[16/10] w-full overflow-hidden bg-black">
                <Image
                  src={plate.image}
                  alt={plate.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/20 pointer-events-none" />

                {/* Fine SVG Hairline Viewfinder + Connectors */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full pointer-events-none hidden sm:block"
                >
                  {plate.spots.map((s) => {
                    const active = s.id === currentSpot.id;
                    return (
                      <line
                        key={s.id}
                        x1={s.x}
                        y1={s.y}
                        x2={s.pX}
                        y2={s.pY}
                        stroke={active ? "#F49A55" : "rgba(255,255,255,0.45)"}
                        strokeWidth={active ? "0.45" : "0.25"}
                        strokeDasharray={active ? undefined : "1 1"}
                      />
                    );
                  })}
                </svg>

                {plate.spots.map((spot, idx) => {
                  const isSelected = currentSpot.id === spot.id;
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
                          ? "bg-[#F49A55] text-[#0F211B] scale-105 ring-2 ring-white"
                          : "bg-[#0F211B]/90 text-[#FAF9F5] border border-white/25 hover:scale-105"
                      )}
                    >
                      <span className="font-mono text-[10px]">0{idx + 1}</span>
                      <span className="hidden sm:inline">{spot.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Telemetry Inspection Ledger */}
              <div className="lg:col-span-4 p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10 bg-[#0F211B]">
                <div className="space-y-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AD18B]">
                      Focused Dish
                    </p>
                    <h2 className="font-display text-2xl font-normal text-white mt-1">
                      {currentSpot.name}
                    </h2>
                    <p className="font-mono text-xs text-[#F49A55] tabular-nums mt-0.5">
                      {currentSpot.info}
                    </p>
                  </div>

                  <div className="border-t border-white/10 pt-3 space-y-2">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                      Detected Plate Items
                    </p>
                    {plate.spots.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveSpot(s.id)}
                        className={clsx(
                          "w-full flex items-center justify-between py-1.5 px-2.5 rounded-lg text-xs transition-colors text-left cursor-pointer",
                          s.id === currentSpot.id
                            ? "bg-white/12 text-white font-semibold"
                            : "text-white/70 hover:text-white"
                        )}
                      >
                        <span>
                          <span className="font-mono text-[10px] text-[#9AD18B] mr-2">0{idx + 1}</span>
                          {s.name}
                        </span>
                        <span className="font-mono text-[10px] text-white/60">Inspect</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-white/10 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-white/70">Plate Estimate</span>
                    <span className="font-display text-2xl text-white tabular-nums">
                      {plate.calories} <span className="text-xs font-sans text-white/60">kcal</span>
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 font-mono text-[11px] text-white/80 tabular-nums">
                    <div className="rounded-lg bg-white/5 px-2.5 py-1.5">P {plate.protein}g</div>
                    <div className="rounded-lg bg-white/5 px-2.5 py-1.5">C {plate.carbs}g</div>
                    <div className="rounded-lg bg-white/5 px-2.5 py-1.5">F {plate.fat}g</div>
                  </div>
                  <Link href="/scan" className="block">
                    <Button className="w-full rounded-full bg-[#9AD18B] text-[#0F211B] hover:bg-[#b1df9f] font-semibold gap-1.5">
                      Edit Portions in Scanner <ArrowUpRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 2: HIGH-CONTRAST BOTANICAL OBSIDIAN INGREDIENT GALLERY */}
      <section className="bg-[#0F211B] text-[#FAF9F5] py-16 border-b border-[#1E3A30]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9AD18B]">
                01 · Ingredient Fidelity
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal mt-2">
                Real food photography across <span className="italic text-[#F49A55]">30 base records</span>.
              </h2>
            </div>
            <Link href="/foods">
              <Button
                variant="outline"
                className="rounded-full !bg-white/10 !border-white/25 !text-white hover:!bg-white/20 gap-1.5"
              >
                Explore All 30 Base Foods &amp; 105 Portions <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
            {CURATED_INGREDIENT_GALLERY.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group block overflow-hidden rounded-2xl bg-[#162C24] border border-white/10 hover:border-[#9AD18B]/60 transition-colors"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 210px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3">
                  <span className="font-mono text-[10px] text-[#9AD18B]">{item.id}</span>
                  <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                  <p className="font-mono text-[11px] text-white/65 tabular-nums">{item.kcal}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 3: ASYMMETRIC PORTION LAB + DEFERRED CULINARY VIDEO */}
      <section className="bg-[#EFECE3] dark:bg-forest-800/50 py-16 border-b border-border/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive Portion Physics Simulator */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-card border border-border p-7 space-y-6 shadow-subtle">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C85A24] dark:text-[#F49A55]">
                  <SlidersHorizontal className="h-3.5 w-3.5" /> Interactive Portion Lab
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">Live math</span>
              </div>

              <h2 className="font-display text-3xl font-normal leading-tight text-foreground">
                See how one roti or a teaspoon of ghee shifts the plate.
              </h2>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-medium text-foreground">Whole-Wheat Chapatis</span>
                    <strong className="font-mono tabular-nums text-primary">
                      {rotiCount} pcs ({rotiCount * 40}g)
                    </strong>
                  </div>
                  <input
                    type="range"
                    aria-label="Whole-wheat chapati count"
                    min={1}
                    max={4}
                    step={1}
                    value={rotiCount}
                    onChange={(e) => setRotiCount(Number(e.target.value))}
                    className="w-full accent-[#183E32] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="font-medium text-foreground">Cooking Oil / Ghee Adjustment</span>
                    <strong className="font-mono tabular-nums text-[#C85A24] dark:text-[#F49A55]">
                      +{oilTsp} tsp ({oilTsp * 40} kcal)
                    </strong>
                  </div>
                  <input
                    type="range"
                    aria-label="Added cooking oil teaspoons"
                    min={0}
                    max={3}
                    step={0.5}
                    value={oilTsp}
                    onChange={(e) => setOilTsp(Number(e.target.value))}
                    className="w-full accent-[#D96B27] cursor-pointer"
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-[#0F211B] text-[#FAF9F5] p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9AD18B]">
                    Adjusted Thali Total
                  </p>
                  <p className="font-display text-3xl tabular-nums mt-0.5">{simCalories} kcal</p>
                </div>
                <div className="flex gap-4 font-mono text-xs tabular-nums">
                  <div>
                    <span className="text-[#9AD18B] block text-[10px]">PRO</span>
                    {Math.round(simProtein)}g
                  </div>
                  <div>
                    <span className="text-[#F2E6A5] block text-[10px]">CARB</span>
                    {Math.round(simCarbs)}g
                  </div>
                  <div>
                    <span className="text-[#B9AFE7] block text-[10px]">FAT</span>
                    {simFat.toFixed(1)}g
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="/meal-lab">
                  <Button className="rounded-full gap-1.5">
                    Open Portion Lab <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
                <Link href="/compare">
                  <Button variant="outline" className="rounded-full">
                    Compare Meals
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Deferred Culinary Motion Clip */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-border bg-card p-4 space-y-4">
              <div
                ref={videoContainerRef}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-secondary"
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
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={toggleVideo}
                  aria-label={videoPlaying ? "Pause food preparation video" : "Play food preparation video"}
                  className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#0F211B]/90 px-3.5 py-1.5 text-xs font-semibold text-white border border-white/20 hover:bg-[#0F211B] cursor-pointer"
                >
                  {videoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {videoPlaying ? "Pause" : "Play"}
                </button>
              </div>

              <div className="px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-normal text-foreground">
                    Non-clinical clarity, zero food guilt.
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Every nutrient figure carries its reference source and uncertainty range — never
                    reductive “good vs. bad” food badges.
                  </p>
                </div>
                <Link href="/analytics" className="shrink-0">
                  <Button variant="outline" size="sm" className="rounded-full">
                    Analytics Studio
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 4: WHATSAPP + WORKSPACE STORY SPREAD */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-3xl bg-[#0F211B] text-[#FAF9F5] p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9AD18B]">
                <MessageSquare className="h-3.5 w-3.5" /> WhatsApp Cloud API Architecture
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-normal leading-tight">
                Log meals in 10 seconds inside an encrypted chat thread.
              </h2>
              <p className="text-sm text-white/75 max-w-xl leading-relaxed">
                Explore NutriChat&apos;s interactive simulator mirroring the FastAPI HMAC-SHA256
                verified webhook state machine — inspect clarification prompts, tweak rotis, and
                confirm into the diary without sending external messages.
              </p>
              <ul className="space-y-2 text-xs text-white/80 pt-2">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#9AD18B]" /> 25 nutrition scenarios + 120 30-day synthetic diary logs
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#9AD18B]" /> 12 interactive Recharts visualizations + accessible data tables
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#9AD18B]" /> Privacy-first Guest Demo persisted locally in your browser
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/whatsapp">
                <Button className="rounded-full bg-[#F49A55] text-[#0F211B] hover:bg-[#f6ad73] font-semibold">
                  Launch WhatsApp Simulator
                </Button>
              </Link>
              <Link href="/case-study">
                <Button variant="outline" className="rounded-full !bg-white/10 !border-white/25 !text-white hover:!bg-white/20">
                  Read V3 UI/UX Case Study
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Companion Visual Card */}
          <div className="lg:col-span-5 rounded-3xl border border-border bg-card p-6 flex flex-col justify-between space-y-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C85A24] dark:text-[#F49A55]">
                Recruiter Ready · Under 60 Seconds
              </p>
              <h3 className="font-display text-2xl font-normal text-foreground mt-1">
                Test the entire product without creating an account.
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border">
                <Image src="/media/foods/poha-breakfast.webp" alt="Kanda Poha" fill sizes="220px" className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border">
                <Image src="/media/foods/egg-whites.webp" alt="Prepared egg whites illustration" fill sizes="220px" className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border">
                <Image src="/media/foods/rajma-chawal.webp" alt="Rajma Masala" fill sizes="220px" className="object-cover" />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border">
                <Image src="/media/foods/masala-dosa.webp" alt="Masala Dosa" fill sizes="220px" className="object-cover" />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-border">
              <span className="text-xs text-muted-foreground">Estimates only · Not medical advice</span>
              <Link href="/dashboard?demo=1">
                <Button size="sm" className="rounded-full gap-1.5">
                  Open Dashboard <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
