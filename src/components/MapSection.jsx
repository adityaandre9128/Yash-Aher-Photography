import { siteConfig } from "@/lib/siteConfig";

export default function MapSection() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 h-72 md:h-full min-h-[320px]">
      <iframe
        title="Studio location"
        src={siteConfig.contact.mapsEmbed}
        width="100%"
        height="100%"
        style={{ border: 0, filter: "grayscale(1) invert(0.92) contrast(0.9)" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
