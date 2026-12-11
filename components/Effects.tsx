"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Win = Window & { gtag?: (...args: unknown[]) => void };
export const track = (event: string, data: Record<string, unknown> = {}) => (window as Win).gtag?.("event", event, data);

/** Scroll reveals (only for content below the fold) and WhatsApp / phone click tracking. */
export function Effects() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove("pending"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -40px" });
    // Wait until React has finished hydrating the page, otherwise the class change is reported as a hydration mismatch.
    const t = window.setTimeout(() => {
      document.querySelectorAll(".reveal").forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add("pending"); io.observe(el); }
      });
    }, 800);
    return () => { clearTimeout(t); io.disconnect(); };
  }, [path]);
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.("a")?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { page: location.pathname });
      if (href.startsWith("tel:")) track("phone_click", { page: location.pathname });
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, []);
  return null;
}
