import { siteConfig } from "@/lib/siteConfig";
import { connectToDatabase } from "@/lib/mongodb";
import PortfolioItem from "@/models/PortfolioItem";

// Make Cloudinary videos play in every browser (e.g. iPhone .mov files).
function playableVideo(url) {
  return url.includes("/video/upload/") && !url.includes("/video/upload/f_")
    ? url.replace("/video/upload/", "/video/upload/f_mp4,q_auto/")
    : url;
}

// Returns the services from siteConfig, filled with what you upload in the
// admin dashboard:
//   - Videos  -> reels in that service's "View" popup
//   - Images  -> photos in the popup, and the first one is the card cover
// If the database is unreachable the defaults are used, so the site never breaks.
export async function getServices() {
  const base = siteConfig.services;
  try {
    await connectToDatabase();
    const items = await PortfolioItem.find({})
      .sort({ order: 1, createdAt: -1 })
      .lean();

    const reels = {};
    const photos = {};
    for (const item of items) {
      const slug = item.category === "cars" ? "car-delivery" : item.category;
      if (item.mediaType === "video") {
        const src = item.cloudinaryUrl
          ? playableVideo(item.cloudinaryUrl)
          : item.externalVideoUrl;
        if (src) (reels[slug] ||= []).push(src);
      } else if (item.cloudinaryUrl) {
        (photos[slug] ||= []).push({ src: item.cloudinaryUrl, title: item.title });
      }
    }

    return base.map((s) => ({
      ...s,
      image: photos[s.id]?.[0]?.src || s.image,
      reels: [...(s.reels || []), ...(reels[s.id] || [])],
      photos: photos[s.id] || [],
    }));
  } catch (err) {
    console.error("[getServices] using defaults:", err.message);
    return base;
  }
}
