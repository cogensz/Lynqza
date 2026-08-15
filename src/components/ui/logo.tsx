import React from "react";
import { cn } from "@/lib/utils";

export interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  className?: string;
  badgeText?: string;
}

export function Logo({
  size = "md",
  showText = true,
  className,
  badgeText = "PRO",
}: LogoProps) {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
    xl: "h-20 w-20",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
    xl: "text-5xl",
  };

  return (
    <div className={cn("inline-flex items-center gap-2.5 group select-none", className)}>
      {/* Neubrutalist Icon Box */}
      <div
        className={cn(
          "relative flex items-center justify-center rounded-xl border-2 border-black bg-neo-yellow shadow-brutal-sm group-hover:shadow-brutal group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all overflow-hidden shrink-0",
          iconSizes[size]
        )}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-[85%] h-[85%]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Chat Bubble Base */}
          <path
            d="M20 30C20 22.268 26.268 16 34 16H66C73.732 16 80 22.268 80 30V56C80 63.732 73.732 70 66 70H44L28 82V68C23.5817 68 20 64.4183 20 60V30Z"
            fill="#25D366"
            stroke="#000000"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          {/* Lightning Zap & Link Hybrid */}
          <path
            d="M52 24L36 50H50L44 68L68 42H54L60 24H52Z"
            fill="#FFFFFF"
            stroke="#000000"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </svg>

        {/* Small corner sparkle */}
        <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-neo-coral rounded-full border border-black" />
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={cn("font-black tracking-tight text-black dark:text-white leading-none", textSizes[size])}>
              Lynqza
            </span>
            {badgeText && (
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-black bg-neo-green text-black border border-black rounded shadow-brutal-press leading-tight">
                {badgeText}
              </span>
            )}
          </div>
          <span className="text-[10px] font-bold text-black/60 dark:text-white/60 tracking-tight hidden sm:inline">
            WhatsApp D2C Commerce
          </span>
        </div>
      )}
    </div>
  );
}
