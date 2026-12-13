import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gold-gradient opacity-[0.08]" />
      <div className="container-px relative text-center max-w-3xl mx-auto">
        <h2 className="font-display text-3xl md:text-5xl leading-tight mb-6">
          Let&rsquo;s create something{" "}
          <span className="text-shimmer">timeless</span> together.
        </h2>
        <p className="text-white/60 mb-10 max-w-xl mx-auto">
          Whether it&rsquo;s your wedding day, a new car delivery, a birthday, or a baby shower — we&rsquo;d love to hear your story.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/booking"
            className="inline-flex items-center rounded-full bg-gold-gradient px-8 py-3.5 text-xs md:text-sm tracking-widest2 uppercase font-medium text-charcoal-950 hover:shadow-gold transition-shadow"
          >
            Book a Shoot
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center rounded-full border border-white/30 px-8 py-3.5 text-xs md:text-sm tracking-widest2 uppercase text-white hover:border-gold-400 hover:text-gold-300 transition-colors"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}
