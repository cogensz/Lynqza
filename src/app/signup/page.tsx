"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, AlertCircle, CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";
import { authService } from "@/lib/auth/auth-service";

export default function SignupPage() {
  const router = useRouter();
  const [storeName, setStoreName] = useState("");
  const [username, setUsername] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDemoLoading, setIsDemoLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    const res = await authService.signUp({
      email,
      password,
      storeName,
      username,
      whatsapp,
    });

    setIsLoading(false);

    if (res.error) {
      setErrorMsg(res.error);
    } else if (res.sessionPending) {
      setSuccessNotice("Account created! Please check your email inbox to confirm your registration.");
    } else {
      router.push("/dashboard");
    }
  };

  const handleDemoLogin = async () => {
    setIsDemoLoading(true);
    setErrorMsg(null);
    try {
      await authService.loginDemoAccount();
      router.push("/dashboard");
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to load demo store");
      setIsDemoLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-grid-dots">
      <div className="w-full max-w-md space-y-6">
        <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-8 shadow-brutal-xl space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <Logo size="lg" showText={false} />
            </div>
            <h1 className="text-2xl font-black text-black dark:text-white tracking-tight">
              Create Your Free Lynqza Store
            </h1>
            <p className="text-xs font-semibold text-black/60 dark:text-white/60">
              Setup your WhatsApp bio storefront in 30 seconds
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl border-2 border-neo-coral bg-neo-coral/10 text-xs font-bold text-neo-coral flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successNotice && (
            <div className="p-3 rounded-xl border-2 border-neo-green bg-neo-green/10 text-xs font-bold text-black dark:text-white flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-neo-emerald shrink-0" />
              <span>{successNotice}</span>
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-4">
            <Input
              label="Store / Brand Name *"
              placeholder="e.g. Retro Kicks India"
              value={storeName}
              onChange={(e) => {
                setStoreName(e.target.value);
                if (!username) {
                  setUsername(authService.sanitizeSlug(e.target.value));
                }
              }}
              required
            />

            <Input
              label="Custom Username Slug *"
              placeholder="e.g. retrokicks"
              value={username}
              onChange={(e) => setUsername(authService.sanitizeSlug(e.target.value))}
              helperText="Your URL: lynqza.com/your-brand or lynqza.com/store/your-brand"
              required
            />

            <Input
              label="WhatsApp Phone Number *"
              placeholder="e.g. 9876543210"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              helperText="Customers will reach this number to confirm orders"
              required
            />

            <Input
              label="Email Address *"
              type="email"
              placeholder="seller@brand.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              label="Password *"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="emerald"
              size="lg"
              isFullWidth
              disabled={isLoading || isDemoLoading}
              className="mt-2"
            >
              <span>{isLoading ? "Launching Store..." : "Create Free Store"}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          {/* Quick Demo Access */}
          <div className="space-y-2 pt-2 border-t-2 border-black/10 dark:border-white/10">
            <div className="text-center text-[11px] font-mono font-bold text-black/50 dark:text-white/50">
              OR TEST INSTANTLY
            </div>
            <Button
              type="button"
              variant="yellow"
              size="md"
              isFullWidth
              onClick={handleDemoLogin}
              disabled={isLoading || isDemoLoading}
            >
              <Zap className="h-4 w-4 text-black fill-black" />
              <span>{isDemoLoading ? "Loading Demo Store..." : "Try Demo Store (1-Click)"}</span>
            </Button>
          </div>

          <div className="text-center text-xs font-semibold text-black/60 dark:text-white/60">
            Already have a store?{" "}
            <Link href="/login" className="text-black dark:text-white font-black underline hover:text-neo-emerald">
              Sign in ↗
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
