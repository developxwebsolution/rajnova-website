"use client";
import Link from "next/link";
import { useId, useState } from "react";
import { waLink } from "@/lib/site";
import { track } from "./Effects";
import { Icon } from "./Icon";
import { useT } from "./Lang";

const labelColours = [
  { id: "plum", name: "Plum", hex: "#462338" }, { id: "black", name: "Black", hex: "#16131a" }, { id: "navy", name: "Navy", hex: "#1f3250" },
  { id: "maroon", name: "Maroon", hex: "#6b1d2a" }, { id: "olive", name: "Olive", hex: "#4a5030" }, { id: "cream", name: "Cream", hex: "#efe6d3" }, { id: "white", name: "White", hex: "#fbfaf7" },
];
const threads = [
  { id: "gold", name: "Gold", hex: "#d1ae6c" }, { id: "silver", name: "Silver", hex: "#c9ced6" }, { id: "white", name: "White", hex: "#ffffff" },
  { id: "black", name: "Black", hex: "#16131a" }, { id: "ivory", name: "Ivory", hex: "#f0e6cf" }, { id: "red", name: "Red", hex: "#c0392b" },
];
const folds = [{ id: "straight", name: "Straight cut" }, { id: "end", name: "End fold" }, { id: "centre", name: "Centre fold" }];
const fonts = [
  { id: "serif", name: "Classic serif", css: "var(--font-serif), Georgia, serif", weight: 600, caps: false },
  { id: "sans", name: "Modern sans", css: "var(--font-sans), system-ui, sans-serif", weight: 700, caps: true },
];

