import React from "react";
import { Metadata } from "next";
import { storeService } from "@/lib/store/store-service";
import { createClient } from "@/lib/supabase/server";
import { StorefrontView } from "@/components/storefront/storefront-view";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cleanSlug = slug.replace("@", "").toLowerCase();

  try {
    const supabase = await createClient();
    if (supabase) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("display_name, username, bio, logo_url, avatar_url")
        .or(`username.eq.${cleanSlug},id.eq.${cleanSlug}`)
        .maybeSingle();

      if (profile) {
        return {
          title: `${profile.display_name} (@${profile.username}) | Lynqza Store`,
          description: profile.bio || `Shop directly on WhatsApp from ${profile.display_name}.`,
          openGraph: {
            title: `${profile.display_name} - Lynqza Storefront`,
            description: profile.bio,
            images: profile.logo_url || profile.avatar_url ? [profile.logo_url || profile.avatar_url] : [],
          },
        };
      }
    }
  } catch (err) {
    console.warn("[StoreSlugPage] generateMetadata server error:", err);
  }

  const profile = storeService.getProfileByUsername(cleanSlug) || storeService.getProfileById(cleanSlug);

  if (!profile) {
    return {
      title: `@${cleanSlug} Storefront | Lynqza`,
      description: `Shop directly on WhatsApp from @${cleanSlug}.`,
    };
  }

  return {
    title: `${profile.display_name} (@${profile.username}) | Lynqza Store`,
    description: profile.bio || `Shop directly on WhatsApp from ${profile.display_name}.`,
    openGraph: {
      title: `${profile.display_name} - Lynqza Storefront`,
      description: profile.bio,
      images: profile.logo_url || profile.avatar_url ? [profile.logo_url || profile.avatar_url] : [],
    },
  };
}

export default async function StoreSlugPage({ params }: PageProps) {
  const { slug } = await params;
  const cleanSlug = slug.replace("@", "").toLowerCase();

  let initialProfile = null;
  let initialProducts: any[] = [];

  // 1. Query Supabase on Server if connected
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .or(`username.eq.${cleanSlug},id.eq.${cleanSlug}`)
        .maybeSingle();

      if (profile) {
        initialProfile = profile;
        const { data: products } = await supabase
          .from("products")
          .select("*")
          .eq("user_id", profile.id)
          .order("display_order", { ascending: true });

        if (products) {
          initialProducts = products;
        }
      }
    }
  } catch (err) {
    console.warn("[StoreSlugPage] Server fetch error:", err);
  }

  // 2. Fallback to storeService
  if (!initialProfile) {
    initialProfile =
      storeService.getProfileByUsername(cleanSlug) ||
      storeService.getProfileById(cleanSlug) ||
      null;
    if (initialProfile) {
      initialProducts = storeService.getProducts(initialProfile.id);
    }
  }

  return (
    <StorefrontView
      targetUsername={cleanSlug}
      initialProfile={initialProfile}
      initialProducts={initialProducts}
    />
  );
}
