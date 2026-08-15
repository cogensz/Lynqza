"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, AlertCircle, CheckCircle2, ShieldCheck, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/ui/logo";
import { authService } from "@/lib/auth/auth-service";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    const res = await authService.signIn({ email, password });
    setIsLoading(false);

    if (res.error) {
      setErrorMsg(res.error);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-grid-dots">
      <div className="w-full max-w-md space-y-6">
        {/* Auth Card */}
        <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-8 shadow-brutal-xl space-y-6">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <Logo size="lg" showText={false} />
            </div>
            <div className="flex items-center justify-center gap-2">
              <h1 className="text-2xl font-black text-black dark:text-white tracking-tight">
                Welcome Back to Lynqza
              </h1>
            </div>
            <p className="text-xs font-semibold text-black/60 dark:text-white/60">
              Sign in to manage your WhatsApp storefront, catalog, & inquiries
            </p>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl border-2 border-neo-coral bg-neo-coral/10 text-xs font-bold text-neo-coral flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="seller@yourbrand.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              variant="dark"
              size="lg"
              isFullWidth
              disabled={isLoading}
              className="mt-2"
            >
              <span>{isLoading ? "Signing in..." : "Sign In to Store"}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <div className="pt-2 border-t-2 border-black/10 dark:border-white/10 text-center text-xs font-semibold text-black/60 dark:text-white/60">
            Don&apos;t have a store yet?{" "}
            <Link href="/signup" className="text-black dark:text-white font-black underline hover:text-neo-emerald">
              Create your free bio store ↗
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
