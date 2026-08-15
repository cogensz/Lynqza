"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div className={cn("flex flex-wrap gap-2 p-1.5 bg-black/5 dark:bg-white/5 rounded-2xl border-2 border-black/20 dark:border-white/20", className)}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            suppressHydrationWarning
            className={cn(
              "flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-extrabold rounded-xl transition-all cursor-pointer select-none",
              isActive
                ? "bg-neo-yellow text-black border-2 border-black shadow-brutal-sm -translate-y-0.5 font-black"
                : "text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 border-2 border-transparent"
            )}
          >
            {tab.icon && <span>{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={cn(
                  "px-1.5 py-0.5 text-[10px] font-mono font-black rounded-md border border-black",
                  isActive ? "bg-white text-black" : "bg-black/10 dark:bg-white/10 text-black dark:text-white"
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
