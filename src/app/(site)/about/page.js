import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { siteConfig } from "@/lib/siteConfig";
import { Camera, Film, Heart, Sparkles } from "lucide-react";

export const metadata = {
  title: "About",
  description: `Learn about ${siteConfig.name} — our story, photography style, mission, and process behind every shoot.`,
};

const stats = [
  { label: "Weddings Shot", value: "250+" },
  { label: "Car Deliveries", value: "180+" },
  { label: "Years of Craft", value: "10+" },
  { label: "5-Star Reviews", value: "300+" },
];

const process = [
  {
    icon: Heart,
    title: "Discovery Call",
    text: "We start by understanding your story, style preferences, and vision for the day.",
  },
  {
    icon: Camera,
    title: "Planning & Scouting",
    text: "Location scouting, shot lists, and equipment planning tailored to your shoot.",
  },
  {
    icon: Film,
    title: "The Shoot",
    text: "Cinema-grade cameras, lighting, and a documentary eye — capturing real moments.",
  },
  {
    icon: Sparkles,
    title: "Edit & Delivery",
    text: "Careful color grading, retouching, and a polished final gallery or film.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <div className="pt-32 pb-16 container-px">
        <SectionHeading
          eyebrow="About the Studio"
          title="Storytellers Behind the Lens"
          description={`${siteConfig.name} is a photography studio for weddings, pre-weddings, car deliveries, Vastu Shanti, model shoots, birthdays and baby showers, dedicated to timeless, editorial storytelling.`}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center mb-24">
          <div className="relative h-80 md:h-[520px] rounded-2xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1553356084-58ef4a67b2a7?q=80&w=1400&auto=format&fit=crop"
              alt="Studio photographer reviewing shots"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="font-display text-2xl md:text-3xl mb-5">Our Story</h3>
            <p className="text-white/60 leading-relaxed mb-4">
              What began as a single photographer shooting weddings on
              weekends has grown into a dedicated studio specializing in two
              passions: love stories and automotive artistry. Over a decade,
              we&rsquo;ve refined a style that blends candid documentary
              photography with fine-art composition.
            </p>
            <p className="text-white/60 leading-relaxed">
              Today, we deliver galleries that feel less
              like a photo package and more like a piece of art you&rsquo;ll
              treasure for generations.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center glass rounded-2xl py-8 px-4">
              <p className="font-display text-3xl md:text-4xl text-gold-400 mb-2">{stat.value}</p>
              <p className="text-white/60 text-xs md:text-sm tracking-wide uppercase">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Style & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
          <div className="glass rounded-2xl p-8">
            <h3 className="font-display text-2xl mb-4 text-gold-300">Our Style</h3>
            <p className="text-white/60 leading-relaxed">
              Editorial, candid, and cinematic. We favor natural light,
              genuine emotion, and considered composition over posed,
              formulaic shots — whether we&rsquo;re photographing a first
              dance or a freshly detailed supercar.
            </p>
          </div>
          <div className="glass rounded-2xl p-8">
            <h3 className="font-display text-2xl mb-4 text-gold-300">Our Mission</h3>
            <p className="text-white/60 leading-relaxed">
              To create imagery and films so authentic and beautiful that
              they transport you back to the moment, every time you look at
              them — for decades to come.
            </p>
          </div>
        </div>

        {/* Process */}
        <SectionHeading eyebrow="How We Work" title="Our Process" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {process.map((step, i) => (
            <div key={step.title} className="text-center">
              <div className="mx-auto mb-5 h-14 w-14 rounded-full glass flex items-center justify-center">
                <step.icon size={22} className="text-gold-400" />
              </div>
              <p className="text-xs text-gold-400 tracking-widest2 uppercase mb-2">
                Step {i + 1}
              </p>
              <h4 className="font-display text-lg mb-2">{step.title}</h4>
              <p className="text-white/60 text-sm leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
      <CTASection />
    </div>
  );
}
