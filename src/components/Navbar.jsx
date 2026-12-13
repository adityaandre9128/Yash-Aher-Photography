"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="container-px flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3 font-display text-lg md:text-2xl tracking-widest2 text-white">
          <Image
            src="/images/logo.png"
            alt={`${siteConfig.name} logo`}
            width={52}
            height={52}
            priority
            className="h-11 w-11 md:h-14 md:w-14 rounded-full object-contain"
          />
          <span>
            {siteConfig.name.split(" ").slice(0, -1).join(" ")}{" "}
            <span className="text-gold-400">{siteConfig.name.split(" ").slice(-1)}</span>
          </span>
        </Link>

        <ul className="hidden md:flex items-center gap-10">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm tracking-widest2 uppercase transition-colors hover:text-gold-400 ${
                  pathname === item.href ? "text-gold-400" : "text-white/85"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/booking"
          className="hidden md:inline-flex items-center rounded-full border border-gold-400/60 px-6 py-2 text-xs tracking-widest2 uppercase text-gold-300 hover:bg-gold-400 hover:text-charcoal-950 transition-colors"
        >
          Book a Shoot
        </Link>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-white p-2"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden glass border-t border-white/10">
          <ul className="flex flex-col px-6 py-6 gap-5">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block text-base tracking-wide uppercase ${
                    pathname === item.href ? "text-gold-400" : "text-white/90"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/booking"
                className="inline-flex items-center rounded-full bg-gold-gradient px-6 py-2 text-xs tracking-widest2 uppercase text-charcoal-950 font-medium"
              >
                Book a Shoot
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
