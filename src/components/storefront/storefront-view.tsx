"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { StoreProfile, Product } from "@/types";
import { StorefrontHeader } from "./storefront-header";
import { ProductCard } from "./product-card";
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  ShoppingBag,
  CheckCircle,
  ArrowRight,
  Store,
  MessageSquare,
} from "lucide-react";
import { storeService } from "@/lib/store/store-service";
import { createClient } from "@/lib/supabase/client";
import { Modal } from "../ui/modal";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { StorefrontSkeleton } from "../ui/skeleton";
import { generateWhatsAppDirectChatUrl } from "@/lib/whatsapp";

export interface StorefrontViewProps {
  targetUsername: string;
  initialProfile: StoreProfile | null;
  initialProducts: Product[];
}

export function StorefrontView({
  targetUsername,
  initialProfile,
  initialProducts,
}: StorefrontViewProps) {
  const [profile, setProfile] = useState<StoreProfile | null>(initialProfile);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(!initialProfile);
  const [orderedProductModal, setOrderedProductModal] = useState<{
    product: Product;
    variant?: string;
  } | null>(null);

  // Client-side hydration, Supabase query & local store sync
  useEffect(() => {
    let isMounted = true;
    const cleanUser = targetUsername.toLowerCase().replace(/@/g, "").trim();

    async function loadStorefrontData() {
      console.log(`[StorefrontView] Loading storefront for: @${cleanUser}`);
      setIsLoading(true);

      // 1. Check local storeService first
      const localProfile =
        storeService.getProfileByUsername(cleanUser) ||
        storeService.getProfileById(cleanUser);

      let activeProfile: StoreProfile | null = localProfile || initialProfile || null;
      let activeProducts: Product[] = [];

      if (activeProfile) {
        storeService.incrementProfileViews(activeProfile.username);
        activeProducts = storeService.getProducts(activeProfile.id);
      }

      // 2. Query Supabase (if connected)
      try {
        const supabase = createClient();
        if (supabase) {
          console.log(`[StorefrontView] Fetching from Supabase for: @${cleanUser}`);
          const { data: dbProfile, error: profileErr } = await supabase
            .from("profiles")
            .select("*")
            .or(`username.eq.${cleanUser},id.eq.${cleanUser}`)
            .maybeSingle();

          if (profileErr) {
            console.warn("[StorefrontView] Supabase profile query notice:", profileErr);
          }

          if (dbProfile) {
            activeProfile = dbProfile as StoreProfile;

            // Fetch products linked to this store's owner ID
            const { data: dbProducts, error: prodErr } = await supabase
              .from("products")
              .select("*")
              .eq("user_id", dbProfile.id)
              .order("display_order", { ascending: true });

            if (prodErr) {
              console.warn("[StorefrontView] Supabase products query notice:", prodErr);
            }

            if (dbProducts && dbProducts.length > 0) {
              // Merge db products with any local additions
              const mergedMap = new Map<string, Product>();
              dbProducts.forEach((p) => mergedMap.set(p.id, p as Product));
              activeProducts.forEach((p) => mergedMap.set(p.id, p));
              activeProducts = Array.from(mergedMap.values());
            }
          }
        }
      } catch (err) {
        console.warn("[StorefrontView] Cloud fetch exception:", err);
      }

      if (isMounted) {
        setProfile(activeProfile);
        setProducts(activeProducts);
        setIsLoading(false);
        console.log(
          `[StorefrontView] Loaded profile:`,
          activeProfile?.display_name,
          `Products count:`,
          activeProducts.length
        );
      }
    }

    loadStorefrontData();

    return () => {
      isMounted = false;
    };
  }, [targetUsername, initialProfile]);

  // Extract unique categories
  const categories = useMemo(() => {
    const cats = new Set<string>();
    cats.add("All");
    products.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return Array.from(cats);
  }, [products]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        selectedCategory === "All" || p.category?.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStock = !onlyInStock || p.is_available;
      return matchesCategory && matchesSearch && matchesStock;
    });
  }, [products, selectedCategory, searchQuery, onlyInStock]);

  const handleOrderInitiated = (product: Product, variant?: string) => {
    setOrderedProductModal({ product, variant });
  };

  if (isLoading) {
    return <StorefrontSkeleton />;
  }

  // Store Not Found View (Unclaimed Handle)
  if (!profile) {
    return (
      <main className="min-h-screen bg-canvas dark:bg-[#121212] text-black dark:text-white flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-8 shadow-brutal-xl text-center space-y-6">
          <div className="h-16 w-16 mx-auto rounded-2xl border-2 border-black bg-neo-yellow shadow-brutal-sm flex items-center justify-center">
            <Store className="h-8 w-8 text-black" />
          </div>

          <div className="space-y-2">
            <Badge variant="coral" size="sm">
              STORE NOT FOUND
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-black text-black dark:text-white">
              @{targetUsername} is Available
            </h1>
            <p className="text-xs font-semibold text-black/60 dark:text-white/60 leading-relaxed">
              No merchant has claimed the store handle <span className="font-mono font-bold text-black dark:text-white">@{targetUsername}</span> yet. Claim it now to launch your 0% commission WhatsApp storefront.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Link href={`/signup?username=${targetUsername}`} className="block">
              <Button variant="yellow" size="lg" isFullWidth>
                <span>Claim @{targetUsername} Free</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/" className="block">
              <Button variant="outline" size="md" isFullWidth>
                <span>Go to Lynqza Homepage</span>
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const directChatUrl = generateWhatsAppDirectChatUrl(
    profile.display_name,
    profile.whatsapp_number,
    profile.country_code
  );

  return (
    <main className="min-h-screen bg-canvas dark:bg-[#121212] text-black dark:text-white pb-20 pt-6 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Profile Bio Header */}
        <StorefrontHeader profile={profile} />

        {/* Filter & Search Bar (only show if merchant has added products) */}
        {products.length > 0 && (
          <div className="mb-6 space-y-4">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              {/* Search Input */}
              <div className="relative w-full sm:flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-black/50 dark:text-white/50" />
                <input
                  type="text"
                  suppressHydrationWarning
                  placeholder="Search products, sizes, tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-sm font-semibold text-black dark:text-white placeholder:text-black/40 dark:placeholder:text-white/40 shadow-brutal-sm focus:outline-none focus:bg-neo-yellow/10 focus:shadow-brutal transition-all"
                />
              </div>

              {/* In-Stock Toggle Pill */}
              <button
                onClick={() => setOnlyInStock(!onlyInStock)}
                suppressHydrationWarning
                type="button"
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-black dark:border-white/30 text-xs font-bold transition-all shadow-brutal-sm cursor-pointer whitespace-nowrap ${
                  onlyInStock
                    ? "bg-neo-green text-black font-black"
                    : "bg-white dark:bg-[#1E1E24] text-black/70 dark:text-white/80 hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>In-Stock Only</span>
              </button>
            </div>

            {/* Categories Pill Slider */}
            {categories.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      suppressHydrationWarning
                      type="button"
                      className={`px-3.5 py-1.5 rounded-xl border-2 transition-all cursor-pointer whitespace-nowrap ${
                        isSelected
                          ? "bg-neo-yellow text-black border-black shadow-brutal-sm -translate-y-0.5 scale-105 font-black"
                          : "bg-white dark:bg-[#1E1E24] border-black dark:border-white/30 text-black/70 dark:text-white/80 hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 font-extrabold"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Product Grid or Empty State */}
        {products.length === 0 ? (
          <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-12 text-center shadow-brutal my-8 space-y-4 max-w-lg mx-auto">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-black bg-neo-yellow shadow-brutal-sm">
              <ShoppingBag className="h-8 w-8 text-black" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-black text-black dark:text-white">
                Catalog Dropping Soon
              </h3>
              <p className="text-xs font-semibold text-black/60 dark:text-white/60 leading-relaxed">
                {profile.display_name} hasn&#39;t added catalog items yet. Tap below to chat directly with the seller on WhatsApp!
              </p>
            </div>
            <div className="pt-2">
              <a href={directChatUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="emerald" size="lg" isFullWidth>
                  <MessageSquare className="h-4 w-4 fill-black text-black" />
                  <span>Chat on WhatsApp</span>
                </Button>
              </a>
            </div>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                profile={profile}
                onOrderInitiated={handleOrderInitiated}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-12 text-center shadow-brutal my-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-black bg-neo-yellow shadow-brutal-sm mb-4">
              <ShoppingBag className="h-8 w-8 text-black" />
            </div>
            <h3 className="text-xl font-black text-black dark:text-white">No matching products</h3>
            <p className="text-xs font-semibold text-black/60 mt-1 max-w-sm mx-auto">
              Try adjusting your search query or removing filters.
            </p>
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                  setOnlyInStock(false);
                }}
              >
                Clear all filters
              </Button>
            </div>
          </div>
        )}

        {/* Order Instructions Modal */}
        <Modal
          isOpen={!!orderedProductModal}
          onClose={() => setOrderedProductModal(null)}
          title="WhatsApp Order Launched! 🚀"
          subtitle="We've opened your chat with the store owner."
        >
          {orderedProductModal && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl border-2 border-black bg-neo-green/20">
                <CheckCircle className="h-6 w-6 text-black shrink-0" />
                <div className="text-xs font-bold text-black">
                  <div>Ordering: <strong>{orderedProductModal.product.title}</strong></div>
                  {orderedProductModal.variant && (
                    <div className="text-black/70 font-mono">
                      Selected Variant: {orderedProductModal.variant}
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-xl border-2 border-black bg-canvas-subtle p-3.5 text-xs space-y-2 font-medium text-black/80">
                <div className="font-bold text-black flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-neo-yellow fill-neo-yellow" />
                  <span>Next Steps:</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-black/70">
                  <li>Hit <strong>Send</strong> in your opened WhatsApp chat window.</li>
                  <li>The seller will confirm availability & share UPI/Payment details.</li>
                  <li>Share your delivery address for instant dispatch! 📦</li>
                </ol>
              </div>

              <div className="pt-2 flex gap-2 justify-end">
                <Button
                  variant="yellow"
                  size="md"
                  isFullWidth
                  onClick={() => setOrderedProductModal(null)}
                >
                  Back to Store
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </main>
  );
}
