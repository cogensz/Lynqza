import React from "react";
import Link from "next/link";
import { Store, ArrowRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function StoreNotFound() {
  return (
    <main className="min-h-[80vh] bg-canvas dark:bg-[#121212] text-black dark:text-white flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-8 shadow-brutal-xl text-center space-y-6">
        <div className="h-16 w-16 mx-auto rounded-2xl border-2 border-black bg-neo-yellow shadow-brutal-sm flex items-center justify-center">
          <Store className="h-8 w-8 text-black" />
        </div>

        <div className="space-y-2">
          <Badge variant="coral" size="sm">
            404 • STORE NOT FOUND
          </Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-black dark:text-white">
            Storefront Unavailable
          </h1>
          <p className="text-xs font-semibold text-black/60 dark:text-white/60 leading-relaxed">
            This store handle hasn&#39;t been registered yet, or the merchant might have changed their username.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <Link href="/signup" className="block">
            <Button variant="yellow" size="lg" isFullWidth>
              <span>Claim This Store Name</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/" className="block">
            <Button variant="outline" size="md" isFullWidth>
              <Home className="h-4 w-4 mr-2" />
              <span>Back to Homepage</span>
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
