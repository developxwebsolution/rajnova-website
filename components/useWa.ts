"use client";
import { usePathname } from "next/navigation";
import { getProduct } from "@/lib/products";
import { getLocation } from "@/lib/locations";
import { getPost } from "@/lib/blog";
import { waLink, productMessage } from "@/lib/site";

/** WhatsApp link whose message matches the page the visitor is on. */
export function useWaLink(): string {
  const [, section, slug] = (usePathname() ?? "").split("/");
  const product = section === "products" && slug ? getProduct(slug) : undefined;
  const place = section === "locations" && slug ? getLocation(slug) : undefined;
  const post = section === "blog" && slug ? getPost(slug) : undefined;
  const message = product ? productMessage(product.name.toLowerCase())
    : place ? productMessage("labels and tags", place.city)
    : post ? `Hello RAJNOVA, I read your guide "${post.title}" and would like to know more. Please share details and a quotation.`
    : section === "label-designer" ? "Hello RAJNOVA, I tried the label designer on your website and would like a quotation for a custom woven label."
    : undefined;
  return waLink(message);
}
