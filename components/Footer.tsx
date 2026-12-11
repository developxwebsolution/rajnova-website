import Link from "next/link";
import { site, nav } from "@/lib/site";
import { products } from "@/lib/products";
import { locations } from "@/lib/locations";
import { states } from "@/lib/states";
import { ContactList } from "./Blocks";
import { SocialLinks } from "./Social";
import { T } from "./Lang";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap cols">
        <div>{/* eslint-disable-next-line @next/next/no-img-element */}<img className="footlogo" src="/brand/logo-full.png" alt={`${site.name} ${site.tagline}`} width={1000} height={524} loading="lazy" /><p>Custom labels and tags for clothing brands and garment businesses, from our office in Janakpuri, New Delhi.</p><ContactList /><p className="followus"><T en="Follow us" hi="हमें फ़ॉलो करें" /></p><SocialLinks />
          <p><a className="btn ghost small catalog" href="/RAJNOVA-Labels-Tags-Catalogue.pdf" target="_blank" rel="noopener"><Icon name="download" size={16} /><T en="Download catalogue (PDF)" hi="कैटलॉग डाउनलोड करें (PDF)" /></a></p></div>
        <nav aria-label="Products"><h2><T en="Products" hi="प्रोडक्ट्स" /></h2><ul>{products.filter((p) => p.status === "listed").map((p) => <li key={p.slug}><Link href={`/products/${p.slug}`}>{p.name}</Link></li>)}</ul></nav>
        <nav aria-label="Pages"><h2><T en="Company" hi="कंपनी" /></h2><ul>
          {nav.map((n) => <li key={n.href}><Link href={n.href}><T en={n.label} hi={n.hi} /></Link></li>)}
          <li><Link href="/get-a-quote"><T en="Get a Quote" hi="कोटेशन पाएं" /></Link></li><li><Link href="/label-designer"><T en="Label Designer" hi="लेबल डिज़ाइनर" /></Link></li><li><Link href="/faq">FAQs</Link></li>
        </ul></nav>
        <nav aria-label="Service areas"><h2><T en="Service areas" hi="सर्विस एरिया" /></h2><ul>
          {locations.slice(0, 8).map((l) => <li key={l.slug}><Link href={`/locations/${l.slug}`}>{l.city}</Link></li>)}
          <li><Link href="/labels-and-tags-supplier-in-india">Supply across India</Link></li>
          <li><Link href="/service-areas">All service areas</Link></li>
        </ul></nav>
      </div>
      <div className="wrap allcities">
        <h2><T en="Labels & tags supplier by state" hi="राज्य के अनुसार लेबल और टैग सप्लायर" /></h2>
        <ul>{states.map((x) => <li key={x.slug}><Link href={`/states/${x.slug}`}>{x.name}</Link></li>)}</ul>
      </div>
      <div className="wrap allcities">
        <h2><T en="Labels & tags supplier in" hi="इन शहरों में लेबल और टैग सप्लायर" /></h2>
        <ul>{locations.map((l) => <li key={l.slug}><Link href={`/locations/${l.slug}`}>{l.city}</Link></li>)}</ul>
      </div>
      <div className="wrap base">
        <ul>
          <li><a href={site.google} target="_blank" rel="noopener noreferrer">Google Business Profile</a></li>
          <li><a href={site.justdial} target="_blank" rel="noopener noreferrer">Justdial listing</a></li>
                    <li><Link href="/privacy-policy">Privacy Policy</Link></li>
          <li><Link href="/terms">Terms &amp; Conditions</Link></li>
        </ul>
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="credit"><a href="https://developxweb.com/" target="_blank" rel="noopener">Designed &amp; Developed by DevelopX Web</a></p>
      </div>
    </footer>
  );
}
