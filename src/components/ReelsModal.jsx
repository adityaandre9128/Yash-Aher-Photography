"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

// Turns a reel link into something we can embed.
function getEmbed(url) {
  try {
    if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) return { type: "video", src: url };

    const u = new URL(url, "https://example.com");
    const host = u.hostname.replace(/^www\./, "");

    if (host === "instagram.com") {
      const m = u.pathname.match(/\/(reel|reels|p)\/([^/]+)/);
      if (m) return { type: "iframe", src: `https://www.instagram.com/${m[1] === "reels" ? "reel" : m[1]}/${m[2]}/embed` };
    }
    if (host === "youtube.com" || host === "m.youtube.com") {
      const em = u.pathname.match(/\/embed\/([^/]+)/);
      if (em) return { type: "iframe", src: `https://www.youtube.com/embed/${em[1]}` };
      const m = u.pathname.match(/\/shorts\/([^/]+)/);
      const id = m ? m[1] : u.searchParams.get("v");
      if (id) return { type: "iframe", src: `https://www.youtube.com/embed/${id}` };
    }
    if (host === "youtu.be") {
      return { type: "iframe", src: `https://www.youtube.com/embed/${u.pathname.slice(1)}` };
    }
  } catch {
    // fall through
  }
  return null;
}

export default function ReelsModal({ service, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const reels = (service.reels || []).map(getEmbed).filter(Boolean);
  const photos = service.photos || [];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${service.title} reels`}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-charcoal-900 p-5 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 h-10 w-10 flex items-center justify-center rounded-full glass hover:border-gold-400/60"
        >
          <X size={20} />
        </button>

        <p className="text-xs tracking-widest2 uppercase text-gold-400 mb-2">Reels &amp; Photos</p>
        <h3 className="font-display text-2xl md:text-3xl mb-6 pr-12">{service.title}</h3>

        {reels.length === 0 && photos.length === 0 ? (
          <div className="text-center py-16 text-white/50">
            {service.title} reels and photos are coming soon.
          </div>
        ) : (
          <>
          {reels.length > 0 && (
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3">
            {reels.map((r, i) => (
              <div
                key={i}
                className="snap-center shrink-0 w-[260px] md:w-[300px] aspect-[9/16] rounded-xl overflow-hidden bg-black border border-white/10"
              >
                {r.type === "video" ? (
                  <video
                    src={r.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <iframe
                    src={r.src}
                    title={`${service.title} reel ${i + 1}`}
                    loading="lazy"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                )}
              </div>
            ))}
          </div>
          )}
          {photos.length > 0 && (
            <div className="mt-8">
              <p className="text-xs tracking-widest2 uppercase text-gold-400 mb-4">Photos</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {photos.map((p, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={i}
                    src={p.src}
                    alt={p.title || service.title}
                    loading="lazy"
                    className="w-full aspect-[4/5] object-cover rounded-xl border border-white/10"
                  />
                ))}
              </div>
            </div>
          )}
          </>
        )}
      </div>
    </div>
  );
}
