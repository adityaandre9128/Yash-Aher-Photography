import { Suspense } from "react";
import { Phone, Mail, MapPin, Instagram, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import BookingForm from "@/components/BookingForm";
import MapSection from "@/components/MapSection";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Book a Shoot",
  description: `Book your shoot with ${siteConfig.name} directly on WhatsApp.`,
};

export default function BookingPage() {
  return (
    <div className="pt-32 pb-24 container-px">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Book a Shoot"
        description="Choose your service, fill in a few details, and we'll continue the conversation on WhatsApp."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <Suspense fallback={<div className="glass rounded-2xl p-10 h-96 animate-pulse" />}>
            <BookingForm />
          </Suspense>
        </div>

        <div className="space-y-6">
          <div className="glass rounded-2xl p-6 space-y-4">
            <h3 className="font-display text-xl mb-2">Contact Details</h3>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 text-sm text-white/70 hover:text-gold-300"
            >
              <Phone size={17} className="text-gold-400" /> {siteConfig.contact.phone}
            </a>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-white/70 hover:text-gold-300"
            >
              <MessageCircle size={17} className="text-gold-400" /> Chat on WhatsApp
            </a>
            {siteConfig.contact.email && (
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 text-sm text-white/70 hover:text-gold-300"
              >
                <Mail size={17} className="text-gold-400" /> {siteConfig.contact.email}
              </a>
            )}
            {siteConfig.contact.address && (
              <div className="flex items-start gap-3 text-sm text-white/70">
                <MapPin size={17} className="text-gold-400 mt-0.5" /> {siteConfig.contact.address}
              </div>
            )}
            {siteConfig.social.instagram && (
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/70 hover:text-gold-300"
              >
                <Instagram size={17} className="text-gold-400" /> Follow on Instagram
              </a>
            )}
          </div>

          {siteConfig.contact.mapsEmbed && <MapSection />}
        </div>
      </div>
    </div>
  );
}
