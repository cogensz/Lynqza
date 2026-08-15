import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { storeService } from "@/lib/store/store-service";
import { StorefrontView } from "@/components/storefront/storefront-view";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { username } = await params;
  const cleanUsername = username.replace("@", "").toLowerCase();
  const profile = storeService.getProfileByUsername(cleanUsername);

  if (!profile) {
    return {
      title: `@${cleanUsername} - Store Not Found | Lynqza`,
      description: `Shop directly on WhatsApp from @${cleanUsername}.`,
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

export default async function StorefrontPage({ params }: PageProps) {
  const { username } = await params;
  const cleanUsername = username.replace("@", "").toLowerCase();
  
  const profile = storeService.getProfileByUsername(cleanUsername);
  if (!profile) {
    notFound();
  }

  const products = storeService.getProducts(profile.id);

  return (
    <StorefrontView
      targetUsername={cleanUsername}
      initialProfile={profile}
      initialProducts={products}
    />
  );
}
