"use client";

import React, { useEffect, useState } from "react";
import { ShieldCheck, Server, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import apiClient from "@/lib/api/axios";

export default function AdminPage() {
  const [healthStatus, setHealthStatus] = useState<string>("Checking...");

  useEffect(() => {
    apiClient
      .get("/health")
      .then((res) => setHealthStatus(res.data?.status || "online"))
      .catch(() => setHealthStatus("Backend unreachable from browser"));
  }, []);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="editorial-card p-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-foreground flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-primary" /> Admin Control Operations
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Restricted administrative diagnostics for authenticated admin accounts.
          </p>
        </div>
        <Badge variant="success">Admin Verified</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="editorial-card p-5 space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Server className="h-4 w-4 text-primary" /> Backend Health Probe
          </div>
          <p className="font-display text-xl font-semibold text-foreground">{healthStatus}</p>
        </div>
        <div className="editorial-card p-5 space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Activity className="h-4 w-4 text-tangerine" /> Webhook Policy
          </div>
          <p className="font-display text-xl font-semibold text-foreground">HMAC SHA-256 + Redis Dedup</p>
        </div>
      </div>
    </div>
  );
}
