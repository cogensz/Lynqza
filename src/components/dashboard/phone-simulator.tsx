"use client";

import React, { useState } from "react";
import { StoreProfile, Product } from "@/types";
import { Smartphone, ExternalLink, RefreshCw, MessageSquare, ShieldCheck } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { generateWhatsAppOrderUrl } from "@/lib/whatsapp";
import { Badge } from "../ui/badge";

export interface PhoneSimulatorProps {
  profile: StoreProfile;
  products: Product[];
}

export function PhoneSimulator({ profile, products }: PhoneSimulatorProps) {
  const [selectedVariantMap, setSelectedVariantMap] = useState<Record<string, string>>({});

  const handleSelectVariant = (productId: string, variant: string) => {
    setSelectedVariantMap((prev) => ({ ...prev, [productId]: variant }));
  };

  return (
    <div className="flex flex-col items-center">
      {/* Simulator Device Frame */}
      <div className="w-[320px] sm:w-[360px] rounded-[40px] border-[5px] border-black dark:border-white/40 bg-white dark:bg-[#1E1E24] shadow-brutal-xl overflow-hidden flex flex-col h-[700px]">
        {/* Phone Notch & Speaker */}
        <div className="bg-black py-2 px-6 flex items-center justify-between text-white shrink-0">
          <div className="text-[10px] font-mono font-bold">9:41</div>
          <div className="h-4 w-20 bg-black rounded-full border border-white/20 flex items-center justify-center">
            <div className="h-1.5 w-6 bg-white/40 rounded-full" />
          </div>
          <div className="flex items-center gap-1 text-[10px] font-mono">
            <span>5G</span>
            <span>100%</span>
          </div>
        </div>

        {/* Browser URL Bar */}
        <div className="bg-canvas-subtle dark:bg-[#27272A] border-b-2 border-black dark:border-white/20 px-3 py-1.5 flex items-center justify-between text-[11px] font-mono text-black/70 dark:text-white/70 shrink-0">
          <span className="truncate">lynqza.com/{profile.username}</span>
          <span className="h-2 w-2 rounded-full bg-neo-green animate-pulse" />
        </div>

        {/* Storefront Scroll Area */}
        <div className="flex-1 overflow-y-auto bg-canvas dark:bg-[#121212] p-3 space-y-4 text-left">
          {/* Header Card */}
          <div className="rounded-2xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-3.5 shadow-brutal-sm text-center">
            <div className="h-16 w-16 mx-auto rounded-xl border-2 border-black bg-neo-yellow overflow-hidden shadow-brutal-press mb-2">
              <img src={profile.logo_url || profile.avatar_url} alt={profile.display_name} className="h-full w-full object-cover" />
            </div>
            <h3 className="text-base font-black text-black leading-tight flex items-center justify-center gap-1">
              <span>{profile.display_name}</span>
              {profile.is_verified && <ShieldCheck className="h-3.5 w-3.5 text-neo-green fill-neo-green inline" />}
            </h3>
            <p className="text-[11px] font-semibold text-black/70 mt-1 line-clamp-2">
              {profile.bio}
            </p>
            <div className="mt-2.5">
              <div className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 text-xs font-black bg-neo-green rounded-lg border-2 border-black shadow-brutal-press">
                <MessageSquare className="h-3.5 w-3.5 fill-black text-black" />
                <span>Chat on WhatsApp</span>
              </div>
            </div>
          </div>

          {/* Section Title */}
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-mono font-black uppercase tracking-wider text-black dark:text-white">
              Catalog ({products.length})
            </span>
            <span className="text-[10px] font-bold text-black/60 dark:text-white/60">Live Preview</span>
          </div>

          {/* Products Grid */}
          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-3">
              {products.map((p) => {
                const currentVariant = selectedVariantMap[p.id] || (p.variants && p.variants.length > 0 ? p.variants[0] : "");
                const waUrl = generateWhatsAppOrderUrl({
                  store_name: profile.display_name,
                  whatsapp_number: profile.whatsapp_number,
                  country_code: profile.country_code,
                  product_title: p.title,
                  variant: currentVariant,
                  price: p.price,
                  currency_symbol: profile.currency_symbol || "₹",
                  store_url: `https://lynqza.com/${profile.username}`,
                  custom_message_template: p.custom_wa_message,
                });

                return (
                  <div key={p.id} className="rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-2.5 shadow-brutal-sm">
                    <div className="relative aspect-video w-full rounded-lg border border-black dark:border-white/30 overflow-hidden bg-neutral-100 dark:bg-[#27272A] mb-2">
                      <img src={p.image_url} alt={p.title} className="h-full w-full object-cover" />
                      {p.tag && (
                        <div className="absolute top-1.5 left-1.5">
                          <span className="px-1.5 py-0.5 text-[9px] font-mono font-black bg-neo-yellow text-black border border-black rounded shadow-brutal-press">
                            {p.tag}
                          </span>
                        </div>
                      )}
                    </div>

                    <h4 className="text-xs font-black text-black dark:text-white line-clamp-1">{p.title}</h4>
                    <div className="text-xs font-black text-black dark:text-white mt-0.5">
                      {formatCurrency(p.price, profile.currency_symbol)}
                    </div>

                    {/* Sizing options */}
                    {p.variants && p.variants.length > 0 && (
                      <div className="flex flex-wrap gap-1 my-2">
                        {p.variants.map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => handleSelectVariant(p.id, v)}
                            className={`px-1.5 py-0.5 text-[10px] font-bold rounded border ${
                              currentVariant === v
                                ? "bg-neo-yellow text-black border-black font-black"
                                : "bg-neutral-50 dark:bg-[#27272A] border-black/30 dark:border-white/30 text-black dark:text-white"
                            }`}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    )}

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center py-1.5 text-xs font-black bg-neo-green text-black rounded-lg border-2 border-black shadow-brutal-press mt-2 hover:bg-neo-yellow transition-all"
                    >
                      Order on WhatsApp
                    </a>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-6 text-center border-2 border-dashed border-black/20 dark:border-white/20 rounded-2xl my-4">
              <p className="text-xs font-semibold text-black/60 dark:text-white/60">
                No products in catalog yet. Add products in the Inventory tab to preview them on this phone simulator!
              </p>
            </div>
          )}
        </div>

        {/* Phone Bottom Home Bar */}
        <div className="bg-white dark:bg-[#1E1E24] py-2 flex justify-center border-t-2 border-black dark:border-white/20 shrink-0">
          <div className="h-1 w-28 bg-black dark:bg-white/80 rounded-full" />
        </div>
      </div>
    </div>
  );
}
