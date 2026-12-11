"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { searchIndex, aliases } from "@/lib/searchIndex";
import { waLink } from "@/lib/site";
import { Icon } from "./Icon";
import { useT } from "./Lang";

export function SearchButton() {
  const t = useT();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === "/" && !open && !/INPUT|TEXTAREA|SELECT/.test(tag)) { e.preventDefault(); opener.current = document.activeElement; setOpen(true); }
      if (e.key === "Escape" && open) close();
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    input.current?.focus();
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  const close = () => { setOpen(false); setQ(""); (opener.current as HTMLElement | null)?.focus?.(); };
  const results = useMemo(() => {
    const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9\u0900-\u097f\s]/g, " ").replace(/\s+/g, " ").trim();
    const stop = new Set(["in", "for", "of", "the", "and", "at", "to", "me", "se", "ke", "ka", "ki", "mein"]);
    const words = norm(q).split(" ").filter((w) => w && !stop.has(w));
    if (!words.length) return [];
    const variants = (w: string) => {
      const out = new Set([w]);
      for (const g of aliases) if (g.includes(w)) g.forEach((x) => out.add(x));
      return [...out];
    };
    // One edit away (typo) for words of 5+ letters, checked against whole words only.
    const near = (a: string, b: string) => {
      if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
      let i = 0, j = 0, d = 0;
      while (i < a.length && j < b.length) {
        if (a[i] === b[j]) { i++; j++; continue; }
        if (++d > 1) return false;
        if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
      }
      return d + (a.length - i) + (b.length - j) <= 1;
    };
    const kindRank: Record<string, number> = { State: 3, City: 3, Product: 2, Page: 1, Guide: 0 };
    return searchIndex
      .map((i) => {
        const title = norm(i.title), body = norm(i.text), all = `${title} ${body}`;
        const tw = title.split(" "), aw = all.split(" ");
        let score = 0;
        for (const w of words) {
          let best = 0;
          for (const v of variants(w)) {
            if (tw.includes(v)) best = Math.max(best, 6);
            else if (tw.some((x) => x.startsWith(v))) best = Math.max(best, 5);
            else if (aw.includes(v)) best = Math.max(best, 3);
            else if (aw.some((x) => x.startsWith(v))) best = Math.max(best, 2);
            else if (v.length >= 3 && all.includes(v)) best = Math.max(best, 1);
            else if (aw.some((x) => near(v, x))) best = Math.max(best, 1);
          }
          if (!best) return null;
          score += best;
        }
        // A city or state name in the title beats long text matches.
        if (title.startsWith(words[0]) || variants(words[0]).some((v) => title.startsWith(v))) score += 4;
        return { i, score: score + (kindRank[i.kind] ?? 0) };
      })
      .filter((x): x is { i: typeof searchIndex[number]; score: number } => !!x)
      .sort((a, b) => b.score - a.score).slice(0, 10).map((x) => x.i);
  }, [q]);

  return (
    <>
      <button type="button" className="toolbtn" aria-label={t("Search the site", "साइट में खोजें")} title={t("Search (press /)", "खोजें (/ दबाएं)")} onClick={() => { opener.current = document.activeElement; setOpen(true); }}><Icon name="search" size={18} /></button>
      {open && (
        <div className="pop searchpop" onPointerDown={(e) => { if (e.target === e.currentTarget) close(); }}>
          <div className="searchbox" role="dialog" aria-modal="true" aria-label={t("Search", "खोज")}>
            <div className="searchbar">
              <Icon name="search" size={20} />
              <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Search products, cities, guides…", "प्रोडक्ट, शहर, गाइड खोजें…")} aria-label={t("Search", "खोज")} autoComplete="off" />
              <button type="button" onClick={close} aria-label={t("Close search", "खोज बंद करें")}><Icon name="close" size={20} /></button>
            </div>
            <ul className="results" aria-live="polite">
              {results.map((r) => (
                <li key={r.href + r.title}><Link href={r.href} onClick={close} {...(r.href.endsWith(".pdf") ? { target: "_blank" } : {})}><span className="kind">{r.kind}</span>{r.title}</Link></li>
              ))}
              {q && results.length === 0 && <li className="none">{t("Nothing found.", "कुछ नहीं मिला।")} <a href={waLink(`Hello RAJNOVA, I was looking for: ${q}`)} target="_blank" rel="noopener noreferrer">{t("Ask us on WhatsApp", "हमसे व्हाट्सऐप पर पूछें")}</a></li>}
              {!q && <li className="none">{t("Try: woven labels, hang tags, Pune, care label…", "लिखें: woven labels, hang tags, Pune, care label…")}</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
