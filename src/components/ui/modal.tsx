"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: "sm" | "md" | "lg" | "xl";
}

export function Modal({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "md",
}: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const maxWidthStyles = {
    sm: "max-w-sm",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div
        className={cn(
          "relative z-10 w-full rounded-2xl border-3 border-black dark:border-white/30 bg-canvas dark:bg-[#1E1E24] text-black dark:text-white p-6 shadow-brutal-xl animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto",
          maxWidthStyles[maxWidth]
        )}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b-2 border-black/10 dark:border-white/10 mb-4">
          <div>
            <h3 className="text-xl font-extrabold tracking-tight text-black dark:text-white">{title}</h3>
            {subtitle && <p className="text-xs text-black/60 dark:text-white/60 mt-1 font-medium">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            suppressHydrationWarning
            className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black dark:border-white/30 bg-white dark:bg-[#27272A] text-black dark:text-white shadow-brutal-sm hover:bg-neo-coral hover:text-white transition-all active:translate-x-0.5 active:translate-y-0.5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div>{children}</div>
      </div>
    </div>
  );
}
