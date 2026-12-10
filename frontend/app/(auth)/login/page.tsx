"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useNotification } from "@/contexts/NotificationContext";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { addToast } = useNotification();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login({ username, password });
      addToast({
        type: "success",
        title: "Signed in",
        description: "Connected to your NutriChat account.",
      });
      router.push("/dashboard");
    } catch (err: unknown) {
      const detail =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ||
        "Invalid credentials or backend unavailable.";
      addToast({
        type: "error",
        title: "Sign in failed",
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
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email or Phone Number"
          type="text"
          placeholder="you@example.com"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button type="submit" isLoading={isLoading} className="w-full gap-2">
          Sign In to Account <ArrowRight className="h-4 w-4" />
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
