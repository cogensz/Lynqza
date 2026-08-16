import { StoreProfile, Product, LeadEvent, DashboardMetrics, LeadStatus } from "@/types";
import { INITIAL_PROFILES, INITIAL_PRODUCTS, INITIAL_LEADS } from "./mock-data";
import { createClient } from "../supabase/client";

const STORAGE_KEYS = {
  PROFILES: "lynqza_profiles",
  PRODUCTS: "lynqza_products",
  LEADS: "lynqza_leads",
  ACTIVE_USER: "lynqza_active_user_id",
};

/**
 * Universal Store Data Service
 * Real merchant data stored in browser localStorage + synced with Supabase PostgreSQL.
 */
class StoreService {
  private isBrowser(): boolean {
    return typeof window !== "undefined";
  }

  private cleanSlug(slug: string): string {
    return (slug || "").toLowerCase().trim().replace(/@/g, "");
  }

  // --- PROFILES ---
  public getProfiles(): StoreProfile[] {
    if (!this.isBrowser()) return INITIAL_PROFILES;
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILES);
      if (!data) return [];
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  public getProfileByUsername(username: string): StoreProfile | undefined {
    const clean = this.cleanSlug(username);
    const profiles = this.getProfiles();
    return profiles.find(
      (p) =>
        this.cleanSlug(p.username) === clean ||
        this.cleanSlug(p.id) === clean
    );
  }

  public getProfileById(id: string): StoreProfile | undefined {
    const profiles = this.getProfiles();
    return profiles.find((p) => p.id === id || this.cleanSlug(p.username) === this.cleanSlug(id));
  }

  public createProfile(profile: StoreProfile): StoreProfile {
    const profiles = this.getProfiles();
    const cleanUser = this.cleanSlug(profile.username);
    const index = profiles.findIndex(
      (p) => p.id === profile.id || this.cleanSlug(p.username) === cleanUser
    );

    if (index !== -1) {
      profiles[index] = { ...profiles[index], ...profile, updated_at: new Date().toISOString() };
    } else {
      profiles.unshift(profile);
    }

    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    }

    // Sync to Supabase if configured
    try {
      const supabase = createClient();
      if (supabase) {
        supabase.from("profiles").upsert({
          id: profile.id,
          username: profile.username,
          display_name: profile.display_name,
          bio: profile.bio,
          whatsapp_number: profile.whatsapp_number,
          avatar_url: profile.avatar_url,
          logo_url: profile.logo_url,
          currency: profile.currency,
          currency_symbol: profile.currency_symbol,
          theme_accent: profile.theme_accent,
          is_verified: profile.is_verified ?? true,
        }).then(({ error }) => {
          if (error) console.warn("[StoreService] Supabase profile upsert error:", error);
        });
      }
    } catch (e) {
      console.warn("[StoreService] Supabase sync notice:", e);
    }

