import Link from "next/link";
import { Instagram, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 border-t border-white/10">
      <div className="container-px py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className="font-display text-2xl tracking-widest2 mb-4">
            {siteConfig.name.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-gold-400">{siteConfig.name.split(" ").slice(-1)}</span>
          </h3>
          <p className="text-white/60 text-sm leading-relaxed">{siteConfig.description}</p>
        </div>

        <div>
          <h4 className="text-xs tracking-widest2 uppercase text-gold-400 mb-4">Navigate</h4>
          <ul className="space-y-3">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/70 text-sm hover:text-gold-300 transition-colors">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-widest2 uppercase text-gold-400 mb-4">Services</h4>
          <ul className="space-y-3">
            {siteConfig.services.map((c) => (
              <li key={c.id} className="text-white/70 text-sm">
                {c.title}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-widest2 uppercase text-gold-400 mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-gold-400 shrink-0" />
              <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="hover:text-gold-300">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={16} className="text-gold-400 shrink-0" />
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-300"
              >
                WhatsApp
              </a>
            </li>
            {siteConfig.contact.email && (
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-gold-400 shrink-0" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-gold-300">
                  {siteConfig.contact.email}
                </a>
              </li>
            )}
            {siteConfig.contact.address && (
              <li className="flex items-start gap-2">
                <MapPin size={16} className="text-gold-400 shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </li>
            )}
            {siteConfig.social.instagram && (
              <li className="flex items-center gap-2">
                <Instagram size={16} className="text-gold-400 shrink-0" />
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-300"
                >
                  @{siteConfig.social.instagram.split("/").pop()}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="text-center text-xs text-white/40 tracking-wide">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
