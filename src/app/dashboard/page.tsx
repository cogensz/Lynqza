import { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/dashboard-view";

export const metadata: Metadata = {
  title: "Seller Dashboard & Micro-CRM | Lynqza",
  description: "Manage your products, track WhatsApp leads, and follow up with buyers in real-time.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
