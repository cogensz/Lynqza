"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ExternalLink, LayoutDashboard, Store, ArrowRight, LogOut, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Logo } from "./ui/logo";
import { ThemeToggle } from "./theme-toggle";
import { storeService } from "@/lib/store/store-service";
import { authService } from "@/lib/auth/auth-service";
import { StoreProfile } from "@/types";

export function Navbar() {
  const [profile, setProfile] = useState<StoreProfile | null>(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const loadActiveProfile = () => {
    const activeUserId = storeService.getActiveUserId();
    if (!activeUserId) {
      setProfile(null);
      return;
    }
    const p = storeService.getProfileById(activeUserId);
    setProfile(p || null);
  };

  useEffect(() => {
    loadActiveProfile();

    const handleUserChanged = () => {
      loadActiveProfile();
    };

    window.addEventListener("lynqza_user_changed", handleUserChanged);
    return () => {
      window.removeEventListener("lynqza_user_changed", handleUserChanged);
    };
  }, []);

  const handleSignOut = async () => {
    await authService.signOut();
    setIsUserMenuOpen(false);
    setProfile(null);
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b-3 border-black dark:border-white/20 bg-canvas/95 dark:bg-[#18181B]/95 backdrop-blur-md px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center">
          <Logo size="md" />
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-extrabold text-black dark:text-white">
          <Link href="/#generator" className="hover:text-neo-emerald transition-colors">
            Link Generator
          </Link>
          <Link href="/#features" className="hover:text-neo-emerald transition-colors">
            Features
          </Link>
          <Link href="/#pricing" className="hover:text-neo-emerald transition-colors">
            Pricing
          </Link>
          <Link href="/#faq" className="hover:text-neo-emerald transition-colors">
            FAQ
          </Link>
          {profile && (
            <Link
              href={`/${profile.username}`}
              target="_blank"
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-black/20 dark:border-white/20 hover:border-black dark:hover:border-white bg-white/50 dark:bg-white/5 transition-all text-xs"
            >
              <span>View Your Store</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          )}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Dark / Light Mode Toggle */}
          <ThemeToggle />

          {/* User Status / Auth CTA */}
          {profile ? (
            <div className="relative flex items-center gap-2">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                suppressHydrationWarning
                type="button"
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold bg-white dark:bg-[#1E1E24] dark:border-white/40 text-black dark:text-white rounded-xl border-2 border-black shadow-brutal-sm hover:shadow-brutal transition-all cursor-pointer"
              >
                <div className="h-5 w-5 rounded-full overflow-hidden border border-black bg-neo-yellow shrink-0 flex items-center justify-center">
                  {profile.logo_url || profile.avatar_url ? (
                    <img
                      src={profile.logo_url || profile.avatar_url}
                      alt={profile.display_name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-[10px] font-black text-black">
                      {profile.display_name.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="max-w-[100px] sm:max-w-[130px] truncate font-extrabold">
                  {profile.display_name}
                </span>
                <ChevronDown className="h-3.5 w-3.5 opacity-60" />
              </button>

              {isUserMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white p-3 shadow-brutal-lg z-50 animate-in fade-in zoom-in-95 space-y-2">
                  <div className="p-2 bg-canvas-subtle dark:bg-[#27272A] rounded-xl border border-black/10 dark:border-white/10">
                    <div className="text-xs font-black truncate">{profile.display_name}</div>
                    <div className="text-[11px] font-mono text-black/60 dark:text-white/60 truncate">
                      lynqza.com/{profile.username}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Link
                      href="/dashboard"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="w-full text-left p-2 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-neo-yellow hover:text-black transition-all"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Seller Dashboard</span>
                    </Link>

                    <Link
                      href={`/${profile.username}`}
                      target="_blank"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="w-full text-left p-2 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/10 transition-all"
                    >
                      <Store className="h-4 w-4" />
                      <span>Public Bio Page</span>
                    </Link>
                  </div>

                  <div className="pt-2 border-t-2 border-black/10 dark:border-white/10">
                    <button
                      type="button"
                      onClick={handleSignOut}
                      className="w-full text-left p-2 rounded-lg text-xs font-bold text-neo-coral hover:bg-neo-coral/10 flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Quick Dashboard link */}
              <Link href="/dashboard" className="hidden sm:inline-flex">
                <Button variant="yellow" size="sm">
                  <LayoutDashboard className="h-4 w-4" />
                  <span>Dashboard</span>
                </Button>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="outline" size="sm">
                  <span>Sign In</span>
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="yellow" size="sm">
                  <span>Launch Free Store</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
