import { Star, Quote } from "lucide-react";

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="glass rounded-2xl p-8 h-full flex flex-col">
      <Quote className="text-gold-400/60 mb-4" size={28} />
      <p className="text-white/80 leading-relaxed flex-1 italic">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="mt-6 flex items-center justify-between">
        <div>
          <p className="text-white font-medium">{testimonial.name}</p>
          <p className="text-white/50 text-sm">{testimonial.role}</p>
        </div>
        <div className="flex gap-0.5">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} size={14} className="fill-gold-400 text-gold-400" />
          ))}
        </div>
      </div>
    </div>
  );
}
