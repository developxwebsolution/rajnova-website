import Link from "next/link";
import { meta } from "@/lib/seo";
import { locations, markets, locationForCity } from "@/lib/locations";
import { states } from "@/lib/states";
import { PageHead, Section, Cta } from "@/components/Blocks";

export const metadata = meta("Labels & Tags Supplier Across India: City Guides", "RAJNOVA supplies woven labels, care labels and hang tags to Delhi NCR, Mumbai, Pune, Kolkata, Tiruppur, Ludhiana and more. Pick your city for local guidance.", "/service-areas", true, ["labels manufacturer near me", "garment labels supplier in India", "label manufacturer Delhi NCR", "hang tags supplier by city"]);

export default function Areas() {
  return (
    <>
      <PageHead h1="Labels and Tags Across India" lead="Our office is in Janakpuri, New Delhi. We supply across India by courier. Delivery takes 5 to 7 days, depending on your location." crumbs={[["Service Areas", "/service-areas"]]} />
      <Section title="By state" intro="Delivery across India takes 5 to 7 days, depending on your location."><ul className="chips">{states.map((x) => <li key={x.slug}><Link href={`/states/${x.slug}`}>{x.name}</Link></li>)}</ul><p><Link href="/labels-and-tags-supplier-in-india" className="link">Supply across India</Link></p></Section>
      <Section tone="tint" title="City guides">
        <div className="grid cards">{locations.map((l) => (
          <article className="card plain reveal" key={l.slug}><div className="body"><h3><Link href={`/locations/${l.slug}`}>{l.h1}</Link></h3><p>{l.description}</p></div></article>
        ))}</div>
      </Section>
      <Section title="Markets we take enquiries from" intro="Delivery time and charges are confirmed in each quotation.">
        {Object.entries(markets).map(([region, cities]) => <div key={region}><h3>{region}</h3><ul className="chips">{cities.map((c) => { const l = locationForCity(c); return <li key={c}>{l ? <Link href={`/locations/${l.slug}`}>{c}</Link> : <span>{c}</span>}</li>; })}</ul></div>)}
      </Section>
      <Cta />
    </>
  );
}
