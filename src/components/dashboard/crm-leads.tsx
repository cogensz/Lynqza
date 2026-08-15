"use client";

import React, { useState } from "react";
import { MessageSquare, Download, Filter, User, Clock, CheckCircle2, AlertCircle, Sparkles, Send, Trash2, Edit3 } from "lucide-react";
import { LeadEvent, LeadStatus, StoreProfile } from "@/types";
import { storeService } from "@/lib/store/store-service";
import { formatCurrency, formatTimeAgo, formatDate } from "@/lib/utils";
import { generateWhatsAppFollowUpUrl } from "@/lib/whatsapp";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Modal } from "../ui/modal";
import { Input, Textarea } from "../ui/input";

export interface CrmLeadsProps {
  leads: LeadEvent[];
  profile: StoreProfile;
  onLeadsChanged: () => void;
}

const STATUS_CONFIG: Record<LeadStatus, { label: string; badge: "yellow" | "green" | "coral" | "lilac" | "cyan" | "dark" }> = {
  new: { label: "New Inquiry", badge: "yellow" },
  contacted: { label: "Contacted", badge: "cyan" },
  paid: { label: "Payment Done", badge: "green" },
  shipped: { label: "Dispatched", badge: "lilac" },
  lost: { label: "Lost / Closed", badge: "coral" },
};

const STATUS_LIST: (LeadStatus | "all")[] = ["all", "new", "contacted", "paid", "shipped", "lost"];

