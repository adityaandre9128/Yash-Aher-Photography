"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden flex items-end md:items-center">
      {/* Background image — swap for a video by dropping an <video> element here */}
      <Image
        src="/images/dp.jpg"
        alt="Yash Aher Photography"
        fill
        priority
        sizes="100vw"
        quality={90}
        className="object-cover object-left md:object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-charcoal-950/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/70 via-transparent to-transparent" />

      <div className="relative z-10 container-px w-full pb-20 pt-32 md:pb-0">
        <p className="fade-up text-xs md:text-sm tracking-widest2 uppercase text-gold-300 mb-5">
          Wedding, Pre-Wedding, Car Delivery &amp; More
        </p>
        <h1
          className="fade-up font-display text-4xl sm:text-6xl md:text-7xl xl:text-8xl leading-[1.05] max-w-4xl"
          style={{ animationDelay: "0.1s" }}
        >
          {siteConfig.tagline}
        </h1>
        <p
          className="fade-up mt-6 max-w-xl text-white/70 text-sm md:text-lg leading-relaxed"
          style={{ animationDelay: "0.2s" }}
        >
          {siteConfig.name} crafts editorial photography for weddings, pre-weddings, car deliveries, Vastu Shanti, model shoots, birthdays and baby showers — for clients who want their story told beautifully.
        </p>

        <div
          className="fade-up mt-10 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "0.3s" }}
        >
          <Link
            href="/services"
            className="inline-flex items-center rounded-full bg-gold-gradient px-8 py-3.5 text-xs md:text-sm tracking-widest2 uppercase font-medium text-charcoal-950 hover:shadow-gold transition-shadow"
          >
            Our Services
          </Link>
          <Link
            href="/booking"
            className="inline-flex items-center rounded-full border border-white/30 px-8 py-3.5 text-xs md:text-sm tracking-widest2 uppercase text-white hover:border-gold-400 hover:text-gold-300 transition-colors"
          >
            Book a Shoot
          </Link>

          <div className="flex items-center gap-3 ml-1">
            {siteConfig.social.instagram && (
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="h-11 w-11 flex items-center justify-center rounded-full glass hover:border-gold-400/60 transition-colors"
              >
                <Instagram size={18} />
              </a>
            )}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="h-11 w-11 flex items-center justify-center rounded-full glass hover:border-gold-400/60 transition-colors"
            >
              <MessageCircle size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 z-10">
        <span className="text-[10px] tracking-widest2 uppercase text-white/50">Scroll</span>
        <div className="h-10 w-px bg-gradient-to-b from-gold-400 to-transparent" />
      </div>
    </section>
  );
}
