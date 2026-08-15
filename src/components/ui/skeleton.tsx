import React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  hasBorder?: boolean;
}

export function Skeleton({ className, hasBorder = false, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-neutral-200 dark:bg-neutral-800 rounded-xl",
        hasBorder ? "border-2 border-black dark:border-white/20 shadow-brutal-press" : "",
        className
      )}
      {...props}
    />
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-3.5 shadow-brutal flex flex-col justify-between space-y-3">
      <div>
        {/* Image Box */}
        <div className="relative aspect-square w-full rounded-xl border-2 border-black dark:border-white/30 bg-neutral-200 dark:bg-neutral-800 animate-pulse overflow-hidden mb-3">
          <div className="absolute top-2 left-2 h-5 w-16 rounded-md bg-neutral-300 dark:bg-neutral-700" />
        </div>

        {/* Title Lines */}
        <div className="space-y-1.5 mb-2">
          <div className="h-4 w-4/5 rounded-md bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
          <div className="h-4 w-3/5 rounded-md bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
        </div>

        {/* Price Line */}
        <div className="h-6 w-24 rounded-md bg-neutral-300 dark:bg-neutral-600 animate-pulse mb-3" />

        {/* Variant Pills */}
        <div className="flex gap-1.5 mb-3">
          <div className="h-6 w-12 rounded-lg bg-neutral-200 dark:bg-neutral-800 animate-pulse border border-black/20 dark:border-white/20" />
          <div className="h-6 w-12 rounded-lg bg-neutral-200 dark:bg-neutral-800 animate-pulse border border-black/20 dark:border-white/20" />
          <div className="h-6 w-12 rounded-lg bg-neutral-200 dark:bg-neutral-800 animate-pulse border border-black/20 dark:border-white/20" />
        </div>
      </div>

      {/* Button */}
      <div className="h-10 w-full rounded-xl bg-neutral-300 dark:bg-neutral-700 animate-pulse border-2 border-black dark:border-white/30 shadow-brutal-sm" />
    </div>
  );
}

export function StorefrontSkeleton() {
  return (
    <main className="min-h-screen bg-canvas dark:bg-[#121212] pb-20 pt-6 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Bio Card Skeleton */}
        <div className="w-full max-w-4xl mx-auto mb-8 rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 sm:p-8 shadow-brutal flex flex-col sm:flex-row items-center sm:items-start gap-6">
          {/* Avatar */}
          <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl border-3 border-black dark:border-white/30 bg-neutral-200 dark:bg-neutral-800 animate-pulse shadow-brutal shrink-0" />

          {/* Details */}
          <div className="flex-1 w-full space-y-3 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <div className="h-8 w-48 rounded-xl bg-neutral-300 dark:bg-neutral-700 animate-pulse" />
              <div className="h-6 w-24 rounded-lg bg-neutral-200 dark:bg-neutral-800 animate-pulse border border-black/20" />
            </div>

            <div className="space-y-1.5 max-w-md mx-auto sm:mx-0">
              <div className="h-4 w-full rounded-md bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
              <div className="h-4 w-3/4 rounded-md bg-neutral-200 dark:bg-neutral-700 animate-pulse" />
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-2">
              <div className="h-7 w-28 rounded-lg bg-neutral-200 dark:bg-neutral-800 animate-pulse border border-black/20" />
              <div className="h-7 w-24 rounded-lg bg-neutral-200 dark:bg-neutral-800 animate-pulse border border-black/20" />
              <div className="h-7 w-20 rounded-lg bg-neutral-200 dark:bg-neutral-800 animate-pulse border border-black/20" />
            </div>
          </div>

          <div className="h-11 w-full sm:w-44 rounded-xl bg-neutral-300 dark:bg-neutral-700 animate-pulse border-2 border-black dark:border-white/30 shadow-brutal-sm shrink-0" />
        </div>

        {/* Filter & Search Bar Skeleton */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="h-11 w-full sm:flex-1 rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse border-2 border-black dark:border-white/30 shadow-brutal-sm" />
            <div className="h-11 w-36 rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse border-2 border-black dark:border-white/30 shadow-brutal-sm" />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="h-8 w-24 rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse border-2 border-black dark:border-white/30 shadow-brutal-press shrink-0"
              />
            ))}
          </div>
        </div>

        {/* Product Grid Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </main>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-canvas dark:bg-[#121212] pb-20 pt-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Header Card */}
        <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl border-2 border-black dark:border-white/30 bg-neutral-200 dark:bg-neutral-800 animate-pulse shadow-brutal-press shrink-0" />
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="h-7 w-48 rounded-lg bg-neutral-300 dark:bg-neutral-700 animate-pulse" />
                <div className="h-5 w-20 rounded-md bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
              </div>
              <div className="h-4 w-64 rounded-md bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
            </div>
          </div>

          <div className="h-9 w-36 rounded-xl bg-neutral-300 dark:bg-neutral-700 animate-pulse border-2 border-black dark:border-white/30 shadow-brutal-sm" />
        </div>

        {/* Tabs Bar Skeleton */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-black/5 dark:bg-white/5 rounded-2xl border-2 border-black/20 dark:border-white/20">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-10 w-28 rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse border border-black/10 dark:border-white/10"
            />
          ))}
        </div>

        {/* Bento Metrics 4 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-5 shadow-brutal space-y-3"
            >
              <div className="flex justify-between items-center">
                <div className="h-4 w-28 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
                <div className="h-8 w-8 rounded-xl bg-neutral-300 dark:bg-neutral-700 animate-pulse border border-black/20" />
              </div>
              <div className="h-8 w-24 rounded-lg bg-neutral-300 dark:bg-neutral-700 animate-pulse" />
              <div className="h-3 w-40 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
            </div>
          ))}
        </div>

        {/* Recent Leads Split View Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal space-y-4">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <div className="h-5 w-44 rounded bg-neutral-300 dark:bg-neutral-700 animate-pulse" />
                <div className="h-3 w-60 rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
              </div>
              <div className="h-8 w-28 rounded-lg bg-neutral-200 dark:bg-neutral-800 animate-pulse border border-black/20" />
            </div>

            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-16 rounded-xl border-2 border-black dark:border-white/30 bg-neutral-100 dark:bg-[#27272A] animate-pulse flex items-center justify-between p-3"
                />
              ))}
            </div>
          </div>

          <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal space-y-4">
            <div className="h-6 w-32 rounded bg-neutral-300 dark:bg-neutral-700 animate-pulse" />
            <div className="h-5 w-full rounded bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
            <div className="h-16 w-full rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse" />
            <div className="space-y-2 pt-4">
              <div className="h-10 w-full rounded-xl bg-neutral-300 dark:bg-neutral-700 animate-pulse border-2 border-black dark:border-white/30" />
              <div className="h-10 w-full rounded-xl bg-neutral-200 dark:bg-neutral-800 animate-pulse border-2 border-black dark:border-white/30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
