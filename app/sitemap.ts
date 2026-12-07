import type { MetadataRoute } from "next";
import { PRODUCTS } from "./(site)/_kit/products";

const BASE = "https://www.sumimasen.id";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, priority: 1 },
    { url: `${BASE}/products`, priority: 0.9 },
    { url: `${BASE}/funwalk`, priority: 0.8 },
    ...PRODUCTS.map((p) => ({ url: `${BASE}/products/${p.slug}`, priority: 0.7 })),
    { url: `${BASE}/catalogue`, priority: 0.5 },
    { url: `${BASE}/privacy`, priority: 0.2 },
  ];
}
