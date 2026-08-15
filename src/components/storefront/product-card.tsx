"use client";

import React, { useState } from "react";
import { MessageSquare, Check, Sparkles, Share2, EyeOff } from "lucide-react";
import { Product, StoreProfile } from "@/types";
import { generateWhatsAppOrderUrl } from "@/lib/whatsapp";
import { storeService } from "@/lib/store/store-service";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { formatCurrency } from "@/lib/utils";
import confetti from "canvas-confetti";

export interface ProductCardProps {
  product: Product;
  profile: StoreProfile;
  onOrderInitiated?: (product: Product, variant?: string) => void;
}

export function ProductCard({ product, profile, onOrderInitiated }: ProductCardProps) {
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.variants && product.variants.length > 0 ? product.variants[0] : ""
  );
  const [isCopied, setIsCopied] = useState(false);
  const [isOrdering, setIsOrdering] = useState(false);

  const handleOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!product.is_available) return;

    setIsOrdering(true);

    // 1. Trigger confetti celebration
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#FFE600", "#25D366", "#FF6B6B", "#000000"],
      });
    } catch {
      // ignore
    }

    // 2. Log lead event asynchronously in micro-CRM
    storeService.logLeadEvent({
      store_id: profile.id,
      product_id: product.id,
      variant_selected: selectedVariant,
      product_price: product.price,
      referrer: typeof window !== "undefined" ? window.location.href : "storefront",
    });

    // 3. Generate WhatsApp deep-link URL
    const storeUrl = typeof window !== "undefined" ? window.location.href : `https://lynqza.com/${profile.username}`;
    const waUrl = generateWhatsAppOrderUrl({
      store_name: profile.display_name,
      whatsapp_number: profile.whatsapp_number,
      country_code: profile.country_code,
      product_title: product.title,
      variant: selectedVariant,
      price: product.price,
      currency_symbol: profile.currency_symbol || "₹",
      store_url: storeUrl,
      custom_message_template: product.custom_wa_message,
    });

    if (onOrderInitiated) {
      onOrderInitiated(product, selectedVariant);
    }

    // 4. Open WhatsApp window / deep link
    setTimeout(() => {
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setIsOrdering(false);
    }, 200);
  };

  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    const storeUrl = typeof window !== "undefined" ? window.location.href : "";
    const waUrl = generateWhatsAppOrderUrl({
      store_name: profile.display_name,
      whatsapp_number: profile.whatsapp_number,
      country_code: profile.country_code,
      product_title: product.title,
      variant: selectedVariant,
      price: product.price,
      currency_symbol: profile.currency_symbol || "₹",
      store_url: storeUrl,
      custom_message_template: product.custom_wa_message,
    });

    navigator.clipboard.writeText(waUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div
      className={`group relative flex flex-col justify-between rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-3.5 transition-all duration-150 ${
        product.is_available
          ? "shadow-brutal dark:shadow-brutal-sm hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
          : "opacity-85 bg-neutral-50 dark:bg-neutral-900 shadow-brutal-sm"
      }`}
    >
      <div>
        {/* Product Image Container */}
        <div className="relative aspect-square w-full overflow-hidden rounded-xl border-2 border-black dark:border-white/30 bg-canvas-subtle dark:bg-[#27272A] mb-3">
          <img
            src={product.image_url}
            alt={product.title}
            className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
              !product.is_available ? "grayscale" : ""
            }`}
            loading="lazy"
          />

          {/* Tag Pill Badge */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {!product.is_available ? (
              <Badge variant="dark" size="sm">
                SOLD OUT
              </Badge>
            ) : product.tag ? (
              <Badge
                variant={
                  product.tag.includes("HOT")
                    ? "coral"
                    : product.tag.includes("ONLY")
                    ? "yellow"
                    : "green"
                }
                size="sm"
              >
                {product.tag}
              </Badge>
            ) : (
              <Badge variant="green" size="sm">
                IN STOCK
              </Badge>
            )}
          </div>

          {/* Quick Share Button */}
          <button
            onClick={handleCopyLink}
            suppressHydrationWarning
            title="Copy WhatsApp order link"
            className="absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-lg border-2 border-black bg-white dark:bg-[#1E1E24] dark:border-white/40 shadow-brutal-press hover:bg-neo-yellow dark:hover:bg-neo-yellow transition-all"
          >
            {isCopied ? (
              <Check className="h-3.5 w-3.5 text-black dark:text-white" />
            ) : (
              <Share2 className="h-3.5 w-3.5 text-black dark:text-white" />
            )}
          </button>
        </div>

        {/* Product Title */}
        <h3 className="text-sm md:text-base font-extrabold text-black dark:text-white line-clamp-2 leading-tight mb-1">
          {product.title}
        </h3>

        {/* Product Description */}
        {product.description && (
          <p className="text-xs text-black/70 dark:text-white/70 line-clamp-2 mb-2 font-medium">
            {product.description}
          </p>
        )}

        {/* Price Row */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-lg md:text-xl font-black text-black dark:text-white">
            {formatCurrency(product.price, profile.currency_symbol)}
          </span>
          {product.compare_at_price && product.compare_at_price > product.price && (
            <span className="text-xs font-bold text-black/40 dark:text-white/40 line-through">
              {formatCurrency(product.compare_at_price, profile.currency_symbol)}
            </span>
          )}
        </div>

        {/* Variant Selector Pills */}
        {product.variants && product.variants.length > 0 && (
          <div className="mb-3 space-y-1">
            <div className="text-[11px] font-mono font-bold uppercase text-black/60 dark:text-white/60">
              Select Variant:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {product.variants.map((v) => {
                const isSelected = selectedVariant === v;
                return (
                  <button
                    key={v}
                    disabled={!product.is_available}
                    onClick={() => setSelectedVariant(v)}
                    suppressHydrationWarning
                    className={`px-2.5 py-1 text-xs font-bold rounded-lg border-2 transition-all ${
                      isSelected
                        ? "bg-neo-yellow text-black border-black shadow-brutal-press font-black scale-105"
                        : "bg-white dark:bg-[#27272A] border-black dark:border-white/30 text-black/80 dark:text-white/90 hover:bg-black/5 dark:hover:bg-white/10"
                    }`}
                  >
                    {v}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Main Order CTA */}
      <div className="pt-2">
        {product.is_available ? (
          <Button
            variant="emerald"
            size="md"
            isFullWidth
            onClick={handleOrder}
            disabled={isOrdering}
            className="flex items-center justify-center gap-2"
          >
            <MessageSquare className="h-4 w-4 fill-black text-black" />
            <span>{isOrdering ? "Opening WhatsApp..." : "Order on WhatsApp"}</span>
          </Button>
        ) : (
          <Button variant="outline" size="md" isFullWidth disabled className="opacity-60">
            <EyeOff className="h-4 w-4 mr-1.5" />
            <span>Currently Unavailable</span>
          </Button>
        )}
      </div>
    </div>
  );
}
