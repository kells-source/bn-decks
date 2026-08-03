import type { MetadataRoute } from "next";

// Decks are shared by link, not discovered. Nothing here should be indexed.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
