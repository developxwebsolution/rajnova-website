import { meta } from "@/lib/seo";
import { site, fullAddress } from "@/lib/site";
import { PageHead, Section, ContactList } from "@/components/Blocks";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = meta("Contact Label & Tag Manufacturer in Janakpuri, Delhi", "Call or WhatsApp RAJNOVA on +91 96255 08434, or visit our office in Asalatpur Village, Janakpuri, New Delhi 110058. Please call before visiting.", "/contact", true, ["labels manufacturer Janakpuri", "label supplier contact number Delhi", "RAJNOVA phone", "RAJNOVA address"]);

export default function Contact() {
  const q = encodeURIComponent(fullAddress);
  return (
    <>
      <PageHead h1="Contact RAJNOVA" lead="Call, message or send the form. Please call before visiting the office." crumbs={[["Contact Us", "/contact"]]} />
      <Section>
        <div className="split">
          <div>
            <h2>Reach us</h2><ContactList />
            <div className="actions"><a href={`tel:${site.phone}`} className="btn primary">Call now</a><a className="btn ghost" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">Get directions</a></div>
            <iframe className="map" title={`Map showing ${fullAddress}`} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div><h2>Send an enquiry</h2><QuoteForm compact /></div>
        </div>
      </Section>
    </>
  );
}
