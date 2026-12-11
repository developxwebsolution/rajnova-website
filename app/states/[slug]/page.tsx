import Link from "next/link";
import { notFound } from "next/navigation";
import { states, getState, delivery, cityNotes } from "@/lib/states";
import { locationForCity } from "@/lib/locations";
import { getProduct } from "@/lib/products";
import { meta, cityKeywords } from "@/lib/seo";
import { waLink, productMessage, site } from "@/lib/site";
import { PageHead, Section, ProductCards, Cta, JsonLd } from "@/components/Blocks";
import { Icon } from "@/components/Icon";
import { Faqs } from "@/components/Faqs";
import { QuoteForm } from "@/components/QuoteForm";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => states.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: Props) {
  const s = getState((await params).slug);
  return s ? meta(s.title, s.description, `/states/${s.slug}`, true, [...cityKeywords(s.name, s.products.map((p) => getProduct(p)!.name)), ...s.cities.flatMap((c) => [`labels and tags supplier in ${c}`, `woven labels ${c}`, `hang tags ${c}`])]) : {};
}

export default async function StatePage({ params }: Props) {
  const s = getState((await params).slug);
  if (!s) notFound();
  const list = s.products.map((p) => getProduct(p)!);
  const message = productMessage(list[0].name.toLowerCase(), s.name);
  const faqs = [...s.faqs, { q: "Do you deliver to every city in " + s.name + "?", a: `We supply across India by courier. Share your city and PIN code and we will confirm the delivery time, usually ${delivery}, depending on your location.` }];
  return (
    <>
      <PageHead h1={s.h1} lead={s.description} crumbs={[["Service Areas", "/service-areas"], [s.name, `/states/${s.slug}`]]}>
        <div className="actions"><a href="#quote" className="btn primary">Get a quote</a><a href={waLink(message)} className="btn wa" target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a></div>
      </PageHead>
      <Section>
        <div className="split">
          <div><h2>Labels and tags for {s.name}</h2>{s.paras.map((x) => <p key={x}>{x}</p>)}</div>
          <div><h2>Cities we cover here</h2><ul className="citygrid">{s.cities.map((c) => { const l = locationForCity(c); return <li key={c}>{l ? <Link href={`/locations/${l.slug}`}><Icon name="pin" size={16} />{c}</Link> : <a href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}><Icon name="pin" size={16} />{c}</a>}</li>; })}</ul>
            <p><Icon name="check" size={16} /> Delivery across India: {delivery}, depending on location</p></div>
        </div>
      </Section>
      <Section tone="tint" title={`Labels and tags in the main cities of ${s.name}`} intro={`Delivery to all of these takes ${delivery}, depending on location.`}>
        <div className="grid cards">{s.cities.map((c) => { const l = locationForCity(c); return (
          <article className="card plain" key={c} id={c.toLowerCase().replace(/[^a-z]+/g, "-")}><div className="body">
            <h3>Woven labels, hang tags and care labels in {c}</h3>
            <p>{cityNotes[c] ?? `Orders for ${c} are handled by phone and WhatsApp and sent by courier.`}</p>
            <p>{l ? <Link href={`/locations/${l.slug}`}>City guide for {c}</Link> : <a href={waLink(productMessage(list[0].name.toLowerCase(), c))} target="_blank" rel="noopener noreferrer">Enquire for {c} on WhatsApp</a>}</p>
          </div></article>); })}</div>
      </Section>
      <Section title={`Products for ${s.name}`}><ProductCards list={list} /></Section>
      <Section tone="tint" title={`Questions from ${s.name}`}><Faqs items={faqs} /></Section>
      <section className="section" id="quote"><div className="wrap narrow"><h2>Send your {s.name} requirement</h2><QuoteForm city={s.name} product={list[0].name} compact /></div></section>
      <Section title="Other states we supply"><ul className="chips">{states.filter((x) => x.slug !== s.slug).map((x) => <li key={x.slug}><Link href={`/states/${x.slug}`}>{x.name}</Link></li>)}</ul></Section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: s.h1, serviceType: "Custom garment labels and tags", description: s.description, provider: { "@id": `${site.url}/#org` }, areaServed: [{ "@type": "AdministrativeArea", name: s.name }, ...s.cities.map((c) => ({ "@type": "City", name: c }))], url: `${site.url}/states/${s.slug}` }} />
      <Cta message={message} />
    </>
  );
}