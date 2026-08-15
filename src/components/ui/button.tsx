"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "yellow" | "emerald" | "coral" | "lilac" | "cyan" | "dark" | "white" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
  isFullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "yellow", size = "md", isFullWidth = false, children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-bold tracking-tight rounded-xl transition-all duration-100 ease-in-out cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none";

    const variantStyles = {
      yellow:
        "bg-neo-yellow text-black font-extrabold border-2 border-black shadow-brutal hover:shadow-brutal-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-brutal-press",
      emerald:
        "bg-neo-green text-black font-extrabold border-2 border-black shadow-brutal hover:shadow-brutal-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-brutal-press",
      coral:
        "bg-neo-coral text-white font-extrabold border-2 border-black shadow-brutal hover:shadow-brutal-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-brutal-press",
      lilac:
        "bg-neo-lilac text-black font-extrabold border-2 border-black shadow-brutal hover:shadow-brutal-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-brutal-press",
      cyan:
        "bg-neo-cyan text-black font-extrabold border-2 border-black shadow-brutal hover:shadow-brutal-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-brutal-press",
      dark:
        "bg-black dark:bg-[#27272A] text-white border-2 border-black dark:border-white/40 shadow-brutal hover:shadow-brutal-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-brutal-press",
      white:
        "bg-white dark:bg-[#1E1E24] text-black dark:text-white border-2 border-black dark:border-white/40 shadow-brutal hover:shadow-brutal-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-brutal-press",
      outline:
        "bg-transparent text-black dark:text-white border-2 border-black dark:border-white/40 hover:bg-black/5 dark:hover:bg-white/10 active:bg-black/10 dark:active:bg-white/20",
      ghost:
        "bg-transparent text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 active:bg-black/10 dark:active:bg-white/20 border-transparent",
    };

    const sizeStyles = {
      sm: "px-3 py-1.5 text-xs font-semibold gap-1.5 rounded-lg",
      md: "px-4 py-2.5 text-sm font-bold gap-2 rounded-xl",
      lg: "px-6 py-3.5 text-base font-extrabold gap-2.5 rounded-xl",
      xl: "px-8 py-4 text-lg font-black gap-3 rounded-2xl",
    };

    return (
      <button
        ref={ref}
        suppressHydrationWarning
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          isFullWidth ? "w-full" : "",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
