"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useNotification } from "@/contexts/NotificationContext";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, UserPlus, LogIn } from "lucide-react";

type AuthMode = "signin" | "register";

export default function LoginPage() {
  const router = useRouter();
  const { login, register } = useAuth();
  const { addToast } = useNotification();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "register") {
      if (password.length < 8) {
        addToast({
          type: "error",
          title: "Password too short",
          description: "Please use at least 8 characters.",
        });
        return;
      }
      if (password !== confirmPassword) {
        addToast({
          type: "error",
          title: "Passwords do not match",
          description: "Please re-enter the same password in both fields.",
        });
        return;
      }
    }

    setIsLoading(true);
    try {
      if (mode === "signin") {
        await login({ username: email, password });
        addToast({
          type: "success",
          title: "Signed in",
          description: "Connected to your NutriChat account.",
        });
      } else {
        await register({
          email,
          password,
          invite_code: inviteCode.trim() || undefined,
        });
        addToast({
          type: "success",
          title: "Account created",
          description: "Welcome to NutriChat AI. Your personal workspace is ready.",
        });
      }
      router.push("/dashboard");
    } catch (err: unknown) {
      const detail =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ||
        (mode === "signin"
          ? "Invalid credentials or backend currently unavailable."
          : "Registration failed or backend currently unavailable.");
      addToast({
        type: "error",
        title: mode === "signin" ? "Sign in failed" : "Registration failed",
        description: detail,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSampleDemo = () => {
    document.cookie = "nutrichat_demo_mode=1; path=/; max-age=86400; SameSite=Lax";
    addToast({
      type: "info",
      title: "Guest Demo Workspace Ready",
      description: "Loaded 30-day synthetic nutrition logs and sample scans.",
    });
    router.push("/dashboard?demo=1");
  };

  return (
    <Card className="p-6 space-y-5">
      <div
        role="tablist"
        aria-label="Account access mode"
        className="grid grid-cols-2 gap-1 rounded-xl bg-secondary p-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "signin"}
          onClick={() => setMode("signin")}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors ${
            mode === "signin"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <LogIn className="h-3.5 w-3.5" /> Sign In
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "register"}
          onClick={() => setMode("register")}
          className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors ${
            mode === "register"
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <UserPlus className="h-3.5 w-3.5" /> Create Account
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
        />

        <Input
          label="Password"
          type="password"
          placeholder={mode === "register" ? "Minimum 8 characters" : "••••••••"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={mode === "register" ? 8 : undefined}
          autoComplete={mode === "register" ? "new-password" : "current-password"}
        />

        {mode === "register" && (
          <>
            <Input
              label="Confirm Password"
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
            <Input
              label="Invitation Code (if required)"
              type="text"
              placeholder="Optional tester invite code"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              autoComplete="off"
            />
          </>
        )}

        <Button type="submit" isLoading={isLoading} className="w-full gap-2">
          {mode === "signin" ? "Sign In to Account" : "Create Account & Start"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <div className="relative flex items-center py-1">
        <div className="flex-grow border-t border-border" />
        <span className="mx-3 text-[11px] uppercase tracking-wider text-muted-foreground">or</span>
        <div className="flex-grow border-t border-border" />
      </div>

      <Button
        type="button"
        variant="secondary"
        className="w-full gap-2"
        onClick={handleSampleDemo}
      >
        <Sparkles className="h-4 w-4 text-tangerine" /> Explore Live Demo (No Sign-Up)
      </Button>
    </Card>
  );
}
