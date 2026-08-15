"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Sparkles,
  ArrowRight,
  Zap,
  ShieldCheck,
  QrCode,
  TrendingUp,
  DollarSign,
  Store,
  Check,
  Copy,
  ExternalLink,
  Play,
  ShoppingBag,
  Star,
  ChevronDown,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { generateWhatsAppOrderUrl } from "@/lib/whatsapp";
import { INITIAL_PROFILES } from "@/lib/store/mock-data";

export default function HomePage() {
  // Live Link Generator Sandbox State
  const [storeName, setStoreName] = useState("Vintage Vault 90s");
  const [phone, setPhone] = useState("9876543210");
  const [productTitle, setProductTitle] = useState("1994 Nirvana In Utero Tour Tee");
  const [price, setPrice] = useState("3499");
  const [variant, setVariant] = useState("Size L");
  const [currencySymbol, setCurrencySymbol] = useState("₹");
  const [isCopied, setIsCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const generatedUrl = generateWhatsAppOrderUrl({
    store_name: storeName,
    whatsapp_number: phone,
    country_code: "+91",
    product_title: productTitle,
    variant: variant,
    price: parseFloat(price) || 0,
    currency_symbol: currencySymbol,
    store_url: `https://lynqza.com/vintagevault`,
  });

  const handleCopyLink = () => {
    navigator.clipboard.writeText(generatedUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const FAQS = [
    {
      q: "How does Lynqza work for Instagram and TikTok sellers?",
      a: "You create your bio storefront, add your products with sizes and prices, and paste your Lynqza link in your Instagram bio. When buyers tap an item and select their size, they are directed straight into WhatsApp with a pre-filled order message so you can close the sale instantly.",
    },
    {
      q: "Do you take any commission or marketplace fees on my sales?",
      a: "No! Lynqza charges 0% commission on your orders. You collect customer payments directly to your own UPI, bank account, Stripe, or Cash on Delivery.",
    },
    {
      q: "How does the Micro-CRM capture leads?",
      a: "Every time a customer clicks 'Order on WhatsApp' on any of your items, Lynqza records their inquiry, timestamp, product name, and chosen variant in your Seller Dashboard so you never lose track of customer orders.",
    },
    {
      q: "Can I use Lynqza at offline flea markets and pop-up events?",
      a: "Yes! Lynqza generates instant printable QR codes for your storefront in your Dashboard. You can print them on stall banners, table cards, and product tags.",
    },
    {
      q: "Can I customize my store colors and currency?",
      a: "Yes! You can choose from multiple curated Neubrutalism color accents (Yellow, Green, Lilac, Coral, Cyan) and select your currency (INR ₹, USD $, EUR €, GBP £, etc.).",
    },
  ];

  return (
    <div className="min-h-screen bg-canvas dark:bg-[#121212] text-black dark:text-white flex flex-col justify-between">
      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 border-b-3 border-black dark:border-white/20 bg-grid-dots">
          <div className="max-w-6xl mx-auto text-center space-y-6">
            {/* Top Announcement Pill */}
            <div className="inline-flex items-center gap-2.5 p-1 pr-4 rounded-xl border-2 border-black dark:border-white/40 bg-white dark:bg-[#1E1E24] shadow-brutal-sm hover:shadow-brutal hover:-translate-y-0.5 transition-all select-none">
              <span className="px-2.5 py-0.5 rounded-lg bg-neo-yellow text-black font-mono text-[11px] font-black border border-black shadow-brutal-press flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 fill-black text-black" />
                <span>LYNQZA 2.0</span>
              </span>
              <span className="text-xs font-bold text-black dark:text-neutral-200 tracking-tight">
                0% Marketplace Fee • Direct D2C WhatsApp Storefronts
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] text-black dark:text-white max-w-4xl mx-auto">
              Turn Instagram Traffic Into Instant{" "}
              <span className="inline-block bg-neo-green px-3 py-1 border-3 border-black shadow-brutal rotate-[-1deg] text-black">
                WhatsApp Orders.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl font-bold text-black dark:text-neutral-100 max-w-2xl mx-auto leading-relaxed tracking-tight">
              The ultra-fast bio store & Micro-CRM for Instagram thrifters, indie fashion drops, and D2C brands. Stop replying to{" "}
              <span className="inline-block bg-neo-yellow px-2 py-0.5 rounded-lg border-2 border-black font-black text-black shadow-brutal-press">
                &quot;Price please&quot; DMs.
              </span>
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link href="/signup">
                <Button variant="yellow" size="xl" className="shadow-brutal-lg">
                  <span>Create Your Free Store</span>
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>

              <Link href="/vintagevault" target="_blank">
                <Button variant="white" size="xl">
                  <Play className="h-4 w-4 fill-black" />
                  <span>Explore Creator Store</span>
                </Button>
              </Link>
            </div>

            {/* Value Props Strip */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 pt-8 text-xs font-mono font-extrabold text-black dark:text-white">
              <span className="flex items-center gap-1.5 bg-white dark:bg-[#1E1E24] px-2.5 py-1 rounded-lg border-2 border-black dark:border-white/30 shadow-brutal-press">
                <Check className="h-4 w-4 text-neo-emerald stroke-[3]" />
                <span>Zero Transaction Fees</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white dark:bg-[#1E1E24] px-2.5 py-1 rounded-lg border-2 border-black dark:border-white/30 shadow-brutal-press">
                <Check className="h-4 w-4 text-neo-emerald stroke-[3]" />
                <span>Pre-filled Variant Orders</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white dark:bg-[#1E1E24] px-2.5 py-1 rounded-lg border-2 border-black dark:border-white/30 shadow-brutal-press">
                <Check className="h-4 w-4 text-neo-emerald stroke-[3]" />
                <span>Built-in Lead CRM</span>
              </span>
              <span className="flex items-center gap-1.5 bg-white dark:bg-[#1E1E24] px-2.5 py-1 rounded-lg border-2 border-black dark:border-white/30 shadow-brutal-press">
                <Check className="h-4 w-4 text-neo-emerald stroke-[3]" />
                <span>Flea Market QR Generator</span>
              </span>
            </div>
          </div>
        </section>

        {/* INTERACTIVE LINK GENERATOR SANDBOX */}
        <section id="generator" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 sm:p-10 shadow-brutal-xl dark:shadow-brutal">
            <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
              <Badge variant="yellow" size="sm">
                INTERACTIVE GENERATOR
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-black text-black dark:text-white">
                Test WhatsApp Order Link Generator
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-black/70 dark:text-white/70">
                See how Lynqza automatically formats product titles, sizing variants, prices, and links into an instant WhatsApp order message.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              {/* Controls */}
              <div className="space-y-4 rounded-2xl border-2 border-black dark:border-white/30 bg-canvas-subtle dark:bg-[#27272A] p-5 shadow-brutal-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-black dark:text-white">
                      Store Name
                    </label>
                    <input
                      type="text"
                      suppressHydrationWarning
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      className="w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white px-3 py-2 text-xs font-bold shadow-brutal-press outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-black dark:text-white">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      suppressHydrationWarning
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white px-3 py-2 text-xs font-bold shadow-brutal-press outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-black dark:text-white">
                    Product Title
                  </label>
                  <input
                    type="text"
                    suppressHydrationWarning
                    value={productTitle}
                    onChange={(e) => setProductTitle(e.target.value)}
                    className="w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white px-3 py-2 text-xs font-bold shadow-brutal-press outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-black dark:text-white">
                      Selected Variant
                    </label>
                    <input
                      type="text"
                      suppressHydrationWarning
                      value={variant}
                      onChange={(e) => setVariant(e.target.value)}
                      className="w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white px-3 py-2 text-xs font-bold shadow-brutal-press outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1 text-black dark:text-white">
                      Price (₹)
                    </label>
                    <input
                      type="number"
                      suppressHydrationWarning
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white px-3 py-2 text-xs font-bold shadow-brutal-press outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Live Preview Bubble */}
              <div className="space-y-4">
                <div className="text-xs font-mono font-black uppercase text-black/70 dark:text-white/70">
                  📱 WhatsApp Message Preview:
                </div>

                {/* WhatsApp Chat Bubble */}
                <div className="rounded-2xl border-3 border-black dark:border-white/30 bg-[#DCF8C6] dark:bg-[#075E54]/30 dark:border-emerald-500/40 p-5 shadow-brutal relative">
                  <div className="text-xs sm:text-sm font-medium text-black dark:text-neutral-100 leading-relaxed whitespace-pre-line">
                    Hi {storeName}! 👋{"\n\n"}
                    I would like to order *{productTitle}* (Variant: *{variant}*) listed for *{currencySymbol}{price || "0"}*.{"\n\n"}
                    Is this available for delivery? 🛍️{"\n\n"}
                    View item: https://lynqza.com/vintagevault
                  </div>
                  <div className="text-[10px] font-mono text-black/50 dark:text-white/50 text-right mt-2 font-bold">
                    09:41 AM ✓✓
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <a href={generatedUrl} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[160px]">
                    <Button variant="emerald" size="md" isFullWidth>
                      <MessageSquare className="h-4 w-4 fill-black text-black" />
                      <span>Test WhatsApp Link ↗</span>
                    </Button>
                  </a>

                  <Button variant="yellow" size="md" onClick={handleCopyLink}>
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="py-16 px-4 sm:px-6 border-y-3 border-black dark:border-white/20 bg-neo-yellow/20 dark:bg-neo-yellow/10">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="text-center space-y-2">
              <Badge variant="dark" size="sm">
                HOW IT WORKS
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-black text-black dark:text-white">
                Launch Your WhatsApp Store in 3 Steps
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-black/70 dark:text-white/70 max-w-xl mx-auto">
                No coding, no confusing backend. Turn your social media audience into direct paying customers in minutes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Step 1 */}
              <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black bg-neo-yellow font-black text-base shadow-brutal-sm text-black">
                      01
                    </span>
                    <Badge variant="yellow" size="sm">
                      30 SECONDS
                    </Badge>
                  </div>
                  <h3 className="text-lg font-black text-black dark:text-white">
                    Create Store & Add Products
                  </h3>
                  <p className="text-xs font-semibold text-black/70 dark:text-white/70 leading-relaxed">
                    Upload your drop items, set prices, and configure sizing/color variants. Add your custom brand logo and WhatsApp phone number.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black bg-neo-green font-black text-base shadow-brutal-sm text-black">
                      02
                    </span>
                    <Badge variant="green" size="sm">
                      1-TAP SHARE
                    </Badge>
                  </div>
                  <h3 className="text-lg font-black text-black dark:text-white">
                    Put Link in Your Instagram Bio
                  </h3>
                  <p className="text-xs font-semibold text-black/70 dark:text-white/70 leading-relaxed">
                    Place your custom URL (e.g. <span className="font-mono font-bold text-black dark:text-white">lynqza.com/yourstore</span>) in your Instagram, TikTok, or YouTube bio and story links.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-black bg-neo-coral font-black text-base shadow-brutal-sm text-white">
                      03
                    </span>
                    <Badge variant="coral" size="sm">
                      0% COMMISSION
                    </Badge>
                  </div>
                  <h3 className="text-lg font-black text-black dark:text-white">
                    Receive Orders on WhatsApp
                  </h3>
                  <p className="text-xs font-semibold text-black/70 dark:text-white/70 leading-relaxed">
                    Buyers tap any item to open a pre-filled WhatsApp message. Confirm availability, receive direct UPI payments, and ship with 0% marketplace fees.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CORE FEATURES BENTO */}
        <section id="features" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <Badge variant="green" size="sm">
              WHY LYNQZA?
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-black text-black dark:text-white">
              Built for High-Velocity D2C Creators
            </h2>
            <p className="text-sm font-semibold text-black/70 dark:text-white/70">
              Everything you need to convert social media followers into paid orders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal hover:shadow-brutal-lg transition-all space-y-4">
              <div className="h-12 w-12 rounded-2xl border-2 border-black bg-neo-yellow shadow-brutal-press flex items-center justify-center">
                <Zap className="h-6 w-6 text-black fill-black" />
              </div>
              <h3 className="text-xl font-black text-black dark:text-white">2-Click WhatsApp Ordering</h3>
              <p className="text-xs font-semibold text-black/70 dark:text-white/70 leading-relaxed">
                No complex multi-page checkouts or payment gateways holding your payouts for 7 days. Receive UPI payments directly to your bank account.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-neo-green/30 dark:bg-neo-green/20 p-6 shadow-brutal hover:shadow-brutal-lg transition-all space-y-4">
              <div className="h-12 w-12 rounded-2xl border-2 border-black bg-neo-green shadow-brutal-press flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-black text-black dark:text-white">Micro-CRM & Lead Tracker</h3>
              <p className="text-xs font-semibold text-black/70 dark:text-white/70 leading-relaxed">
                Automatically capture every buyer click into a clean pipeline. Follow up with 1-click WhatsApp templates to recover abandoned inquiries.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-neo-lilac/40 dark:bg-neo-lilac/20 p-6 shadow-brutal hover:shadow-brutal-lg transition-all space-y-4">
              <div className="h-12 w-12 rounded-2xl border-2 border-black bg-neo-lilac shadow-brutal-press flex items-center justify-center">
                <QrCode className="h-6 w-6 text-black" />
              </div>
              <h3 className="text-xl font-black text-black dark:text-white">Flea Market & Pop-Up QRs</h3>
              <p className="text-xs font-semibold text-black/70 dark:text-white/70 leading-relaxed">
                Selling at weekend thrift pop-ups? Print high-resolution Lynqza QR codes for your stall table and packaging cards in 1 click.
              </p>
            </div>
          </div>
        </section>

        {/* CREATOR TESTIMONIALS */}
        <section className="py-16 px-4 sm:px-6 bg-canvas-subtle dark:bg-[#1E1E24] border-y-3 border-black dark:border-white/20">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <Badge variant="yellow" size="sm">
                CREATOR STORIES
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-black text-black dark:text-white">
                Loved by 500+ D2C Sellers
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#121212] p-6 shadow-brutal space-y-4">
                <div className="flex gap-1 text-neo-yellow">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-neo-yellow text-black" />
                  ))}
                </div>
                <p className="text-xs font-semibold text-black/80 dark:text-white/80 leading-relaxed">
                  &quot;I used to spend 4 hours a day replying to &#39;Price please&#39; DMs on Instagram. With Lynqza, customers already know the price and size before they message me. Conversions doubled in our first drop.&quot;
                </p>
                <div className="pt-2 border-t-2 border-black/10 dark:border-white/10 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full border-2 border-black bg-neo-yellow flex items-center justify-center font-black text-xs text-black">
                    AM
                  </div>
                  <div>
                    <div className="text-xs font-black text-black dark:text-white">Aarav M.</div>
                    <div className="text-[10px] font-mono text-black/60 dark:text-white/60">@aarav.drops • Thrift Seller</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#121212] p-6 shadow-brutal space-y-4">
                <div className="flex gap-1 text-neo-yellow">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-neo-yellow text-black" />
                  ))}
                </div>
                <p className="text-xs font-semibold text-black/80 dark:text-white/80 leading-relaxed">
                  &quot;The flea market QR feature is incredible. We set up at our weekend pop-up and customers scanned our table QR, picked their items, and paid on WhatsApp right on the spot.&quot;
                </p>
                <div className="pt-2 border-t-2 border-black/10 dark:border-white/10 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full border-2 border-black bg-neo-green flex items-center justify-center font-black text-xs text-black">
                    PS
                  </div>
                  <div>
                    <div className="text-xs font-black text-black dark:text-white">Pooja S.</div>
                    <div className="text-[10px] font-mono text-black/60 dark:text-white/60">@poojacrafts • Handmade Artisan</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#121212] p-6 shadow-brutal space-y-4">
                <div className="flex gap-1 text-neo-yellow">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-neo-yellow text-black" />
                  ))}
                </div>
                <p className="text-xs font-semibold text-black/80 dark:text-white/80 leading-relaxed">
                  &quot;The Micro-CRM is the secret weapon. When someone clicks an order button but doesn&#39;t finish chatting, I can see what they wanted and send a 1-tap follow up. Closed 18 extra sales this week!&quot;
                </p>
                <div className="pt-2 border-t-2 border-black/10 dark:border-white/10 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full border-2 border-black bg-neo-coral flex items-center justify-center font-black text-xs text-white">
                    RK
                  </div>
                  <div>
                    <div className="text-xs font-black text-black dark:text-white">Rohan K.</div>
                    <div className="text-[10px] font-mono text-black/60 dark:text-white/60">@rohankicks • Sneaker Curator</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section id="pricing" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <Badge variant="yellow" size="md">
              0% COMMISSION PRICING
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-black text-black dark:text-white">
              Keep 100% of What You Sell
            </h2>
            <p className="text-sm font-semibold text-black/70 dark:text-white/70">
              No hidden fees, no percentage cuts. Transparent, simple pricing for creators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Tier */}
            <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-8 shadow-brutal flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-black text-black dark:text-white">Starter Creator</h3>
                    <p className="text-xs font-semibold text-black/60 dark:text-white/60 mt-0.5">
                      Ideal for new Instagram sellers & thrifters
                    </p>
                  </div>
                  <Badge variant="green" size="sm">
                    Free Forever
                  </Badge>
                </div>

                <div className="text-4xl font-black text-black dark:text-white">
                  ₹0 <span className="text-xs font-normal text-black/60 dark:text-white/60">/ forever</span>
                </div>

                <ul className="space-y-2.5 text-xs font-bold text-black/80 dark:text-white/80 pt-2 border-t-2 border-black/10 dark:border-white/10">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-neo-emerald shrink-0" />
                    <span>Up to 25 Active Catalog Items</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-neo-emerald shrink-0" />
                    <span>0% Marketplace Sales Commission</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-neo-emerald shrink-0" />
                    <span>WhatsApp Order Link Generator</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-neo-emerald shrink-0" />
                    <span>Micro-CRM Lead Tracker (Last 30 Days)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-neo-emerald shrink-0" />
                    <span>Printable Pop-Up QR Code</span>
                  </li>
                </ul>
              </div>

              <Link href="/signup">
                <Button variant="outline" size="lg" isFullWidth>
                  <span>Get Started Free</span>
                </Button>
              </Link>
            </div>

            {/* Pro Tier */}
            <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-neo-yellow p-8 shadow-brutal-xl flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-black text-white text-[10px] font-mono font-black rounded-full uppercase">
                  ⚡ POPULAR
                </span>
              </div>

              <div className="space-y-4 text-black">
                <div>
                  <h3 className="text-2xl font-black">Pro Drop Seller</h3>
                  <p className="text-xs font-bold text-black/70 mt-0.5">
                    For high-volume brands, clothing drops & thrift shops
                  </p>
                </div>

                <div className="text-4xl font-black">
                  ₹499 <span className="text-xs font-bold text-black/70">/ month</span>
                </div>

                <ul className="space-y-2.5 text-xs font-black text-black pt-2 border-t-2 border-black/20">
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-black shrink-0 stroke-[3]" />
                    <span>Unlimited Catalog Products</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-black shrink-0 stroke-[3]" />
                    <span>0% Marketplace Sales Commission</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-black shrink-0 stroke-[3]" />
                    <span>Custom Brand Domain (e.g. shop.brand.com)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-black shrink-0 stroke-[3]" />
                    <span>Unlimited Micro-CRM Inquiries & CSV Export</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-black shrink-0 stroke-[3]" />
                    <span>Custom WhatsApp Order Templates & Branding</span>
                  </li>
                </ul>
              </div>

              <Link href="/signup">
                <Button variant="dark" size="lg" isFullWidth className="shadow-brutal-sm">
                  <span>Start 14-Day Free Pro Trial</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section id="faq" className="py-16 px-4 sm:px-6 max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <Badge variant="lilac" size="sm">
              FREQUENTLY ASKED QUESTIONS
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-black dark:text-white">
              Got Questions? We&apos;ve Got Answers.
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] overflow-hidden shadow-brutal-sm transition-all"
                >
                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 text-left font-black text-xs sm:text-sm text-black dark:text-white flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-xs font-semibold text-black/70 dark:text-white/70 leading-relaxed border-t-2 border-black/5 dark:border-white/5 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* FINAL LAUNCH BANNER */}
        <section className="py-20 px-4 sm:px-6 bg-black text-white border-t-3 border-black">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <Badge variant="yellow" size="md">
              READY TO LAUNCH?
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Start Selling On WhatsApp In 30 Seconds
            </h2>
            <p className="text-sm sm:text-base font-semibold text-neutral-300 max-w-xl mx-auto">
              Join the new wave of direct WhatsApp commerce. Zero setup fees, 0% commissions.
            </p>

            <div className="pt-4">
              <Link href="/signup">
                <Button variant="yellow" size="xl" className="shadow-brutal-white text-black">
                  <span>Create Your Free Store Now</span>
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
