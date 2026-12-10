import React from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "./button";

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "Unable to load this section",
  description = "An unexpected issue occurred while loading data. Your local demo records remain safe.",
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center editorial-card border-destructive/30">
      <div className="p-3.5 rounded-full bg-destructive/10 text-destructive mb-3">
        <AlertTriangle className="h-7 w-7" />
      </div>
      <h3 className="font-display text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-1.5 text-xs text-muted-foreground max-w-sm leading-relaxed">{description}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline" size="sm" className="mt-4">
          Try Again
        </Button>
      )}
    </div>
  );
};
