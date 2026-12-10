"use client";

import React, { useMemo, useState } from "react";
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
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Plus,
  MoreHorizontal,
  User as UserIcon,
  LogOut,
  LogIn,
  HelpCircle,
  MessageSquare,
  Sparkles,
  RotateCcw,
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
import { getImageForMeal } from "@/lib/demo-nutrition-data";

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
  { label: "Explore Foods", href: "/foods", aliases: ["/dashboard/nutrition"], icon: Apple, group: "explore" },
  { label: "Meal Lab", href: "/meal-lab", icon: FlaskConical, group: "explore" },
  { label: "Analytics", href: "/analytics", aliases: ["/dashboard/analytics"], icon: BarChart3, group: "explore" },
  { label: "Compare", href: "/compare", icon: GitCompare, group: "explore" },
  { label: "Progress", href: "/progress", aliases: ["/dashboard/progress"], icon: TrendingUp, group: "plan" },
  { label: "Meal Planner", href: "/planner", icon: CalendarDays, group: "plan" },
  { label: "Nutrition Coach", href: "/coach", aliases: ["/dashboard/ai-coach", "/dashboard/ai"], icon: MessageCircleHeart, group: "plan" },
  { label: "Goals", href: "/goals", aliases: ["/dashboard/goals"], icon: Target, group: "account" },
  { label: "Settings", href: "/settings", aliases: ["/dashboard/settings", "/profile", "/dashboard/profile"], icon: Settings, group: "account" },
];

