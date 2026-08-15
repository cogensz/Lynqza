"use client";

import React, { useState } from "react";
import { Plus, Edit2, Trash2, Eye, EyeOff, Sparkles, Image as ImageIcon, Check, X, Tag } from "lucide-react";
import { Product, StoreProfile } from "@/types";
import { storeService } from "@/lib/store/store-service";
import { formatCurrency } from "@/lib/utils";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input, Textarea } from "../ui/input";
import { Modal } from "../ui/modal";
import { ImageUpload } from "../ui/image-upload";

export interface ProductManagerProps {
  products: Product[];
  profile: StoreProfile;
  onProductsChanged: () => void;
}

export function ProductManager({ products, profile, onProductsChanged }: ProductManagerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [comparePrice, setComparePrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("");
  const [tag, setTag] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [variants, setVariants] = useState<string[]>([]);
  const [variantInput, setVariantInput] = useState("");
  const [customWaMessage, setCustomWaMessage] = useState("");

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPrice("");
    setComparePrice("");
    setImageUrl("");
    setCategory("");
    setTag("");
    setIsAvailable(true);
    setVariants([]);
    setVariantInput("");
    setCustomWaMessage("");
    setEditingProduct(null);
  };

  const handleOpenAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setTitle(p.title);
    setDescription(p.description || "");
    setPrice(p.price.toString());
    setComparePrice(p.compare_at_price ? p.compare_at_price.toString() : "");
    setImageUrl(p.image_url);
    setCategory(p.category || "General");
    setTag(p.tag || "");
    setIsAvailable(p.is_available);
    setVariants(p.variants || []);
    setCustomWaMessage(p.custom_wa_message || "");
    setIsModalOpen(true);
  };

  const handleAddVariant = () => {
    if (variantInput.trim() && !variants.includes(variantInput.trim())) {
      setVariants([...variants, variantInput.trim()]);
      setVariantInput("");
    }
  };

  const handleRemoveVariant = (variantToRemove: string) => {
    setVariants(variants.filter((v) => v !== variantToRemove));
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !imageUrl) return;

    const parsedPrice = parseFloat(price);
    const parsedComparePrice = comparePrice ? parseFloat(comparePrice) : undefined;

    if (editingProduct) {
      storeService.updateProduct(editingProduct.id, {
        title,
        description,
        price: parsedPrice,
        compare_at_price: parsedComparePrice,
        image_url: imageUrl,
        category,
        tag,
        is_available: isAvailable,
        variants,
        custom_wa_message: customWaMessage,
      });
    } else {
      storeService.createProduct({
        user_id: profile.id,
        title,
        description,
        price: parsedPrice,
        compare_at_price: parsedComparePrice,
        image_url: imageUrl,
        category,
        tag,
        is_available: isAvailable,
        variants,
        custom_wa_message: customWaMessage,
        display_order: products.length + 1,
      });
    }

    setIsModalOpen(false);
    resetForm();
    onProductsChanged();
  };

  const handleToggleStock = (id: string) => {
    storeService.toggleProductAvailability(id);
    onProductsChanged();
  };

  const handleDelete = (id: string) => {
    storeService.deleteProduct(id);
    setDeleteConfirmId(null);
    onProductsChanged();
  };

  return (
    <div className="space-y-6">
      {/* Header with CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-black/10 dark:border-white/10">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-black dark:text-white tracking-tight">
            Inventory & Products ({products.length})
          </h2>
          <p className="text-xs font-semibold text-black/60 dark:text-white/60 mt-0.5">
            Manage your catalog, stock statuses, variants, and custom WhatsApp messages.
          </p>
        </div>
        <Button variant="yellow" size="md" onClick={handleOpenAddModal}>
          <Plus className="h-4 w-4" />
          <span>Add New Product</span>
        </Button>
      </div>

      {/* Product Table / Cards */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
          <div
            key={product.id}
            className={`rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-4 transition-all flex flex-col justify-between ${
              product.is_available ? "shadow-brutal" : "bg-neutral-50 dark:bg-neutral-900 opacity-80 shadow-brutal-sm"
            }`}
          >
            <div>
              {/* Image & Quick Action Header */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border-2 border-black dark:border-white/30 bg-canvas-subtle dark:bg-[#27272A] mb-3">
                <img
                  src={product.image_url}
                  alt={product.title}
                  className={`h-full w-full object-cover ${!product.is_available ? "grayscale" : ""}`}
                />
                <div className="absolute top-2 left-2">
                  <Badge variant={product.is_available ? "green" : "dark"} size="sm">
                    {product.is_available ? "IN STOCK" : "SOLD OUT"}
                  </Badge>
                </div>
                {product.tag && (
                  <div className="absolute bottom-2 left-2">
                    <Badge variant="yellow" size="sm">
                      {product.tag}
                    </Badge>
                  </div>
                )}
              </div>

              {/* Title & Category */}
              <div className="flex items-start justify-between gap-2 mb-1">
                <h4 className="text-sm font-black text-black dark:text-white line-clamp-1">{product.title}</h4>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-black/5 dark:bg-white/10 text-black dark:text-white rounded border border-black/10 dark:border-white/10 shrink-0">
                  {product.category}
                </span>
              </div>

              {/* Price & Variants */}
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-base font-black text-black dark:text-white">
                  {formatCurrency(product.price, profile.currency_symbol)}
                </span>
                {product.compare_at_price && (
                  <span className="text-xs font-bold text-black/40 dark:text-white/40 line-through">
                    {formatCurrency(product.compare_at_price, profile.currency_symbol)}
                  </span>
                )}
              </div>

              {/* Variants tags */}
              {product.variants && product.variants.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {product.variants.map((v) => (
                    <span
                      key={v}
                      className="px-2 py-0.5 text-[10px] font-mono font-bold bg-canvas-subtle dark:bg-[#27272A] border border-black dark:border-white/30 text-black dark:text-white rounded"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Actions Footer */}
            <div className="pt-3 border-t-2 border-black/10 dark:border-white/10 flex items-center justify-between gap-2">
              <button
                onClick={() => handleToggleStock(product.id)}
                suppressHydrationWarning
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg border-2 border-black dark:border-white/30 transition-all ${
                  product.is_available
                    ? "bg-white dark:bg-[#27272A] text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10"
                    : "bg-neo-green text-black shadow-brutal-press font-black"
                }`}
              >
                {product.is_available ? (
                  <>
                    <EyeOff className="h-3 w-3" />
                    <span>Mark Sold Out</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3 w-3" />
                    <span>Mark In Stock</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => handleOpenEditModal(product)}
                  suppressHydrationWarning
                  className="p-1.5 rounded-lg border-2 border-black dark:border-white/30 bg-white dark:bg-[#27272A] text-black dark:text-white shadow-brutal-press hover:bg-neo-yellow dark:hover:bg-neo-yellow dark:hover:text-black transition-all"
                  title="Edit product"
                >
                  <Edit2 className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(product.id)}
                  suppressHydrationWarning
                  className="p-1.5 rounded-lg border-2 border-black dark:border-white/30 bg-white dark:bg-[#27272A] text-black dark:text-white shadow-brutal-press hover:bg-neo-coral hover:text-white transition-all"
                  title="Delete product"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <div className="rounded-3xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-12 text-center shadow-brutal space-y-4">
          <div className="h-16 w-16 mx-auto rounded-2xl border-2 border-black bg-neo-yellow shadow-brutal-sm flex items-center justify-center">
            <Sparkles className="h-8 w-8 text-black fill-black" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-black text-black dark:text-white">No products in your catalog yet</h3>
            <p className="text-xs font-semibold text-black/60 dark:text-white/60 max-w-sm mx-auto">
              Add your first fashion item, drop, or thrift product to start generating instant WhatsApp order links!
            </p>
          </div>
          <Button variant="yellow" size="md" onClick={handleOpenAddModal}>
            <Plus className="h-4 w-4" />
            <span>Add Your First Product</span>
          </Button>
        </div>
      )}

      {/* Add / Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? "Edit Product" : "Add New Product"}
        subtitle="Configure your product details, sizing variants, and pricing"
        maxWidth="lg"
      >
        <form onSubmit={handleSaveProduct} className="space-y-4">
          <Input
            label="Product Title *"
            placeholder="e.g. 1994 Nirvana In Utero Tour Tee"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label={`Selling Price (${profile.currency_symbol}) *`}
              type="number"
              placeholder="e.g. 3499"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
            <Input
              label={`Original / Strikethrough Price (${profile.currency_symbol})`}
              type="number"
              placeholder="e.g. 4500 (optional)"
              value={comparePrice}
              onChange={(e) => setComparePrice(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Category"
              placeholder="e.g. Vintage Tees, Outerwear, Sneakers"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
            <Input
              label="Badge Tag (Optional)"
              placeholder="e.g. 🔥 HOT DROP, ⚡ ONLY 1 LEFT"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
            />
          </div>

          <Textarea
            label="Description (Optional)"
            placeholder="Describe condition, fabric, fit, measurements..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
          />

          {/* Sizing / Variant Tags */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-black dark:text-white">
              Variants / Sizes
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                suppressHydrationWarning
                placeholder="Type variant (e.g. UK 8, Size M, Olive Green) and hit Add"
                value={variantInput}
                onChange={(e) => setVariantInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddVariant();
                  }
                }}
                className="flex-1 rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white px-3 py-2 text-xs font-semibold shadow-brutal-sm"
              />
              <Button type="button" variant="yellow" size="sm" onClick={handleAddVariant}>
                Add Variant
              </Button>
            </div>

            {/* Variant Pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {variants.map((v) => (
                <span
                  key={v}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-mono font-extrabold bg-neo-yellow text-black border-2 border-black rounded-lg shadow-brutal-press"
                >
                  <span>{v}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveVariant(v)}
                    className="hover:text-neo-coral cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Product Image Selection & Upload */}
          <ImageUpload
            label="Product Photo *"
            value={imageUrl}
            onChange={setImageUrl}
            helperText="Upload your product photo or drop an image file."
            required
          />

          {/* Modal Action Buttons */}
          <div className="pt-4 border-t-2 border-black/10 dark:border-white/10 flex justify-end gap-2">
            <Button type="button" variant="outline" size="md" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="yellow" size="md">
              {editingProduct ? "Save Changes" : "Create Product"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="Delete Product?"
        subtitle="This action cannot be undone."
      >
        <div className="space-y-4">
          <p className="text-xs font-semibold text-black/70 dark:text-white/70">
            Are you sure you want to remove this item from your bio storefront?
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setDeleteConfirmId(null)}>
              Cancel
            </Button>
            <Button variant="coral" size="sm" onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}>
              Yes, Delete Product
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
