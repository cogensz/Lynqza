import { WhatsAppOrderPayload } from "@/types";
import { storeService } from "./store/store-service";
import { createClient } from "./supabase/client";

/**
 * Sanitizes phone numbers by removing spaces, hyphens, plus signs, and non-numeric characters.
 * If the number is 10 digits, automatically prefixes with country code (defaults to '91').
 */
export function sanitizeWhatsAppNumber(number: string, countryCode: string = "+91"): string {
  if (!number) return "";

  // Remove all non-numeric characters
  let cleanNumber = number.replace(/\D/g, "");
  const cleanCountryCode = countryCode.replace(/\D/g, "") || "91";

  // If 10 digits, prefix with country code
  if (cleanNumber.length === 10) {
    return `${cleanCountryCode}${cleanNumber}`;
  }

  // If already starts with country code
  if (cleanNumber.startsWith(cleanCountryCode) && cleanNumber.length >= 10) {
    return cleanNumber;
  }

  // If starts with leading 0, strip it and prefix country code
  if (cleanNumber.startsWith("0")) {
    cleanNumber = cleanNumber.substring(1);
    if (cleanNumber.length === 10) {
      return `${cleanCountryCode}${cleanNumber}`;
    }
  }

  return cleanNumber ? `${cleanCountryCode}${cleanNumber}` : "";
}

/**
 * Builds a high-converting WhatsApp order deep-link with formatted text and emojis.
 */
export function generateWhatsAppOrderUrl(payload: WhatsAppOrderPayload): string {
  const {
    store_name,
    whatsapp_number,
    country_code = "+91",
    product_title,
    variant,
    price,
    currency_symbol = "₹",
    store_url,
    custom_message_template,
  } = payload;

  const sanitizedPhone = sanitizeWhatsAppNumber(whatsapp_number, country_code);

  let messageText = "";

  if (custom_message_template && custom_message_template.trim() !== "") {
    messageText = custom_message_template
      .replace(/{store_name}/g, store_name)
      .replace(/{product_title}/g, product_title)
      .replace(/{variant}/g, variant || "Standard")
      .replace(/{price}/g, price.toString())
      .replace(/{currency}/g, currency_symbol)
      .replace(/{store_url}/g, store_url || "");
  } else {
    const variantLine = variant ? ` (Variant: *${variant}*)` : "";
    const cleanPrice = typeof price === "number" ? price : Number(price) || 0;
    messageText = `Hi ${store_name}! 👋\n\nI would like to order *${product_title}*${variantLine} listed for *${currency_symbol}${cleanPrice}*.\n\nIs this available for delivery? 🛍️\n\nView item: ${store_url || ""}`;
  }

  const encodedMessage = encodeURIComponent(messageText);
  return `https://wa.me/${sanitizedPhone}?text=${encodedMessage}`;
}

/**
 * Builds a direct general store inquiry link.
 */
export function generateWhatsAppDirectChatUrl(
  store_name: string,
  whatsapp_number: string,
  country_code: string = "+91",
  store_url?: string
): string {
  const sanitizedPhone = sanitizeWhatsAppNumber(whatsapp_number, country_code);
  const message = `Hi ${store_name}! 👋 I came across your store on Lynqza and wanted to know more about your collection. ${store_url ? `(${store_url})` : ""}`;
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a 1-click Micro-CRM follow-up message for store owners to send to inquiring buyers.
 */
export function generateWhatsAppFollowUpUrl(
  customer_phone: string | undefined,
  store_name: string,
  product_title: string,
  variant?: string,
  customer_name?: string
): string {
  const targetPhone = customer_phone ? sanitizeWhatsAppNumber(customer_phone) : "";
  const nameGreeting = customer_name ? ` ${customer_name}` : "";
  const variantText = variant ? ` (Variant: ${variant})` : "";

  const followUpMessage = `Hey${nameGreeting}! 👋 Following up on your inquiry for *${product_title}*${variantText} from ${store_name}.\n\nWe have it reserved for you! Would you like us to share the payment details and pack your order today? 📦✨`;

  if (targetPhone) {
    return `https://wa.me/${targetPhone}?text=${encodeURIComponent(followUpMessage)}`;
  }
  return `https://wa.me/?text=${encodeURIComponent(followUpMessage)}`;
}

/**
 * Returns a QR code image URL for in-person scanning at pop-ups.
 */
export function getStoreQrCodeUrl(storeUrl: string, size: number = 300): string {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(storeUrl)}&color=0-0-0&bgcolor=FAF7EE&margin=10`;
}

export interface LogLeadParams {
  storeId: string;
  productId?: string;
  productTitle?: string;
  productPrice?: number;
  variant?: string;
  productImage?: string;
  customerName?: string;
  customerPhone?: string;
  referrer?: string;
  whatsappUrl: string;
}

/**
 * Asynchronously logs customer lead click events and redirects/opens the WhatsApp chat.
 */
export async function logLeadAndRedirect(params: LogLeadParams): Promise<void> {
  const {
    storeId,
    productId,
    productTitle,
    productPrice,
    variant,
    productImage,
    customerName,
    customerPhone,
    referrer,
    whatsappUrl,
  } = params;

  try {
    // 1. Log lead event locally in StoreService
    storeService.logLeadEvent({
      store_id: storeId,
      product_id: productId,
      product_title: productTitle,
      product_price: productPrice ?? 0,
      variant_selected: variant,
      product_image: productImage,
      customer_name: customerName,
      customer_phone: customerPhone,
      referrer: referrer || (typeof window !== "undefined" ? window.location.href : "storefront"),
    });

    // 2. Log in Supabase if configured
    const supabase = createClient();
    if (supabase) {
      await supabase.from("leads").insert({
        store_id: storeId,
        product_id: productId,
        product_title: productTitle,
        product_price: productPrice ?? 0,
        variant_selected: variant,
        product_image: productImage,
        customer_name: customerName,
        customer_phone: customerPhone,
        referrer: referrer || (typeof window !== "undefined" ? window.location.href : "storefront"),
        status: "new",
      });
    }
  } catch (err) {
    console.error("Lead logging notice:", err);
  } finally {
    if (typeof window !== "undefined" && whatsappUrl) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }
  }
}