const GROUP_LABELS: Record<NavItem["group"], string> = {
  core: "Daily Flow",
  explore: "Food Intelligence",
  plan: "Planning & Insights",
  account: "Preferences",
};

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

  const [collapsed, setCollapsed] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Quick Add modal state
  const [qName, setQName] = useState("");
  const [qMealType, setQMealType] = useState<"breakfast" | "lunch" | "dinner" | "snack">("lunch");
  const [qCalories, setQCalories] = useState("420");
  const [qProtein, setQProtein] = useState("24");
  const [qCarbs, setQCarbs] = useState("48");
  const [qFat, setQFat] = useState("14");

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

  const groupedNav = useMemo(() => {
    const groups: Record<NavItem["group"], NavItem[]> = {
      core: [],
      explore: [],
      plan: [],
      account: [],
    };
    NAV_ITEMS.forEach((n) => groups[n.group].push(n));
    return groups;
  }, []);

  return (
    <div className="flex min-h-screen bg-background text-foreground flex-col">
      <div className="flex flex-1 min-w-0">
        {/* Desktop Sidebar */}
        <aside
          className={clsx(
            "hidden md:flex flex-col justify-between border-r border-border bg-card/85 backdrop-blur-sm sticky top-0 h-screen shrink-0 transition-all duration-200 z-30",
            collapsed ? "w-[74px]" : "w-64"
          )}
        >
          <div className="flex flex-col min-h-0 flex-1">
            <div className="flex items-center justify-between h-16 px-4 border-b border-border">
              <Link href="/" className="focus-visible:outline-none">
                {collapsed ? <BrandIcon className="h-8 w-8 mx-auto" /> : <BrandMark size="sm" showTagline />}
              </Link>
              <button
                type="button"
                onClick={() => setCollapsed((c) => !c)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
              >
                {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Application navigation">
              {(Object.keys(groupedNav) as NavItem["group"][]).map((groupKey) => (
                <div key={groupKey} className="space-y-1">
                  {!collapsed && (
                    <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      {GROUP_LABELS[groupKey]}
                    </p>
                  )}
                  {groupedNav[groupKey].map((item) => {
                    const Icon = item.icon;
                    const active = isRouteActive(item);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        title={collapsed ? item.label : undefined}
                        className={clsx(
                          "flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold transition-colors",
                          active
                            ? "bg-primary text-primary-foreground shadow-subtle"
                            : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                          collapsed && "justify-center px-2"
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {!collapsed && <span className="truncate">{item.label}</span>}
                      </Link>
                    );
                  })}
                </div>
              ))}

              {isAdmin && (
                <div className="pt-2 border-t border-border">
                  <Link
                    href="/admin"
                    className={clsx(
                      "flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold transition-colors",
                      pathname.startsWith("/admin")
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                      collapsed && "justify-center px-2"
                    )}
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    {!collapsed && <span>Admin Operations</span>}
                  </Link>
                </div>
              )}
            </nav>
          </div>

          <div className="p-3 border-t border-border space-y-2">
            {!collapsed && (
              <div className="rounded-xl bg-secondary/75 px-3 py-2.5 text-[11px] text-muted-foreground space-y-1">
                <div className="flex items-center justify-between font-semibold text-foreground">
                  <span>{identityName}</span>
                  <span className="rounded-full bg-card px-2 py-0.5 text-[10px] border border-border">
                    {isDemoMode ? "Demo" : "Live"}
                  </span>
                </div>
                <p className="text-[10px]">{identitySub}</p>
              </div>
            )}
            <div className={clsx("flex items-center gap-1.5", collapsed ? "flex-col" : "justify-between")}>
              <Link href="/whatsapp" className={clsx("flex-1", collapsed && "w-full")}>
                <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-xs px-2.5">
                  <MessageSquare className="h-3.5 w-3.5 shrink-0" />
                  {!collapsed && <span>WhatsApp Sim</span>}
                </Button>
              </Link>
              <Link href="/case-study">
                <Button variant="ghost" size="sm" className="px-2.5 text-xs" title="UI/UX Case Study">
                  <Sparkles className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Bar */}
          <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md px-4 sm:px-6 py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Mobile Brand + Search */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <Link href="/" className="md:hidden shrink-0">
                  <BrandIcon className="h-8 w-8" />
                </Link>
                <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-xs sm:max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search 30+ foods, Indian dishes..."
                    aria-label="Search food library"
                    className="h-9 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none"
                  />
                </form>
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2">
                {/* Date Selector */}
                <select
                  aria-label="Select diary date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="hidden sm:block h-9 rounded-xl border border-input bg-card px-2.5 text-xs font-medium text-foreground tabular-nums focus:border-ring focus:outline-none"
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
                  className="hidden sm:inline-flex gap-1.5"
                >
                  <Plus className="h-3.5 w-3.5" /> Quick Log
                </Button>

                <ThemeToggle />

                <button
                  type="button"
                  onClick={() => setHelpOpen(true)}
                  aria-label="Open NutriChat help and disclosures"
                  className="rounded-xl border border-border bg-card p-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <HelpCircle className="h-4 w-4" />
                </button>

                {isAuthenticated ? (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => logout()}
                    className="hidden sm:inline-flex gap-1.5"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Sign Out
                  </Button>
                ) : (
                  <Link href="/login" className="hidden sm:inline-flex">
                    <Button variant="outline" size="sm" className="gap-1.5">
                      <LogIn className="h-3.5 w-3.5" /> Sign In
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </header>

          {/* Main View Container */}
          <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-28 md:pb-10 max-w-7xl w-full mx-auto">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation (Thumb-zone ergonomic dock) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur-xl px-2 py-1.5 flex items-center justify-around"
      >
        <Link
          href="/dashboard"
          className={clsx(
            "flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl text-[11px] font-semibold min-w-[56px]",
            pathname === "/dashboard" || pathname === "/dashboard/home"
              ? "text-primary"
              : "text-muted-foreground"
          )}
        >
          <SunMedium className="h-5 w-5" />
          <span>Today</span>
        </Link>

        <Link
          href="/diary"
          className={clsx(
            "flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl text-[11px] font-semibold min-w-[56px]",
            pathname.startsWith("/diary") || pathname.startsWith("/dashboard/meals")
              ? "text-primary"
              : "text-muted-foreground"
          )}
        >
          <BookOpen className="h-5 w-5" />
          <span>Diary</span>
        </Link>

        <Link
          href="/scan"
          aria-label="Scan Meal"
          className="-mt-5 flex flex-col items-center justify-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-elevated border-4 border-background">
            <Camera className="h-5 w-5" />
          </span>
          <span className="text-[10px] font-bold text-foreground mt-0.5">Scan</span>
        </Link>

        <Link
          href="/foods"
          className={clsx(
            "flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl text-[11px] font-semibold min-w-[56px]",
            pathname.startsWith("/foods") ? "text-primary" : "text-muted-foreground"
          )}
        >
          <Apple className="h-5 w-5" />
          <span>Explore</span>
        </Link>

        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 py-1 px-2 rounded-xl text-[11px] font-semibold text-muted-foreground min-w-[56px]"
        >
          <MoreHorizontal className="h-5 w-5" />
          <span>More</span>
        </button>
      </nav>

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
                      ? "bg-primary text-primary-foreground border-primary"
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
                <Sparkles className="h-4 w-4" /> Read UI/UX Case Study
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
            Hidden cooking oils, restaurant portions, and brand recipes can shift real values.
          </p>
          <p>
            <strong className="text-foreground">Not Clinical Advice:</strong> NutriChat AI does not
            diagnose medical conditions, detect allergens from photos, or guide medication dosing.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <Link href="/how-it-works" onClick={() => setHelpOpen(false)}>
              <Button variant="outline" size="sm">
                How Analysis Works
              </Button>
            </Link>
            <Link href="/case-study" onClick={() => setHelpOpen(false)}>
              <Button variant="outline" size="sm">
                UI/UX Case Study
              </Button>
            </Link>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
