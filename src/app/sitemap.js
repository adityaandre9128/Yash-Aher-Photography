import { siteConfig } from "@/lib/siteConfig";

export default function sitemap() {
  const routes = ["", "/services", "/about", "/booking"];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
