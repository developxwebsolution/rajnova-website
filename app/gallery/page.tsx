import { meta } from "@/lib/seo";
import { PageHead, Section, Cta } from "@/components/Blocks";
import { Gallery } from "@/components/Gallery";
import { SampleGallery } from "@/components/SampleGallery";

export const metadata = meta("Label & Tag Gallery: Woven Labels, Patches, Badges", "Photos of woven label, centre-fold label, leather patch and woven badge samples. Ask RAJNOVA for samples and a quotation for your garment brand.", "/gallery", true, ["woven label samples", "woven label designs", "leather patch labels", "woven badges", "garment label gallery", "hang tag designs"]);

export default function Page() {
  return (
    <>
      <PageHead h1="Gallery of Label and Tag Samples" lead="Photos of woven labels, centre-fold labels, leather patches and badges from our sample book. Tap a photo to see it larger, or message us for samples and a quotation." crumbs={[["Gallery", "/gallery"]]} />
      <Section tone="tint"><SampleGallery /></Section>
      <Section title="Common label and tag formats" intro="Illustrations of the other formats we quote. These are drawings, not photographs.">
        <Gallery />
      </Section>
      <Cta />
    </>
  );
}
