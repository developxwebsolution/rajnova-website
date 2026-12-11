import Link from "next/link";
import { notFound } from "next/navigation";
import { locations, getLocation } from "@/lib/locations";
import { getProduct } from "@/lib/products";
import { meta, cityKeywords } from "@/lib/seo";
import { waLink, productMessage, site } from "@/lib/site";
import { PageHead, Section, ProductCards, Cta, JsonLd } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { Faqs } from "@/components/Faqs";
import { QuoteForm } from "@/components/QuoteForm";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => locations.map((l) => ({ slug: l.slug }));
export async function generateMetadata({ params }: Props) {
  const l = getLocation((await params).slug);
  return l ? meta(l.title, l.description, `/locations/${l.slug}`, true, cityKeywords(l.city, l.products.map((s) => getProduct(s)!.name))) : {};
}

export default async function LocationPage({ params }: Props) {
  const l = getLocation((await params).slug);
  if (!l) notFound();
  const list = l.products.map((s) => getProduct(s)!);
  const message = productMessage(list[0].name.toLowerCase(), l.city);
  return (
    <>
      <PageHead h1={l.h1} lead={l.description} crumbs={[["Service Areas", "/service-areas"], [l.city, `/locations/${l.slug}`]]}>
        <div className="actions"><a href="#quote" className="btn primary">Get a quote</a><a href={waLink(message)} className="btn wa" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a></div>
      </PageHead>
      <Section>
        <div className="split">
          <div><h2>Serving {l.city} from New Delhi</h2>{l.local.map((x) => <p key={x}>{x}</p>)}</div>
          <div><h2>Typical needs to tell us about</h2><ul className="ticks">{l.needs.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </Section>
      <Section tone="tint" title={`Products for ${l.city} enquiries`}><ProductCards list={list} /></Section>
      <Section title={`Questions from ${l.city}`}><Faqs items={l.faqs} /><p><Link href="/faq" className="link">General FAQs</Link></p></Section>
      <section className="section tint" id="quote"><div className="wrap narrow"><h2>Send your {l.city} requirement</h2><QuoteForm city={l.city} product={list[0].name} compact /></div></section>
      <Section title="Other cities we serve">
        <ul className="citygrid">{locations.filter((x) => x.slug !== l.slug).map((x) => <li key={x.slug}><Link href={`/locations/${x.slug}`}><Icon name="pin" size={16} />{x.city}</Link></li>)}</ul>
      </Section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: l.h1, serviceType: "Custom garment labels and tags", description: l.description,
        provider: { "@id": `${site.url}/#org` }, areaServed: { "@type": ["Janakpuri", "Gandhi Nagar", "Okhla"].includes(l.city) ? "Place" : "City", name: l.city }, url: `${site.url}/locations/${l.slug}` }} />
      <Cta message={message} />
    </>
  );
}
