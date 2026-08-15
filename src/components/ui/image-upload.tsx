"use client";

import React, { useState, useRef } from "react";
import { Upload, X, Check, RefreshCw, Loader2 } from "lucide-react";
import { Button } from "./button";
import { createClient } from "@/lib/supabase/client";

export interface ImageUploadProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  helperText?: string;
  required?: boolean;
  presets?: { url: string; label: string }[];
  isAvatar?: boolean;
}

export function ImageUpload({
  label,
  value,
  onChange,
  helperText,
  required = false,
  presets,
  isAvatar = false,
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlDraft, setUrlDraft] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (PNG, JPG, WEBP, GIF)");
      return;
    }

    setIsUploading(true);

    try {
      const supabase = createClient();
      const bucketName = isAvatar ? "avatars" : "product-images";

      // If Supabase is connected, upload to Supabase Storage bucket
      if (supabase) {
        const fileExt = file.name.split(".").pop() || "png";
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { data, error } = await supabase.storage
          .from(bucketName)
          .upload(filePath, file, {
            cacheControl: "3600",
            upsert: false,
          });

        if (!error && data) {
          const { data: publicUrlData } = supabase.storage
            .from(bucketName)
            .getPublicUrl(data.path);

          if (publicUrlData?.publicUrl) {
            onChange(publicUrlData.publicUrl);
            setIsUploading(false);
            return;
          }
        }
      }

      // Fallback: Read as local data URL for client storage
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onChange(event.target.result as string);
        }
        setIsUploading(false);
      };
      reader.onerror = () => {
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.warn("Storage upload fallback to DataURL:", err);
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onChange(event.target.result as string);
        }
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleClear = () => {
    onChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold uppercase tracking-wider text-black dark:text-white">
          {label} {required && <span className="text-neo-coral">*</span>}
        </label>
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-[11px] font-mono font-bold text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white underline cursor-pointer"
        >
          {showUrlInput ? "Use File Upload" : "Paste Image URL"}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {showUrlInput ? (
        <div className="flex gap-2">
          <input
            type="url"
            value={urlDraft || value}
            onChange={(e) => {
              setUrlDraft(e.target.value);
              onChange(e.target.value);
            }}
            placeholder="https://images.unsplash.com/..."
            className="flex-1 rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white px-3 py-2 text-xs font-semibold shadow-brutal-sm focus:outline-none"
          />
          <Button
            type="button"
            variant="white"
            size="sm"
            onClick={() => setShowUrlInput(false)}
          >
            Done
          </Button>
        </div>
      ) : (
        <div>
          {isUploading ? (
            <div className="rounded-2xl border-3 border-black dark:border-white/30 bg-canvas-subtle dark:bg-[#27272A] p-6 shadow-brutal-sm flex flex-col items-center justify-center space-y-2">
              <Loader2 className="h-6 w-6 text-black dark:text-white animate-spin" />
              <p className="text-xs font-bold text-black dark:text-white">
                Uploading photo to secure storage...
              </p>
            </div>
          ) : value ? (
            /* Uploaded Preview State */
            <div className="relative rounded-2xl border-3 border-black dark:border-white/30 bg-canvas-subtle dark:bg-[#27272A] p-3 shadow-brutal-sm flex items-center gap-4">
              <div
                className={`relative overflow-hidden border-2 border-black dark:border-white/30 bg-white shadow-brutal-press shrink-0 ${
                  isAvatar ? "h-16 w-16 rounded-full" : "h-20 w-28 rounded-xl"
                }`}
              >
                <img
                  src={value}
                  alt="Upload preview"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-black dark:text-white">
                  <Check className="h-4 w-4 text-neo-emerald" />
                  <span>Image Uploaded Successfully</span>
                </div>
                <p className="text-[11px] font-mono text-black/60 dark:text-white/60 truncate">
                  Ready to display in your storefront & catalog
                </p>
                <div className="flex gap-2 pt-1">
                  <Button
                    type="button"
                    variant="yellow"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>Replace Image</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleClear}
                  >
                    <X className="h-3 w-3" />
                    <span>Remove</span>
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            /* Dropzone Empty State */
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all cursor-pointer ${
                isDragging
                  ? "border-black bg-neo-yellow/30 scale-[1.01] shadow-brutal-sm"
                  : "border-black/30 dark:border-white/30 bg-canvas-subtle/50 dark:bg-[#1E1E24]/50 hover:bg-black/5 dark:hover:bg-white/5 hover:border-black dark:hover:border-white/50"
              }`}
            >
              <div className="h-12 w-12 mx-auto rounded-xl border-2 border-black dark:border-white/30 bg-neo-yellow text-black flex items-center justify-center shadow-brutal-press mb-2">
                <Upload className="h-5 w-5" />
              </div>
              <p className="text-xs font-extrabold text-black dark:text-white">
                Click to upload photo or drag & drop here
              </p>
              <p className="text-[10px] font-mono text-black/60 dark:text-white/60 mt-0.5">
                PNG, JPG, WEBP, GIF (Direct Cloud Storage)
              </p>
            </div>
          )}
        </div>
      )}

      {/* Preset sample photos */}
      {presets && presets.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <div className="text-[11px] font-mono font-bold text-black/60 dark:text-white/60">
            Or pick from curated options:
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {presets.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onChange(img.url)}
                className={`relative aspect-square rounded-lg border-2 overflow-hidden transition-all cursor-pointer ${
                  value === img.url
                    ? "border-black ring-2 ring-neo-yellow scale-105 shadow-brutal-sm"
                    : "border-black/30 dark:border-white/30 hover:border-black dark:hover:border-white opacity-80 hover:opacity-100"
                }`}
                title={img.label}
              >
                <img src={img.url} alt={img.label} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}

      {helperText && (
        <p className="text-[11px] font-mono font-semibold text-black/60 dark:text-white/60">
          {helperText}
        </p>
      )}
    </div>
  );
}
