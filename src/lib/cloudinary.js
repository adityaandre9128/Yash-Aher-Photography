import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// Cloudinary folders, one per portfolio category, keeps media organized
// and makes it trivial to browse/manage assets directly in the
// Cloudinary Media Library too.
export const CLOUDINARY_FOLDERS = new Proxy(
  {},
  {
    get: (_, category) =>
      typeof category === "string" ? `yash-aher-photography/${category}` : undefined,
  }
);

/**
 * Deletes an asset from Cloudinary by its public_id.
 * Used when an admin deletes a portfolio item.
 */
export async function deleteCloudinaryAsset(publicId, resourceType = "image") {
  if (!publicId) return null;
  try {
    return await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });
  } catch (err) {
    console.error("[cloudinary] failed to delete asset", publicId, err);
    return null;
  }
}

export default cloudinary;
