import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/Hero";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTASection from "@/components/CTASection";
import { siteConfig } from "@/lib/siteConfig";
import { getServices } from "@/lib/getServices";

export const metadata = {
  title: "Home",
  description: siteConfig.description,
};

export const revalidate = 60;

export default async function HomePage() {
  const previewServices = (await getServices()).slice(0, 3);

  return (
    <>
      <Hero />

      {/* Wedding Photography Highlight */}
      <section className="container-px py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="relative h-80 md:h-[520px] rounded-2xl overflow-hidden order-2 md:order-1">
          <Image
            src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=1400&auto=format&fit=crop"
            alt="Bride and groom during a cinematic wedding shoot"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div className="order-1 md:order-2">
          <span className="text-xs tracking-widest2 uppercase text-gold-400 mb-3 block">
            Wedding Photography
          </span>
          <h2 className="font-display text-3xl md:text-5xl leading-tight mb-6">
            Every wedding is a film waiting to be told.
          </h2>
          <p className="text-white/60 leading-relaxed mb-8">
            From intimate ceremonies to grand celebrations, we document real
            emotion — not staged moments. Our editorial style blends candid
            storytelling with fine-art composition, delivered in a refined,
            timeless aesthetic.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center rounded-full border border-white/30 px-7 py-3 text-xs tracking-widest2 uppercase text-white hover:border-gold-400 hover:text-gold-300 transition-colors"
          >
            Explore Wedding Services
          </Link>
        </div>
      </section>

      {/* Car Photography Highlight */}
      <section className="container-px py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <span className="text-xs tracking-widest2 uppercase text-gold-400 mb-3 block">
            Car Delivery
          </span>
          <h2 className="font-display text-3xl md:text-5xl leading-tight mb-6">
            Your new car deserves a grand handover.
          </h2>
          <p className="text-white/60 leading-relaxed mb-8">
            Cinematic photos and reels of your car delivery day, so the moment
            you take the keys stays with you for good.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center rounded-full border border-white/30 px-7 py-3 text-xs tracking-widest2 uppercase text-white hover:border-gold-400 hover:text-gold-300 transition-colors"
          >
            Explore Car Delivery
          </Link>
        </div>
        <div className="relative h-80 md:h-[520px] rounded-2xl overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1400&auto=format&fit=crop"
            alt="Luxury car captured in studio-grade automotive photography"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* Services Preview */}
      <section className="container-px py-20 md:py-28">
        <SectionHeading
          eyebrow="What We Offer"
          title="Services Crafted for Every Story"
          description="Photography tailored to weddings, pre-weddings, car deliveries, and every celebration in between."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm tracking-widest2 uppercase text-gold-400 hover:text-gold-300"
          >
            View All Services <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* About Preview */}
      <section className="container-px py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div className="relative h-80 md:h-[480px] rounded-2xl overflow-hidden order-2 md:order-1">
          <Image
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1400&auto=format&fit=crop"
            alt="Photographer at work behind the camera"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            loading="lazy"
          />
        </div>
        <div className="order-1 md:order-2">
          <span className="text-xs tracking-widest2 uppercase text-gold-400 mb-3 block">
            About the Studio
          </span>
          <h2 className="font-display text-3xl md:text-5xl leading-tight mb-6">
            A decade of stories, told frame by frame.
          </h2>
          <p className="text-white/60 leading-relaxed mb-8">
            {siteConfig.name} was founded on a single belief — that every
            celebration has a story worth telling with precision,
            emotion, and craft, using an editorial style of photography.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center rounded-full border border-white/30 px-7 py-3 text-xs tracking-widest2 uppercase text-white hover:border-gold-400 hover:text-gold-300 transition-colors"
          >
            Learn Our Story
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-px py-20 md:py-28">
        <SectionHeading
          eyebrow="Client Love"
          title="Stories From Our Clients"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {siteConfig.testimonials.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
