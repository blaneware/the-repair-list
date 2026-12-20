import type { MetadataRoute } from "next";
import { getBrandsWithShops, getShops, getStatesWithShops } from "@/lib/shops";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const staticPaths = ["", "/mail-in", "/vintage", "/states", "/brands", "/submit", "/about", "/disclosure"];
  return [
    ...staticPaths.map((path) => ({ url: `${base}${path || "/"}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 })),
    ...getShops().map((shop) => ({
      url: `${base}/shops/${shop.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...getStatesWithShops().map((state) => ({
      url: `${base}/states/${state.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...getBrandsWithShops().map((brand) => ({
      url: `${base}/brands/${brand.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];
}
