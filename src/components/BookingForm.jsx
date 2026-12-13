"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

// Shoot types come from the services list.
const SHOOT_TYPES = siteConfig.services.map((s) => ({
  value: s.id,
  label: s.title,
}));

const initialState = {
  fullName: "",
  shootType: "",
  eventDate: "",
  location: "",
  message: "",
};

export default function BookingForm() {
  const searchParams = useSearchParams();
  const requested = searchParams.get("service") || "";
  const preselected = SHOOT_TYPES.some((s) => s.value === requested) ? requested : "";

  const [form, setForm] = useState({ ...initialState, shootType: preselected });
  const [errors, setErrors] = useState({});

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = "Please enter your name.";
    if (!form.shootType) next.shootType = "Please select an option.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // Builds the WhatsApp message and opens a chat with the studio number.
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const typeLabel = SHOOT_TYPES.find((s) => s.value === form.shootType)?.label || form.shootType;
    const lines = [
      `Hi ${siteConfig.name}, I'd like to book a shoot.`,
      "",
      `Name: ${form.fullName.trim()}`,
      `Shoot type: ${typeLabel}`,
    ];
    if (form.eventDate) lines.push(`Date: ${form.eventDate}`);
    if (form.location.trim()) lines.push(`Location: ${form.location.trim()}`);
    if (form.message.trim()) lines.push("", form.message.trim());

    const href = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="glass rounded-2xl p-6 md:p-10 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Your Name" error={errors.fullName}>
          <input
            type="text"
            value={form.fullName}
            onChange={update("fullName")}
            className={inputClass(errors.fullName)}
            placeholder="Your full name"
          />
        </Field>

        <Field label="Shoot Type" error={errors.shootType}>
          <select value={form.shootType} onChange={update("shootType")} className={inputClass(errors.shootType)}>
            <option value="">Select an option</option>
            {SHOOT_TYPES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Date">
          <input
            type="date"
            value={form.eventDate}
            onChange={update("eventDate")}
            className={inputClass()}
          />
        </Field>

        <Field label="Location">
          <input
            type="text"
            value={form.location}
            onChange={update("location")}
            className={inputClass()}
            placeholder="City, venue, or region"
          />
        </Field>
      </div>

      <Field label="Message (optional)">
        <textarea
          value={form.message}
          onChange={update("message")}
          rows={4}
          className={inputClass()}
          placeholder="Share any details — venue, style inspiration, the car model, etc."
        />
      </Field>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-sm tracking-widest2 uppercase font-medium text-charcoal-950 hover:shadow-lg transition-shadow"
      >
        <MessageCircle size={18} /> Send on WhatsApp
      </button>

      <p className="text-center text-xs text-white/40">
        This opens WhatsApp with your details filled in — just press send.
      </p>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="block text-xs tracking-widest2 uppercase text-white/60 mb-2">{label}</span>
      {children}
      {error && <span className="block mt-1.5 text-xs text-red-400">{error}</span>}
    </label>
  );
}

function inputClass(error) {
  return `w-full rounded-lg bg-charcoal-800 border ${
    error ? "border-red-400/70" : "border-white/15"
  } px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold-400/70 transition-colors`;
}
