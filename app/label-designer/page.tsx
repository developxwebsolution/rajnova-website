import { meta } from "@/lib/seo";
import { PageHead, Section, Cta } from "@/components/Blocks";
import { LabelPreview } from "@/components/LabelPreview";

export const metadata = meta("Woven Label Designer: Preview Your Brand Label", "Type your brand name, choose label colour, thread colour and fold, and preview a custom woven label. Then request a quotation from RAJNOVA, New Delhi.", "/label-designer", true,
  ["woven label designer", "custom label preview", "design your own clothing label", "custom woven label online", "label mockup"]);

export default function Designer() {
  return (
    <>
      <PageHead h1="Woven Label Designer" lead="See roughly how your brand name could look on a woven label. Change colours, fold and lettering, then send the preview to us for a quotation." crumbs={[["Label Designer", "/label-designer"]]} />
      <Section tone="tint"><LabelPreview /></Section>
      <Section title="How to use the preview">
        <ol className="ticks">
          <li>Type your brand name and an optional second line.</li>
          <li>Pick the label colour and thread colour. Thread comes in fixed shades, so the final colour is the closest match.</li>
          <li>Choose a fold and lettering style, then press Get a quote. Your choices are filled into the enquiry for you.</li>
          <li>We discuss size, material and quantity, share a design for your approval, and only then go to production.</li>
        </ol>
        <p className="small">The preview is an illustration. It cannot show the exact weave, thread shine or very fine details. Logos are quoted from your artwork file.</p>
      </Section>
      <Cta />
    </>
  );
}
