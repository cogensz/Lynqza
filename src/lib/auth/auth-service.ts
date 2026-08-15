import { createClient, isSupabaseConfigured } from "../supabase/client";
import { storeService } from "../store/store-service";
import { StoreProfile } from "@/types";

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

  public async signUp({
    email,
    password,
    storeName,
    username,
    whatsapp,
    countryCode = "+91",
  }: SignUpParams): Promise<{ profile: StoreProfile; error?: string; sessionPending?: boolean }> {
    const cleanUsername = (username || storeName).toLowerCase().replace(/[^a-z0-9_]/g, "");

    // 1. If Supabase is connected, register with Supabase Auth
    if (this.isConnected() && this.supabase && password) {
      try {
        const { data, error } = await this.supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name: storeName,
              username: cleanUsername,
              whatsapp_number: whatsapp,
              country_code: countryCode,
            },
          },
        });

        if (error) {
          return {
            profile: null as any,
            error: error.message,
          };
        }

        const userId = data.user?.id || `usr_${Date.now()}`;
        const newProfile: StoreProfile = {
          id: userId,
          username: cleanUsername || `shop_${Math.random().toString(36).substring(2, 6)}`,
          display_name: storeName || "My Store",
          bio: "Welcome to our shop! Tap any product to order directly on WhatsApp.",
          whatsapp_number: whatsapp || "9876543210",
          country_code: countryCode,
          avatar_url:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
          currency: "INR",
          currency_symbol: "₹",
          theme_accent: "yellow",
          is_verified: true,
          total_views: 1,
        };

        // Cache and register profile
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
        return {
          profile: null as any,
          error: err.message || "Failed to sign up with Supabase",
        };
      }
    }

    // 2. Local Account Creation
    const localId = `usr_${Date.now()}`;
    const localProfile: StoreProfile = {
      id: localId,
      username: cleanUsername || `shop_${Math.random().toString(36).substring(2, 6)}`,
      display_name: storeName || "My Store",
      bio: "Welcome to our shop! Tap any product to order directly on WhatsApp.",
      whatsapp_number: whatsapp || "9876543210",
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

    return { profile: localProfile };
  }

  public async signIn({ email, password }: SignInParams): Promise<{ error?: string; success: boolean }> {
    if (this.isConnected() && this.supabase && password) {
      try {
        const { data, error } = await this.supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          return { success: false, error: error.message };
        }

        if (data.user) {
          storeService.setActiveUserId(data.user.id);
          if (typeof window !== "undefined") {
            window.dispatchEvent(new Event("lynqza_user_changed"));
          }
        }
        return { success: true };
      } catch (err: any) {
        return { success: false, error: err.message || "Failed to sign in" };
      }
    }

    // Local Fallback: Find registered profile by username/email
    const profiles = storeService.getProfiles();
    const userQuery = email.split("@")[0].toLowerCase();
    const target = profiles.find(
      (p) =>
        p.username.toLowerCase() === userQuery ||
        p.id.toLowerCase() === userQuery
    );
    if (!target) {
      return {
        success: false,
        error: "Account not found. Please click 'Create a free store' below to register.",
      };
    }
    storeService.setActiveUserId(target.id);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("lynqza_user_changed"));
    }
    return { success: true };
  }

  public async signOut(): Promise<void> {
    if (this.isConnected() && this.supabase) {
      try {
        await this.supabase.auth.signOut();
      } catch {}
    }
    storeService.setActiveUserId(null);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("lynqza_user_changed"));
    }
  }

  public async getCurrentSessionUser() {
    if (this.isConnected() && this.supabase) {
      const { data } = await this.supabase.auth.getUser();
      return data.user;
    }
    return null;
  }
}

export const authService = new AuthService();
