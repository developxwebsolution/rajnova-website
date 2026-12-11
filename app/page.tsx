import Link from "next/link";
import { meta } from "@/lib/seo";
import { site, waLink, heroPhoto } from "@/lib/site";
import { locations } from "@/lib/locations";
import { Section, ProductCards, Process, Strengths, Reviews, Cta } from "@/components/Blocks";
import { SampleGallery } from "@/components/SampleGallery";
import { LabelPreview } from "@/components/LabelPreview";
import { Icon } from "@/components/Icon";
import { T } from "@/components/Lang";

export const metadata = { ...meta("Labels & Tags Manufacturer in India | RAJNOVA Labels & Tags Co.", "Custom woven labels, printed labels, wash care labels and hang tags for clothing brands. Delivery across India in 5 to 7 days, depending on location. RAJNOVA, Janakpuri, New Delhi.", "/", true, ["woven labels manufacturer in Delhi", "garment label manufacturer Janakpuri", "custom hang tags India", "clothing brand labels", "label supplier Delhi NCR", "get labels quote"]), title: { absolute: "Woven Labels & Hang Tags Manufacturer in Delhi | RAJNOVA" } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <img className="herologo" style={{ width: "min(240px, 62%)", height: "auto" }} src="/brand/logo-full.png" alt={`${site.name} ${site.tagline}`} width={1000} height={524} fetchPriority="high" />
            <h1><T en="Premium Labels & Tags That Define Your Brand." hi="आपके ब्रांड की पहचान बनाने वाले प्रीमियम लेबल और टैग।" /></h1>
            <p className="lead"><T en="Custom woven labels, printed labels, wash care labels and hang tags." hi="कस्टम वोवन लेबल, प्रिंटेड लेबल, वॉश केयर लेबल और हैंग टैग।" /></p>
            <div className="actions">
              <Link href="/get-a-quote" className="btn primary"><T en="Get a Free Quote" hi="फ्री कोटेशन पाएं" /></Link>
              <Link href="/products" className="btn light"><T en="Explore Our Products" hi="हमारे प्रोडक्ट्स देखें" /></Link>
              <a href={waLink()} className="btn wa" target="_blank" rel="noopener noreferrer"><Icon name="wa" /><T en="WhatsApp us" hi="हमें व्हाट्सऐप करें" /></a>
            </div>
          </div>
          {heroPhoto ? (
            <div className="stage photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="shot" src={heroPhoto.src} alt={heroPhoto.alt} width={1600} height={1200} fetchPriority="high" />
            </div>
          ) : (
            <div className="stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-full.png" alt={`${site.name} ${site.tagline}`} width={1000} height={524} fetchPriority="high" />
            </div>
          )}
        </div>
      </section>

      <section className="truststrip" aria-label="Why brands choose RAJNOVA">
        <div className="wrap"><ul>
          <li><span className="ico2"><Icon name="check" size={18} /></span><T en="Woven, printed, care labels & tags" hi="वोवन, प्रिंटेड, केयर लेबल और टैग" /></li>
          <li><span className="ico2"><Icon name="check" size={18} /></span><T en="Design support, approval first" hi="डिज़ाइन में मदद, पहले आपकी मंज़ूरी" /></li>
          <li><span className="ico2"><Icon name="check" size={18} /></span><T en="Delivery across India, 5 to 7 days" hi="पूरे भारत में डिलीवरी, 5 से 7 दिन" /></li>
          <li><span className="ico2"><Icon name="check" size={18} /></span><T en="Direct call & WhatsApp" hi="सीधे कॉल और व्हाट्सऐप" /></li>
        </ul></div>
      </section>

      <section className="section dark designer-teaser">
        <div className="wrap split">
          <div className="reveal">
            <p className="eyebrow"><T en="New" hi="नया" /></p>
            <h2><T en="See your brand on a woven label" hi="अपने ब्रांड को वोवन लेबल पर देखें" /></h2>
            <p><T en="Type your brand name, pick colours and fold, and get a preview in seconds. Send it to us for a quotation." hi="अपना ब्रांड नाम लिखें, रंग और फोल्ड चुनें और तुरंत प्रीव्यू देखें। फिर कोटेशन के लिए हमें भेजें।" /></p>
            <div className="actions">
              <Link href="/label-designer" className="btn primary"><T en="Try the label designer" hi="लेबल डिज़ाइनर आज़माएं" /></Link>
              <a href="/RAJNOVA-Labels-Tags-Catalogue.pdf" target="_blank" rel="noopener" className="btn light"><Icon name="download" size={18} /><T en="Download catalogue" hi="कैटलॉग डाउनलोड करें" /></a>
            </div>
          </div>
          <div className="reveal"><LabelPreview compact /></div>
        </div>
      </section>

      <Section title={<T en="Sample Labels & Tags" hi="सैंपल लेबल और टैग" />}>
        <SampleGallery limit={12} showFilters={false} />
        <div className="actions" style={{ marginTop: 8 }}><Link href="/gallery" className="btn primary"><T en="See all samples" hi="सभी सैंपल देखें" /></Link></div>
      </Section>

      <Section tone="tint" title={<T en="Our Products" hi="हमारे प्रोडक्ट्स" />}>
        <ProductCards />
      </Section>

      <Section title={<T en="Why Choose RAJNOVA?" hi="RAJNOVA ही क्यों?" />}><Strengths /></Section>

      <Section tone="dark" title={<T en="How It Works" hi="यह कैसे काम करता है" />}><Process /></Section>

      <Section tone="tint" title={<T en="What Our Customers Say" hi="हमारे ग्राहक क्या कहते हैं" />}><Reviews /><p className="reviewcta"><a className="btn ghost" href={site.google} target="_blank" rel="noopener noreferrer"><Icon name="star" size={18} /><T en="Review us on Google" hi="Google पर रिव्यू दें" /></a></p></Section>

      <Section title={<T en="Labels & Tags Supplier in Your City" hi="आपके शहर में लेबल और टैग सप्लायर" />}>
        <ul className="citygrid">{locations.map((l) => <li key={l.slug}><Link href={`/locations/${l.slug}`}><Icon name="pin" size={16} />{l.city}</Link></li>)}</ul>
      </Section>

      <Cta />
    </>
  );
}
