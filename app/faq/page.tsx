import { meta } from "@/lib/seo";
import { faqs } from "@/lib/content";
import { PageHead, Section, Cta } from "@/components/Blocks";
import { Faqs } from "@/components/Faqs";

export const metadata = meta("Label & Tag FAQs: MOQ, Artwork, Pricing, Delivery", "Answers about custom labels and hang tags: artwork formats, minimum order quantity, quotations, order process and delivery outside Delhi.", "/faq", true, ["label MOQ", "woven label artwork format", "hang tag order process", "label delivery India", "label price per piece"]);

export default function Faq() {
  return (
    <>
      <PageHead h1="Frequently Asked Questions" lead="Quick answers before you enquire. Anything order-specific is confirmed in your quotation." crumbs={[["FAQs", "/faq"]]} />
      <Section><Faqs items={faqs} /></Section>
      <Cta />
    </>
  );
}
