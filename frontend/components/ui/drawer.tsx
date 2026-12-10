import React from "react";
import { X } from "lucide-react";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  position?: "left" | "right";
}

export const Drawer: React.FC<DrawerProps> = ({
  isOpen,
  onClose,
  title,
  children,
  position = "right",
}) => {
  if (!isOpen) return null;

  const positions = {
    left: "left-0 border-r",
    right: "right-0 border-l",
  };

  return (
    <div className="fixed inset-0 z-50 flex bg-black/50 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={title}>
      <div className="flex-1" onClick={onClose} aria-hidden="true" />
      <div
        className={`fixed top-0 bottom-0 ${positions[position]} w-full max-w-md bg-card text-card-foreground border-border p-6 shadow-elevated flex flex-col`}
      >
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <h2 className="font-display text-base font-semibold text-foreground">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto pt-4">{children}</div>
      </div>
    </div>
  );
};
