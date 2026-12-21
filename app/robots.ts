import type { MetadataRoute } from "next";

const SITE_URL = "https://www.rcwonline.co.za";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/directory/submit"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
