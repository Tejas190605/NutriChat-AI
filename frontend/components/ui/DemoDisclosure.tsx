import React from "react";
import { Info } from "lucide-react";
import { clsx } from "clsx";

interface DemoDisclosureProps {
  variant?: "demo" | "sample-analysis" | "insights" | "whatsapp";
  text?: string;
  className?: string;
}

const PRESETS = {
  demo: "Interactive Guest Demo — synthetic 30-day dataset · estimates only, not medical advice.",
  "sample-analysis": "Sample Pre-Annotated Analysis — visual fixture for demonstration.",
  insights: "Demo Insights — calculated deterministically from your selected diary data.",
  whatsapp: "Interactive WhatsApp Workflow Demo — no live messages are sent.",
};

export const DemoDisclosure: React.FC<DemoDisclosureProps> = ({
  variant = "demo",
  text,
  className,
}) => {
  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3 py-1 text-xs font-medium text-muted-foreground",
        className
      )}
    >
      <Info className="h-3.5 w-3.5 shrink-0 text-tangerine dark:text-tangerine-soft" />
      <span>{text || PRESETS[variant]}</span>
    </div>
  );
};
