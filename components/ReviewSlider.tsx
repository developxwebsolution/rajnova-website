"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

export type Slide =
  | { kind: "quote"; quote: string; name: string; business?: string; rating?: number }
  | { kind: "platform"; platform: string; href: string; rating: number | null; count: number | null; checkedOn: string | null };

const Stars = ({ n }: { n: number }) => (
  <span className="rstars" role="img" aria-label={`${n} out of 5 stars`}>{[1, 2, 3, 4, 5].map((i) => <span key={i} className={i <= n ? "on" : ""}><Icon name="star" size={18} /></span>)}</span>
);

/** Sliding reviews: swipe on touch, arrows and dots, auto-advances, pauses on hover/focus. */
export function ReviewSlider({ slides }: { slides: Slide[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);

  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const go = useCallback((i: number) => {
    const el = track.current; if (!el) return;
    const n = el.children.length;
    const idx = ((i % n) + n) % n;
    const child = el.children[idx] as HTMLElement;
    el.scrollTo({ left: child.offsetLeft, behavior: reduced ? "auto" : "smooth" });
  }, [reduced]);

  useEffect(() => {
    const el = track.current; if (!el) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const kids = [...el.children] as HTMLElement[];
        const x = el.scrollLeft;
        let best = 0, d = Infinity;
        kids.forEach((k, i) => { const dd = Math.abs(k.offsetLeft - x); if (dd < d) { d = dd; best = i; } });
        const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
        setActive(atEnd ? kids.length - 1 : best);
      });
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => { el.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (paused || reduced || slides.length < 2) return;
    const t = setInterval(() => {
      const el = track.current; if (!el) return;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
      if (atEnd) el.scrollTo({ left: 0, behavior: "smooth" }); else go(active + 1);
    }, 4500);
    return () => clearInterval(t);
  }, [active, paused, reduced, slides.length, go]);

  return (
    <div className="rslider" data-n={Math.min(slides.length, 3)} onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)} onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onTouchStart={() => setPaused(true)} role="region" aria-roledescription="carousel" aria-label="Customer reviews">
      <ul className="rtrack" ref={track} tabIndex={0} aria-live="off">
        {slides.map((s, i) => (
          <li className="rslide" key={i} aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            {s.kind === "quote" ? (
              <figure className="rcard">
                <span className="rquote" aria-hidden="true">&ldquo;</span>
                <Stars n={s.rating ?? 5} />
                <blockquote>{s.quote}</blockquote>
                <figcaption><span className="avatar" aria-hidden="true">{s.name.trim().charAt(0).toUpperCase()}</span><span><strong>{s.name}</strong>{s.business && <small>{s.business}</small>}</span></figcaption>
              </figure>
            ) : (
              <article className="rcard platform">
                <span className="rquote" aria-hidden="true">&ldquo;</span>
                <h3 className={`pname ${s.platform.toLowerCase()}`}>{s.platform}</h3>
                {s.rating !== null && s.count !== null ? (
                  <>
                    <p className="score">{s.rating.toFixed(1)}<small> out of 5</small></p>
                    <Stars n={Math.round(s.rating)} />
                    <p className="rmeta">{s.count} reviews{s.checkedOn && `, checked ${s.checkedOn}`}</p>
                  </>
                ) : <p className="rtext">See what customers say about RAJNOVA on {s.platform}, and share your own experience.</p>}
                <a className="btn ghost small" href={s.href} target="_blank" rel="noopener noreferrer">Read reviews on {s.platform}</a>
              </article>
            )}
          </li>
        ))}
      </ul>
      {slides.length > 1 && (
        <div className="rctl">
          <button className="rarrow" aria-label="Previous review" onClick={() => go(active - 1)}><Icon name="down" size={20} /></button>
          <div className="rdots">{slides.map((_, i) => <button key={i} aria-label={`Go to review ${i + 1}`} aria-current={i === active} className={i === active ? "on" : ""} onClick={() => go(i)} />)}</div>
          <button className="rarrow next" aria-label="Next review" onClick={() => go(active + 1)}><Icon name="down" size={20} /></button>
        </div>
      )}
    </div>
  );
}
