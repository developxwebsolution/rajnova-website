import Link from "next/link";
import { site, waLink, ratings, testimonials, fullAddress } from "@/lib/site";
import { products, type Product } from "@/lib/products";
import { steps, strengths } from "@/lib/content";
import { Visual } from "./Visual";
import { Icon } from "./Icon";
import { ReviewSlider, type Slide } from "./ReviewSlider";
import { T } from "./Lang";

export const JsonLd = ({ data }: { data: object }) =>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;

export function PageHead({ h1, lead, crumbs, children }: { h1: string; lead: string; crumbs: [string, string][]; children?: React.ReactNode }) {
  const all: [string, string][] = [["Home", "/"], ...crumbs];
  return (
    <section className="pagehead">
      <div className="wrap">
        <nav aria-label="Breadcrumb"><ol className="crumbs">
          {all.map(([label, href], i) => <li key={href}>{i === all.length - 1 ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}</li>)}
        </ol></nav>
        <h1>{h1}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + (href === "/" ? "" : href) })) }} />
    </section>
  );
}

export function Section({ title, intro, tone = "", children }: { title?: React.ReactNode; intro?: React.ReactNode; tone?: "" | "tint" | "dark"; children: React.ReactNode }) {
  return (
    <section className={`section ${tone}`}>
      <div className="wrap">
        {title && <div className="head reveal"><h2>{title}</h2>{intro && <p>{intro}</p>}</div>}
        {children}
      </div>
    </section>
  );
}

export function ProductCards({ list = products }: { list?: Product[] }) {
  return (
    <div className="grid cards">
      {list.map((p, i) => (
        <article className="card reveal" key={p.slug} style={{ "--i": i % 3 } as React.CSSProperties}>
          <Visual product={p} />
          <div className="body">
            <h3>{p.name}</h3>
            {p.status === "enquiry" && <p className="badge">Availability to be confirmed</p>}
            <p>{p.card}</p>
            <div className="links">
              <Link href={`/products/${p.slug}`} className="link">View details<span className="sr"> about {p.name}</span></Link>
              <Link href={`/get-a-quote?product=${encodeURIComponent(p.name)}`} className="btn ghost small">Get a quote<span className="sr"> for {p.name}</span></Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export const Process = () => (
  <ol className="process reveal">
    {steps.map(([t, d], i) => <li key={t} style={{ "--i": i } as React.CSSProperties}><span className="num">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
  </ol>
);

export const Strengths = () => (
  <dl className="strengths">{strengths.map(([t, d]) => <div className="reveal" key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
);

export function Reviews() {
  const slides: Slide[] = [
    ...testimonials.map((t) => ({ kind: "quote" as const, ...t })),
    ...ratings.map((r) => ({ kind: "platform" as const, platform: r.platform, href: r.href, rating: r.rating, count: r.count, checkedOn: r.checkedOn })),
  ];
  return <ReviewSlider slides={slides} />;
}

export const Cta = ({ title, text, message }: { title?: string; text?: string; message?: string }) => (
  <section className="cta">
    <div className="wrap reveal">
      <h2>{title ?? <T en="Ready to Give Your Brand a Premium Identity?" hi="अपने ब्रांड को प्रीमियम पहचान देने के लिए तैयार हैं?" />}</h2>
      <p>{text ?? <T en="Share your requirements with RAJNOVA and let's create custom labels and tags for your business." hi="अपनी ज़रूरत RAJNOVA को बताइए, हम आपके बिज़नेस के लिए कस्टम लेबल और टैग बनाएंगे।" />}</p>
      <div className="actions">
        <Link href="/get-a-quote" className="btn primary"><T en="Get a Free Quote" hi="फ्री कोटेशन पाएं" /></Link>
        <a href={waLink(message)} className="btn wa" target="_blank" rel="noopener noreferrer"><Icon name="wa" /><T en="Chat on WhatsApp" hi="व्हाट्सऐप पर चैट करें" /></a>
      </div>
    </div>
  </section>
);

export const ContactList = () => (
  <ul className="contactlist">
    <li><Icon name="pin" /><address>{fullAddress}</address></li>
    <li><Icon name="phone" /><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></li>
    <li><Icon name="wa" /><a href={waLink()} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></li>
    {site.hours && <li>{site.hours}</li>}
  </ul>
);
