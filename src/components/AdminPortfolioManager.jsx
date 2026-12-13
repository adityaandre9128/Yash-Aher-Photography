"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { Trash2, Star, Loader2, UploadCloud, Plus, X, Play } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const emptyForm = {
  title: "",
  description: "",
  category: "wedding",
  mediaType: "image",
  externalVideoUrl: "",
};

export default function AdminPortfolioManager() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const loadItems = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/portfolio");
      const data = await res.json();
      setItems(data.items || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const resetForm = () => {
    setForm(emptyForm);
    setFile(null);
    setError("");
    setShowForm(false);
  };

  const handleUploadAndCreate = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }
    if (file && file.size > 100 * 1024 * 1024) {
      setError("File is larger than 100 MB. Please compress it first.");
      return;
    }
    if (form.mediaType === "image" && !file) {
      setError("Please choose an image file to upload.");
      return;
    }
    if (form.mediaType === "video" && !form.externalVideoUrl && !file) {
      setError("Provide a short video file or an external video URL (YouTube/Vimeo).");
      return;
    }

    setUploading(true);
    try {
      let cloudinaryUrl = "";
      let cloudinaryPublicId = "";
      let thumbnailUrl = "";

      // If a file was chosen (image or short video clip), upload it directly
      // to Cloudinary using a server-signed request — the API secret never
      // touches the browser.
      if (file) {
        const sigRes = await fetch("/api/cloudinary-signature", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ category: form.category }),
        });
        if (!sigRes.ok) throw new Error("Could not sign upload.");
        const sig = await sigRes.json();

        const uploadForm = new FormData();
        uploadForm.append("file", file);
        uploadForm.append("api_key", sig.apiKey);
        uploadForm.append("timestamp", sig.timestamp);
        uploadForm.append("signature", sig.signature);
        uploadForm.append("folder", sig.folder);

        const resourceType = form.mediaType === "video" ? "video" : "image";
        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${sig.cloudName}/${resourceType}/upload`,
          { method: "POST", body: uploadForm }
        );
        const uploaded = await uploadRes.json();
        if (!uploadRes.ok) throw new Error(uploaded?.error?.message || "Upload failed.");

        cloudinaryUrl = uploaded.secure_url;
        cloudinaryPublicId = uploaded.public_id;
        thumbnailUrl =
          resourceType === "video"
            ? uploaded.secure_url.replace(/\.[^/.]+$/, ".jpg")
            : uploaded.secure_url;
      }

      const createRes = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          cloudinaryUrl,
          cloudinaryPublicId,
          thumbnailUrl,
        }),
      });

      if (!createRes.ok) {
        const data = await createRes.json();
        throw new Error(data.error || "Failed to save portfolio item.");
      }

      resetForm();
      loadItems();
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const toggleFeatured = async (item) => {
    await fetch(`/api/portfolio/${item._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isFeatured: !item.isFeatured }),
    });
    loadItems();
  };

  const deleteItem = async (item) => {
    if (!confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    await fetch(`/api/portfolio/${item._id}`, { method: "DELETE" });
    loadItems();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl">Portfolio Items ({items.length})</h2>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-xs tracking-widest2 uppercase font-medium text-charcoal-950"
        >
          {showForm ? <X size={16} /> : <Plus size={16} />}
          {showForm ? "Cancel" : "Add Item"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleUploadAndCreate} className="glass rounded-2xl p-6 mb-8 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="block">
              <span className="block text-xs tracking-widest2 uppercase text-white/60 mb-2">Title</span>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full rounded-lg bg-charcoal-800 border border-white/15 px-4 py-2.5 text-sm"
                placeholder="Golden Hour Vows"
              />
            </label>

            <label className="block">
              <span className="block text-xs tracking-widest2 uppercase text-white/60 mb-2">Service (where it shows on the website)</span>
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full rounded-lg bg-charcoal-800 border border-white/15 px-4 py-2.5 text-sm"
              >
                {siteConfig.portfolioCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="block text-xs tracking-widest2 uppercase text-white/60 mb-2">Description</span>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={2}
              className="w-full rounded-lg bg-charcoal-800 border border-white/15 px-4 py-2.5 text-sm"
            />
          </label>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <label className="block">
              <span className="block text-xs tracking-widest2 uppercase text-white/60 mb-2">Media Type</span>
              <select
                value={form.mediaType}
                onChange={(e) => setForm((f) => ({ ...f, mediaType: e.target.value }))}
                className="w-full rounded-lg bg-charcoal-800 border border-white/15 px-4 py-2.5 text-sm"
              >
                <option value="image">Image (photo)</option>
                <option value="video">Video (reel)</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-xs tracking-widest2 uppercase text-white/60 mb-2">
                {form.mediaType === "video" ? "Upload reel (vertical, 30–40 sec, max 100 MB)" : "Upload image"}
              </span>
              <input
                type="file"
                accept={form.mediaType === "video" ? "video/*" : "image/*"}
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full text-sm text-white/70 file:mr-3 file:rounded-full file:border-0 file:bg-gold-gradient file:px-4 file:py-2 file:text-xs file:uppercase file:tracking-widest2 file:text-charcoal-950"
              />
            </label>
          </div>

          {form.mediaType === "video" && (
            <label className="block">
              <span className="block text-xs tracking-widest2 uppercase text-white/60 mb-2">
                Or use an external video URL (YouTube / Vimeo) — recommended for full-length films
              </span>
              <input
                type="url"
                value={form.externalVideoUrl}
                onChange={(e) => setForm((f) => ({ ...f, externalVideoUrl: e.target.value }))}
                className="w-full rounded-lg bg-charcoal-800 border border-white/15 px-4 py-2.5 text-sm"
                placeholder="https://www.youtube.com/embed/..."
              />
            </label>
          )}

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-xs tracking-widest2 uppercase font-medium text-charcoal-950 disabled:opacity-60"
          >
            {uploading ? <Loader2 size={16} className="animate-spin" /> : <UploadCloud size={16} />}
            {uploading ? "Uploading..." : "Save Portfolio Item"}
          </button>
        </form>
      )}

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-xl bg-charcoal-800 animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20 text-white/50">No portfolio items yet. Add your first one above.</div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item._id} className="relative rounded-xl overflow-hidden border border-white/10 bg-charcoal-800 group">
              <div className="relative aspect-square">
                {item.thumbnailUrl ? (
                  <Image src={item.thumbnailUrl} alt={item.title} fill className="object-cover" sizes="25vw" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/30">
                    <Play size={24} />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white text-xs font-medium truncate">{item.title}</p>
                <p className="text-gold-300 text-[10px] uppercase tracking-widest2">{item.category}</p>
              </div>
              <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => toggleFeatured(item)}
                  title="Toggle featured"
                  className={`h-8 w-8 rounded-full flex items-center justify-center glass ${
                    item.isFeatured ? "text-gold-400" : "text-white/60"
                  }`}
                >
                  <Star size={14} className={item.isFeatured ? "fill-gold-400" : ""} />
                </button>
                <button
                  onClick={() => deleteItem(item)}
                  title="Delete"
                  className="h-8 w-8 rounded-full flex items-center justify-center glass text-red-400"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
