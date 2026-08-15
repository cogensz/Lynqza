"use client";

import React, { useState } from "react";
import {
  Save,
  ExternalLink,
  QrCode,
  Phone,
  Check,
  Sparkles,
  Instagram,
  Globe,
  Download,
  RefreshCw,
  Image as ImageIcon,
  Palette,
  Wand2,
} from "lucide-react";
import { StoreProfile, CurrencyCode, ThemeAccent } from "@/types";
import { storeService } from "@/lib/store/store-service";
import { generateWhatsAppDirectChatUrl, getStoreQrCodeUrl } from "@/lib/whatsapp";
import { Button } from "../ui/button";
import { Input, Textarea } from "../ui/input";
import { Badge } from "../ui/badge";
import { ImageUpload } from "../ui/image-upload";

export interface StoreSettingsProps {
  profile: StoreProfile;
  onProfileUpdated: (updated: StoreProfile) => void;
}

const COUNTRY_CODES = [
  { code: "+91", country: "India (🇮🇳)" },
  { code: "+1", country: "USA / Canada (🇺🇸)" },
  { code: "+44", country: "UK (🇬🇧)" },
  { code: "+62", country: "Indonesia (🇮🇩)" },
  { code: "+971", country: "UAE (🇦🇪)" },
  { code: "+65", country: "Singapore (🇸🇬)" },
  { code: "+61", country: "Australia (🇦🇺)" },
  { code: "+49", country: "Germany (🇩🇪)" },
];

const CURRENCIES: { code: CurrencyCode; symbol: string; label: string }[] = [
  { code: "INR", symbol: "₹", label: "Indian Rupee (₹)" },
  { code: "USD", symbol: "$", label: "US Dollar ($)" },
  { code: "EUR", symbol: "€", label: "Euro (€)" },
  { code: "GBP", symbol: "£", label: "British Pound (£)" },
  { code: "IDR", symbol: "Rp", label: "Indonesian Rupiah (Rp)" },
  { code: "AED", symbol: "AED", label: "UAE Dirham (AED)" },
];

const THEME_ACCENTS: { id: ThemeAccent; label: string; bg: string }[] = [
  { id: "yellow", label: "High-Voltage Yellow", bg: "bg-neo-yellow" },
  { id: "emerald", label: "WhatsApp Green", bg: "bg-neo-green" },
  { id: "coral", label: "Sharp Coral", bg: "bg-neo-coral" },
  { id: "lilac", label: "Soft Lilac", bg: "bg-neo-lilac" },
  { id: "cyan", label: "Cyber Cyan", bg: "bg-neo-cyan" },
  { id: "pink", label: "Bubblegum Pink", bg: "bg-neo-pink" },
];

const BRAND_LOGO_PRESETS = [
  {
    name: "90s Vintage",
    url: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=300&auto=format&fit=crop&q=80",
    badge: "📼 Vintage",
  },
  {
    name: "Sneakers & Kicks",
    url: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=300&auto=format&fit=crop&q=80",
    badge: "👟 Kicks",
  },
  {
    name: "Jewelry & Gems",
    url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&auto=format&fit=crop&q=80",
    badge: "💎 Jewels",
  },
  {
    name: "Streetwear Label",
    url: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&auto=format&fit=crop&q=80",
    badge: "⚡ Apparel",
  },
  {
    name: "Artisanal Studio",
    url: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=300&auto=format&fit=crop&q=80",
    badge: "🎨 Art",
  },
  {
    name: "Coffee & Bake",
    url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&auto=format&fit=crop&q=80",
    badge: "☕ Cafe",
  },
];

