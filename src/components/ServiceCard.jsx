"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play, Baby, Cake, Home, Camera, Heart, Car } from "lucide-react";
import ReelsModal from "@/components/ReelsModal";

// Icon shown when a service has no image yet.
const ICONS = {
  wedding: Heart,
  "pre-wedding": Heart,
  "car-delivery": Car,
  "vastu-shanti": Home,
  "model-shoot": Camera,
  birthday: Cake,
  "baby-shower": Baby,
};

export default function ServiceCard({ service }) {
  const [showReels, setShowReels] = useState(false);
  const Icon = ICONS[service.id] || Camera;

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-charcoal-800">
      <div className="relative h-56 w-full overflow-hidden">
        {service.image ? (
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-charcoal-700 to-charcoal-900">
            <Icon size={56} className="text-gold-400/70" strokeWidth={1.2} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/20 to-transparent" />
      </div>

      <div className="p-6">
        <h3 className="font-display text-xl mb-2 text-white">{service.title}</h3>
        <p className="text-white/60 text-sm leading-relaxed mb-5">{service.description}</p>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowReels(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/30 px-4 py-2 text-xs tracking-widest2 uppercase text-white hover:border-gold-400 hover:text-gold-300 transition-colors"
          >
            <Play size={13} />
            View
          </button>

          <Link
            href={`/booking?service=${service.id}`}
            className="inline-flex items-center gap-1.5 text-xs tracking-widest2 uppercase text-gold-400 hover:text-gold-300"
          >
            Enquire Now
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>

      {showReels && <ReelsModal service={service} onClose={() => setShowReels(false)} />}
    </div>
  );
}
