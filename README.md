# Yash Aher Photography — Wedding, Pre-Wedding & Car Photography Website

A premium, production-ready Next.js website for a wedding & automotive
photography studio — with a full portfolio gallery, booking
system, and admin dashboard.

Built with **Next.js 14 (App Router) + React**, **MongoDB**, **Cloudinary**,
and **NextAuth**.

---

## ✨ Features

- Cinematic, dark/gold luxury design — fully responsive (mobile → desktop)
- Home, Services, About, and Booking pages
- Filterable masonry portfolio gallery with lightbox, next/prev navigation,
  and lazy-loaded images/videos
- Booking form that sends the enquiry straight to WhatsApp (7972321063)
- Secure admin dashboard (NextAuth credentials login) to:
  - Upload photos/videos directly to Cloudinary (signed uploads — no
    secrets exposed to the browser)
  - Create/edit/delete portfolio items, assign categories, feature/unfeature
  - View, filter, update status on, and delete booking enquiries
- Cloudinary-based media management with per-category folders
  (wedding / pre-wedding / cars)
- Support for external video URLs (YouTube/Vimeo) for full-length wedding
  films, so large files never bloat the app
- SEO: metadata, Open Graph tags, JSON-LD structured data, sitemap.xml,
  robots.txt
- All brand/business info centralized in one config file for easy rebranding

---

## 1. Installation

```bash
git clone <your-repo-url>
cd yash-aher-photography
npm install
```

Requires **Node.js 18.17+**.

---

## 2. Environment Variables

Copy the example file and fill in your own values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | MongoDB connection string |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | From your Cloudinary dashboard |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Same cloud name, exposed to the client for delivery URLs |
| `NEXTAUTH_SECRET` | Random string — generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Your site URL (e.g. `http://localhost:3000` locally) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Used once by the seed script to create your admin login |
| `NEXT_PUBLIC_STUDIO_NAME`, contact/social fields | Business info shown across the site |

**Never commit your real `.env` file.** It's already git-ignored.

---

## 3. MongoDB Setup

1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a database user and allow network access (0.0.0.0/0 for quick
   start, or restrict to your deployment's IPs).
3. Copy the connection string into `DATABASE_URL` in `.env`, and set a
   database name, e.g. `.../luxeframe?retryWrites=true&w=majority`.

The app will create collections (`portfolioitems`, `enquiries`,
`adminusers`) automatically on first write.

---

## 4. Cloudinary Setup

1. Create a free account at [Cloudinary](https://cloudinary.com).
2. From the dashboard, copy your **Cloud Name**, **API Key**, and
   **API Secret** into `.env`.
3. No manual folder setup is required — folders (`yash-aher-photography/wedding`,
   `/cars`, etc.) are created automatically on first upload from the admin
   dashboard.
4. For full-length wedding films, upload the film to YouTube or Vimeo
   (unlisted works fine) and paste the embed URL into the portfolio item's
   "External Video URL" field instead of uploading the raw file.

---

## 5. Create Your Admin Account

With `DATABASE_URL`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` set in `.env`:

```bash
npm run seed:admin
```

This creates (or updates) the admin login. Log in at `/admin/login`.

---

## 6. Local Development

```bash
npm run dev
```

Visit `http://localhost:3000`. Admin dashboard: `http://localhost:3000/admin/login`.

---

## 7. Rebranding

All studio/business info lives in **`src/lib/siteConfig.js`** — change the
name, tagline, services, testimonials, contact details, and social links
there (most of it is also overridable via `.env` variables). Placeholder
imagery throughout the site uses royalty-free Unsplash URLs; replace them
with your own photos, or better yet, once you've uploaded real work through
the admin dashboard, the Home and Portfolio pages will automatically prefer
your live Cloudinary content over the placeholders.

---

## 8. Project Structure

```
src/
  app/
    (site)/            # Public pages — Home, Portfolio, Services, About, Booking
    admin/              # Admin login + dashboard (session-protected)
    api/                # REST API routes (enquiries, portfolio, auth, uploads)
    layout.js           # Root layout — fonts, global SEO metadata
    sitemap.js / robots.js
  components/           # Reusable UI components
  lib/                  # mongodb.js, cloudinary.js, authOptions.js, siteConfig.js
  models/                # Mongoose schemas: PortfolioItem, Enquiry, AdminUser
scripts/
  createAdmin.js         # Admin account seed script
```

---

## 9. GitHub Deployment

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

---

## 10. Vercel Deployment

1. Import the GitHub repo at [vercel.com/new](https://vercel.com/new).
2. In the project's **Settings → Environment Variables**, add every variable
   from `.env.example` (with your real values).
3. Set `NEXTAUTH_URL` to your production domain (e.g.
   `https://www.yashaherphotography.com`).
4. Deploy. Vercel will run `next build` automatically.
5. After the first deploy, run the admin seed script once against your
   production database (locally, pointed at the Atlas `DATABASE_URL`, or
   via a one-off script) to create your production admin login.

---

## Notes

- The admin dashboard and `/api` routes are excluded from search engines via
  `robots.txt`.
- Images are served through `next/image` with responsive sizes and lazy
  loading by default; Cloudinary handles format/quality optimization and
  CDN delivery for uploaded media.
- This is a real, working codebase — not a static demo — but you should
  review copy, imagery, pricing, and legal pages (privacy policy, terms)
  before taking it to production for a real client.

## Service reels

Each service card on the Services page has a **View** button that opens that service's reels.
Add reel links in `src/lib/siteConfig.js`, inside the `reels: []` list of each service:

- Instagram reel: `https://www.instagram.com/reel/XXXXXXXXXXX/`
- YouTube Short: `https://www.youtube.com/shorts/XXXXXXXXXXX`
- Video file: `/reels/wedding-1.mp4` (put the file in `public/reels/`)
