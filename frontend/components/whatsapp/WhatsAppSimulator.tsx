"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Check,
  CheckCheck,
  RotateCcw,
  Send,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { clsx } from "clsx";

interface WaScenario {
  id: string;
  label: string;
  dishTitle: string;
  imageUrl: string;
  clarificationPrompt: string;
  clarificationOptions: Array<{ label: string; extraKcal: number; extraFat: number }>;
  baseItems: Array<{ name: string; serving: string; kcal: number; protein: number; carbs: number; fat: number }>;
}

const WA_SCENARIOS: WaScenario[] = [
  {
    id: "wa-thali",
    label: "Indian Home Thali",
    dishTitle: "Dal Tadka, Rice, Sabzi & 2 Chapatis",
    imageUrl: "/media/foods/dal-rice.webp",
    clarificationPrompt: "I spotted dal, rice, curry, sabzi, and 2 chapatis. Were the chapatis brushed with ghee or oil?",
    clarificationOptions: [
      { label: "Dry phulkas (0 tsp ghee)", extraKcal: 0, extraFat: 0 },
      { label: "Light ghee (~1 tsp)", extraKcal: 45, extraFat: 5 },
      { label: "Generous ghee (~2 tsp)", extraKcal: 90, extraFat: 10 },
    ],
    baseItems: [
      { name: "Yellow Dal Tadka", serving: "1 bowl (160g)", kcal: 180, protein: 9.5, carbs: 26, fat: 4.2 },
      { name: "Steamed Basmati Rice", serving: "1 cup (160g)", kcal: 205, protein: 4.3, carbs: 44.5, fat: 0.4 },
      { name: "Whole-Wheat Chapatis", serving: "2 pcs (80g)", kcal: 210, protein: 7, carbs: 42, fat: 1.6 },
      { name: "Sabzi & Gravy", serving: "250g", kcal: 270, protein: 11.7, carbs: 31.8, fat: 10 },
    ],
  },
  {
    id: "wa-dosa",
    label: "Masala Dosa Breakfast",
    dishTitle: "Masala Dosa, Sambar & Chutneys",
    imageUrl: "/media/foods/masala-dosa.webp",
    clarificationPrompt: "Got it — Masala Dosa with sambar and chutneys! How crisp/oily was the dosa crepe?",
    clarificationOptions: [
      { label: "Home-style light oil", extraKcal: 0, extraFat: 0 },
      { label: "Restaurant crisp (+1.5 tsp ghee)", extraKcal: 68, extraFat: 7.5 },
    ],
    baseItems: [
      { name: "Masala Dosa + Potato", serving: "1 crepe (220g)", kcal: 340, protein: 7.7, carbs: 58.5, fat: 8.2 },
      { name: "Toor Dal Sambar", serving: "1 bowl (160ml)", kcal: 92, protein: 4.8, carbs: 15.5, fat: 1.5 },
      { name: "Coconut & Mint Chutneys", serving: "50g", kcal: 85, protein: 1.4, carbs: 4.5, fat: 7.2 },
    ],
  },
  {
    id: "wa-poha",
    label: "Kanda Poha Morning Plate",
    dishTitle: "Spiced Kanda Poha & Roasted Peanuts",
    imageUrl: "/media/foods/poha-breakfast.webp",
    clarificationPrompt: "Identified Kanda Poha! Roughly how many roasted peanuts were tossed in?",
    clarificationOptions: [
      { label: "Light garnish (~1 tbsp peanuts)", extraKcal: 0, extraFat: 0 },
      { label: "Generous crunch (+2 tbsp peanuts & oil)", extraKcal: 110, extraFat: 9.2 },
    ],
    baseItems: [
      { name: "Cooked Kanda Poha", serving: "1 bowl (200g)", kcal: 245, protein: 5.2, carbs: 46, fat: 4.5 },
      { name: "Roasted Peanuts Garnish", serving: "18g", kcal: 105, protein: 4.5, carbs: 3.1, fat: 8.8 },
    ],
  },
];

