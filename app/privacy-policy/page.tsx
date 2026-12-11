import { meta } from "@/lib/seo";
import { site, fullAddress } from "@/lib/site";
import { PageHead } from "@/components/Blocks";

export const metadata = meta("Privacy Policy", "How RAJNOVA handles the details you send through this website.", "/privacy-policy", true, ["RAJNOVA privacy policy"]);

export default function Privacy() {
  return (
    <>
      <PageHead h1="Privacy Policy" lead="How we handle details you send through this website." crumbs={[["Privacy Policy", "/privacy-policy"]]} />
      <section className="section"><div className="wrap narrow">
        <h2>What we collect</h2><p>Details you enter in an enquiry form: name, business name, mobile number, email, city, product requirement and any file you upload.</p>
        <h2>Why we use it</h2><p>To reply to your enquiry, prepare a quotation and handle any resulting order. We do not sell your details.</p>
        <h2>Service providers</h2><p>Website hosting and email or form delivery providers process enquiries on our behalf. WhatsApp and the embedded Google Map are governed by their providers&apos; own policies.</p>
        <h2>Analytics</h2><p>If analytics is enabled, Google Analytics may set cookies and record page visits, button clicks and form submissions. We do not send your name or contact details in those events.</p>
        <h2>Retention and your choices</h2><p>We keep enquiry details only as long as needed for the enquiry, order and legal record-keeping. You can ask us to access, correct or delete them.</p>
        <h2>Contact</h2><p>{site.name}, {fullAddress}. Phone: <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>.</p>
      </div></section>
    </>
  );
}
