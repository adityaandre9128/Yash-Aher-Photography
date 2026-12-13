"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LogOut, Image as ImageIcon, Inbox, Loader2 } from "lucide-react";
import AdminPortfolioManager from "@/components/AdminPortfolioManager";
import AdminEnquiriesTable from "@/components/AdminEnquiriesTable";
import { siteConfig } from "@/lib/siteConfig";

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [tab, setTab] = useState("portfolio");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/admin/login");
    }
  }, [status, router]);

  if (status === "loading" || status === "unauthenticated") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-charcoal-950">
        <Loader2 className="animate-spin text-gold-400" size={32} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-charcoal-950">
      <header className="border-b border-white/10">
        <div className="container-px flex items-center justify-between h-20">
          <div>
            <p className="font-display text-xl">{siteConfig.name}</p>
            <p className="text-xs text-white/50">Admin Dashboard · {session?.user?.email}</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest2 text-white/70 hover:text-gold-300"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </header>

      <div className="container-px py-10">
        <div className="flex gap-2 mb-10">
          <button
            onClick={() => setTab("portfolio")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-widest2 border ${
              tab === "portfolio"
                ? "bg-gold-gradient text-charcoal-950 border-transparent"
                : "border-white/20 text-white/60"
            }`}
          >
            <ImageIcon size={14} /> Portfolio
          </button>
          <button
            onClick={() => setTab("enquiries")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-widest2 border ${
              tab === "enquiries"
                ? "bg-gold-gradient text-charcoal-950 border-transparent"
                : "border-white/20 text-white/60"
            }`}
          >
            <Inbox size={14} /> Enquiries
          </button>
        </div>

        {tab === "portfolio" ? <AdminPortfolioManager /> : <AdminEnquiriesTable />}
      </div>
    </div>
  );
}
