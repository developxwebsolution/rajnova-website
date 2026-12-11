"use client";
import { useEffect, useRef } from "react";

type TS = { render: (el: HTMLElement, o: { sitekey: string; theme?: string }) => string; reset: (id?: string) => void; remove: (id: string) => void };
declare global { interface Window { turnstile?: TS } }

const KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Cloudflare Turnstile widget. Renders nothing unless NEXT_PUBLIC_TURNSTILE_SITE_KEY is set. */
export function Turnstile() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!KEY || !box.current) return;
    let id = "";
    let stop = false;
    const draw = () => { if (!stop && box.current && window.turnstile && !id) id = window.turnstile.render(box.current, { sitekey: KEY, theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light" }); };
    if (window.turnstile) draw();
    else {
      let s = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
      if (!s) { s = document.createElement("script"); s.src = SRC; s.async = true; document.head.appendChild(s); }
      s.addEventListener("load", draw);
    }
    return () => { stop = true; if (id) window.turnstile?.remove(id); };
  }, []);
  return KEY ? <div ref={box} className="turnstile full" /> : null;
}
export const resetTurnstile = () => window.turnstile?.reset();
