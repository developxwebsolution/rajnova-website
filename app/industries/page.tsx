import Link from "next/link";
import { meta } from "@/lib/seo";
import { industries } from "@/lib/content";
import { getProduct } from "@/lib/products";
import { PageHead, Section, Cta } from "@/components/Blocks";

export const metadata = meta("Labels & Tags for Clothing Brands & Exporters", "Labels and tags for clothing brands, designers, denim makers, boutiques, textile businesses, private labels and garment exporters. Ask RAJNOVA for a quote.", "/industries", true, ["labels for clothing brands", "labels for garment exporters", "boutique labels", "denim brand tags", "private label clothing labels"]);

export default function Industries() {
  return (
    <>
      <PageHead h1="Industries We Serve" lead="Different garment businesses need different trims. Start with the one closest to yours." crumbs={[["Industries", "/industries"]]} />
      <Section tone="tint">
        <div className="grid cards">
          {industries.map((i) => (
            <article className="card plain reveal" key={i.name}><div className="body">
              <h2>{i.name}</h2><p>{i.need}</p>
              <ul className="inlinelinks">{i.picks.map((s) => <li key={s}><Link className="link" href={`/products/${s}`}>{getProduct(s)!.name}</Link></li>)}</ul>
              <Link href="/get-a-quote" className="btn ghost small">Get a quote</Link>
            </div></article>
          ))}
        </div>
      </Section>
      <Cta />
    </>
  );
}
