import type { MetadataRoute } from "next";

const SITE_URL = "https://www.rcwonline.co.za";

// Update this list whenever you add or remove a route.
const routes = [
  "",
  "/services",
  "/clients",
  "/work",
  "/about",
  "/faq",
  "/contact",
  "/customize",
  "/behind-the-scenes",
  "/launch",
  "/rcw-lab",
  "/privacy-policy",
  "/terms-of-service",
  "/directory",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
