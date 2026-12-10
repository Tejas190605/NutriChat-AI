"use client";

import React from "react";
import { useNotification, ToastType } from "@/contexts/NotificationContext";
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { clsx } from "clsx";

const icons: Record<ToastType, React.FC<{ className?: string }>> = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const styles: Record<ToastType, string> = {
  success: "bg-sage-soft border-sage text-forest dark:bg-[#193328] dark:border-[#2E5745] dark:text-[#CBE6C0]",
  error: "bg-destructive/15 border-destructive/40 text-destructive",
  warning: "bg-lemon/70 border-[#DEC46A] text-[#5B3D0C] dark:bg-[#3A2D19] dark:border-[#5D4622] dark:text-[#F2D27A]",
  info: "bg-[#E7F3F5] border-[#B4DCE3] text-[#154D5A] dark:bg-[#173037] dark:border-[#2B535E] dark:text-[#B9E2EA]",
};

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useNotification();

  return (
    <div
      className="fixed bottom-20 sm:bottom-5 right-4 left-4 sm:left-auto z-50 flex flex-col gap-2.5 sm:max-w-sm"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon = icons[toast.type];
        return (
          <div
            key={toast.id}
            className={clsx(
              "flex items-start gap-3 p-4 rounded-2xl border backdrop-blur-md shadow-elevated",
              styles[toast.type]
            )}
          >
            <Icon className="h-5 w-5 shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold">{toast.title}</h4>
              {toast.description && <p className="text-xs opacity-90 mt-0.5">{toast.description}</p>}
            </div>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss notification"
              className="opacity-70 hover:opacity-100 p-1 rounded-lg"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
