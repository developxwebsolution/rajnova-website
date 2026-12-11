import Link from "next/link";
import { notFound } from "next/navigation";
import { products, getProduct } from "@/lib/products";
import { locations } from "@/lib/locations";
import { meta, productKeywords } from "@/lib/seo";
import { waLink, productMessage, site } from "@/lib/site";
import { PageHead, Section, ProductCards, Cta, JsonLd } from "@/components/Blocks";
import { Visual } from "@/components/Visual";
import { Faqs } from "@/components/Faqs";
import { Icon } from "@/components/Icon";
import { QuoteForm } from "@/components/QuoteForm";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props) {
  const p = getProduct((await params).slug);
  return p ? meta(p.title, p.description, `/products/${p.slug}`, p.status === "listed", productKeywords(p.name)) : {};
}

const List = ({ title, items }: { title: string; items: string[] }) => <div className="reveal"><h2>{title}</h2><ul className="ticks">{items.map((x) => <li key={x}>{x}</li>)}</ul></div>;

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const message = productMessage(p.name.toLowerCase());
  const cities = locations.filter((l) => l.products.includes(p.slug));
  return (
    <>
      <PageHead h1={p.h1} lead={p.card} crumbs={[["Products", "/products"], [p.name, `/products/${p.slug}`]]}>
        {p.status === "enquiry" && <p className="badge">Availability to be confirmed</p>}
        <div className="actions"><a href="#quote" className="btn primary">Get a quote</a><a href={waLink(message)} className="btn wa" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>{p.status === "listed" && <Link href={`/get-a-quote?product=${encodeURIComponent(p.name)}&sample=1`} className="btn ghost"><Icon name="gift" size={18} />Request a sample</Link>}</div>
      </PageHead>
      <Section>
        <div className="split">
          <Visual product={p} priority />
          <div>{p.intro.map((x) => <p key={x}>{x}</p>)}</div>
        </div>
      </Section>
      <Section tone="tint">
        <div className="grid three"><List title="Applications" items={p.applications} /><List title="Customisation options" items={p.options} /><List title="Benefits" items={p.benefits} /></div>
        {p.status === "listed" && <p className="small">Options depend on the specification and are confirmed in your quotation.</p>}
      </Section>
      <Section title={`${p.name}: questions`}><Faqs items={p.faqs} /></Section>
      <section className="section tint" id="quote">
        <div className="wrap narrow"><h2>Request a quote for {p.name.toLowerCase()}</h2><QuoteForm product={p.name} compact /></div>
      </section>
      <Section title="Related products"><ProductCards list={p.related.map((s) => getProduct(s)!)} />
        {cities.length > 0 && <p className="inline">Ordering from {cities.map((c) => <Link key={c.slug} href={`/locations/${c.slug}`}>{c.city}</Link>)}</p>}
      </Section>
      {p.status === "listed" && <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: p.h1, serviceType: p.name, description: p.description, provider: { "@id": `${site.url}/#org` }, areaServed: { "@type": "Country", name: "India" }, url: `${site.url}/products/${p.slug}` }} />}
      <Cta message={message} />
    </>
  );
}
