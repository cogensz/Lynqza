import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, symbol: string = "₹"): string {
  return `${symbol}${amount.toLocaleString("en-IN")}`;
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return dateString;
  }
}

export function formatTimeAgo(dateString: string): string {
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
    return date.toLocaleDateString("en-IN", { month: "short", day: "numeric" });
  } catch {
    return dateString;
  }
}

export function truncateText(str: string, maxLength: number): string {
  if (!str || str.length <= maxLength) return str;
  return str.slice(0, maxLength) + "...";
}

export function getAccentClasses(accent: string = "yellow") {
  switch (accent) {
    case "emerald":
    case "green":
      return {
        bg: "bg-neo-green",
        border: "border-black",
        text: "text-black",
        badge: "bg-neo-green text-black",
        glow: "hover:shadow-[6px_6px_0px_0px_#25D366]",
      };
    case "lilac":
    case "purple":
      return {
        bg: "bg-neo-lilac",
        border: "border-black",
        text: "text-black",
        badge: "bg-neo-lilac text-black",
        glow: "hover:shadow-[6px_6px_0px_0px_#C084FC]",
      };
    case "coral":
    case "red":
      return {
        bg: "bg-neo-coral",
        border: "border-black",
        text: "text-black",
        badge: "bg-neo-coral text-white",
        glow: "hover:shadow-[6px_6px_0px_0px_#FF6B6B]",
      };
    case "cyan":
    case "blue":
      return {
        bg: "bg-neo-cyan",
        border: "border-black",
        text: "text-black",
        badge: "bg-neo-cyan text-black",
        glow: "hover:shadow-[6px_6px_0px_0px_#00F0FF]",
      };
    case "pink":
      return {
        bg: "bg-neo-pink",
        border: "border-black",
        text: "text-black",
        badge: "bg-neo-pink text-black",
        glow: "hover:shadow-[6px_6px_0px_0px_#FF80BF]",
      };
    case "yellow":
    default:
      return {
        bg: "bg-neo-yellow",
        border: "border-black",
        text: "text-black",
        badge: "bg-neo-yellow text-black",
        glow: "hover:shadow-[6px_6px_0px_0px_#FFE600]",
      };
  }
}
