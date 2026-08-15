"use client";

import React, { useState } from "react";
import { MessageSquare, Instagram, Share2, QrCode, Check, ShieldCheck, Sparkles } from "lucide-react";
import { StoreProfile } from "@/types";
import { generateWhatsAppDirectChatUrl, getStoreQrCodeUrl } from "@/lib/whatsapp";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Modal } from "../ui/modal";

export interface StorefrontHeaderProps {
  profile: StoreProfile;
}

export function StorefrontHeader({ profile }: StorefrontHeaderProps) {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [storeUrl, setStoreUrl] = useState(`https://lynqza.com/${profile.username}`);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      setStoreUrl(window.location.href);
    }
  }, [profile.username]);

  const directChatUrl = generateWhatsAppDirectChatUrl(
    profile.display_name,
    profile.whatsapp_number,
    profile.country_code
  );

  const qrCodeUrl = getStoreQrCodeUrl(storeUrl, 280);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(storeUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const [imageError, setImageError] = useState(false);
  const logoSource = profile.logo_url || profile.avatar_url;
  const storeInitials = (profile.display_name || "Store")
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .substring(0, 2)
    .toUpperCase() || "LZ";

  React.useEffect(() => {
    setImageError(false);
  }, [logoSource]);

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      {/* Bio Profile Card */}
      <div className="relative rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 sm:p-8 shadow-brutal-lg dark:shadow-brutal">
        {/* Top Decorative Spark */}
        <div className="absolute -top-3.5 right-6">
          <Badge variant="yellow" size="md" className="shadow-brutal-sm">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-neo-green animate-pulse" />
              <span>Accepting Orders</span>
            </span>
          </Badge>
        </div>

        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
          {/* Avatar / Brand Logo */}
          <div className="relative shrink-0">
            <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl border-3 border-black bg-neo-yellow overflow-hidden shadow-brutal flex items-center justify-center">
              {!imageError && logoSource ? (
                <img
                  src={logoSource}
                  alt={profile.display_name}
                  className="h-full w-full object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <span className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                  {storeInitials}
                </span>
              )}
            </div>
            {profile.is_verified && (
              <div className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-xl border-2 border-black bg-neo-green text-black shadow-brutal-press" title="Verified Lynqza Seller">
                <ShieldCheck className="h-4 w-4" />
              </div>
            )}
          </div>

          {/* Profile Info */}
          <div className="flex-1 space-y-3">
            <div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-black dark:text-white">
                  {profile.display_name}
                </h1>
                <span className="text-xs font-mono font-bold px-2 py-0.5 bg-black/5 dark:bg-white/10 dark:text-white border border-black/20 dark:border-white/20 rounded-md">
                  @{profile.username}
                </span>
              </div>
              <p className="text-sm font-semibold text-black/80 dark:text-white/80 max-w-xl leading-relaxed">
                {profile.bio}
              </p>
            </div>

            {/* Quick Badges / Links */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              {profile.instagram_handle && (
                <a
                  href={`https://instagram.com/${profile.instagram_handle.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg border-2 border-black bg-neo-lilac text-black shadow-brutal-sm hover:shadow-brutal hover:-translate-y-0.5 transition-all"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>@{profile.instagram_handle.replace("@", "")}</span>
                </a>
              )}

              <button
                onClick={() => setIsShareModalOpen(true)}
                suppressHydrationWarning
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg border-2 border-black bg-white dark:bg-[#27272A] text-black dark:text-white shadow-brutal-sm hover:shadow-brutal hover:-translate-y-0.5 transition-all"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share Store</span>
              </button>

              <button
                onClick={() => setIsShareModalOpen(true)}
                suppressHydrationWarning
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg border-2 border-black bg-neo-cyan text-black shadow-brutal-sm hover:shadow-brutal hover:-translate-y-0.5 transition-all"
              >
                <QrCode className="h-3.5 w-3.5" />
                <span>QR Code</span>
              </button>
            </div>
          </div>

          {/* Direct WhatsApp Message Button */}
          <div className="shrink-0 w-full sm:w-auto pt-2 sm:pt-0">
            <a href={directChatUrl} target="_blank" rel="noopener noreferrer" className="block w-full">
              <Button variant="emerald" size="md" isFullWidth className="shadow-brutal-md">
                <MessageSquare className="h-4 w-4 fill-black text-black" />
                <span>Chat on WhatsApp</span>
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Share & QR Code Modal */}
      <Modal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title="Share Store & QR Code"
        subtitle={`Scan or share ${profile.display_name}'s official Lynqza link`}
      >
        <div className="space-y-6 text-center">
          {/* QR Code Container */}
          <div className="mx-auto w-56 h-56 p-3 bg-white rounded-2xl border-3 border-black shadow-brutal flex items-center justify-center">
            <img
              src={qrCodeUrl}
              alt={`${profile.display_name} QR Code`}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="text-xs font-mono font-bold text-black/70 dark:text-white/70">
            Scan with any phone camera to open storefront instantly
          </div>

          {/* Copy URL Row */}
          <div className="flex items-center gap-2 p-1.5 rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#27272A] shadow-brutal-sm">
            <input
              type="text"
              readOnly
              value={storeUrl}
              className="flex-1 px-3 py-1 text-xs font-mono font-bold bg-transparent text-black dark:text-white outline-none truncate"
            />
            <Button variant="yellow" size="sm" onClick={handleCopyLink}>
              {isCopied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
