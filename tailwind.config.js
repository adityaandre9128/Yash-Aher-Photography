/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: "#0a0a0a",
          900: "#0e0e0e",
          800: "#141414",
          700: "#1c1c1c",
          600: "#262626",
        },
        gold: {
          50: "#faf6ec",
          100: "#f3e8c9",
          200: "#e9d29a",
          300: "#ddb86a",
          400: "#cfa04a",
          500: "#c1943f",
          600: "#a87b32",
          700: "#8a632a",
          400: "#cfa04a",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #e9d29a 0%, #c1943f 50%, #8a632a 100%)",
      },
      boxShadow: {
        gold: "0 0 30px rgba(207, 160, 74, 0.25)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
