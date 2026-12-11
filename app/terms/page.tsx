import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHead } from "@/components/Blocks";

export const metadata = meta("Terms & Conditions", "Terms for using the RAJNOVA website and sending enquiries.", "/terms", true, ["RAJNOVA terms"]);

export default function Terms() {
  return (
    <>
      <PageHead h1="Terms & Conditions" lead="Terms for using this website and sending enquiries." crumbs={[["Terms & Conditions", "/terms"]]} />
      <section className="section"><div className="wrap narrow">
        <h2>Enquiries and quotations</h2><p>Sending an enquiry does not create an order. Price, quantity, specification, payment, timeline and delivery are those agreed in writing for your order.</p>
        <h2>Designs and approval</h2><p>Check proofs carefully. Your approval confirms spelling, content, size, layout and colours.</p>
        <h2>Colour and material variation</h2><p>Screens, threads, inks and materials reproduce colour differently, so some variation can occur.</p>
        <h2>Your artwork</h2><p>You confirm that you own, or are authorised to use, any logo, brand name or artwork you send.</p>
        <h2>Label content</h2><p>You are responsible for the accuracy of care instructions, composition and other statements, and for compliance in the markets where you sell.</p>
        <h2>Website content</h2><p>Illustrations show formats and are not photographs of finished products. Product availability is confirmed per enquiry.</p>
        <h2>Contact</h2><p>{site.name}: <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.</p>
      </div></section>
    </>
  );
}
