import type { Metadata } from "next";
import { site } from "./site";

/** Keywords every page shares. Page-specific keywords are added in front of these. */
export const baseKeywords = [
  "garment labels manufacturer", "woven labels manufacturer in Delhi", "clothing labels supplier India",
  "hang tags manufacturer", "wash care labels", "RAJNOVA Labels & Tags", "custom labels for clothing brands",
];

const uniq = (a: string[]) => [...new Set(a.map((x) => x.trim()).filter(Boolean))];

export function meta(title: string, description: string, path: string, index = true, keywords: string[] = []): Metadata {
  return {
    title, description,
    keywords: uniq([...keywords, ...baseKeywords]).slice(0, 14),
    alternates: { canonical: path },
    robots: index ? undefined : { index: false, follow: true },
    openGraph: { title, description, url: path, siteName: site.name, locale: "en_IN", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

/** Keyword phrases buyers actually type, built from a product or city name. */
export const productKeywords = (name: string) => {
  const n = name.toLowerCase();
  return [`${n} manufacturer in Delhi`, `${n} supplier India`, `custom ${n}`, `${n} for garments`, `buy ${n} online`, `bulk ${n}`, `${n} price`];
};
export const cityKeywords = (city: string, productNames: string[]) => {
  const c = city;
  return uniq([
    `labels manufacturer in ${c}`, `garment labels supplier ${c}`, `clothing labels ${c}`, `hang tags ${c}`, `wash care labels ${c}`, `woven labels ${c}`,
    ...productNames.slice(0, 3).flatMap((n) => [`${n.toLowerCase()} manufacturer in ${c}`, `custom ${n.toLowerCase()} ${c}`]),
  ]);
};
