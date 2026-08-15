import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "white" | "yellow" | "canvas" | "lilac" | "coral" | "cyan" | "dark";
  shadow?: "none" | "sm" | "md" | "lg" | "xl";
  hoverable?: boolean;
}

export function Card({
  className,
  variant = "white",
  shadow = "md",
  hoverable = false,
  children,
  ...props
}: CardProps) {
  const baseStyles = "rounded-2xl border-3 border-black p-5 transition-all duration-150";

  const variantStyles = {
    white: "bg-white text-black",
    yellow: "bg-neo-yellow text-black",
    canvas: "bg-canvas-subtle text-black",
    lilac: "bg-neo-lilac text-black",
    coral: "bg-neo-coral text-white",
    cyan: "bg-neo-cyan text-black",
    dark: "bg-black text-white",
  };

  const shadowStyles = {
    none: "",
    sm: "shadow-brutal-sm",
    md: "shadow-brutal",
    lg: "shadow-brutal-lg",
    xl: "shadow-brutal-xl",
  };

  const hoverStyles = hoverable ? "hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg cursor-pointer" : "";

  return (
    <div
      className={cn(baseStyles, variantStyles[variant], shadowStyles[shadow], hoverStyles, className)}
      {...props}
    >
      {children}
    </div>
  );
}
