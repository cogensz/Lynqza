"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { StoreProfile, Product, LeadEvent, DashboardMetrics } from "@/types";
import { storeService } from "@/lib/store/store-service";
import { BentoMetrics } from "./bento-metrics";
import { ProductManager } from "./product-manager";
import { CrmLeads } from "./crm-leads";
import { StoreSettings } from "./store-settings";
import { PhoneSimulator } from "./phone-simulator";
import { Tabs } from "../ui/tabs";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { DashboardSkeleton } from "../ui/skeleton";
import {
  ExternalLink,
  Store,
  Sparkles,
  Smartphone,
  Plus,
  BarChart3,
  Package,
  Users,
  Settings,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export function DashboardView() {
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [profile, setProfile] = useState<StoreProfile | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [leads, setLeads] = useState<LeadEvent[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = () => {
    const activeUserId = storeService.getActiveUserId();
    if (!activeUserId) {
      setProfile(null);
      setProducts([]);
      setLeads([]);
      setMetrics(null);
      setIsLoading(false);
      return;
    }

    const p = storeService.getProfileById(activeUserId);
    if (!p) {
      setProfile(null);
      setIsLoading(false);
      return;
    }

    setProfile(p);
    const prods = storeService.getProducts(p.id);
    setProducts(prods);
    const lds = storeService.getLeads(p.id);
    setLeads(lds);
    const m = storeService.getDashboardMetrics(p.id);
    setMetrics(m);
    setIsLoading(false);
  };

  useEffect(() => {
    loadData();

    const handleUserChanged = () => {
      loadData();
    };

    window.addEventListener("lynqza_user_changed", handleUserChanged);
    return () => {
      window.removeEventListener("lynqza_user_changed", handleUserChanged);
    };
  }, []);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  // Not logged in gatekeeper
  if (!profile) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-grid-dots">
        <div className="max-w-md w-full rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-8 shadow-brutal-xl text-center space-y-6">
          <div className="h-16 w-16 mx-auto rounded-2xl border-2 border-black bg-neo-yellow shadow-brutal-sm flex items-center justify-center">
            <Store className="h-8 w-8 text-black" />
          </div>
          <div className="space-y-2">
            <Badge variant="yellow" size="sm">
              SELLER DASHBOARD
            </Badge>
            <h2 className="text-2xl font-black text-black dark:text-white">
              Launch Your Bio Store
            </h2>
            <p className="text-xs font-semibold text-black/60 dark:text-white/60">
              Create an account or sign in to start adding products, generating WhatsApp order links, and tracking customer inquiries.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Link href="/signup" className="block">
              <Button variant="yellow" size="lg" isFullWidth>
                <span>Create Your Free Store</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button
              type="button"
              variant="emerald"
              size="md"
              isFullWidth
              onClick={async () => {
                const { authService } = await import("@/lib/auth/auth-service");
                await authService.loginDemoAccount();
                loadData();
              }}
            >
              <Sparkles className="h-4 w-4" />
              <span>Try Demo Store (1-Click)</span>
            </Button>
            <Link href="/login" className="block">
              <Button variant="outline" size="md" isFullWidth>
                <span>Sign In to Existing Store</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tabsList = [
    { id: "overview", label: "Overview", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "products", label: "Inventory", count: products.length, icon: <Package className="h-4 w-4" /> },
    { id: "leads", label: "Micro-CRM & Leads", count: leads.length, icon: <Users className="h-4 w-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
    { id: "preview", label: "Live Phone View", icon: <Smartphone className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-canvas dark:bg-[#121212] pb-20 pt-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Header Card */}
        <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl border-2 border-black bg-neo-yellow overflow-hidden shadow-brutal-press shrink-0 flex items-center justify-center">
              {profile.logo_url || profile.avatar_url ? (
                <img
                  src={profile.logo_url || profile.avatar_url}
                  alt={profile.display_name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-xl font-black text-black">
                  {profile.display_name.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-black dark:text-white tracking-tight">
                  {profile.display_name}
                </h1>
                <Badge variant="yellow" size="sm">
                  Active Store
                </Badge>
              </div>
              <p className="text-xs font-mono font-bold text-black/60 dark:text-white/60 mt-0.5">
                lynqza.com/{profile.username} • WhatsApp: {profile.country_code} {profile.whatsapp_number}
              </p>
            </div>
          </div>

          {/* Quick Action CTA */}
          <div className="flex items-center gap-2">
            <Link href={`/${profile.username}`} target="_blank">
              <Button variant="emerald" size="sm">
                <ExternalLink className="h-4 w-4" />
                <span>Visit Storefront</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Dashboard Tabs Navigation */}
        <Tabs tabs={tabsList} activeTab={activeTab} onChange={setActiveTab} />

        {/* Tab Content */}
        <div>
          {activeTab === "overview" && metrics && (
            <div className="space-y-8">
              {/* Bento Metrics */}
              <BentoMetrics metrics={metrics} profile={profile} />

              {/* Split View: Recent Leads & Top Inventory */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Leads Preview */}
                <div className="lg:col-span-2 rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-black text-black dark:text-white">Recent WhatsApp Orders</h3>
                      <p className="text-xs font-semibold text-black/60 dark:text-white/60">
                        Latest inquiries captured through your bio link
                      </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setActiveTab("leads")}>
                      <span>View All ({leads.length})</span>
                    </Button>
                  </div>

                  {leads.length > 0 ? (
                    <div className="space-y-2.5">
                      {leads.slice(0, 3).map((lead) => (
                        <div
                          key={lead.id}
                          className="p-3 rounded-2xl border-2 border-black dark:border-white/30 bg-canvas dark:bg-[#27272A] flex items-center justify-between gap-3 shadow-brutal-sm"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {lead.product_image ? (
                              <img
                                src={lead.product_image}
                                alt={lead.product_title}
                                className="h-10 w-10 rounded-xl border border-black object-cover shrink-0"
                              />
                            ) : (
                              <div className="h-10 w-10 rounded-xl border border-black bg-neo-yellow flex items-center justify-center font-black text-xs shrink-0 text-black">
                                WA
                              </div>
                            )}
                            <div className="truncate">
                              <div className="text-xs font-black text-black dark:text-white truncate">
                                {lead.product_title || "Direct Inquiry"}
                              </div>
                              <div className="text-[10px] font-mono text-black/60 dark:text-white/60">
                                {lead.variant_selected ? `Variant: ${lead.variant_selected} • ` : ""}
                                {lead.customer_name || "Customer"}
                              </div>
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            <div className="text-xs font-mono font-black text-black dark:text-white">
                              {profile.currency_symbol}{lead.product_price}
                            </div>
                            <span className="text-[10px] font-mono font-bold uppercase text-neo-emerald">
                              {lead.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center border-2 border-dashed border-black/20 dark:border-white/20 rounded-2xl">
                      <p className="text-xs font-semibold text-black/60 dark:text-white/60">
                        No customer orders received yet. Share your store link on Instagram!
                      </p>
                    </div>
                  )}
                </div>

                {/* Quick Store Setup Card */}
                <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-neo-yellow p-6 shadow-brutal flex flex-col justify-between space-y-4 text-black">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] font-black uppercase tracking-wider">
                      <Sparkles className="h-4 w-4" />
                      <span>STORE LINK ACTIVE</span>
                    </div>
                    <h3 className="text-xl font-black mt-2">
                      Ready to Receive WhatsApp Orders
                    </h3>
                    <p className="text-xs font-bold text-black/80 mt-1 leading-relaxed">
                      Every link generated includes your product title, variant size, and price, eliminating back-and-forth messaging.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Button
                      variant="dark"
                      size="md"
                      isFullWidth
                      onClick={() => setActiveTab("preview")}
                    >
                      <Smartphone className="h-4 w-4" />
                      <span>Open Mobile Simulator</span>
                    </Button>
                    <Link href={`/${profile.username}`} target="_blank" className="block">
                      <Button variant="white" size="md" isFullWidth>
                        <Store className="h-4 w-4" />
                        <span>Open Public Store</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "products" && (
            <ProductManager
              products={products}
              profile={profile}
              onProductsChanged={loadData}
            />
          )}

          {activeTab === "leads" && (
            <CrmLeads
              leads={leads}
              profile={profile}
              onLeadsChanged={loadData}
            />
          )}

          {activeTab === "settings" && (
            <StoreSettings
              profile={profile}
              onProfileUpdated={(updated) => {
                setProfile(updated);
                loadData();
              }}
            />
          )}

          {activeTab === "preview" && (
            <div className="py-6">
              <PhoneSimulator profile={profile} products={products} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
