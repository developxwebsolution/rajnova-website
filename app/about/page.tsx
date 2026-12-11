import Link from "next/link";
import { meta } from "@/lib/seo";
import { PageHead, Section, Process, Strengths, Cta } from "@/components/Blocks";
import { industries } from "@/lib/content";

export const metadata = meta("About Us: Garment Label & Tag Business in Delhi", "About RAJNOVA Labels & Tags Co., Janakpuri, New Delhi: how we work with clothing brands, garment makers and exporters on woven labels, care labels and hang tags.", "/about", true, ["about RAJNOVA", "label and tag company Delhi", "garment trims supplier Janakpuri", "labels design support"]);

export default function About() {
  return (
    <>
      <PageHead h1="About RAJNOVA" lead="Crafting Identity. Defining Brands. A custom labels and tags business in Janakpuri, New Delhi, helping garment brands put their name on what they make." crumbs={[["About Us", "/about"]]} />
      <Section>
        <div className="split">
          <h2>What we do</h2>
          <div>
            <p>RAJNOVA Labels &amp; Tags Co. takes enquiries for woven labels, printed labels, wash care labels, satin and cotton labels, hang tags, jeans tags and garment tags.</p>
            <p>Our work starts with your garment: what it is, who wears it and what the label has to say. From there we discuss material, size and layout, and you approve the design before production.</p>
            <p>We want a small boutique and a large garment unit to get the same clear conversation about what is possible, what it will cost and what we still need to confirm.</p>
            <p><Link href="/products" className="link">See all products</Link></p>
          </div>
        </div>
      </Section>
      <Section tone="dark" title="Design and approval workflow"><Process /></Section>
      <Section title="How we work with you"><Strengths /></Section>
      <Section tone="tint" title="Who we serve">
        <ul className="chips">{industries.map((i) => <li key={i.name}><Link href="/industries">{i.name}</Link></li>)}</ul>
      </Section>
      <Cta />
    </>
  );
}
