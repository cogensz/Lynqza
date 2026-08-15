# Lynqza ⚡
### Clean WhatsApp Link Generator & Micro-CRM for Instagram D2C Sellers, Thrifters & Independent Creators

Lynqza is a high-converting full-stack web application designed with a bold **Neubrutalism** aesthetic. It enables sellers to convert Instagram bio traffic into instant WhatsApp orders with variant selectors, and manage all leads in an integrated Micro-CRM.

---

## 🎨 Design System: Neubrutalism
- **Borders:** Bold `border-2` and `border-[3px] border-black`.
- **Shadows:** Hard offset shadows (`shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]` and `shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]`).
- **Tactile Active States:** Clicked buttons shift with `active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_0px_#000]`.
- **Palette:**
  - Background Canvas: `#FAF7EE` & `#F4EFEA`
  - High-Voltage Yellow: `#FFE600`
  - WhatsApp Emerald: `#25D366`
  - Soft Lilac: `#E9D5FF`
  - Sharp Coral: `#FF6B6B`
  - Cyber Cyan: `#00F0FF`
- **Typography:** Space Grotesk & JetBrains Mono.

---

## 🚀 Key Features

### 1. Public Storefront (`/[username]`)
- **Header:** Store Avatar with hard border, Verified Badge, Bio text, Instagram link, and direct "Chat on WhatsApp" fallback button.
- **Product Grid:** Responsive 2-column mobile / 4-column desktop grid.
- **Product Card:** Product image, tag badge (`🔥 HOT DROP`, `⚡ ONLY 1 LEFT`), pricing, and interactive variant selector pills (`XS`, `S`, `M`, `L`, `Free Size`).
- **Instant WhatsApp Order Action:**
  - Fires background lead logging to `lead_events`.
  - Instantly constructs deep-link:
    `https://wa.me/{whatsapp_number}?text={encoded_message}`
    *Template:* `"Hi {store_name}! I would like to order *{product_title}* (Variant: {variant}) listed for ₹{price}. Is this available?"`
  - Confetti celebration + next-step modal.

### 2. Seller Dashboard (`/dashboard`)
- **Bento Metrics Cards:** Total Views, WhatsApp Clicks, Estimated Revenue Pipeline, Conversion Rate, and Top Performing Product.
- **Inventory & Product Manager:** Add / Edit / Delete modal with image picker presets, variant tags builder, stock toggle, and custom WhatsApp pitch override.
- **Micro-CRM & Inquiries Log:** Inquiries feed with product image, timestamp, selected variant, potential value, status selector (`New`, `Contacted`, `Paid`, `Shipped`, `Lost`), customer notes, and a **1-Click WhatsApp Follow-Up** button.
- **Store Settings:** WhatsApp number validation with international country code picker, custom username slug, currency selector, theme accent picker, and high-res QR code generator for pop-up stalls.
- **Live Phone Simulator:** Interactive mobile mockup right inside the dashboard to preview real-time storefront changes.

### 3. Database & Security
- Complete PostgreSQL schema in `supabase/schema.sql` with Row Level Security (RLS) policies:
  - `profiles`: Public read; authenticated owner update.
  - `products`: Public read; owner CRUD.
  - `lead_events`: Public anonymous insert (for buyer clicks); owner-only select and update.

---

## 🛠 Local Setup & Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📦 Demo Stores Included Out-of-the-Box
- `http://localhost:3000/vintagevault` (Curated 90s Streetwear & Jackets)
- `http://localhost:3000/sneakervault` (Authentic Verified Sneaker Drops)
- `http://localhost:3000/claycrafts` (Handmade Polymer Clay Jewelry)