    return profile;
  }

  public updateProfile(id: string, updates: Partial<StoreProfile>): StoreProfile {
    const profiles = this.getProfiles();
    const index = profiles.findIndex((p) => p.id === id || this.cleanSlug(p.username) === this.cleanSlug(id));
    if (index === -1) {
      const newProfile: StoreProfile = {
        id,
        username: updates.username || `shop_${Math.random().toString(36).substring(2, 6)}`,
        display_name: updates.display_name || "My Store",
        bio: updates.bio || "Welcome to our store! Tap any product to order directly on WhatsApp.",
        whatsapp_number: updates.whatsapp_number || "9876543210",
        country_code: updates.country_code || "+91",
        avatar_url: updates.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
        logo_url: updates.logo_url || updates.avatar_url,
        currency: updates.currency || "INR",
        currency_symbol: updates.currency_symbol || "₹",
        theme_accent: updates.theme_accent || "yellow",
        is_verified: updates.is_verified ?? true,
        total_views: updates.total_views || 1,
        ...updates,
      };
      profiles.unshift(newProfile);
      if (this.isBrowser()) {
        localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
      }
      return newProfile;
    }

    const updated = {
      ...profiles[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    profiles[index] = updated;

    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    }

    // Sync to Supabase
    try {
      const supabase = createClient();
      if (supabase) {
        supabase
          .from("profiles")
          .update(updates)
          .eq("id", id)
          .then(({ error }) => {
            if (error) console.warn("[StoreService] Supabase profile update error:", error);
          });
      }
    } catch {}

    return updated;
  }

  public incrementProfileViews(username: string): void {
    const profiles = this.getProfiles();
    const clean = this.cleanSlug(username);
    const index = profiles.findIndex(
      (p) => this.cleanSlug(p.username) === clean || this.cleanSlug(p.id) === clean
    );
    if (index !== -1) {
      profiles[index].total_views = (profiles[index].total_views || 0) + 1;
      if (this.isBrowser()) {
        localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
      }
    }
  }

  // --- PRODUCTS ---
  public getProducts(userId?: string): Product[] {
    if (!this.isBrowser()) {
      return userId ? INITIAL_PRODUCTS.filter((p) => p.user_id === userId) : INITIAL_PRODUCTS;
    }
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (!data) return [];
      const products: Product[] = JSON.parse(data);
      if (userId) {
        const cleanTarget = this.cleanSlug(userId);
        return products.filter(
          (p) =>
            p.user_id === userId ||
            this.cleanSlug(p.user_id) === cleanTarget
        );
      }
      return products;
    } catch {
      return [];
    }
  }

  public getProductById(id: string): Product | undefined {
    const products = this.getProducts();
    return products.find((p) => p.id === id);
  }

  public createProduct(product: Omit<Product, "id" | "created_at" | "updated_at">): Product {
    const products = this.getProducts();
    const newProduct: Product = {
      ...product,
      id: `prod_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    products.unshift(newProduct);
    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    }

    // Sync to Supabase
    try {
      const supabase = createClient();
      if (supabase) {
        supabase
          .from("products")
          .insert({
            user_id: newProduct.user_id,
            title: newProduct.title,
            description: newProduct.description,
            price: newProduct.price,
            compare_at_price: newProduct.compare_at_price,
            image_url: newProduct.image_url,
            category: newProduct.category,
            tag: newProduct.tag,
            variants: newProduct.variants,
            is_active: newProduct.is_available,
            is_available: newProduct.is_available,
            display_order: newProduct.display_order,
            custom_wa_message: newProduct.custom_wa_message,
          })
          .then(({ error }) => {
            if (error) console.warn("[StoreService] Supabase product insert error:", error);
          });
      }
    } catch {}

    return newProduct;
  }

  public updateProduct(id: string, updates: Partial<Product>): Product {
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error("Product not found");
    }

    const updated = {
      ...products[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    products[index] = updated;

    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    }

    return updated;
  }

  public deleteProduct(id: string): boolean {
    const products = this.getProducts();
    const filtered = products.filter((p) => p.id !== id);
    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
    }
    return filtered.length !== products.length;
  }

  public toggleProductAvailability(id: string): Product {
    const product = this.getProductById(id);
    if (!product) throw new Error("Product not found");
    return this.updateProduct(id, { is_available: !product.is_available });
  }

  // --- LEADS & MICRO-CRM ---
  public getLeads(storeId?: string): LeadEvent[] {
    if (!this.isBrowser()) {
      return storeId ? INITIAL_LEADS.filter((l) => l.store_id === storeId) : INITIAL_LEADS;
    }
    try {
      const data = localStorage.getItem(STORAGE_KEYS.LEADS);
      if (!data) return [];
      const leads: LeadEvent[] = JSON.parse(data);
      if (storeId) {
        const cleanStore = this.cleanSlug(storeId);
        return leads.filter(
          (l) => l.store_id === storeId || this.cleanSlug(l.store_id) === cleanStore
        );
      }
      return leads;
    } catch {
      return [];
    }
  }

  public logLeadEvent(lead: Omit<LeadEvent, "id" | "status" | "created_at">): LeadEvent {
    const leads = this.getLeads();
    const newLead: LeadEvent = {
      ...lead,
      id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      status: "new",
      created_at: new Date().toISOString(),
    };
    leads.unshift(newLead);
    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(leads));
    }
    return newLead;
  }

  public updateLeadStatus(id: string, status: LeadStatus, notes?: string): LeadEvent {
    const leads = this.getLeads();
    const index = leads.findIndex((l) => l.id === id);
    if (index === -1) throw new Error("Lead not found");

    const updated = {
      ...leads[index],
      status,
      ...(notes !== undefined ? { notes } : {}),
    };
    leads[index] = updated;

    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(leads));
    }
    return updated;
  }

  public deleteLead(id: string): boolean {
    const leads = this.getLeads();
    const filtered = leads.filter((l) => l.id !== id);
    if (this.isBrowser()) {
      localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(filtered));
    }
    return filtered.length !== leads.length;
  }

  // --- ANALYTICS & METRICS ---
  public getDashboardMetrics(storeId: string): DashboardMetrics {
    const leads = this.getLeads(storeId);
    const products = this.getProducts(storeId);
    const profile = this.getProfileById(storeId);

    const total_views = profile?.total_views || 0;
    const total_leads = leads.length;
    const total_pipeline_value = leads.reduce((sum, l) => sum + (l.product_price || 0), 0);
    const conversion_rate =
      total_views > 0 ? Math.min(100, Math.round((total_leads / total_views) * 100)) : 0;

    const leads_by_status = {
      new: leads.filter((l) => l.status === "new").length,
      contacted: leads.filter((l) => l.status === "contacted").length,
      paid: leads.filter((l) => l.status === "paid").length,
      shipped: leads.filter((l) => l.status === "shipped").length,
      lost: leads.filter((l) => l.status === "lost").length,
    };

    return {
      total_views,
      total_leads,
      total_pipeline_value,
      conversion_rate,
      top_product: undefined,
      leads_by_status,
    };
  }

  // --- ACTIVE USER SESSION ---
  public getActiveUserId(): string | null {
    if (!this.isBrowser()) return null;
    return localStorage.getItem(STORAGE_KEYS.ACTIVE_USER) || null;
  }

  public setActiveUserId(userId: string | null): void {
    if (this.isBrowser()) {
      if (userId) {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, userId);
      } else {
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_USER);
      }
    }
  }

  public clearSession(): void {
    if (this.isBrowser()) {
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_USER);
    }
  }
}

export const storeService = new StoreService();
