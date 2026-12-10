"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Edit3,
  LayoutGrid,
  Plus,
  Search,
  Table as TableIcon,
  Trash2,
} from "lucide-react";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { DemoMealEntry, getImageForMeal } from "@/lib/demo-nutrition-data";
import { provenanceLabel, round1 } from "@/lib/nutrition-engine";
import { FoodImage } from "@/components/ui/FoodImage";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { EmptyState } from "@/components/ui/empty-state";
import { clsx } from "clsx";

export const DiaryClient: React.FC = () => {
  const {
    isDemoMode,
    selectedDate,
    setSelectedDate,
    availableDays,
    dayMeals,
    addMeal,
    updateMeal,
    deleteMeal,
    restoreMeal,
    duplicateMealToDay,
  } = useNutritionState();
  const { addToast } = useNotification();

  const [viewMode, setViewMode] = useState<"timeline" | "table">("timeline");
  const [slotFilter, setSlotFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [editingMeal, setEditingMeal] = useState<DemoMealEntry | null>(null);
  const [copyMeal, setCopyMeal] = useState<DemoMealEntry | null>(null);
  const [copyTargetDay, setCopyTargetDay] = useState(availableDays[0] || selectedDate);
  const [addOpen, setAddOpen] = useState(false);

  // Add/Edit form states
  const [fName, setFName] = useState("");
  const [fType, setFType] = useState<DemoMealEntry["meal_type"]>("lunch");
  const [fCal, setFCal] = useState("420");
  const [fProt, setFProt] = useState("24");
  const [fCarbs, setFCarbs] = useState("48");
  const [fFat, setFFat] = useState("14");
  const [fNotes, setFNotes] = useState("");

  const filteredMeals = useMemo(() => {
    const q = search.trim().toLowerCase();
    return dayMeals.filter((m) => {
      if (slotFilter !== "all" && m.meal_type !== slotFilter) return false;
      if (q && !m.meal_name.toLowerCase().includes(q) && !(m.notes || "").toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [dayMeals, slotFilter, search]);

  const totals = useMemo(() => {
    return dayMeals.reduce(
      (acc, m) => ({
        calories: acc.calories + m.calories,
        protein: round1(acc.protein + m.protein),
        carbs: round1(acc.carbs + m.carbs),
        fat: round1(acc.fat + m.fat),
        fiber: round1(acc.fiber + (m.fiber ?? 0)),
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
    );
  }, [dayMeals]);

  const dayIdx = availableDays.indexOf(selectedDate);
  const canPrevDay = dayIdx >= 0 && dayIdx < availableDays.length - 1;
  const canNextDay = dayIdx > 0;

  const openEdit = (m: DemoMealEntry) => {
    setEditingMeal(m);
    setFName(m.meal_name);
    setFType(m.meal_type);
    setFCal(String(m.calories));
    setFProt(String(m.protein));
    setFCarbs(String(m.carbs));
    setFFat(String(m.fat));
    setFNotes(m.notes || "");
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMeal) return;
    updateMeal(editingMeal.id, {
      meal_name: fName.trim() || editingMeal.meal_name,
      meal_type: fType,
      calories: Math.max(0, Number(fCal) || 0),
      protein: Math.max(0, Number(fProt) || 0),
      carbs: Math.max(0, Number(fCarbs) || 0),
      fat: Math.max(0, Number(fFat) || 0),
      notes: fNotes.trim() || undefined,
    });
    setEditingMeal(null);
    addToast({
      type: "success",
      title: "Meal updated",
      description: "Daily totals and analytics have been recalculated.",
    });
  };

  const handleDelete = (m: DemoMealEntry) => {
    const removed = deleteMeal(m.id);
    if (removed) {
      addToast({
        type: "info",
        title: `Removed "${m.meal_name}"`,
        description: "Summary recalculated. Use Restore in Meal Lab or Reset Demo if needed.",
      });
      void restoreMeal;
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fName.trim()) return;
    await addMeal({
      dayKey: selectedDate,
      meal_name: fName.trim(),
      meal_type: fType,
      timestamp: new Date().toISOString(),
      calories: Math.max(0, Number(fCal) || 0),
      protein: Math.max(0, Number(fProt) || 0),
      carbs: Math.max(0, Number(fCarbs) || 0),
      fat: Math.max(0, Number(fFat) || 0),
      fiber: null,
      source: "manual",
      provenance: "user_entered",
      notes: fNotes.trim() || undefined,
      imageUrl: getImageForMeal(fName.trim(), fType),
    });
    setAddOpen(false);
    setFName("");
    setFNotes("");
    addToast({ type: "success", title: "Meal added", description: `Logged for ${selectedDate}.` });
  };

  const handleExportCsv = () => {
    const header = "date,meal_name,slot,calories,protein_g,carbs_g,fat_g,source\n";
    const rows = filteredMeals
      .map(
        (m) =>
          `${m.dayKey},"${m.meal_name.replace(/"/g, '""')}",${m.meal_type},${m.calories},${m.protein},${m.carbs},${m.fat},${m.source}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `nutrichat-diary-${selectedDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <DemoDisclosure variant={isDemoMode ? "demo" : "insights"} />
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground">
            Food Diary &amp; Meal History
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Browse day-by-day entries, edit portions, copy meals across dates, or export CSV logs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            onClick={() => {
              setFName("");
              setFNotes("");
              setAddOpen(true);
            }}
            className="gap-1.5"
          >
            <Plus className="h-4 w-4" /> Log Meal
          </Button>
          <Button variant="outline" size="sm" onClick={handleExportCsv} className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> CSV
          </Button>
          <div className="inline-flex rounded-xl border border-border bg-card p-1 gap-1">
            <button
              type="button"
              onClick={() => setViewMode("timeline")}
              aria-label="Timeline view"
              className={clsx(
                "rounded-lg p-1.5 cursor-pointer",
                viewMode === "timeline" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              aria-label="Compact table view"
              className={clsx(
                "rounded-lg p-1.5 cursor-pointer",
                viewMode === "table" ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              )}
            >
              <TableIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Day Navigator & Daily Totals */}
      <div className="editorial-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={!canPrevDay}
            onClick={() => canPrevDay && setSelectedDate(availableDays[dayIdx + 1])}
            aria-label="Previous day"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2 rounded-xl border border-input bg-card px-3 h-9">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              aria-label="Select diary date"
              className="bg-transparent text-xs font-semibold text-foreground tabular-nums focus:outline-none"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={!canNextDay}
            onClick={() => canNextDay && setSelectedDate(availableDays[dayIdx - 1])}
            aria-label="Next day"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums">
          <span>
            <strong className="text-foreground text-sm">{totals.calories.toLocaleString()}</strong>{" "}
            kcal
          </span>
          <span className="text-muted-foreground">Protein {totals.protein}g</span>
          <span className="text-muted-foreground">Carbs {totals.carbs}g</span>
          <span className="text-muted-foreground">Fat {totals.fat}g</span>
          <span className="text-muted-foreground">Fiber {totals.fiber}g</span>
        </div>
      </div>

      {/* Search & Slot Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter logged meals..."
            aria-label="Filter diary meals"
            className="h-10 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-xs text-foreground focus:border-ring focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["all", "breakfast", "lunch", "snack", "dinner"].map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setSlotFilter(slot)}
              className={clsx(
                "rounded-full px-3 py-1 text-xs font-semibold border capitalize cursor-pointer",
                slotFilter === slot
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:text-foreground"
              )}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      {/* Entries */}
      {filteredMeals.length === 0 ? (
        <EmptyState
          title="No meals match this filter"
          description="Try clearing your search or logging a new meal for this day."
          actionLabel="Log Meal"
          onAction={() => setAddOpen(true)}
        />
      ) : viewMode === "timeline" ? (
        <div className="space-y-3">
          {filteredMeals.map((m) => (
            <div
              key={m.id}
              className="editorial-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <FoodImage
                  src={m.imageUrl || getImageForMeal(m.meal_name, m.meal_type)}
                  alt={m.meal_name}
                  className="h-16 w-16 rounded-xl shrink-0"
                  sizes="64px"
                />
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="neutral" className="capitalize text-[10px]">
                      {m.meal_type}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {provenanceLabel(
                        m.provenance === "user_entered"
                          ? "user_entered"
                          : m.provenance === "ai_estimate"
                            ? "ai_estimate"
                            : "demo_fixture"
                      )}
                    </span>
                  </div>
                  <Link
                    href={`/meals/${encodeURIComponent(m.id)}`}
                    className="font-display text-lg font-semibold text-foreground hover:text-primary transition-colors block truncate"
                  >
                    {m.meal_name}
                  </Link>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {m.calories} kcal · P {m.protein}g · C {m.carbs}g · F {m.fat}g
                    {m.notes ? ` · "${m.notes}"` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <Button variant="outline" size="sm" onClick={() => openEdit(m)} aria-label={`Edit ${m.meal_name}`}>
                  <Edit3 className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setCopyMeal(m);
                    setCopyTargetDay(availableDays[0] || selectedDate);
                  }}
                  aria-label={`Copy ${m.meal_name} to another day`}
                >
                  <Copy className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDelete(m)}
                  aria-label={`Delete ${m.meal_name}`}
                  className="text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="editorial-card p-4 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2.5 pr-4">Meal</th>
                <th className="py-2.5 pr-4">Slot</th>
                <th className="py-2.5 pr-4">Calories</th>
                <th className="py-2.5 pr-4">Protein</th>
                <th className="py-2.5 pr-4">Carbs</th>
                <th className="py-2.5 pr-4">Fat</th>
                <th className="py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 tabular-nums">
              {filteredMeals.map((m) => (
                <tr key={m.id}>
                  <td className="py-2.5 pr-4 font-semibold">
                    <Link href={`/meals/${encodeURIComponent(m.id)}`} className="hover:underline">
                      {m.meal_name}
                    </Link>
                  </td>
                  <td className="py-2.5 pr-4 capitalize">{m.meal_type}</td>
                  <td className="py-2.5 pr-4 font-semibold">{m.calories} kcal</td>
                  <td className="py-2.5 pr-4">{m.protein}g</td>
                  <td className="py-2.5 pr-4">{m.carbs}g</td>
                  <td className="py-2.5 pr-4">{m.fat}g</td>
                  <td className="py-2.5 text-right space-x-1">
                    <button type="button" onClick={() => openEdit(m)} className="text-primary hover:underline px-1.5">
                      Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(m)} className="text-destructive hover:underline px-1.5">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit Meal Modal */}
      <Dialog isOpen={!!editingMeal} onClose={() => setEditingMeal(null)} title="Edit Logged Meal">
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <Input label="Meal Name" value={fName} onChange={(e) => setFName(e.target.value)} required />
          <Select
            label="Meal Slot"
            value={fType}
            onChange={(e) => setFType(e.target.value as DemoMealEntry["meal_type"])}
            options={[
              { label: "Breakfast", value: "breakfast" },
              { label: "Lunch", value: "lunch" },
              { label: "Snack", value: "snack" },
              { label: "Dinner", value: "dinner" },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Calories (kcal)" type="number" value={fCal} onChange={(e) => setFCal(e.target.value)} required />
            <Input label="Protein (g)" type="number" step="0.1" value={fProt} onChange={(e) => setFProt(e.target.value)} required />
            <Input label="Carbs (g)" type="number" step="0.1" value={fCarbs} onChange={(e) => setFCarbs(e.target.value)} required />
            <Input label="Fat (g)" type="number" step="0.1" value={fFat} onChange={(e) => setFFat(e.target.value)} required />
          </div>
          <Input label="Notes" value={fNotes} onChange={(e) => setFNotes(e.target.value)} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setEditingMeal(null)}>Cancel</Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </Dialog>

      {/* Copy to Day Modal */}
      <Dialog isOpen={!!copyMeal} onClose={() => setCopyMeal(null)} title="Copy Meal to Date">
        <div className="space-y-4 text-xs">
          <p className="text-muted-foreground">
            Duplicate <strong className="text-foreground">{copyMeal?.meal_name}</strong> onto another day.
          </p>
          <Input
            label="Target Date"
            type="date"
            value={copyTargetDay}
            onChange={(e) => setCopyTargetDay(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setCopyMeal(null)}>Cancel</Button>
            <Button
              size="sm"
              onClick={() => {
                if (copyMeal) {
                  duplicateMealToDay(copyMeal.id, copyTargetDay);
                  addToast({ type: "success", title: "Meal copied", description: `Copied to ${copyTargetDay}.` });
                  setCopyMeal(null);
                }
              }}
            >
              Copy Meal
            </Button>
          </div>
        </div>
      </Dialog>

      {/* Add Meal Modal */}
      <Dialog isOpen={addOpen} onClose={() => setAddOpen(false)} title="Log New Meal">
        <form onSubmit={handleCreate} className="space-y-4">
          <Input label="Meal Name" placeholder="e.g., Paneer Bhurji & 2 Rotis" value={fName} onChange={(e) => setFName(e.target.value)} required />
          <Select
            label="Meal Slot"
            value={fType}
            onChange={(e) => setFType(e.target.value as DemoMealEntry["meal_type"])}
            options={[
              { label: "Breakfast", value: "breakfast" },
              { label: "Lunch", value: "lunch" },
              { label: "Snack", value: "snack" },
              { label: "Dinner", value: "dinner" },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Calories (kcal)" type="number" value={fCal} onChange={(e) => setFCal(e.target.value)} required />
            <Input label="Protein (g)" type="number" step="0.1" value={fProt} onChange={(e) => setFProt(e.target.value)} required />
            <Input label="Carbs (g)" type="number" step="0.1" value={fCarbs} onChange={(e) => setFCarbs(e.target.value)} required />
            <Input label="Fat (g)" type="number" step="0.1" value={fFat} onChange={(e) => setFFat(e.target.value)} required />
          </div>
          <Input label="Notes (optional)" value={fNotes} onChange={(e) => setFNotes(e.target.value)} />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button type="submit">Save Meal</Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
};
