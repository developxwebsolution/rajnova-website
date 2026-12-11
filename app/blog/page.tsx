import Link from "next/link";
import { meta } from "@/lib/seo";
import { posts } from "@/lib/blog";
import { PageHead, Section, Cta } from "@/components/Blocks";

export const metadata = meta("Label & Tag Guides for Clothing Brands", "Practical guides on woven vs printed labels, wash care labels and how to order custom labels and hang tags, from RAJNOVA, New Delhi.", "/blog", true, ["label guides", "clothing label tips", "woven label guide", "hang tag guide"]);

export default function Blog() {
  return (
    <>
      <PageHead h1="Label and Tag Guides" lead="Plain-language guides to help you choose, plan and order labels and tags for your clothing brand." crumbs={[["Guides", "/blog"]]} />
      <Section tone="tint">
        <div className="grid cards">
          {posts.map((p) => (
            <article className="card plain reveal" key={p.slug}><div className="body">
              <p className="small">{p.read}</p>
              <h2><Link href={`/blog/${p.slug}`}>{p.title}</Link></h2>
              <p>{p.description}</p>
              <Link href={`/blog/${p.slug}`} className="link">Read the guide<span className="sr">: {p.title}</span></Link>
            </div></article>
          ))}
        </div>
      </Section>
      <Cta />
    </>
  );
}
