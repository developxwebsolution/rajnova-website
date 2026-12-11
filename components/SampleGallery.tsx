"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { samples, sampleGroups, type SampleGroup } from "@/lib/samples";
import { waLink } from "@/lib/site";
import { Icon } from "./Icon";
import { T } from "./Lang";

/** Photo gallery of real sample labels with a category filter and a full-size viewer. */
export function SampleGallery({ limit, showFilters = true }: { limit?: number; showFilters?: boolean }) {
  const [g, setG] = useState<SampleGroup | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<Element | null>(null);
  const shown = (g === "all" ? samples : samples.filter((s) => s.group === g)).slice(0, limit);

  const close = useCallback(() => { setOpen(null); (opener.current as HTMLElement | null)?.focus?.(); }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length)), [shown.length]);

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", key); };
  }, [open, close, step]);

  const cur = open === null ? null : shown[open];
  return (
    <>
      {showFilters && (
        <div className="filters" role="group" aria-label="Filter samples">
          <button aria-pressed={g === "all"} onClick={() => setG("all")}><T en="All" hi="सभी" /></button>
          {sampleGroups.map((x) => <button key={x.id} aria-pressed={g === x.id} onClick={() => setG(x.id)}><T en={x.en} hi={x.hi} /></button>)}
        </div>
      )}
      <ul className="samples">
        {shown.map((s, i) => (
          <li key={s.slug}>
            <button className="sample" onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }} aria-label={`View larger: ${s.alt}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/samples/${s.slug}.webp`} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>
      {cur && (
        <div className="pop lightbox" onPointerDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="lbbox" role="dialog" aria-modal="true" aria-label={cur.alt}>
            <button className="popclose" aria-label="Close" onClick={close} autoFocus><Icon name="close" size={22} /></button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/samples/${cur.slug}.webp`} alt={cur.alt} width={cur.w} height={cur.h} />
            <p className="lbcap">{cur.alt}</p>
            <div className="lbnav">
              <button className="btn ghost small" onClick={() => step(-1)} aria-label="Previous sample"><span style={{ rotate: "180deg", display: "inline-flex" }}><Icon name="arrow" size={18} /></span></button>
              <a className="btn wa small" target="_blank" rel="noopener noreferrer" href={waLink(`Hello RAJNOVA, I like the ${cur.alt.toLowerCase()} in your gallery. Please share details and a quotation for something similar.`)}><Icon name="wa" size={18} /><T en="Ask for similar" hi="ऐसा ही बनवाएं" /></a>
              <button className="btn ghost small" onClick={() => step(1)} aria-label="Next sample"><Icon name="arrow" size={18} /></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
