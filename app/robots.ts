import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Preview and staging deployments must not be indexed; only the live site is. */
const live = (process.env.VERCEL_ENV ?? process.env.NODE_ENV) === "production";
export default function robots(): MetadataRoute.Robots {
  if (!live) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${site.url}/sitemap.xml` };
}