export function StoreSettings({ profile, onProfileUpdated }: StoreSettingsProps) {
  const [displayName, setDisplayName] = useState(profile.display_name);
  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio);
  const [whatsappNumber, setWhatsappNumber] = useState(profile.whatsapp_number);
  const [countryCode, setCountryCode] = useState(profile.country_code || "+91");
  const [instagramHandle, setInstagramHandle] = useState(profile.instagram_handle || "");
  const [avatarUrl, setAvatarUrl] = useState(profile.logo_url || profile.avatar_url);
  const [currency, setCurrency] = useState<CurrencyCode>(profile.currency || "INR");
  const [themeAccent, setThemeAccent] = useState<ThemeAccent>(profile.theme_accent || "yellow");
  const [isSaved, setIsSaved] = useState(false);

  const selectedCurrencyObj = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  const handleGenerateInitialsLogo = () => {
    const initials = displayName
      .split(" ")
      .map((w) => w[0])
      .join("")
      .substring(0, 2)
      .toUpperCase() || "LZ";

    // Generate crisp SVG data URI
    const bgColors = ["#FFE600", "#00F0FF", "#B8FF00", "#FF6B6B", "#D8B4FE"];
    const randomBg = bgColors[Math.floor(Math.random() * bgColors.length)];
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300"><rect width="300" height="300" fill="${randomBg}" stroke="#000" stroke-width="12"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="110" fill="#000" letter-spacing="-2">${initials}</text></svg>`;
    const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svgString)}`;
    setAvatarUrl(dataUrl);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = storeService.updateProfile(profile.id, {
      display_name: displayName,
      username: username.toLowerCase().trim().replace(/[^a-z0-9_]/g, ""),
      bio,
      whatsapp_number: whatsappNumber,
      country_code: countryCode,
      instagram_handle: instagramHandle,
      avatar_url: avatarUrl,
      logo_url: avatarUrl,
      currency,
      currency_symbol: selectedCurrencyObj.symbol,
      theme_accent: themeAccent,
    });

    onProfileUpdated(updated);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const [storeUrl, setStoreUrl] = useState(`https://lynqza.com/${username}`);

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      setStoreUrl(`${window.location.origin}/${username}`);
    }
  }, [username]);

  const qrUrl = getStoreQrCodeUrl(storeUrl, 260);

  const testWhatsAppUrl = generateWhatsAppDirectChatUrl(
    displayName,
    whatsappNumber,
    countryCode
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Settings Form */}
      <div className="lg:col-span-2 space-y-6">
        <div className="pb-4 border-b-2 border-black/10 dark:border-white/10">
          <h2 className="text-xl sm:text-2xl font-black text-black dark:text-white tracking-tight">
            Store Profile & Brand Logo
          </h2>
          <p className="text-xs font-semibold text-black/60 dark:text-white/60 mt-0.5">
            Customize your store logo, brand details, contact numbers, and payment currency.
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-6">
          {/* Basic Store Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Store Display Name *"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
            <Input
              label="Custom Username Slug *"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              helperText={`Your store link: /${username}`}
              required
            />
          </div>

          <Textarea
            label="Bio & Store Description"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            helperText="Appears prominently at the top of your bio storefront."
          />

          {/* CUSTOM STORE LOGO STUDIO */}
          <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-canvas-subtle dark:bg-[#27272A] p-5 shadow-brutal space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-black text-black dark:text-white flex items-center gap-1.5">
                  <ImageIcon className="h-4 w-4 text-neo-yellow fill-neo-yellow" />
                  <span>Custom Store Logo & Brand Badge</span>
                </h3>
                <p className="text-xs font-semibold text-black/60 dark:text-white/60">
                  Upload your brand logo file or generate a instant custom monogram.
                </p>
              </div>

              <Button
                type="button"
                variant="white"
                size="sm"
                onClick={handleGenerateInitialsLogo}
                className="shrink-0"
              >
                <Wand2 className="h-3.5 w-3.5 text-neo-emerald" />
                <span>Auto-Generate Logo</span>
              </Button>
            </div>

            {/* Direct Image Upload Component */}
            <ImageUpload
              label="Upload Custom Logo (PNG, JPG, SVG, WEBP)"
              value={avatarUrl}
              onChange={setAvatarUrl}
              isAvatar={true}
              helperText="High-resolution square logos (500x500px) work best."
            />

            {/* Quick Logo Presets */}
            <div className="pt-2 border-t-2 border-black/10 dark:border-white/10 space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase text-black/60 dark:text-white/60">
                Or pick a curated brand aesthetic:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {BRAND_LOGO_PRESETS.map((preset) => (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => setAvatarUrl(preset.url)}
                    className="p-1.5 rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] hover:shadow-brutal hover:-translate-y-0.5 transition-all text-center group cursor-pointer"
                  >
                    <img
                      src={preset.url}
                      alt={preset.name}
                      className="w-full h-12 rounded-lg object-cover border border-black/20 mb-1"
                    />
                    <span className="text-[10px] font-extrabold text-black dark:text-white truncate block">
                      {preset.badge}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* WhatsApp Settings */}
          <div className="rounded-2xl border-2 border-black dark:border-white/30 bg-neo-green/15 dark:bg-neo-green/10 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono font-black uppercase tracking-wider text-black dark:text-white flex items-center gap-1.5">
                <Phone className="h-4 w-4" />
                <span>WhatsApp Number for Orders *</span>
              </label>
              <a
                href={testWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-black dark:text-white underline hover:text-neo-emerald"
              >
                Test WhatsApp link ↗
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-1">
                <label className="block text-[10px] font-bold uppercase text-black/60 dark:text-white/60 mb-1">
                  Country Code
                </label>
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white px-3 py-2.5 text-xs font-bold shadow-brutal-sm focus:outline-none"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.country} ({c.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[10px] font-bold uppercase text-black/60 dark:text-white/60 mb-1">
                  WhatsApp Number (without leading 0 or +)
                </label>
                <input
                  type="text"
                  suppressHydrationWarning
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="e.g. 9876543210"
                  className="w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] px-4 py-2.5 text-sm font-semibold text-black dark:text-white shadow-brutal-sm focus:outline-none focus:bg-neo-yellow/10"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <Input
              label="Instagram Handle"
              placeholder="vintagevault.in"
              value={instagramHandle}
              onChange={(e) => setInstagramHandle(e.target.value)}
              icon={<Instagram className="h-4 w-4" />}
            />
          </div>

          {/* Currency & Theme */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-black dark:text-white mb-1.5">
                Default Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white px-3 py-2.5 text-xs font-bold shadow-brutal-sm focus:outline-none cursor-pointer"
              >
                {CURRENCIES.map((curr) => (
                  <option key={curr.code} value={curr.code}>
                    {curr.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-black dark:text-white mb-1.5">
                Brand Accent Color
              </label>
              <div className="flex gap-2">
                {THEME_ACCENTS.map((accent) => (
                  <button
                    key={accent.id}
                    type="button"
                    onClick={() => setThemeAccent(accent.id)}
                    className={`h-9 w-9 rounded-xl border-2 border-black dark:border-white/40 ${accent.bg} transition-all cursor-pointer ${
                      themeAccent === accent.id ? "scale-110 shadow-brutal-press ring-2 ring-black dark:ring-white" : "opacity-70 hover:opacity-100"
                    }`}
                    title={accent.label}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-4 border-t-2 border-black/10 dark:border-white/10 flex items-center justify-between">
            <Button type="submit" variant="yellow" size="lg">
              <Save className="h-4 w-4" />
              <span>{isSaved ? "Saved Successfully! 🎉" : "Save Store Settings"}</span>
            </Button>

            {isSaved && (
              <span className="text-xs font-bold text-neo-emerald bg-neo-green/20 px-3 py-1.5 rounded-xl border border-black dark:border-white/30">
                Settings saved!
              </span>
            )}
          </div>
        </form>
      </div>

      {/* QR Code & Direct Link Showcase Card */}
      <div className="space-y-6">
        {/* Live Profile Header Preview */}
        <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-5 shadow-brutal space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-black uppercase text-black/60 dark:text-white/60">
              Live Logo & Header Preview
            </span>
            <Badge variant="green" size="sm">
              Live
            </Badge>
          </div>

          <div className="p-4 rounded-2xl border-2 border-black dark:border-white/30 bg-canvas dark:bg-[#121212] text-center space-y-3">
            <div className="h-20 w-20 mx-auto rounded-2xl border-3 border-black bg-neo-yellow overflow-hidden shadow-brutal">
              <img src={avatarUrl} alt={displayName} className="h-full w-full object-cover" />
            </div>
            <div>
              <h4 className="text-base font-black text-black dark:text-white leading-tight">
                {displayName}
              </h4>
              <span className="text-xs font-mono text-black/60 dark:text-white/60">
                @{username}
              </span>
            </div>
            <p className="text-xs font-semibold text-black/70 dark:text-white/70 line-clamp-2">
              {bio}
            </p>
          </div>
        </div>

        {/* Printable Stall / Table QR Card */}
        <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-6 shadow-brutal space-y-4 text-center">
          <Badge variant="lilac" size="sm">
            PRINTABLE POP-UP QR
          </Badge>

          <h3 className="text-lg font-black text-black dark:text-white">
            Stall Table QR Code
          </h3>

          {/* QR Code Preview */}
          <div className="mx-auto w-48 h-48 p-2 bg-white rounded-2xl border-3 border-black shadow-brutal flex items-center justify-center">
            <img src={qrUrl} alt="Store QR Code" className="w-full h-full object-contain" />
          </div>

          <p className="text-xs font-semibold text-black/70 dark:text-white/70">
            Print this QR for flea market tables, pop-ups, and thank-you cards.
          </p>

          <a href={qrUrl} download={`${username}-qr.png`} target="_blank" rel="noopener noreferrer" className="block">
            <Button variant="emerald" size="md" isFullWidth>
              <Download className="h-4 w-4" />
              <span>Download High-Res QR</span>
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
