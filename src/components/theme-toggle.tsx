"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./theme-provider";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      suppressHydrationWarning
      aria-label="Toggle dark/light theme"
      title={mounted && theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={`relative flex items-center justify-center p-2 rounded-xl border-2 border-black bg-white dark:bg-[#1E1E24] dark:border-white shadow-brutal-sm hover:shadow-brutal active:translate-x-0.5 active:translate-y-0.5 active:shadow-brutal-press transition-all cursor-pointer ${className || ""}`}
    >
      {mounted ? (
        theme === "dark" ? (
          <Sun className="h-4 w-4 text-neo-yellow fill-neo-yellow transition-transform duration-200 rotate-0" />
        ) : (
          <Moon className="h-4 w-4 text-black fill-black transition-transform duration-200" />
        )
      ) : (
        <Sun className="h-4 w-4 text-black" />
      )}
    </button>
  );
}
