"use client";

import React, { useEffect, useState } from "react";
import { whatsappService } from "@/services/whatsapp.service";
import { WhatsAppSession, WebhookActivity } from "@/types/whatsapp";
import { DataTable, Column } from "@/components/data/DataTable";
import { StatsCard } from "@/components/ui/stats-card";
import { Badge } from "@/components/ui/badge";
import { Tabs } from "@/components/ui/tabs";
import { MessageSquare, ShieldCheck, Activity, Users } from "lucide-react";

export default function WhatsAppPage() {
  const [activeTab, setActiveTab] = useState("sessions");
  const [sessions, setSessions] = useState<WhatsAppSession[]>([]);
  const [activities, setActivities] = useState<WebhookActivity[]>([]);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [s, a] = await Promise.all([
          whatsappService.getSessions(),
          whatsappService.getWebhookActivities(),
        ]);
        setSessions(s);
        setActivities(a);
      } catch {
        setSessions([]);
        setActivities([]);
        setStatusNote("Admin authentication is required to inspect redacted WhatsApp webhook telemetry.");
      }
    };
    load();
  }, []);

  const sessionColumns: Column<WhatsAppSession>[] = [
    { header: "Session", accessorKey: "user_name", className: "font-semibold text-white", sortable: true },
    { header: "Masked Phone", accessorKey: "phone_number", className: "font-mono text-cyan-400" },
    {
      header: "Onboarding State",
      cell: (item) => (
        <Badge variant={item.onboarding_state === "COMPLETE" ? "success" : "warning"}>
          {item.onboarding_state}
        </Badge>
      ),
    },
    { header: "Last Checked", cell: (item) => new Date(item.last_interaction).toLocaleString() },
  ];

  const activityColumns: Column<WebhookActivity>[] = [
    { header: "Event", accessorKey: "message_id", className: "font-mono text-xs text-slate-400" },
    { header: "Source", accessorKey: "sender_wa_id", className: "font-mono text-cyan-400" },
    { header: "Event Field", accessorKey: "event_type" },
    {
      header: "Signature Check",
      cell: (item) => (
        <Badge variant={item.status === "processed" ? "success" : "warning"}>
          {item.status === "processed" ? "HMAC SHA-256 Verified" : "Pending"}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-6 rounded-2xl glass-card border border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <MessageSquare className="h-6 w-6 text-emerald-400" /> Meta WhatsApp Cloud API Integration
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Webhook signature validation (HMAC SHA-256), Redis deduplication locks, and onboarding state machine telemetry. Outbound Meta Cloud delivery requires registered WhatsApp Business credentials.
          </p>
        </div>
        <Badge variant="warning">Prototype / Sandbox</Badge>
      </div>

      {statusNote && (
        <div className="p-3 rounded-xl border border-amber-500/40 bg-amber-500/10 text-xs text-amber-200">
          {statusNote}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard title="Active Onboarding Sessions" value={`${sessions.length}`} icon={Users} iconColor="text-emerald-400" />
        <StatsCard title="Recent Webhook Events" value={`${activities.length}`} subtitle="Redacted telemetry log" icon={Activity} iconColor="text-cyan-400" />
        <StatsCard title="Webhook Signature Policy" value="HMAC SHA-256" subtitle="Required on POST /webhook" icon={ShieldCheck} iconColor="text-purple-400" />
      </div>

      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: "sessions", label: `Onboarding Sessions (${sessions.length})` },
          { id: "activities", label: `Webhook Events (${activities.length})` },
        ]}
      />

      {activeTab === "sessions" ? (
        <DataTable title="Redacted Onboarding Sessions" columns={sessionColumns} data={sessions} keyExtractor={(s) => s.id} />
      ) : (
        <DataTable title="Recent Redacted Webhook Events" columns={activityColumns} data={activities} keyExtractor={(a) => a.id} />
      )}
    </div>
  );
}
