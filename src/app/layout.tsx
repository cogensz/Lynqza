import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "@/components/theme-provider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lynqza.com"),
  title: "Lynqza — 0% Commission WhatsApp Storefront & Micro-CRM for D2C Sellers",
  description:
    "Turn Instagram bio traffic into instant WhatsApp orders. Ultra-fast Neubrutalist storefronts with sizing variants, printable QR codes, and built-in micro-CRM lead tracking.",
  keywords: [
    "Lynqza",
    "WhatsApp link generator",
    "Instagram bio store",
    "D2C micro-CRM",
    "Thrift store catalog",
    "Neubrutalism ecommerce",
    "WhatsApp order links",
  ],
  openGraph: {
    title: "Lynqza — 0% Commission WhatsApp Storefront & Micro-CRM",
    description: "Turn Instagram bio traffic into instant WhatsApp orders with sizing variants & lead tracking.",
    url: "https://lynqza.com",
    siteName: "Lynqza",
    images: [
      {
        url: "/logo.png",
        width: 1024,
        height: 1024,
        alt: "Lynqza Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lynqza — 0% Commission WhatsApp Storefront & Micro-CRM",
    description: "Turn Instagram bio traffic into instant WhatsApp orders with sizing variants & lead tracking.",
    images: ["/logo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: [{ url: "/logo.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body suppressHydrationWarning className="min-h-screen flex flex-col bg-canvas dark:bg-[#121212] text-black dark:text-white font-sans antialiased selection:bg-neo-yellow selection:text-black">
        <ThemeProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
