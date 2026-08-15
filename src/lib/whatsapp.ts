import { WhatsAppOrderPayload } from "@/types";

/**
 * Sanitizes phone numbers by removing spaces, hyphens, plus signs, and non-numeric characters.
 * Ensures the international country code is correctly prefixed.
 */
export function sanitizeWhatsAppNumber(number: string, countryCode: string = "+91"): string {
  if (!number) return "";
  
  // Remove all non-numeric characters
  let cleanNumber = number.replace(/\D/g, "");
  const cleanCountryCode = countryCode.replace(/\D/g, "");

  // If number already starts with country code, keep it
  if (cleanNumber.startsWith(cleanCountryCode) && cleanNumber.length > cleanCountryCode.length + 6) {
    return cleanNumber;
  }

  // If number starts with a leading 0, strip it
  if (cleanNumber.startsWith("0")) {
    cleanNumber = cleanNumber.substring(1);
  }

  return `${cleanCountryCode}${cleanNumber}`;
}

/**
 * Builds a high-converting WhatsApp order deep-link with formatted text and emojis.
 */
export function generateWhatsAppOrderUrl(payload: WhatsAppOrderPayload): string {
  const {
    store_name,
    whatsapp_number,
    country_code,
    product_title,
    variant,
    price,
    currency_symbol,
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
      .replace(/{store_url}/g, store_url);
  } else {
    const variantLine = variant ? ` (Variant: *${variant}*)` : "";
    messageText = `Hi ${store_name}! 👋\n\nI would like to order *${product_title}*${variantLine} listed for *${currency_symbol}${price.toLocaleString()}*.\n\nIs this available for delivery? 🛍️\n\nView item: ${store_url}`;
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
  country_code: string,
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
