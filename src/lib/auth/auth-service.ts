import { createClient, isSupabaseConfigured } from "../supabase/client";
import { storeService } from "../store/store-service";
import { StoreProfile, Product } from "@/types";

export interface SignUpParams {
  email: string;
  password?: string;
  storeName: string;
  username: string;
  whatsapp: string;
  countryCode?: string;
}

export interface SignInParams {
  email: string;
  password?: string;
}

class AuthService {
  private get supabase() {
    return createClient();
  }

  public isConnected(): boolean {
    return isSupabaseConfigured();
  }

  /**
   * Generates a clean, URL-safe slug from username or store name.
   */
  public sanitizeSlug(input: string): string {
    return input
      .toLowerCase()
      .trim()
      .replace(/@/g, "")
      .replace(/[^a-z0-9_-]/g, "")
      .substring(0, 32);
  }

  /**
   * Register a new store merchant with Supabase auth + local sync.
   */
  public async signUp({
    email,
    password,
    storeName,
    username,
    whatsapp,
    countryCode = "+91",
  }: SignUpParams): Promise<{ profile: StoreProfile; error?: string; sessionPending?: boolean }> {
    const cleanSlug = this.sanitizeSlug(username || storeName) || `store_${Date.now().toString(36)}`;
    const cleanWhatsApp = whatsapp.replace(/\D/g, "") || "9876543210";

    console.log(`[AuthService] Initiating registration for: @${cleanSlug} (${email})`);

    // 1. Supabase Cloud Auth (if configured)
    if (this.isConnected() && this.supabase && password) {
      try {
        const { data, error } = await this.supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: storeName,
              username: cleanSlug,
              whatsapp_number: cleanWhatsApp,
              country_code: countryCode,
            },
          },
        });

        if (error) {
          console.error("[AuthService] Supabase signUp error:", error);
          return {
            profile: null as any,
            error: error.message,
          };
        }

        const userId = data.user?.id || `usr_${Date.now()}`;
        const newProfile: StoreProfile = {
          id: userId,
          username: cleanSlug,
          display_name: storeName || "My Store",
          bio: "Welcome to our shop! Tap any product to order directly on WhatsApp.",
          whatsapp_number: cleanWhatsApp,
          country_code: countryCode,
          avatar_url:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
          currency: "INR",
          currency_symbol: "₹",
          theme_accent: "yellow",
          is_verified: true,
          total_views: 1,
        };

        // Insert / sync directly to Supabase profiles table
        try {
          await this.supabase.from("profiles").upsert({
            id: userId,
            username: cleanSlug,
            display_name: storeName,
            bio: newProfile.bio,
            whatsapp_number: cleanWhatsApp,
            avatar_url: newProfile.avatar_url,
            currency: "INR",
            currency_symbol: "₹",
            theme_accent: "yellow",
            is_verified: true,
          });
        } catch (dbErr) {
          console.warn("[AuthService] Direct Supabase profile upsert warning:", dbErr);
        }

        // Cache locally for instant UI responsiveness
        storeService.createProfile(newProfile);
        storeService.setActiveUserId(userId);

        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event("lynqza_user_changed"));
        }

        return {
          profile: newProfile,
          sessionPending: !data.session,
        };
      } catch (err: any) {
        console.error("[AuthService] Registration exception:", err);
        return {
          profile: null as any,
          error: err.message || "Failed to complete registration with Supabase",
        };
      }
    }

    // 2. Local Merchant Account Creation (Offline / Zero-Config Mode)
    const localId = `usr_${Date.now()}`;
    const localProfile: StoreProfile = {
      id: localId,
      username: cleanSlug,
      display_name: storeName || "My Store",
      bio: "Welcome to our shop! Tap any product to order directly on WhatsApp.",
      whatsapp_number: cleanWhatsApp,
      country_code: countryCode,
      avatar_url:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      currency: "INR",
      currency_symbol: "₹",
      theme_accent: "yellow",
      is_verified: true,
      total_views: 1,
    };

    storeService.createProfile(localProfile);
    storeService.setActiveUserId(localProfile.id);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("lynqza_user_changed"));
    }

    console.log(`[AuthService] Local profile created successfully:`, localProfile);
    return { profile: localProfile };
  }

  /**
   * Sign in to existing store account with credentials.
   */
  public async signIn({ email, password }: SignInParams): Promise<{ error?: string; success: boolean }> {
    console.log(`[AuthService] Attempting signIn for: ${email}`);

    if (this.isConnected() && this.supabase && password) {
      try {
        const { data, error } = await this.supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          console.error("[AuthService] Supabase signIn error:", error);
          return { success: false, error: error.message };
        }

        if (data.user) {
          storeService.setActiveUserId(data.user.id);

          // Fetch profile from Supabase and cache locally
          const { data: remoteProfile } = await this.supabase
            .from("profiles")
            .select("*")
            .eq("id", data.user.id)
            .single();

          if (remoteProfile) {
            storeService.createProfile(remoteProfile as StoreProfile);
          }

          if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("lynqza_user_changed"));
          }
        }
        return { success: true };
      } catch (err: any) {
        console.error("[AuthService] Supabase signIn exception:", err);
        return { success: false, error: err.message || "Failed to sign in" };
      }
    }

    // Local Fallback: Find registered profile by username/email query
    const profiles = storeService.getProfiles();
    const userQuery = this.sanitizeSlug(email.split("@")[0]);
    const target = profiles.find(
      (p) =>
        this.sanitizeSlug(p.username) === userQuery ||
        p.id.toLowerCase() === email.toLowerCase() ||
        p.display_name.toLowerCase().includes(userQuery)
    );

    if (!target) {
      // If only 1 profile exists locally, log into it
      if (profiles.length === 1) {
        storeService.setActiveUserId(profiles[0].id);
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event("lynqza_user_changed"));
        }
        return { success: true };
      }

      return {
        success: false,
        error: "Account not found. Click 'Create your free store' below or 'Try Demo Account' to test.",
      };
    }

    storeService.setActiveUserId(target.id);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("lynqza_user_changed"));
    }
    return { success: true };
  }

  /**
   * 1-Click Demo Account Login: Instantly seeds a sample creator store with demo products
   * and logs in as the merchant for immediate evaluation.
   */
  public async loginDemoAccount(): Promise<{ profile: StoreProfile; success: boolean }> {
    const demoId = "demo_vintage_vault";
    const demoUsername = "vintagevault";

    let profile = storeService.getProfileById(demoId) || storeService.getProfileByUsername(demoUsername);

    if (!profile) {
      profile = {
        id: demoId,
        username: demoUsername,
        display_name: "Vintage Vault 90s",
        bio: "Curated 90s streetwear, oversized vintage tees, & rare retro kicks. Ships worldwide 📦⚡",
        whatsapp_number: "9876543210",
        country_code: "+91",
        avatar_url:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
        logo_url:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
        currency: "INR",
        currency_symbol: "₹",
        theme_accent: "yellow",
        is_verified: true,
        total_views: 342,
      };
      storeService.createProfile(profile);

      // Seed 3 demo products linked to this store's ID
      const demoProducts: Omit<Product, "id" | "created_at" | "updated_at">[] = [
        {
          user_id: demoId,
          title: "1993 Nirvana 'In Utero' Tour Tee (Vintage Wash)",
          description: "Authentic single-stitch vintage cotton tee with slight distress fading.",
          price: 2499,
          compare_at_price: 3499,
          image_url:
            "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600&auto=format&fit=crop&q=80",
          variants: ["S", "M", "L", "XL"],
          is_available: true,
          category: "Vintage Tees",
          tag: "⚡ ONLY 1 LEFT",
          display_order: 0,
        },
        {
          user_id: demoId,
          title: "Detroit Canvas Heavyweight Work Jacket",
          description: "Corduroy collar with quilted inner lining and brass heavy-duty zipper.",
          price: 4899,
          compare_at_price: 6500,
          image_url:
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&auto=format&fit=crop&q=80",
          variants: ["M", "L"],
          is_available: true,
          category: "Outerwear",
          tag: "🔥 HOT DROP",
          display_order: 1,
        },
        {
          user_id: demoId,
          title: "Retro 90s Colorblock Track Jacket",
          description: "Crisp nylon windbreaker with neon accents and relaxed boxy fit.",
          price: 1899,
          compare_at_price: 2600,
          image_url:
            "https://images.unsplash.com/photo-1548883354-7622d03aca27?w=600&auto=format&fit=crop&q=80",
          variants: ["Free Size"],
          is_available: true,
          category: "Outerwear",
          tag: "BESTSELLER",
          display_order: 2,
        },
      ];

      demoProducts.forEach((p) => storeService.createProduct(p));

      // Seed 2 demo CRM leads
      storeService.logLeadEvent({
        store_id: demoId,
        product_title: "1993 Nirvana 'In Utero' Tour Tee",
        product_price: 2499,
        variant_selected: "L",
        customer_name: "Rahul Sharma",
        customer_phone: "919876543210",
        referrer: "Instagram Bio",
      });
      storeService.logLeadEvent({
        store_id: demoId,
        product_title: "Detroit Canvas Heavyweight Work Jacket",
        product_price: 4899,
        variant_selected: "M",
        customer_name: "Priya Patel",
        customer_phone: "919812345678",
        referrer: "WhatsApp Share",
      });
    }

    storeService.setActiveUserId(profile.id);

    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("lynqza_user_changed"));
    }

    return { profile, success: true };
  }

  /**
   * Log out active session.
   */
  public async signOut(): Promise<void> {
    if (this.isConnected() && this.supabase) {
      try {
        await this.supabase.auth.signOut();
      } catch (e) {
        console.warn("[AuthService] Supabase signOut notice:", e);
      }
    }
    storeService.setActiveUserId(null);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("lynqza_user_changed"));
    }
  }

  /**
   * Check active Supabase session user.
   */
  public async getCurrentSessionUser() {
    if (this.isConnected() && this.supabase) {
      try {
        const { data } = await this.supabase.auth.getUser();
        return data.user;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export const authService = new AuthService();
