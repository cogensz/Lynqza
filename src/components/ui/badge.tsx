import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "yellow" | "green" | "coral" | "lilac" | "cyan" | "white" | "dark" | "outline";
  size?: "sm" | "md";
}

export function Badge({ className, variant = "yellow", size = "md", children, ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center font-mono font-bold uppercase tracking-wider rounded-lg border-2 border-black dark:border-white/30 select-none shadow-brutal-press";

  const variantStyles = {
    yellow: "bg-neo-yellow text-black border-black",
    green: "bg-neo-green text-black border-black",
    coral: "bg-neo-coral text-white border-black",
    lilac: "bg-neo-lilac text-black border-black",
    cyan: "bg-neo-cyan text-black border-black",
    white: "bg-white dark:bg-[#27272A] text-black dark:text-white",
    dark: "bg-black dark:bg-[#1E1E24] text-white",
    outline: "bg-transparent text-black dark:text-white border-dashed",
  };

  const sizeStyles = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-2.5 py-1 text-xs",
  };

  return (
    <span className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)} {...props}>
      {children}
    </span>
  );
}
