export default function SectionHeading({ eyebrow, title, description, align = "center" }) {
  const alignClass = align === "left" ? "text-left items-start" : "text-center items-center";

  return (
    <div className={`flex flex-col ${alignClass} mb-12 md:mb-16`}>
      {eyebrow && (
        <span className="text-xs md:text-sm tracking-widest2 uppercase text-gold-400 mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-5xl leading-tight max-w-2xl">{title}</h2>
      {description && (
        <p className="mt-4 text-white/60 max-w-xl text-sm md:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
