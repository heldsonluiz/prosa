import type { MetadataRoute } from "next";

// A fundação ainda não oferece conteúdo de evento publicado para indexação.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
