import mongoose from "mongoose";

const PortfolioItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    category: {
      type: String,
      required: true,
      enum: ["wedding", "pre-wedding", "car-delivery", "vastu-shanti", "model-shoot", "birthday", "baby-shower", "cars"],
      index: true,
    },
    mediaType: {
      type: String,
      required: true,
      enum: ["image", "video"],
      default: "image",
    },
    // Cloudinary-hosted image/short video
    cloudinaryPublicId: { type: String, default: "" },
    cloudinaryUrl: { type: String, default: "" },
    thumbnailUrl: { type: String, default: "" },
    // For full-length wedding films etc., allow an external URL
    // (YouTube/Vimeo) instead of forcing a large upload.
    externalVideoUrl: { type: String, default: "" },
    isFeatured: { type: Boolean, default: false, index: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.PortfolioItem ||
  mongoose.model("PortfolioItem", PortfolioItemSchema);
