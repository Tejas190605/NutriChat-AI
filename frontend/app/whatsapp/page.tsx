import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { PublicFooter } from "@/components/layout/PublicFooter";
import { WhatsAppSimulator } from "@/components/whatsapp/WhatsAppSimulator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Lock, Zap, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "WhatsApp Workflow Simulator",
  description:
    "Interactive 7-step WhatsApp meal logging workflow demo showcasing photo upload, clarification prompts, portion correction, and daily macro updates.",
};

export default function WhatsAppPublicPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />
      <main className="flex-1 botanical-surface py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <Badge variant="info">Meta WhatsApp Cloud API Architecture</Badge>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-foreground">
              Log meals as naturally as replying to a message.
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              Walk through the 7-step conversational logging state machine implemented in our
              FastAPI backend — from food photo intake to clarification, portion scaling, and
              confirmation. No live Meta WhatsApp messages are sent from this public simulator.
            </p>
          </div>

          <WhatsAppSimulator />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="editorial-card p-5 space-y-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h3 className="font-display text-lg font-semibold">HMAC SHA-256 Webhook</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Every incoming POST payload to <code>/api/v1/whatsapp/webhook</code> verifies{" "}
                <code>X-Hub-Signature-256</code> via constant-time HMAC digest comparison.
              </p>
            </div>
            <div className="editorial-card p-5 space-y-2">
              <Zap className="h-5 w-5 text-tangerine" />
              <h3 className="font-display text-lg font-semibold">Redis Deduplication</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Session states and message deduplication keys prevent duplicate logs from
                webhook retries, with phone numbers masked in admin diagnostics.
              </p>
            </div>
            <div className="editorial-card p-5 space-y-2">
              <Lock className="h-5 w-5 text-primary" />
              <h3 className="font-display text-lg font-semibold">Credential Boundary</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Outbound Meta Cloud delivery remains disabled without approved WhatsApp Business
                credentials; this simulator mirrors the exact workflow safely.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard?demo=1">
              <Button className="gap-2">
                Open Full Nutrition Workspace <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/scan">
              <Button variant="outline">Try Web Meal Scanner</Button>
            </Link>
          </div>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
