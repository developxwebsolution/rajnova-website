"use client";
import { useId, useState } from "react";
import type { Faq } from "@/lib/products";
import { Icon } from "./Icon";

export function Faqs({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <div className="faqs">
      {items.map((f, i) => (
        <div className={open === i ? "faq open" : "faq"} key={f.q}>
          <h3><button id={`${id}-q${i}`} aria-expanded={open === i} aria-controls={`${id}-a${i}`} onClick={() => setOpen(open === i ? null : i)}>{f.q}<Icon name="plus" /></button></h3>
          <div className="answer" id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`}><div><p>{f.a}</p></div></div>
        </div>
      ))}
      <noscript><style>{`.faq .answer{grid-template-rows:1fr;visibility:visible}`}</style></noscript>
    </div>
  );
}
