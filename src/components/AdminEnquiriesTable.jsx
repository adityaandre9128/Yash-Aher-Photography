"use client";

import { useEffect, useState, useCallback } from "react";
import { Trash2, Mail, Phone } from "lucide-react";

const STATUSES = ["new", "contacted", "confirmed", "closed"];

const STATUS_STYLES = {
  new: "bg-gold-400/20 text-gold-300",
  contacted: "bg-blue-400/20 text-blue-300",
  confirmed: "bg-green-400/20 text-green-300",
  closed: "bg-white/10 text-white/50",
};

export default function AdminEnquiriesTable() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const load = useCallback(async (status) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/enquiries${status && status !== "all" ? `?status=${status}` : ""}`);
      const data = await res.json();
      setEnquiries(data.enquiries || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(filter);
  }, [filter, load]);

  const updateStatus = async (id, status) => {
    await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    load(filter);
  };

  const deleteEnquiry = async (id) => {
    if (!confirm("Delete this enquiry? This cannot be undone.")) return;
    await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    load(filter);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h2 className="font-display text-2xl">Booking Enquiries ({enquiries.length})</h2>
        <div className="flex gap-2 flex-wrap">
          {["all", ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-1.5 rounded-full text-xs uppercase tracking-widest2 border ${
                filter === s
                  ? "bg-gold-gradient text-charcoal-950 border-transparent"
                  : "border-white/20 text-white/60"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl bg-charcoal-800 animate-pulse" />
          ))}
        </div>
      ) : enquiries.length === 0 ? (
        <div className="text-center py-20 text-white/50">No enquiries in this view yet.</div>
      ) : (
        <div className="space-y-3">
          {enquiries.map((enq) => (
            <div key={enq._id} className="glass rounded-xl p-5 flex flex-col md:flex-row md:items-center gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <p className="font-medium">{enq.fullName}</p>
                  <span className={`text-[10px] uppercase tracking-widest2 px-2 py-0.5 rounded-full ${STATUS_STYLES[enq.status]}`}>
                    {enq.status}
                  </span>
                </div>
                <p className="text-white/50 text-xs mb-2">
                  {enq.shootType?.replace(/-/g, " ")} · {enq.location || "No location"} ·{" "}
                  {enq.eventDate ? new Date(enq.eventDate).toLocaleDateString() : "No date"}
                </p>
                <div className="flex items-center gap-4 text-xs text-white/60">
                  <a href={`mailto:${enq.email}`} className="flex items-center gap-1 hover:text-gold-300">
                    <Mail size={12} /> {enq.email}
                  </a>
                  <a href={`tel:${enq.phone}`} className="flex items-center gap-1 hover:text-gold-300">
                    <Phone size={12} /> {enq.phone}
                  </a>
                </div>
                {enq.message && <p className="text-white/50 text-xs mt-2 line-clamp-2">{enq.message}</p>}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={enq.status}
                  onChange={(e) => updateStatus(enq._id, e.target.value)}
                  className="rounded-lg bg-charcoal-800 border border-white/15 px-3 py-2 text-xs"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => deleteEnquiry(enq._id)}
                  className="h-9 w-9 rounded-full flex items-center justify-center glass text-red-400"
                  title="Delete"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
