// ---------------------------------------------------------------------------
// Centralized site configuration.
// Change the studio name, tagline, contact details, and links here (or via
// the NEXT_PUBLIC_* values in .env) — everything else in the app (metadata,
// footer, contact buttons, structured data) reads from this single file.
// ---------------------------------------------------------------------------

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_STUDIO_NAME || "Yash Aher Photography",
  shortName: "Yash Aher",
  tagline: "Capturing Moments. Creating Stories.",
  description:
    "Yash Aher Photography is a premium photography studio for weddings, pre-weddings, car deliveries, Vastu Shanti, model shoots, birthdays and baby showers. Book your shoot directly on WhatsApp.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.yashaherphotography.com",

  contact: {
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 79723 21063",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917972321063",
    // Optional — leave empty in .env to hide them from the site.
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    address: process.env.NEXT_PUBLIC_STUDIO_ADDRESS || "",
    mapsEmbed: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED || "",
  },

  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Booking", href: "/booking" },
  ],

  // Used by the admin dashboard upload form. Each id must match a service id below.
  portfolioCategories: [
    { id: "wedding", label: "Wedding" },
    { id: "pre-wedding", label: "Pre-Wedding" },
    { id: "car-delivery", label: "Car Delivery" },
    { id: "vastu-shanti", label: "Vastu Shanti" },
    { id: "model-shoot", label: "Model Shoot" },
    { id: "birthday", label: "Birthday" },
    { id: "baby-shower", label: "Baby Shower" },
  ],

  // Services shown on the Services page. Each card has a "View" button that
  // opens that service's reels, and an "Enquire Now" button (WhatsApp booking).
  //
  // To add reels, paste links into the `reels` array of a service. Supported:
  //   - Instagram reel:  "https://www.instagram.com/reel/XXXXXXXXXXX/"
  //   - YouTube Short:   "https://www.youtube.com/shorts/XXXXXXXXXXX"
  //   - Direct video:    "/reels/wedding-1.mp4" (file placed in /public/reels)
  services: [
    {
      id: "wedding",
      title: "Wedding",
      description:
        "Timeless, candid, and cinematic coverage of your wedding day — from the first look to the last dance.",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop",
      reels: [],
    },
    {
      id: "pre-wedding",
      title: "Pre-Wedding",
      description:
        "Romantic, editorial-style shoots at destinations of your choice, styled to feel like a movie poster.",
      image:
        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1200&auto=format&fit=crop",
      reels: [],
    },
    {
      id: "car-delivery",
      title: "Car Delivery",
      description:
        "Make the big handover unforgettable — cinematic photos and reels of your new car's delivery moment.",
      image: "/images/car-delivery.jpg",
      reels: [],
    },
    {
      id: "vastu-shanti",
      title: "Vastu Shanti",
      description:
        "Respectful coverage of your Vastu Shanti puja and griha pravesh rituals, so every sacred moment is kept.",
      image: "/images/vastu-shanti.jpg",
      reels: [],
    },
    {
      id: "model-shoot",
      title: "Model Shoot",
      description:
        "Fashion and portfolio shoots with professional lighting, styling direction, and polished retouching.",
      image: "",
      reels: [],
    },
    {
      id: "birthday",
      title: "Birthday",
      description:
        "Fun, candid coverage of birthday celebrations — from the cake cutting to the party moments.",
      image: "/images/birthday.jpg",
      reels: [],
    },
    {
      id: "baby-shower",
      title: "Baby Shower",
      description:
        "Warm, heartfelt photography of your baby shower, capturing the joy of family and friends.",
      image: "/images/baby-shower.jpg",
      reels: [],
    },
  ],

  testimonials: [
    {
      name: "Ananya & Rohit",
      role: "Wedding Clients, Goa",
      quote:
        "Every frame felt like it belonged in a magazine. They captured emotions we didn't even know were happening around us.",
      rating: 5,
    },
    {
      name: "Kabir Malhotra",
      role: "Car Collector, Delhi",
      quote:
        "The best automotive photography I've commissioned in India. Lighting, angles, retouching — flawless every time.",
      rating: 5,
    },
    {
      name: "Sneha & Arjun",
      role: "Pre-Wedding Clients, Udaipur",
      quote:
        "Our pre-wedding shoot looked like a still from a movie. Friends still ask who shot it.",
      rating: 5,
    },
  ],

  keywords: [
    "Yash Aher Photography",
    "wedding photographer",
    "wedding photography",
    "pre-wedding photography",
    "car delivery photography",
    "Vastu Shanti photography",
    "model shoot",
    "birthday photography",
    "baby shower photography",
  ],
};
