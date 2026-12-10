"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, Send, ShieldAlert, Sparkles } from "lucide-react";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useAuth } from "@/contexts/AuthContext";
import { computeMacroEnergyShare, round1 } from "@/lib/nutrition-engine";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { clsx } from "clsx";

interface CoachChatMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
  sourceLabel?: string;
}

const SUGGESTED_QUESTIONS = [
  "How much protein have I logged today?",
  "Compare today's meals with yesterday",
  "Which meal contributed the most protein?",
  "Explain my macro distribution",
  "Summarize my nutrition logs this week",
  "Which foods contributed to my fiber intake?",
];

const CLINICAL_KEYWORDS = [
  "diagnose",
  "diabetes",
  "insulin",
  "dose",
  "medication",
  "eating disorder",
  "allergen",
  "allergy",
  "deficiency",
  "prescribe",
];

export const CoachClient: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { selectedDate, availableDays, dayMeals, getMealsForDay, activeProfile } =
    useNutritionState();

  const [messages, setMessages] = useState<CoachChatMsg[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hello! Ask me about your logged meals on ${selectedDate}, weekly averages, protein contributors, or how portion changes affect your estimates.`,
      sourceLabel: isAuthenticated
        ? "Account Insights"
        : "Demo Insights — calculated from your selected data",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const yesterdayKey = useMemo(() => {
    const idx = availableDays.indexOf(selectedDate);
    if (idx >= 0 && idx + 1 < availableDays.length) return availableDays[idx + 1];
    return selectedDate;
  }, [availableDays, selectedDate]);

  const computeDeterministicReply = (question: string): string => {
    const q = question.toLowerCase();

    if (CLINICAL_KEYWORDS.some((kw) => q.includes(kw))) {
      return "NutriChat AI provides informational nutrition estimates only — it cannot diagnose medical conditions, confirm allergens from photographs, prescribe calorie restrictions, or guide medication dosing. Please consult a qualified physician or registered dietitian for clinical guidance.";
    }

    const todayTotals = dayMeals.reduce(
      (acc, m) => ({
        cal: acc.cal + m.calories,
        pro: round1(acc.pro + m.protein),
        carbs: round1(acc.carbs + m.carbs),
        fat: round1(acc.fat + m.fat),
        fiber: round1(acc.fiber + (m.fiber ?? 0)),
      }),
      { cal: 0, pro: 0, carbs: 0, fat: 0, fiber: 0 }
    );

    if (q.includes("yesterday") || q.includes("compare")) {
      const yMeals = getMealsForDay(yesterdayKey);
      const yCal = yMeals.reduce((s, m) => s + m.calories, 0);
      const yPro = round1(yMeals.reduce((s, m) => s + m.protein, 0));
      const calDiff = todayTotals.cal - yCal;
      const proDiff = round1(todayTotals.pro - yPro);
      return `On ${selectedDate}, you logged ${todayTotals.cal.toLocaleString()} kcal (${todayTotals.pro}g protein across ${dayMeals.length} meals). On ${yesterdayKey}, you logged ${yCal.toLocaleString()} kcal (${yPro}g protein across ${yMeals.length} meals). That is ${Math.abs(calDiff)} kcal ${calDiff >= 0 ? "higher" : "lower"} and ${Math.abs(proDiff)}g protein ${proDiff >= 0 ? "more" : "less"} today.`;
    }

    if (q.includes("most protein") || q.includes("highest protein")) {
      if (dayMeals.length === 0) {
        return `No meals are logged for ${selectedDate} yet.`;
      }
      const sorted = [...dayMeals].sort((a, b) => b.protein - a.protein);
      const top = sorted[0];
      return `On ${selectedDate}, "${top.meal_name}" contributed the highest protein at ${top.protein}g (${top.calories} kcal, ${top.meal_type}).`;
    }

    if (q.includes("protein")) {
      const diff = round1(activeProfile.proteinTarget - todayTotals.pro);
      return `You have logged ${todayTotals.pro}g protein across ${dayMeals.length} meals on ${selectedDate}. Compared with your ${activeProfile.proteinTarget}g reference target, ${diff > 0 ? `roughly ${diff}g remains.` : `you are ${Math.abs(diff)}g above that target.`}`;
    }

    if (q.includes("macro") || q.includes("distribution")) {
      const share = computeMacroEnergyShare(todayTotals.pro, todayTotals.carbs, todayTotals.fat);
      return `For ${selectedDate} (${todayTotals.cal.toLocaleString()} kcal): Protein contributes ${share.proteinPct}% (${todayTotals.pro}g), Carbohydrates contribute ${share.carbsPct}% (${todayTotals.carbs}g), and Fat contributes ${share.fatPct}% (${todayTotals.fat}g).`;
    }

    if (q.includes("fiber")) {
      const topFiber = [...dayMeals].sort((a, b) => (b.fiber ?? 0) - (a.fiber ?? 0)).slice(0, 2);
      return `Estimated dietary fiber on ${selectedDate} totals ${todayTotals.fiber}g (target ${activeProfile.fiberTarget}g). Top contributors: ${topFiber.map((m) => `${m.meal_name} (${m.fiber ?? 0}g)`).join(", ") || "none logged"}.`;
    }

    if (q.includes("week") || q.includes("summarize") || q.includes("7")) {
      const last7 = availableDays.slice(0, 7);
      const dayKcal = last7.map((d) => getMealsForDay(d).reduce((s, m) => s + m.calories, 0));
      const dayPro = last7.map((d) => getMealsForDay(d).reduce((s, m) => s + m.protein, 0));
      const avgCal = Math.round(dayKcal.reduce((a, b) => a + b, 0) / Math.max(1, last7.length));
      const avgPro = round1(dayPro.reduce((a, b) => a + b, 0) / Math.max(1, last7.length));
      return `Across the most recent 7 days (${last7[last7.length - 1]} to ${last7[0]}), your average logged intake is ${avgCal.toLocaleString()} kcal/day and ${avgPro}g protein/day, relative to your ${activeProfile.calorieTarget.toLocaleString()} kcal target.`;
    }

    if (q.includes("portion")) {
      return `Scaling a dish linearly updates energy and macros proportionally, while cooking oil adjustments add ~40 kcal and 4.5g fat per teaspoon. Open Portion Lab or Meal Scanner to test exact gram adjustments live.`;
    }

    return `On ${selectedDate}, your diary totals ${todayTotals.cal.toLocaleString()} kcal, ${todayTotals.pro}g protein, ${todayTotals.carbs}g carbs, ${todayTotals.fat}g fat, and ${todayTotals.fiber}g fiber across ${dayMeals.length} entries. Try asking about your weekly average, macro split, or top protein meal.`;
  };

  const sendQuery = (text?: string) => {
    const query = (text ?? input).trim();
    if (!query) return;

    const userMsg: CoachChatMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!text) setInput("");
    setLoading(true);

    setTimeout(() => {
      const reply = computeDeterministicReply(query);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: reply,
          sourceLabel: "Demo Insights — calculated from your selected data",
        },
      ]);
      setLoading(false);
    }, 220);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <DemoDisclosure variant="insights" />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Ask NutriChat
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Grounded nutrition Q&amp;A calculated from your active date ({selectedDate}) and selected
            targets.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            setMessages([
              {
                id: "reset",
                role: "assistant",
                content: `Conversation cleared. Ask anything about your meals on ${selectedDate} or your 7-day averages.`,
                sourceLabel: "Demo Insights — calculated from your selected data",
              },
            ])
          }
          className="gap-1.5 self-start"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Clear Thread
        </Button>
      </div>

      {/* Suggested Questions */}
      <div className="flex flex-wrap gap-2">
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => sendQuery(q)}
            className="rounded-full border border-border bg-card hover:bg-sage-soft/60 px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Thread */}
      <div className="editorial-card flex flex-col min-h-[420px] max-h-[540px]">
        <div className="flex items-center justify-between border-b border-border px-5 py-3 text-xs">
          <span className="font-semibold text-foreground flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-primary" /> Context: {selectedDate} · {dayMeals.length} meals
          </span>
          <Badge variant="neutral">Non-Clinical Assistant</Badge>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={clsx("flex flex-col", m.role === "user" ? "items-end" : "items-start")}
            >
              <div
                className={clsx(
                  "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                  m.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-secondary/75 text-foreground rounded-bl-sm border border-border"
                )}
              >
                {m.content}
              </div>
              {m.sourceLabel && (
                <span className="mt-1 text-[10px] text-muted-foreground">{m.sourceLabel}</span>
              )}
            </div>
          ))}
          {loading && (
            <p className="text-xs text-muted-foreground italic">Calculating from selected logs...</p>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuery();
          }}
          className="border-t border-border p-3 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your protein, macro ratio, yesterday vs today..."
            aria-label="Ask NutriChat a nutrition question"
            className="flex-1 h-10 rounded-xl border border-input bg-card px-3.5 text-sm text-foreground focus:border-ring focus:outline-none"
          />
          <Button type="submit" disabled={loading || !input.trim()} className="gap-1.5">
            <Send className="h-4 w-4" /> Ask
          </Button>
        </form>
      </div>

      <div className="rounded-xl border border-border bg-secondary/50 px-4 py-3 text-xs text-muted-foreground flex items-start gap-2">
        <ShieldAlert className="h-4 w-4 text-tangerine shrink-0 mt-0.5" />
        <span>
          Informational self-tracking assistant only. Does not diagnose deficiencies, confirm food
          allergens, or replace advice from a registered dietitian or physician.
        </span>
      </div>
    </div>
  );
};