export const WhatsAppSimulator: React.FC = () => {
  const [scenarioId, setScenarioId] = useState(WA_SCENARIOS[0].id);
  const [step, setStep] = useState<number>(1);
  const [selectedClarificationIdx, setSelectedClarificationIdx] = useState<number>(0);
  const [portionScale, setPortionScale] = useState<number>(1);
  const [confirmed, setConfirmed] = useState(false);
  const [typing, setTyping] = useState(false);

  const sc = WA_SCENARIOS.find((s) => s.id === scenarioId) || WA_SCENARIOS[0];
  const clar = sc.clarificationOptions[selectedClarificationIdx] || sc.clarificationOptions[0];

  const totals = sc.baseItems.reduce(
    (acc, it) => ({
      kcal: acc.kcal + Math.round(it.kcal * portionScale),
      protein: Math.round((acc.protein + it.protein * portionScale) * 10) / 10,
      carbs: Math.round((acc.carbs + it.carbs * portionScale) * 10) / 10,
      fat: Math.round((acc.fat + it.fat * portionScale) * 10) / 10,
    }),
    { kcal: clar.extraKcal, protein: 0, carbs: 0, fat: clar.extraFat }
  );

  const advanceWithTyping = (nextStep: number, cb?: () => void) => {
    setTyping(true);
    setTimeout(() => {
      if (cb) cb();
      setStep(nextStep);
      setTyping(false);
    }, 450);
  };

  const handleReset = (newId?: string) => {
    if (newId) setScenarioId(newId);
    setStep(1);
    setSelectedClarificationIdx(0);
    setPortionScale(1);
    setConfirmed(false);
    setTyping(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Controls & Stepper */}
      <div className="lg:col-span-5 space-y-5">
        <DemoDisclosure variant="whatsapp" className="w-full rounded-xl py-2" />

        <div className="editorial-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Choose Meal Thread
            </h2>
            <Button variant="ghost" size="sm" onClick={() => handleReset()} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {WA_SCENARIOS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleReset(item.id)}
                className={clsx(
                  "rounded-xl border p-3 text-left text-xs font-semibold transition-all cursor-pointer",
                  scenarioId === item.id
                    ? "border-primary bg-sage-soft/60 text-foreground dark:bg-forest-700"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="space-y-2.5 pt-2 border-t border-border">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              7-Step Webhook State Machine Flow
            </p>
            {[
              { n: 1, title: "1. Send meal photo" },
              { n: 2, title: "2. Clarification prompt" },
              { n: 3, title: "3. Estimated foods card" },
              { n: 4, title: "4. Portion adjustment" },
              { n: 5, title: "5. Recalculated summary" },
              { n: 6, title: "6. Confirm meal log" },
              { n: 7, title: "7. Daily target update" },
            ].map((s) => (
              <div
                key={s.n}
                className={clsx(
                  "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs transition-colors",
                  step >= s.n
                    ? "bg-secondary text-foreground font-semibold"
                    : "text-muted-foreground"
                )}
              >
                <span
                  className={clsx(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                    step > s.n || (s.n === 7 && confirmed)
                      ? "bg-primary text-primary-foreground"
                      : step === s.n
                        ? "bg-tangerine text-white"
                        : "bg-border text-muted-foreground"
                  )}
                >
                  {step > s.n || (s.n === 7 && confirmed) ? <Check className="h-3 w-3" /> : s.n}
                </span>
                <span>{s.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Phone Frame */}
      <div className="lg:col-span-7 flex justify-center">
        <div className="w-full max-w-[410px] rounded-[2.5rem] border-[6px] border-[#0F211B] dark:border-[#2C473D] bg-[#EFEAE2] dark:bg-[#0D1613] shadow-elevated overflow-hidden flex flex-col">
          {/* WhatsApp Header */}
          <div className="bg-forest px-4 py-3.5 text-ivory flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sage text-forest font-bold text-sm">
                N
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight flex items-center gap-1.5">
                  NutriChat Demo Bot <Sparkles className="h-3.5 w-3.5 text-sage" />
                </p>
                <p className="text-[11px] text-ivory/75">
                  {typing ? "typing..." : "Simulated webhook assistant"}
                </p>
              </div>
            </div>
            <Smartphone className="h-4 w-4 text-ivory/70" />
          </div>

          {/* Messages Stream */}
          <div className="p-4 space-y-3 min-h-[460px] max-h-[520px] overflow-y-auto text-xs">
            {/* Step 1: Send photo prompt or sent photo */}
            {step === 1 && (
              <div className="rounded-2xl bg-card p-4 border border-border text-center space-y-3 my-8">
                <div className="relative h-36 w-full overflow-hidden rounded-xl">
                  <Image src={sc.imageUrl} alt={sc.dishTitle} fill className="object-cover" />
                </div>
                <p className="font-semibold text-foreground">Ready to send: {sc.dishTitle}</p>
                <Button
                  size="sm"
                  className="w-full gap-2"
                  onClick={() => advanceWithTyping(2)}
                >
                  <Send className="h-3.5 w-3.5" /> Send Meal Photo (Simulated)
                </Button>
              </div>
            )}

            {step >= 2 && (
              <div className="flex justify-end">
                <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] dark:bg-[#1E4537] text-charcoal dark:text-ivory p-2 shadow-subtle space-y-1.5">
                  <div className="relative h-32 w-56 overflow-hidden rounded-xl">
                    <Image src={sc.imageUrl} alt={sc.dishTitle} fill className="object-cover" />
                  </div>
                  <div className="flex items-center justify-between px-1 text-[11px]">
                    <span>Lunch photo</span>
                    <CheckCheck className="h-3.5 w-3.5 text-[#53BDEB]" />
                  </div>
                </div>
              </div>
            )}

            {step >= 2 && (
              <div className="flex justify-start">
                <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-card text-foreground p-3 shadow-subtle border border-border space-y-2.5">
                  <p>{sc.clarificationPrompt}</p>
                  {step === 2 && (
                    <div className="flex flex-col gap-1.5">
                      {sc.clarificationOptions.map((opt, idx) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() =>
                            advanceWithTyping(3, () => setSelectedClarificationIdx(idx))
                          }
                          className="rounded-xl border border-border bg-secondary/70 hover:bg-sage-soft/70 px-3 py-2 text-left font-semibold text-foreground transition-colors cursor-pointer"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {step >= 3 && (
              <div className="flex justify-end">
                <div className="rounded-2xl rounded-tr-sm bg-[#D9FDD3] dark:bg-[#1E4537] text-charcoal dark:text-ivory px-3 py-2 shadow-subtle">
                  {clar.label}
                </div>
              </div>
            )}

            {step >= 3 && (
              <div className="flex justify-start">
                <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-card text-foreground p-3.5 shadow-subtle border border-border space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">Estimated Meal Breakdown</span>
                    <span className="font-bold text-tangerine tabular-nums">{totals.kcal} kcal</span>
                  </div>
                  <div className="space-y-1 border-y border-border py-2 text-[11px]">
                    {sc.baseItems.map((it) => (
                      <div key={it.name} className="flex justify-between gap-2">
                        <span className="text-muted-foreground">
                          {it.name} ({portionScale}x)
                        </span>
                        <span className="font-semibold tabular-nums">
                          {Math.round(it.kcal * portionScale)} kcal
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between text-[11px] text-muted-foreground tabular-nums">
                    <span>P {totals.protein}g</span>
                    <span>C {totals.carbs}g</span>
                    <span>F {totals.fat}g</span>
                  </div>

                  {step === 3 && (
                    <div className="flex gap-2 pt-1">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 text-xs h-8"
                        onClick={() => advanceWithTyping(4)}
                      >
                        Adjust Portion
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 text-xs h-8"
                        onClick={() => advanceWithTyping(7, () => setConfirmed(true))}
                      >
                        Confirm Log
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {step >= 4 && step < 7 && (
              <div className="flex justify-start">
                <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-card text-foreground p-3 shadow-subtle border border-border space-y-2">
                  <p className="font-semibold">Adjust overall plate portion:</p>
                  <div className="flex gap-1.5">
                    {[0.75, 1, 1.25, 1.5].map((scale) => (
                      <button
                        key={scale}
                        type="button"
                        onClick={() => {
                          setPortionScale(scale);
                          advanceWithTyping(5);
                        }}
                        className={clsx(
                          "flex-1 rounded-lg border py-1.5 font-semibold tabular-nums cursor-pointer",
                          portionScale === scale
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-secondary text-foreground"
                        )}
                      >
                        {scale}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step >= 5 && (
              <div className="flex justify-end">
                <div className="rounded-2xl rounded-tr-sm bg-[#D9FDD3] dark:bg-[#1E4537] text-charcoal dark:text-ivory px-3 py-2 shadow-subtle">
                  Updated to {portionScale}x portion — confirm log
                </div>
              </div>
            )}

            {step >= 5 && !confirmed && (
              <div className="flex justify-start">
                <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-card text-foreground p-3 shadow-subtle border border-border space-y-2">
                  <p>
                    Recalculated total: <strong className="tabular-nums">{totals.kcal} kcal</strong>{" "}
                    (P {totals.protein}g · C {totals.carbs}g · F {totals.fat}g). Ready to log?
                  </p>
                  <Button
                    size="sm"
                    className="w-full h-8 text-xs"
                    onClick={() => advanceWithTyping(7, () => setConfirmed(true))}
                  >
                    Confirm &amp; Log Meal
                  </Button>
                </div>
              </div>
            )}

            {confirmed && (
              <div className="flex justify-start">
                <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-sage-soft dark:bg-[#1D3B2F] text-forest dark:text-ivory p-3.5 shadow-subtle border border-sage space-y-1.5">
                  <p className="font-semibold">Logged to your daily diary (demo)</p>
                  <p className="text-[11px]">
                    Today&apos;s estimated running total: <strong className="tabular-nums">{1280 + totals.kcal}</strong> / 2,100 kcal.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
