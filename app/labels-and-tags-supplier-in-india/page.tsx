import Link from "next/link";
import { meta } from "@/lib/seo";
import { states, delivery } from "@/lib/states";
import { products } from "@/lib/products";
import { site, waLink } from "@/lib/site";
import { PageHead, Section, ProductCards, Cta, JsonLd } from "@/components/Blocks";
import { Faqs } from "@/components/Faqs";
import { Icon } from "@/components/Icon";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = meta("Labels and Tags Supplier in India: Delivery Across India", "RAJNOVA Labels & Tags Co. supplies woven labels, printed labels, wash care labels and hang tags across India, with delivery across India in 5 to 7 days, depending on location. Get a free quote.", "/labels-and-tags-supplier-in-india", true,
  ["labels manufacturer in India", "woven label manufacturer India", "garment tags supplier India", "hang tags manufacturer India", "wash care label supplier India", "custom labels for clothing brands India"]);

const faqs = [
  { q: "Do you supply across India?", a: `Yes. We supply labels and tags to any city in India by courier from New Delhi. Delivery takes ${delivery} by courier, depending on your location, and is confirmed in your quotation.` },
  { q: "How do I place an order from another city?", a: "Send your artwork, size and quantity on WhatsApp or the quote form. We share a design for approval, and after you approve we produce and dispatch." },
  { q: "Can I see a sample before ordering?", a: "You can request a sample from a product page. We will tell you what is available for your design." },
  { q: "Which labels and tags do you make?", a: "Woven labels, printed labels, wash care labels, satin and cotton labels, clothing labels, hang tags, jeans tags and garment tags." },
];
const steps = [["Send your requirement", "Product, size, quantity and artwork, by WhatsApp or the quote form."], ["Approve the design", "We send the design and quotation. You check the spelling, colours and size."], ["We produce and dispatch", "After your approval we make your order and send it by courier."], ["Delivery by courier", "Delivered anywhere in India in " + delivery + ", depending on your location. Timing is confirmed in the quotation."]];

export default function Page() {
  const list = products.filter((p) => p.status === "listed").slice(0, 6);
  return (
    <>
      <PageHead h1="Labels and Tags Supplier in India" lead={`Woven labels, printed labels, care labels and hang tags for clothing brands, delivered across India in ${delivery}, depending on your city.`} crumbs={[["India", "/labels-and-tags-supplier-in-india"]]}>
        <div className="actions"><a href="#quote" className="btn primary">Get a free quote</a><a href={waLink("Hello RAJNOVA, I need labels and tags. Please share details.")} className="btn wa" target="_blank" rel="noopener noreferrer">WhatsApp us</a></div>
      </PageHead>
      <Section>
        <div className="split">
          <div><h2>Nationwide supply from Delhi</h2><p>RAJNOVA Labels & Tags Co. is based in Janakpuri, New Delhi, and works with garment businesses across India. Designs are approved online and orders are sent by courier, so your location does not slow you down.</p><p>Whether you are a new clothing brand, a boutique, a manufacturer or an exporter, tell us what the label must do and we will suggest the right type.</p></div>
          <div><h2>How it works</h2><ul className="ticks">{steps.map(([t, d], i) => <li key={t}><strong>{i + 1}. {t}.</strong> {d}</li>)}</ul></div>
        </div>
      </Section>
      <Section tone="tint" title="Our products"><ProductCards list={list} /></Section>
      <Section title="Choose your state"><ul className="chips">{states.map((s) => <li key={s.slug}><Link href={`/states/${s.slug}`}>{s.name}</Link></li>)}</ul><p><Link href="/service-areas" className="link"><Icon name="pin" size={16} /> All city guides</Link></p></Section>
      <Section tone="tint" title="Questions about supply across India"><Faqs items={faqs} /></Section>
      <section className="section" id="quote"><div className="wrap narrow"><h2>Send your requirement</h2><QuoteForm compact /></div></section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Labels and tags supply across India", serviceType: "Custom garment labels and tags", provider: { "@id": `${site.url}/#org` }, areaServed: { "@type": "Country", name: "India" }, url: `${site.url}/labels-and-tags-supplier-in-india` }} />
      <Cta />
    </>
  );
}
