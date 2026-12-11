"use client";
import Link from "next/link";
import { useState } from "react";
import { products } from "@/lib/products";
import { Visual } from "./Visual";

const groups = { All: [] as string[], Labels: ["woven", "printed", "care", "satin", "cotton", "clothing"], Tags: ["hangtag", "jeans", "garment"], Marking: ["laser", "mdf", "acrylic", "metal"] };
// "Custom" variants share artwork with their parent product.
const items = products.filter((p) => !p.slug.startsWith("custom-"));

export function Gallery() {
  const [g, setG] = useState<keyof typeof groups>("All");
  return (
    <>
      <div className="filters" role="group" aria-label="Filter gallery">
        {(Object.keys(groups) as (keyof typeof groups)[]).map((k) => <button key={k} aria-pressed={g === k} onClick={() => setG(k)}>{k}</button>)}
      </div>
      <div className="grid cards">
        {items.filter((p) => g === "All" || groups[g].includes(p.art)).map((p) => (
          <Link href={`/products/${p.slug}`} className="tile" key={p.slug}><Visual product={p} /><span>{p.name}</span></Link>
        ))}
      </div>
    </>
  );
}
