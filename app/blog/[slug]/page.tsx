import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost } from "@/lib/blog";
import { getProduct } from "@/lib/products";
import { meta } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHead, Section, ProductCards, Cta, JsonLd } from "@/components/Blocks";
import { Faqs } from "@/components/Faqs";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props) {
  const p = getPost((await params).slug);
  return p ? meta(p.title, p.description, `/blog/${p.slug}`, true, p.keywords) : {};
}

export default async function Post({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const others = posts.filter((x) => x.slug !== p.slug);
  return (
    <>
      <PageHead h1={p.h1} lead={p.description} crumbs={[["Guides", "/blog"], [p.title, `/blog/${p.slug}`]]}>
        <p className="small">Published {new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {p.read}</p>
      </PageHead>
      <Section>
        <article className="wrap narrow prose">
          <p className="lead">{p.intro}</p>
          {p.sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p?.map((x) => <p key={x}>{x}</p>)}
              {s.list && <ul className="ticks">{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
            </div>
          ))}
        </article>
      </Section>
      <Section tone="tint" title="Frequently asked questions"><Faqs items={p.faqs} /></Section>
      <Section title="Products mentioned in this guide"><ProductCards list={p.products.map((s) => getProduct(s)!)} /></Section>
      <Section tone="tint" title="More guides">
        <ul className="inlinelinks">{others.map((o) => <li key={o.slug}><Link className="link" href={`/blog/${o.slug}`}>{o.title}</Link></li>)}</ul>
      </Section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.description, datePublished: p.date, dateModified: p.date,
        author: { "@id": `${site.url}/#org` }, publisher: { "@id": `${site.url}/#org` }, mainEntityOfPage: `${site.url}/blog/${p.slug}`, image: `${site.url}/og.png` }} />
      <Cta />
    </>
  );
}
