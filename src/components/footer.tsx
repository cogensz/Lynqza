import React from "react";
import Link from "next/link";
import { Zap, ArrowUpRight } from "lucide-react";
import { Logo } from "./ui/logo";

export function Footer() {
  return (
    <footer className="border-t-3 border-black dark:border-white/20 bg-white dark:bg-[#18181B] text-black dark:text-white py-12 px-4 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Column */}
        <div className="space-y-4 md:col-span-1">
          <Logo size="md" />
          <p className="text-xs font-semibold text-black/70 dark:text-white/70 leading-relaxed">
            The ultra-fast Neubrutalist WhatsApp link generator & micro-CRM for Instagram D2C sellers, thrifters, and indie creators.
          </p>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-neo-green/20 border border-black dark:border-white/30 rounded-lg text-xs font-mono font-bold">
            <span className="h-2 w-2 rounded-full bg-neo-green animate-pulse" />
            <span>0% Marketplace Commission</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono font-extrabold uppercase tracking-widest text-black/50 dark:text-white/50">
            Navigation
          </h4>
          <ul className="space-y-2 text-xs font-bold">
            <li>
              <Link href="/#generator" className="hover:text-neo-emerald hover:underline">
                Link Generator
              </Link>
            </li>
            <li>
              <Link href="/#how-it-works" className="hover:text-neo-emerald hover:underline">
                How It Works
              </Link>
            </li>
            <li>
              <Link href="/#features" className="hover:text-neo-emerald hover:underline">
                Features & Benefits
              </Link>
            </li>
            <li>
              <Link href="/#pricing" className="hover:text-neo-emerald hover:underline">
                Pricing (0% Commission)
              </Link>
            </li>
            <li>
              <Link href="/#faq" className="hover:text-neo-emerald hover:underline">
                Frequently Asked Questions
              </Link>
            </li>
          </ul>
        </div>

        {/* Solutions Column */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono font-extrabold uppercase tracking-widest text-black/50 dark:text-white/50">
            Solutions
          </h4>
          <ul className="space-y-2 text-xs font-bold">
            <li>
              <Link href="/signup" className="flex items-center gap-1 hover:text-neo-emerald">
                <span>Create Storefront (Free)</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </li>
            <li>
              <Link href="/login" className="flex items-center gap-1 hover:text-neo-emerald">
                <span>Seller Login</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="flex items-center gap-1 hover:text-neo-emerald">
                <span>Seller Dashboard & CRM</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Neubrutalism Card */}
        <div className="space-y-3 bg-canvas-subtle dark:bg-[#1E1E24] p-4 rounded-2xl border-2 border-black dark:border-white/30 shadow-brutal-sm">
          <div className="flex items-center gap-2 font-black text-xs">
            <Zap className="h-4 w-4 text-neo-yellow fill-neo-yellow" />
            <span>Built for Modern D2C Commerce</span>
          </div>
          <p className="text-xs text-black/70 dark:text-white/70 font-medium">
            Turn your Instagram bio traffic into instant WhatsApp orders with variant selections & automatic lead tracking.
          </p>
          <div suppressHydrationWarning className="pt-1 text-[11px] font-mono text-black/60 dark:text-white/60">
            © {new Date().getFullYear()} Lynqza. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
