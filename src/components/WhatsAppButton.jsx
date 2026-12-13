"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function WhatsAppButton({ label = "Chat on WhatsApp" }) {
  const href = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}, I'd like to enquire about a shoot.`
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] text-charcoal-950 px-4 py-3 shadow-lg shadow-black/40 hover:scale-105 transition-transform"
    >
      <MessageCircle size={22} strokeWidth={2.2} />
      <span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
    </a>
  );
}
