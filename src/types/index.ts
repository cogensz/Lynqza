export type ThemeAccent = 'yellow' | 'emerald' | 'lilac' | 'coral' | 'cyan' | 'pink';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP' | 'IDR' | 'AED';

export interface StoreProfile {
  id: string;
  username: string;
  display_name: string;
  bio: string;
  whatsapp_number: string;
  country_code: string;
  avatar_url: string;
  logo_url?: string;
  instagram_handle?: string;
  currency: CurrencyCode;
  currency_symbol: string;
  theme_accent: ThemeAccent;
  is_verified?: boolean;
  total_views?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Product {
  id: string;
  user_id: string;
  title: string;
  description: string;
  price: number;
  compare_at_price?: number;
  image_url: string;
  variants: string[]; // e.g. ["S", "M", "L", "XL"] or ["Free Size"]
  is_available: boolean;
  category: string;
  tag?: string; // "⚡ ONLY 1 LEFT", "🔥 HOT DROP", "BESTSELLER"
  custom_wa_message?: string;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export type LeadStatus = 'new' | 'contacted' | 'paid' | 'shipped' | 'lost';

export interface LeadEvent {
  id: string;
  store_id: string;
  product_id?: string;
  product_title?: string;
  product_image?: string;
  variant_selected?: string;
  product_price: number;
  customer_name?: string;
  customer_phone?: string;
  status: LeadStatus;
  notes?: string;
  referrer?: string;
  created_at: string;
}

export interface DashboardMetrics {
  total_views: number;
  total_leads: number;
  total_pipeline_value: number;
  conversion_rate: number;
  top_product?: {
    title: string;
    leads_count: number;
    revenue: number;
    image_url: string;
  };
  leads_by_status: {
    new: number;
    contacted: number;
    paid: number;
    shipped: number;
    lost: number;
  };
}

export interface WhatsAppOrderPayload {
  store_name: string;
  whatsapp_number: string;
  country_code: string;
  product_title: string;
  variant?: string;
  price: number;
  currency_symbol: string;
  store_url: string;
  custom_message_template?: string;
}
