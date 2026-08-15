"use client";

import React from "react";
import { Eye, MessageSquare, TrendingUp, DollarSign, Sparkles, ShoppingBag, ArrowUpRight } from "lucide-react";
import { DashboardMetrics, StoreProfile } from "@/types";
import { formatCurrency } from "@/lib/utils";

export interface BentoMetricsProps {
  metrics: DashboardMetrics;
  profile: StoreProfile;
}

export function BentoMetrics({ metrics, profile }: BentoMetricsProps) {
  const currencySymbol = profile.currency_symbol || "₹";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* 1. Total Views Card */}
      <div className="relative rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-5 shadow-brutal hover:shadow-brutal-lg transition-all">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono font-extrabold uppercase text-black/60 dark:text-white/60 tracking-wider">
            Total Bio Views
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-black bg-neo-cyan shadow-brutal-press">
            <Eye className="h-4 w-4 text-black" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-black dark:text-white tracking-tight">
            {metrics.total_views.toLocaleString()}
          </span>
          <span className="text-xs font-bold text-neo-emerald bg-neo-green/20 px-1.5 py-0.5 rounded border border-black/20">
            +18% this wk
          </span>
        </div>
        <div className="mt-3 text-[11px] font-semibold text-black/60 dark:text-white/60">
          Shoppers who opened your Lynqza link
        </div>
      </div>

      {/* 2. Total WhatsApp Clicks Card */}
      <div className="relative rounded-2xl border-3 border-black dark:border-white/30 bg-neo-yellow p-5 shadow-brutal hover:shadow-brutal-lg transition-all text-black">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono font-extrabold uppercase text-black tracking-wider">
            WhatsApp Clicks / Leads
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-black bg-white shadow-brutal-press">
            <MessageSquare className="h-4 w-4 text-black fill-black" />
          </div>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black text-black tracking-tight">
            {metrics.total_leads}
          </span>
          <span className="text-xs font-bold text-black bg-white px-1.5 py-0.5 rounded border border-black shadow-brutal-press">
            {metrics.conversion_rate}% Conv.
          </span>
        </div>
        <div className="mt-3 text-[11px] font-bold text-black">
          High-intent order inquiries sent to WhatsApp
        </div>
      </div>

      {/* 3. Estimated Pipeline Value Card */}
      <div className="relative rounded-2xl border-3 border-black dark:border-white/30 bg-neo-green p-5 shadow-brutal hover:shadow-brutal-lg transition-all text-black">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono font-extrabold uppercase text-black tracking-wider">
            Pipeline Revenue
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-black bg-black text-white shadow-brutal-press">
            <DollarSign className="h-4 w-4" />
          </div>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-black text-black tracking-tight">
            {formatCurrency(metrics.total_pipeline_value, currencySymbol)}
          </span>
        </div>
        <div className="mt-3 text-[11px] font-bold text-black">
          Gross value of all initiated WhatsApp orders
        </div>
      </div>

      {/* 4. Top Performing Product Card */}
      <div className="relative rounded-2xl border-3 border-black dark:border-white/30 bg-neo-lilac p-5 shadow-brutal hover:shadow-brutal-lg transition-all flex flex-col justify-between text-black">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono font-extrabold uppercase text-black tracking-wider">
              🔥 Top Seller
            </span>
            <Sparkles className="h-4 w-4 text-black fill-black" />
          </div>
          {metrics.top_product ? (
            <div className="flex items-center gap-3 mt-1">
              <img
                src={metrics.top_product.image_url}
                alt={metrics.top_product.title}
                className="h-10 w-10 rounded-xl border-2 border-black object-cover shadow-brutal-press shrink-0"
              />
              <div className="min-w-0">
                <div className="text-xs font-black text-black truncate leading-tight">
                  {metrics.top_product.title}
                </div>
                <div className="text-[11px] font-mono font-bold text-black">
                  {metrics.top_product.leads_count} orders ({formatCurrency(metrics.top_product.revenue, currencySymbol)})
                </div>
              </div>
            </div>
          ) : (
            <div className="text-xs font-bold text-black/70 py-2">
              Awaiting first orders...
            </div>
          )}
        </div>
        <div className="mt-3 pt-2 border-t border-black/15 flex items-center justify-between text-[11px] font-mono font-bold text-black">
          <span>Active Inquiries</span>
          <span className="bg-white text-black px-2 py-0.5 rounded border border-black">
            {metrics.leads_by_status.new + metrics.leads_by_status.contacted} pending
          </span>
        </div>
      </div>
    </div>
  );
}
