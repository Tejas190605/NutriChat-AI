"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  SunMedium,
  Camera,
  BookOpen,
  Apple,
  FlaskConical,
  BarChart3,
  GitCompare,
  TrendingUp,
  CalendarDays,
  MessageCircleHeart,
  Target,
  Settings,
  ShieldCheck,
  Search,
  Plus,
  MoreHorizontal,
  User as UserIcon,
  LogOut,
  LogIn,
  HelpCircle,
  MessageSquare,
  Compass,
  RotateCcw,
  ChevronRight,
  Command,
} from "lucide-react";
import { clsx } from "clsx";
import { BrandMark, BrandIcon } from "@/components/brand/BrandMark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useAuth } from "@/contexts/AuthContext";
import { useNutritionState } from "@/contexts/NutritionStateContext";
import { useNotification } from "@/contexts/NotificationContext";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { DemoDisclosure } from "@/components/ui/DemoDisclosure";
import { BASE_FOOD_RECORDS, getImageForMeal } from "@/lib/demo-nutrition-data";

interface NavItem {
  label: string;
  href: string;
  aliases?: string[];
  icon: React.FC<{ className?: string }>;
  group: "core" | "explore" | "plan" | "account";
}

const NAV_ITEMS: NavItem[] = [
  { label: "Today", href: "/dashboard", aliases: ["/dashboard/home"], icon: SunMedium, group: "core" },
  { label: "Scan Meal", href: "/scan", aliases: ["/dashboard/meal-analysis", "/dashboard/vision"], icon: Camera, group: "core" },
  { label: "Food Diary", href: "/diary", aliases: ["/dashboard/meals", "/dashboard/history"], icon: BookOpen, group: "core" },
  { label: "Foods", href: "/foods", aliases: ["/dashboard/nutrition"], icon: Apple, group: "explore" },
  { label: "Portion Lab", href: "/meal-lab", icon: FlaskConical, group: "explore" },
  { label: "Analytics", href: "/analytics", aliases: ["/dashboard/analytics"], icon: BarChart3, group: "explore" },
  { label: "Compare", href: "/compare", icon: GitCompare, group: "explore" },
  { label: "Progress", href: "/progress", aliases: ["/dashboard/progress"], icon: TrendingUp, group: "plan" },
  { label: "Planner", href: "/planner", icon: CalendarDays, group: "plan" },
  { label: "Ask Coach", href: "/coach", aliases: ["/dashboard/ai-coach", "/dashboard/ai"], icon: MessageCircleHeart, group: "plan" },
  { label: "Goals", href: "/goals", aliases: ["/dashboard/goals"], icon: Target, group: "account" },
  { label: "Settings", href: "/settings", aliases: ["/dashboard/settings", "/profile", "/dashboard/profile"], icon: Settings, group: "account" },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();
  const {
    isDemoMode,
    profiles,
    selectedProfileId,
    setSelectedProfileId,
    selectedDate,
    setSelectedDate,
    availableDays,
    addMeal,
    resetDemo,
    preferences,
  } = useNutritionState();
  const { addToast } = useNotification();

  const [railExpanded, setRailExpanded] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const [qName, setQName] = useState("");
  const [qMealType, setQMealType] = useState<"breakfast" | "lunch" | "dinner" | "snack">("lunch");
  const [qCalories, setQCalories] = useState("420");
  const [qProtein, setQProtein] = useState("24");
  const [qCarbs, setQCarbs] = useState("48");
  const [qFat, setQFat] = useState("14");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isAdmin = isAuthenticated && user?.role === "admin";
  const identityName = isAuthenticated
    ? user?.full_name || "Signed-in User"
    : preferences.displayName || "Guest Demo";
  const identitySub = isAuthenticated
    ? user?.role === "admin"
      ? "Administrator"
      : "Personal Account"
    : "Interactive Demo";

  const isRouteActive = (item: NavItem) => {
    if (pathname === item.href) return true;
    if (item.href !== "/dashboard" && pathname.startsWith(item.href + "/")) return true;
    return item.aliases?.some((a) => pathname === a || pathname.startsWith(a + "/")) ?? false;
  };

  const activeLabel = useMemo(() => {
    const found = NAV_ITEMS.find((i) => isRouteActive(i));
    return found?.label || "Workspace";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    router.push(`/foods?q=${encodeURIComponent(q)}`);
  };

  const handleQuickAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qName.trim()) return;
    await addMeal({
      dayKey: selectedDate,
      meal_name: qName.trim(),
      meal_type: qMealType,
      timestamp: new Date().toISOString(),
      calories: Math.max(0, Number(qCalories) || 0),
      protein: Math.max(0, Number(qProtein) || 0),
      carbs: Math.max(0, Number(qCarbs) || 0),
      fat: Math.max(0, Number(qFat) || 0),
      fiber: null,
      source: "manual",
      provenance: "user_entered",
      imageUrl: getImageForMeal(qName.trim(), qMealType),
    });
    setQuickAddOpen(false);
    setQName("");
    addToast({
      type: "success",
      title: "Meal added to diary",
      description: `${qName.trim()} logged for ${selectedDate}.`,
    });
  };

  const commandFoodHits = useMemo(() => {
    const q = commandQuery.trim().toLowerCase();
    if (!q) return BASE_FOOD_RECORDS.slice(0, 4);
    return BASE_FOOD_RECORDS.filter(
      (b) => b.name.toLowerCase().includes(q) || b.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [commandQuery]);

  const commandNavHits = useMemo(() => {
    const q = commandQuery.trim().toLowerCase();
    if (!q) return NAV_ITEMS;
    return NAV_ITEMS.filter((n) => n.label.toLowerCase().includes(q));
  }, [commandQuery]);

  const groups: NavItem["group"][] = ["core", "explore", "plan", "account"];

  return (
    <div className="flex min-h-screen bg-background text-foreground flex-col">
      <div className="flex flex-1 min-w-0">
        {/* Desktop Botanical Obsidian Icon-Rail Dock */}
        <aside
          aria-label="Primary application rail"
          className={clsx(
            "hidden md:flex flex-col justify-between bg-[#0F211B] text-[#FAF9F5] border-r border-[#1F3A30] sticky top-0 h-screen shrink-0 transition-all duration-200 z-30 select-none",
            railExpanded ? "w-56" : "w-[70px]"
          )}
        >
          <div className="flex flex-col min-h-0 flex-1">
            <div className="flex items-center justify-between h-16 px-3.5 border-b border-white/10">
              <Link href="/" className="focus-visible:outline-none flex items-center gap-2.5 overflow-hidden">
                {railExpanded ? (
                  <BrandMark size="sm" inverted />
                ) : (
                  <BrandIcon className="h-9 w-9 mx-auto" />
                )}
              </Link>
              <button
                type="button"
                onClick={() => setRailExpanded((e) => !e)}
                aria-label={railExpanded ? "Collapse rail" : "Expand rail"}
                className={clsx(
                  "rounded-lg p-1.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer",
                  !railExpanded && "hidden"
                )}
              >
                <ChevronRight className="h-4 w-4 rotate-180" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-2.5 py-4 space-y-3" aria-label="Application navigation">
              {groups.map((groupKey, gIdx) => {
                const items = NAV_ITEMS.filter((i) => i.group === groupKey);
                return (
                  <div
                    key={groupKey}
                    className={clsx("space-y-1", gIdx > 0 && "pt-2.5 border-t border-white/10")}
                  >
                    {items.map((item) => {
                      const Icon = item.icon;
                      const active = isRouteActive(item);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          title={!railExpanded ? item.label : undefined}
                          className={clsx(
                            "group relative flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-xs font-medium transition-all",
                            active
                              ? "bg-[#9AD18B] text-[#0F211B] font-semibold shadow-sm"
                              : "text-white/70 hover:text-white hover:bg-white/10",
                            !railExpanded && "justify-center"
                          )}
                        >
                          <Icon className="h-[18px] w-[18px] shrink-0" />
                          {railExpanded && <span className="truncate">{item.label}</span>}
                        </Link>
                      );
                    })}
                  </div>
                );
              })}

              {isAdmin && (
                <div className="pt-2.5 border-t border-white/10">
                  <Link
                    href="/admin"
                    title={!railExpanded ? "Admin Operations" : undefined}
                    className={clsx(
                      "flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-xs font-medium transition-colors",
                      pathname.startsWith("/admin")
                        ? "bg-[#F49A55] text-[#0F211B] font-semibold"
                        : "text-white/70 hover:text-white hover:bg-white/10",
                      !railExpanded && "justify-center"
                    )}
                  >
                    <ShieldCheck className="h-[18px] w-[18px] shrink-0" />
                    {railExpanded && <span>Admin Ops</span>}
                  </Link>
                </div>
              )}
            </nav>
          </div>

          <div className="p-2.5 border-t border-white/10 space-y-1.5">
            {!railExpanded ? (
              <button
                type="button"
                onClick={() => setRailExpanded(true)}
                aria-label="Expand navigation labels"
                className="w-full flex items-center justify-center rounded-xl py-2 text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <div className="rounded-xl bg-white/5 px-3 py-2 text-[11px] space-y-0.5 border border-white/10">
                <div className="flex items-center justify-between font-semibold text-white">
                  <span className="truncate">{identityName}</span>
                  <span className="text-[9px] uppercase tracking-wider text-[#9AD18B]">
                    {isDemoMode ? "Demo" : "Live"}
                  </span>
                </div>
                <p className="text-[10px] text-white/60">{identitySub}</p>
              </div>
            )}

            <Link
              href="/whatsapp"
              title="WhatsApp Simulator"
              className={clsx(
                "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs text-white/70 hover:text-white hover:bg-white/10 transition-colors",
                !railExpanded && "justify-center"
              )}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              {railExpanded && <span>WhatsApp Sim</span>}
            </Link>
            <Link
              href="/case-study"
              title="UI/UX Case Study"
              className={clsx(
                "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs text-white/70 hover:text-white hover:bg-white/10 transition-colors",
                !railExpanded && "justify-center"
              )}
            >
              <Compass className="h-4 w-4 shrink-0" />
              {railExpanded && <span>Case Study</span>}
            </Link>
          </div>
        </aside>

        {/* Main Viewport */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Editorial Slim Command Topbar */}
          <header className="sticky top-0 z-20 border-b border-border/70 bg-background/92 backdrop-blur-md px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <Link href="/" className="md:hidden shrink-0">
                <BrandIcon className="h-8 w-8" />
              </Link>
              <div className="hidden lg:flex items-center gap-2 text-xs">
                <span className="font-mono uppercase tracking-[0.14em] text-[10px] text-muted-foreground">
                  Atelier
                </span>
                <span className="text-border">/</span>
                <span className="font-semibold text-foreground">{activeLabel}</span>
              </div>

              <form onSubmit={handleSearchSubmit} className="relative flex items-center ml-0 lg:ml-4">
                <Search className="absolute left-3 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search apple, dal, paneer..."
                  aria-label="Search food library"
                  className="h-9 w-44 sm:w-64 rounded-full border border-border bg-card pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
                />
              </form>

              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                aria-label="Open quick jump command palette"
                className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 h-8 text-[11px] font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <Command className="h-3 w-3" />
                <span>Jump</span>
                <kbd className="font-mono text-[10px] bg-secondary px-1.5 py-0.5 rounded">⌘K</kbd>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <select
                aria-label="Select diary date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="hidden sm:block h-9 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground tabular-nums focus:border-ring focus:outline-none cursor-pointer"
              >
                {availableDays.slice(0, 30).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <Button
                size="sm"
                onClick={() => setQuickAddOpen(true)}
                className="hidden sm:inline-flex gap-1.5 rounded-full bg-[#D96B27] hover:bg-[#c35d1e] text-white"
              >
                <Plus className="h-3.5 w-3.5" /> Quick Log
              </Button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setHelpOpen(true)}
                aria-label="Open NutriChat help and disclosures"
                className="rounded-full border border-border bg-card p-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <HelpCircle className="h-4 w-4" />
              </button>

              {isAuthenticated ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => logout()}
                  className="hidden sm:inline-flex gap-1.5 rounded-full"
                >
                  <LogOut className="h-3.5 w-3.5" /> Sign Out
                </Button>
              ) : (
                <Link href="/login" className="hidden sm:inline-flex">
                  <Button variant="outline" size="sm" className="gap-1.5 rounded-full">
                    <LogIn className="h-3.5 w-3.5" /> Sign In
                  </Button>
                </Link>
              )}
            </div>
          </header>

          <main className="flex-1 px-4 sm:px-8 py-6 pb-28 md:pb-12 max-w-[1340px] w-full mx-auto">
            {children}
          </main>
        </div>
      </div>

      {/* Floating Native-Feel Mobile Pill Dock */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-3 left-3 right-3 z-40 rounded-2xl bg-[#0F211B]/95 text-[#FAF9F5] backdrop-blur-xl border border-white/10 px-2 py-2 flex items-center justify-around shadow-elevated"
      >
        <Link
          href="/dashboard"
          className={clsx(
            "flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl text-[10px] font-semibold min-w-[54px]",
            pathname === "/dashboard" || pathname === "/dashboard/home"
              ? "text-[#9AD18B]"
              : "text-white/70"
          )}
        >
          <SunMedium className="h-5 w-5" />
          <span>Today</span>
        </Link>

        <Link
          href="/diary"
          className={clsx(
            "flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl text-[10px] font-semibold min-w-[54px]",
            pathname.startsWith("/diary") || pathname.startsWith("/dashboard/meals")
              ? "text-[#9AD18B]"
              : "text-white/70"
          )}
        >
          <BookOpen className="h-5 w-5" />
          <span>Diary</span>
        </Link>

        <Link
          href="/scan"
          aria-label="Scan Meal"
          className="-mt-6 flex flex-col items-center justify-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D96B27] text-white shadow-elevated ring-4 ring-background">
            <Camera className="h-5 w-5" />
          </span>
          <span className="text-[10px] font-bold text-[#FAF9F5] mt-0.5">Scan</span>
        </Link>

        <Link
          href="/foods"
          className={clsx(
            "flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl text-[10px] font-semibold min-w-[54px]",
            pathname.startsWith("/foods") ? "text-[#9AD18B]" : "text-white/70"
          )}
        >
          <Apple className="h-5 w-5" />
          <span>Explore</span>
        </Link>

        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl text-[10px] font-semibold text-white/70 min-w-[54px]"
        >
          <MoreHorizontal className="h-5 w-5" />
          <span>More</span>
        </button>
      </nav>

      {/* Command Palette (⌘K) */}
      <Dialog isOpen={commandOpen} onClose={() => setCommandOpen(false)} title="Quick Jump">
        <div className="space-y-4">
          <Input
            label="Search pages or verified foods"
            placeholder="Type e.g. scanner, portion, apple, paneer..."
            value={commandQuery}
            onChange={(e) => setCommandQuery(e.target.value)}
            autoFocus
          />
          <div className="space-y-1.5 max-h-64 overflow-y-auto">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground px-1">
              Workspaces
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {commandNavHits.slice(0, 6).map((n) => {
                const Icon = n.icon;
                return (
                  <button
                    key={n.href}
                    type="button"
                    onClick={() => {
                      setCommandOpen(false);
                      router.push(n.href);
                    }}
                    className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-xs font-medium text-foreground hover:bg-secondary text-left cursor-pointer"
                  >
                    <Icon className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>{n.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground px-1 pt-2">
              Foods
            </p>
            <div className="space-y-1">
              {commandFoodHits.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setCommandOpen(false);
                    router.push(`/foods/${f.id}`);
                  }}
                  className="w-full flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2 text-xs hover:bg-secondary cursor-pointer"
                >
                  <span className="font-semibold text-foreground">{f.name}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">{f.calories} kcal · {f.serving}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </Dialog>

      {/* Mobile More Drawer */}
      <Drawer isOpen={moreOpen} onClose={() => setMoreOpen(false)} title="All NutriChat Tools">
        <div className="space-y-5">
          <div className="rounded-2xl bg-secondary/70 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-foreground flex items-center gap-2">
                <UserIcon className="h-4 w-4" /> {identityName}
              </span>
              <span className="text-[11px] text-muted-foreground">{identitySub}</span>
            </div>
            {isDemoMode && (
              <Select
                label="Synthetic Profile"
                value={selectedProfileId}
                onChange={(e) => setSelectedProfileId(e.target.value)}
                options={profiles.map((p) => ({ label: `${p.name}`, value: p.id }))}
              />
            )}
            <Select
              label="Active Date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              options={availableDays.slice(0, 30).map((d) => ({ label: d, value: d }))}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  className={clsx(
                    "flex items-center gap-2.5 rounded-xl border border-border p-3 text-xs font-semibold transition-colors",
                    isRouteActive(item)
                      ? "bg-[#0F211B] text-[#FAF9F5] border-[#0F211B]"
                      : "bg-card text-foreground hover:bg-secondary"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 pt-2 border-t border-border">
            <Button
              variant="primary"
              onClick={() => {
                setMoreOpen(false);
                setQuickAddOpen(true);
              }}
              className="w-full gap-2"
            >
              <Plus className="h-4 w-4" /> Quick Log Meal
            </Button>
            <Link href="/whatsapp" onClick={() => setMoreOpen(false)}>
              <Button variant="outline" className="w-full gap-2">
                <MessageSquare className="h-4 w-4" /> WhatsApp Simulator
              </Button>
            </Link>
            <Link href="/case-study" onClick={() => setMoreOpen(false)}>
              <Button variant="ghost" className="w-full gap-2">
                <Compass className="h-4 w-4" /> Read UI/UX Case Study
              </Button>
            </Link>
            {isDemoMode && (
              <Button
                variant="outline"
                onClick={() => {
                  resetDemo();
                  setMoreOpen(false);
                  addToast({
                    type: "info",
                    title: "Demo restored",
                    description: "Original 30-day synthetic dataset restored.",
                  });
                }}
                className="w-full gap-2"
              >
                <RotateCcw className="h-4 w-4" /> Reset Demo Data
              </Button>
            )}
          </div>
        </div>
      </Drawer>

      {/* Quick Add Meal Dialog */}
      <Dialog isOpen={quickAddOpen} onClose={() => setQuickAddOpen(false)} title="Quick Log Meal">
        <form onSubmit={handleQuickAdd} className="space-y-4">
          <Input
            label="Meal Name"
            placeholder="e.g., Dal Tadka & 2 Chapatis"
            value={qName}
            onChange={(e) => setQName(e.target.value)}
            required
          />
          <Select
            label="Meal Slot"
            value={qMealType}
            onChange={(e) => setQMealType(e.target.value as typeof qMealType)}
            options={[
              { label: "Breakfast", value: "breakfast" },
              { label: "Lunch", value: "lunch" },
              { label: "Snack", value: "snack" },
              { label: "Dinner", value: "dinner" },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Estimated Calories (kcal)"
              type="number"
              min={0}
              value={qCalories}
              onChange={(e) => setQCalories(e.target.value)}
              required
            />
            <Input
              label="Protein (g)"
              type="number"
              min={0}
              step="0.1"
              value={qProtein}
              onChange={(e) => setQProtein(e.target.value)}
              required
            />
            <Input
              label="Carbohydrates (g)"
              type="number"
              min={0}
              step="0.1"
              value={qCarbs}
              onChange={(e) => setQCarbs(e.target.value)}
              required
            />
            <Input
              label="Fat (g)"
              type="number"
              min={0}
              step="0.1"
              value={qFat}
              onChange={(e) => setQFat(e.target.value)}
              required
            />
          </div>
          <p className="text-[11px] text-muted-foreground">
            Logged as a user-entered estimate for <strong>{selectedDate}</strong>.
          </p>
          <div className="flex justify-end gap-2.5 pt-2">
            <Button type="button" variant="outline" onClick={() => setQuickAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save to Diary</Button>
          </div>
        </form>
      </Dialog>

      {/* Help & Transparency Dialog */}
      <Dialog isOpen={helpOpen} onClose={() => setHelpOpen(false)} title="About This Workspace">
        <div className="space-y-4 text-xs leading-relaxed text-muted-foreground">
          <DemoDisclosure variant={isDemoMode ? "demo" : "insights"} className="w-full rounded-xl py-2" />
          <p>
            <strong className="text-foreground">Data &amp; Privacy:</strong> When browsing in Guest Demo
            mode, your custom meals, portion edits, and planner entries are stored strictly in your
            local browser storage and are never shared across visitors.
          </p>
          <p>
            <strong className="text-foreground">Nutrition Estimates:</strong> Calorie and macro figures
            are approximations derived from reference food records or optional AI vision estimates.
          </p>
          <p>
            <strong className="text-foreground">Not Clinical Advice:</strong> NutriChat AI does not
            diagnose medical conditions, detect allergens from photos, or guide medication dosing.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Link href="/how-it-works" onClick={() => setHelpOpen(false)}>
              <Button variant="outline" size="sm">How Analysis Works</Button>
            </Link>
            <Link href="/case-study" onClick={() => setHelpOpen(false)}>
              <Button variant="outline" size="sm">UI/UX Case Study</Button>
            </Link>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