export function CrmLeads({ leads, profile, onLeadsChanged }: CrmLeadsProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [editingLeadNotes, setEditingLeadNotes] = useState<LeadEvent | null>(null);
  const [notesText, setNotesText] = useState("");

  const filteredLeads = leads.filter((lead) => {
    const matchesStatus = selectedStatus === "all" || lead.status === selectedStatus;
    const matchesSearch =
      (lead.product_title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.customer_name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.variant_selected || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lead.notes || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = (leadId: string, newStatus: LeadStatus) => {
    storeService.updateLeadStatus(leadId, newStatus);
    onLeadsChanged();
  };

  const handleOpenNotes = (lead: LeadEvent) => {
    setEditingLeadNotes(lead);
    setNotesText(lead.notes || "");
  };

  const handleSaveNotes = () => {
    if (editingLeadNotes) {
      storeService.updateLeadStatus(editingLeadNotes.id, editingLeadNotes.status, notesText);
      setEditingLeadNotes(null);
      onLeadsChanged();
    }
  };

  const handleDeleteLead = (leadId: string) => {
    storeService.deleteLead(leadId);
    onLeadsChanged();
  };

  const handleExportCSV = () => {
    const headers = ["Timestamp", "Customer Name", "Phone", "Product", "Variant", "Price", "Status", "Notes"];
    const rows = filteredLeads.map((l) => [
      l.created_at,
      l.customer_name || "N/A",
      l.customer_phone || "N/A",
      `"${l.product_title || "Direct"}"`,
      l.variant_selected || "N/A",
      l.product_price,
      l.status,
      `"${(l.notes || "").replace(/"/g, '""')}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `lynqza_leads_${profile.username}_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header & CSV Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b-2 border-black/10 dark:border-white/10">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-black dark:text-white tracking-tight">
            Micro-CRM & WhatsApp Inquiries ({leads.length})
          </h2>
          <p className="text-xs font-semibold text-black/60 dark:text-white/60 mt-0.5">
            Every time a buyer clicks &quot;Order on WhatsApp&quot;, their intent and variant is logged here.
          </p>
        </div>
        <Button variant="white" size="sm" onClick={handleExportCSV} disabled={leads.length === 0}>
          <Download className="h-4 w-4" />
          <span>Export to CSV</span>
        </Button>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
        {/* Status Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 scrollbar-none">
          {STATUS_LIST.map((st) => {
            const isSelected = selectedStatus === st;
            const count = st === "all" ? leads.length : leads.filter((l) => l.status === st).length;

            return (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                suppressHydrationWarning
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-neo-yellow text-black border-black shadow-brutal-press font-black"
                    : "bg-white dark:bg-[#1E1E24] border-black dark:border-white/30 text-black/70 dark:text-white/80 hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                <span className="capitalize">{st === "all" ? "All Leads" : st}</span>
                <span className="text-[10px] font-mono px-1 rounded bg-black/10 dark:bg-white/10">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Search */}
        <div className="w-full sm:w-64">
          <Input
            placeholder="Search leads, items, notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Leads Table / Feed */}
      {filteredLeads.length > 0 ? (
        <div className="space-y-3">
          {filteredLeads.map((lead) => {
            const followUpUrl = generateWhatsAppFollowUpUrl(
              lead.customer_phone,
              profile.display_name,
              lead.product_title || "item",
              lead.variant_selected,
              lead.customer_name
            );

            return (
              <div
                key={lead.id}
                className="rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-4 shadow-brutal hover:shadow-brutal-lg transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                {/* Left: Product & Customer info */}
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  {lead.product_image ? (
                    <img
                      src={lead.product_image}
                      alt={lead.product_title}
                      className="h-12 w-12 rounded-xl border-2 border-black dark:border-white/30 object-cover shadow-brutal-press shrink-0"
                    />
                  ) : (
                    <div className="h-12 w-12 rounded-xl border-2 border-black bg-neo-yellow flex items-center justify-center font-black shrink-0 text-black">
                      WA
                    </div>
                  )}

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-black text-black dark:text-white truncate">
                        {lead.product_title || "Direct Inquiry"}
                      </span>
                      {lead.variant_selected && (
                        <span className="px-2 py-0.5 text-[10px] font-mono font-extrabold bg-canvas-subtle dark:bg-[#27272A] border border-black dark:border-white/30 text-black dark:text-white rounded">
                          {lead.variant_selected}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-black/70 dark:text-white/70">
                      <span className="font-mono font-black text-black dark:text-white">
                        {formatCurrency(lead.product_price, profile.currency_symbol)}
                      </span>
                      <span suppressHydrationWarning className="flex items-center gap-1 text-[11px] font-mono text-black/50 dark:text-white/50">
                        <Clock className="h-3 w-3" />
                        {formatTimeAgo(lead.created_at)}
                      </span>
                      {lead.customer_phone && (
                        <span className="font-mono text-[11px] bg-black/5 dark:bg-white/10 px-1.5 py-0.2 rounded">
                          {lead.customer_phone}
                        </span>
                      )}
                    </div>

                    {lead.notes && (
                      <p className="text-xs text-black/80 dark:text-white/80 font-medium italic bg-canvas-subtle dark:bg-[#27272A] p-2 rounded-lg border border-black/10 dark:border-white/10 mt-1">
                        &quot;{lead.notes}&quot;
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: Actions & Pipeline Status */}
                <div className="flex flex-wrap items-center gap-2 justify-end shrink-0 pt-2 md:pt-0 border-t-2 md:border-t-0 border-black/10 dark:border-white/10">
                  {/* Status Dropdown */}
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value as LeadStatus)}
                    className="px-2.5 py-1.5 text-xs font-bold font-mono rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white shadow-brutal-press focus:outline-none cursor-pointer"
                  >
                    <option value="new">🟡 New</option>
                    <option value="contacted">🔵 Contacted</option>
                    <option value="paid">🟢 Paid</option>
                    <option value="shipped">🟣 Shipped</option>
                    <option value="lost">🔴 Lost</option>
                  </select>

                  {/* 1-Click WhatsApp Follow-up Button */}
                  <a href={followUpUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="emerald" size="sm">
                      <Send className="h-3.5 w-3.5" />
                      <span>1-Click Follow Up</span>
                    </Button>
                  </a>

                  {/* Notes Button */}
                  <button
                    onClick={() => handleOpenNotes(lead)}
                    suppressHydrationWarning
                    className="p-2 rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white shadow-brutal-press hover:bg-neo-yellow dark:hover:bg-neo-yellow dark:hover:text-black transition-all"
                    title="Add or edit notes"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteLead(lead.id)}
                    suppressHydrationWarning
                    className="p-2 rounded-xl border-2 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] text-black dark:text-white shadow-brutal-press hover:bg-neo-coral hover:text-white transition-all"
                    title="Delete lead"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border-3 border-black dark:border-white/30 bg-white dark:bg-[#1E1E24] p-12 text-center shadow-brutal">
          <MessageSquare className="h-10 w-10 text-black/30 dark:text-white/30 mx-auto mb-2" />
          <h3 className="text-base font-black text-black dark:text-white">No leads found in this view</h3>
          <p className="text-xs font-semibold text-black/60 dark:text-white/60 mt-1">
            Tap &quot;Order on WhatsApp&quot; on your storefront to test logging new customer leads!
          </p>
        </div>
      )}

      {/* Edit Notes Modal */}
      <Modal
        isOpen={!!editingLeadNotes}
        onClose={() => setEditingLeadNotes(null)}
        title="Customer CRM Notes"
        subtitle={`Order: ${editingLeadNotes?.product_title}`}
      >
        <div className="space-y-4">
          <Textarea
            label="Internal Notes / Shipping tracking / Follow-up history"
            placeholder="e.g. Paid via Google Pay. Dispatched tracking AWB #12345."
            value={notesText}
            onChange={(e) => setNotesText(e.target.value)}
            rows={4}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" size="sm" onClick={() => setEditingLeadNotes(null)}>
              Cancel
            </Button>
            <Button variant="yellow" size="sm" onClick={handleSaveNotes}>
              Save Notes
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
