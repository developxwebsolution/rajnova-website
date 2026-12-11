import Link from "next/link";
import { meta } from "@/lib/seo";
import { Icon } from "@/components/Icon";
import { PageHead, Section, ProductCards, Cta } from "@/components/Blocks";
import { products } from "@/lib/products";

export const metadata = meta("Garment Labels & Tags: Woven, Printed & Hang Tags", "Browse woven, printed, wash care, satin and cotton labels, hang tags, jeans tags and garment tags from RAJNOVA, New Delhi. Custom sizes; quoted per enquiry.", "/products", true, ["woven labels", "printed labels", "satin labels", "cotton labels", "jeans tags", "garment tags", "clothing labels price"]);

export default function Products() {
  return (
    <>
      <PageHead h1="Labels, Tags and Marking" lead="Choose a product to see where it is used and what to send for a quotation." crumbs={[["Products", "/products"]]}>
        <div className="actions"><a href="/RAJNOVA-Labels-Tags-Catalogue.pdf" target="_blank" rel="noopener" className="btn ghost"><Icon name="download" size={18} />Download catalogue (PDF)</a><Link href="/label-designer" className="btn ghost">Try the label designer</Link></div>
      </PageHead>
      <Section tone="tint" title="Labels and tags"><ProductCards list={products.filter((p) => p.status === "listed")} /></Section>
      <Section title="Marking services: confirm availability" intro="Send us the material and design first. We will tell you whether we can take the job."><ProductCards list={products.filter((p) => p.status === "enquiry")} /></Section>
      <Cta />
    </>
  );
}
