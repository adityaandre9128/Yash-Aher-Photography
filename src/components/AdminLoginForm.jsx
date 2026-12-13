"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Lock, Loader2 } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password.");
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  };

  return (
    <div className="min-h-screen flex items-center justify-center container-px bg-charcoal-950">
      <form onSubmit={handleSubmit} className="w-full max-w-sm glass rounded-2xl p-8">
        <div className="mx-auto mb-6 h-14 w-14 rounded-full glass flex items-center justify-center">
          <Lock size={22} className="text-gold-400" />
        </div>
        <h1 className="font-display text-2xl text-center mb-1">{siteConfig.name}</h1>
        <p className="text-center text-white/50 text-sm mb-8">Admin Dashboard Login</p>

        <label className="block mb-4">
          <span className="block text-xs tracking-widest2 uppercase text-white/60 mb-2">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg bg-charcoal-800 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold-400/70"
            placeholder="admin@studio.com"
          />
        </label>

        <label className="block mb-6">
          <span className="block text-xs tracking-widest2 uppercase text-white/60 mb-2">Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg bg-charcoal-800 border border-white/15 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-gold-400/70"
            placeholder="••••••••"
          />
        </label>

        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-8 py-3.5 text-sm tracking-widest2 uppercase font-medium text-charcoal-950 hover:shadow-gold transition-shadow disabled:opacity-60"
        >
          {loading && <Loader2 size={18} className="animate-spin" />}
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
