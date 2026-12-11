"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

/** Thin gold reading-progress line and a back-to-top button. */
export function ScrollUI() {
  const bar = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.current?.style.setProperty("--p", String(max > 0 ? Math.min(1, h.scrollTop / max) : 0));
      setTop(h.scrollTop > 700);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <button className={top ? "totop show" : "totop"} aria-label="Back to top" tabIndex={top ? 0 : -1} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><Icon name="up" size={20} /></button>
    </>
  );
}
