"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, icon, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="block text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && (
            <div className="absolute left-3.5 flex items-center pointer-events-none text-black/60 dark:text-white/60">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            suppressHydrationWarning
            className={cn(
              "w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] px-4 py-2.5 text-sm font-semibold text-black dark:text-white placeholder:text-black/40 dark:placeholder:text-white/40",
              "shadow-brutal-sm focus:outline-none focus:bg-neo-yellow/10 focus:shadow-brutal focus:border-black dark:focus:border-white transition-all",
              icon ? "pl-10" : "",
              error ? "border-neo-coral bg-neo-coral/10" : "",
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="text-xs font-bold text-neo-coral">{error}</p>}
        {helperText && !error && <p className="text-xs text-black/60 dark:text-white/60 font-medium">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, helperText, rows = 3, ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label className="block text-xs font-bold uppercase tracking-wider text-black dark:text-white">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          suppressHydrationWarning
          rows={rows}
          className={cn(
            "w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] px-4 py-2.5 text-sm font-semibold text-black dark:text-white placeholder:text-black/40 dark:placeholder:text-white/40",
            "shadow-brutal-sm focus:outline-none focus:bg-neo-yellow/10 focus:shadow-brutal focus:border-black dark:focus:border-white transition-all",
            error ? "border-neo-coral bg-neo-coral/10" : "",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs font-bold text-neo-coral">{error}</p>}
        {helperText && !error && <p className="text-xs text-black/60 dark:text-white/60 font-medium">{helperText}</p>}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