/** Approximate on-screen illustration of a woven label. Final thread shades and weave are confirmed in the approval proof. */
export function LabelPreview({ compact = false }: { compact?: boolean }) {
  const t = useT();
  const uid = useId().replace(/:/g, "");
  const [brand, setBrand] = useState("YOUR BRAND");
  const [tagline, setTagline] = useState("EST. 2026");
  const [bg, setBg] = useState(labelColours[0]);
  const [th, setTh] = useState(threads[0]);
  const [fold, setFold] = useState(folds[0].id);
  const [font, setFont] = useState(fonts[0]);

  const name = font.caps ? brand.toUpperCase() : brand;
  const len = Math.max(name.length, 4);
  const size = Math.max(16, Math.min(44, 296 / (len * 0.72)));
  const dark = !["cream", "white"].includes(bg.id);
  const summary = `Brand text: "${brand}"${tagline ? `, line 2: "${tagline}"` : ""}; label colour: ${bg.name}; thread: ${th.name}; fold: ${folds.find((f) => f.id === fold)!.name}; style: ${font.name}.`;
  const quoteHref = `/get-a-quote?product=${encodeURIComponent("Custom Woven Labels")}&details=${encodeURIComponent(`Label designer preview. ${summary}`)}`;
  const wa = waLink(`Hello RAJNOVA, I would like a quotation for custom woven labels. ${summary}`);
  const sw = (list: { id: string; name: string; hex: string }[], cur: string, set: (x: { id: string; name: string; hex: string }) => void, label: string) => (
    <fieldset className="swatches"><legend>{label}</legend>
      {list.map((c) => <label key={c.id} title={c.name}><input type="radio" name={`${uid}-${label}`} checked={cur === c.id} onChange={() => set(c)} /><span style={{ background: c.hex }} /><em className="sr">{c.name}</em></label>)}
    </fieldset>
  );

  return (
    <div className={compact ? "lp compact" : "lp"}>
      <figure className="lpview">
        <svg viewBox="0 0 400 170" role="img" aria-label={`Preview of a ${bg.name} woven label reading ${brand}`}>
          <defs>
            <pattern id={`${uid}w`} width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1h4M0 3h4" stroke={dark ? "#fff" : "#000"} strokeOpacity=".07" /><path d="M1 0v4M3 0v4" stroke={dark ? "#fff" : "#000"} strokeOpacity=".04" /></pattern>
            <linearGradient id={`${uid}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".18" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".18" /></linearGradient>
          </defs>
          <rect x="30" y="25" width="340" height="120" rx={fold === "straight" ? 2 : 3} fill={bg.hex} />
          <rect x="30" y="25" width="340" height="120" rx={fold === "straight" ? 2 : 3} fill={`url(#${uid}w)`} />
          <rect x="30" y="25" width="340" height="120" fill={`url(#${uid}s)`} />
          <rect x="40" y="35" width="320" height="100" fill="none" stroke={th.hex} strokeOpacity=".55" strokeWidth="1.2" strokeDasharray="5 4" />
          {fold === "end" && <><path d="M30 25v120" stroke="#000" strokeOpacity=".25" strokeWidth="2" /><path d="M370 25v120" stroke="#000" strokeOpacity=".25" strokeWidth="2" /></>}
          {fold === "centre" && <path d="M200 25v120" stroke="#000" strokeOpacity=".28" strokeWidth="2" strokeDasharray="3 3" />}
          <text x="200" y={tagline ? 88 : 95} textAnchor="middle" fill={th.hex} fontSize={size} fontWeight={font.weight} letterSpacing={font.caps ? 2 : 0.5} style={{ fontFamily: font.css }}>{name}</text>
          {tagline && <text x="200" y="118" textAnchor="middle" fill={th.hex} fillOpacity=".85" fontSize="12" letterSpacing="3" style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}>{tagline.toUpperCase()}</text>}
        </svg>
        <figcaption>{t("Illustration. Thread shades and weave are confirmed in your approval proof.", "यह सिर्फ़ चित्र है। धागे के शेड और बुनाई आपकी मंज़ूरी वाले प्रूफ़ में पक्की की जाती है।")}</figcaption>
      </figure>
      <div className="lpcontrols">
        <label className="field"><span>{t("Brand name", "ब्रांड नाम")}</span><input value={brand} maxLength={22} onChange={(e) => setBrand(e.target.value)} /></label>
        <label className="field"><span>{t("Second line", "दूसरी लाइन")} <em>({t("optional", "वैकल्पिक")})</em></span><input value={tagline} maxLength={28} onChange={(e) => setTagline(e.target.value)} /></label>
        {sw(labelColours, bg.id, setBg, t("Label colour", "लेबल का रंग"))}
        {sw(threads, th.id, setTh, t("Thread colour", "धागे का रंग"))}
        {!compact && <>
          <fieldset className="pills"><legend>{t("Fold", "फोल्ड")}</legend>{folds.map((f) => <label key={f.id}><input type="radio" name={`${uid}-fold`} checked={fold === f.id} onChange={() => setFold(f.id)} /><span>{f.name}</span></label>)}</fieldset>
          <fieldset className="pills"><legend>{t("Lettering", "अक्षर शैली")}</legend>{fonts.map((f) => <label key={f.id}><input type="radio" name={`${uid}-font`} checked={font.id === f.id} onChange={() => setFont(f)} /><span>{f.name}</span></label>)}</fieldset>
        </>}
        <div className="actions">
          <Link href={quoteHref} className="btn primary" onClick={() => track("label_designer_quote", { colour: bg.id, thread: th.id })}>{t("Get a quote for this label", "इस लेबल का कोटेशन पाएं")}</Link>
          <a href={wa} className="btn wa" target="_blank" rel="noopener noreferrer" onClick={() => track("label_designer_whatsapp")}><Icon name="wa" />{t("Send on WhatsApp", "व्हाट्सऐप पर भेजें")}</a>
        </div>
        {compact && <p className="small"><Link href="/label-designer" className="link">{t("More options: fold and lettering", "और विकल्प: फोल्ड और अक्षर शैली")}</Link></p>}
      </div>
    </div>
  );
}
