"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useNotification } from "@/contexts/NotificationContext";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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
        title: "Welcome back!",
        description: "Authenticated successfully.",
      });
      router.push("/dashboard");
    } catch (err: any) {
      addToast({
        type: "error",
        title: "Authentication Failed",
        description: err.response?.data?.detail || "Invalid credentials provided.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSampleDemo = async () => {
    setIsLoading(true);
    // Grant immediate isolated demo workspace access so Render cold-starts never block visitors
    document.cookie = "nutrichat_demo_mode=1; path=/; max-age=86400; SameSite=Lax";
    try {
      const suffix = Math.random().toString(36).slice(2, 8);
      const email = `nutridemo_${suffix}@example.com`;
      const pwd = `NutriDemo!${suffix}9`;
      const apiBase = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1").replace(/\/+$/, "");

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      await fetch(`${apiBase}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: pwd, full_name: "Portfolio Demo User" }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      await login({ username: email, password: pwd });
      addToast({
        type: "success",
        title: "Live Backend Demo Ready",
        description: "Signed into an isolated backend session with 25 nutrition scenarios.",
      });
    } catch {
      addToast({
        type: "info",
        title: "Interactive Demo Workspace Ready",
        description: "Loaded populated 30-day synthetic nutrition workspace while backend warms up.",
      });
    } finally {
      setIsLoading(false);
      router.push("/dashboard?demo=1");
    }
  };

  return (
    <Card className="p-6 border border-slate-800">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email or Phone Number"
          type="text"
          placeholder="admin@nutrichat.ai"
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

        <Button type="submit" isLoading={isLoading} className="w-full mt-2">
          Sign In
        </Button>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={isLoading}
          onClick={handleSampleDemo}
        >
          Explore Sample Nutrition Workspace (Demo)
        </Button>
      </form>
    </Card>
  );
}
