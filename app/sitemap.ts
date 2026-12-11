import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { products } from "@/lib/products";
import { locations } from "@/lib/locations";
import { states } from "@/lib/states";
import { posts } from "@/lib/blog";

/** Update this date when page content meaningfully changes. */
const now = new Date("2026-12-04");
export default function sitemap(): MetadataRoute.Sitemap {
  const core: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["", 1, "weekly"], ["/products", 0.9, "weekly"], ["/get-a-quote", 0.9, "monthly"], ["/service-areas", 0.8, "weekly"], ["/about", 0.6, "monthly"], ["/industries", 0.6, "monthly"],
    ["/gallery", 0.5, "monthly"], ["/blog", 0.7, "weekly"], ["/label-designer", 0.8, "monthly"], ["/contact", 0.7, "monthly"], ["/faq", 0.6, "monthly"], ["/privacy-policy", 0.2, "yearly"], ["/terms", 0.2, "yearly"],
  ];
  return [
    ...core.map(([p, priority, changeFrequency]) => ({ url: site.url + p, lastModified: now, changeFrequency, priority })),
    ...products.filter((p) => p.status === "listed").map((p) => ({ url: `${site.url}/products/${p.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...posts.map((b) => ({ url: `${site.url}/blog/${b.slug}`, lastModified: new Date(b.date), changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${site.url}/labels-and-tags-supplier-in-india`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 },
    ...states.map((x) => ({ url: `${site.url}/states/${x.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...locations.map((l) => ({ url: `${site.url}/locations/${l.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
