"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { getProduct } from "@/lib/products";
import { Icon, ProductIcon } from "./Icon";
import { T } from "./Lang";
import { Tools } from "./Tools";

/** Navbar shows only the "R" emblem, cut directly from the official logo file. */
export function Brand() {
  return (
    <span className="lockup">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="emblem" src="/brand/emblem.png" alt={site.name} width={400} height={200} fetchPriority="high" />
    </span>
  );
}

const groups = [
  { title: "Labels", slugs: ["woven-labels", "custom-woven-labels", "printed-labels", "wash-care-labels", "satin-labels", "cotton-labels", "clothing-labels", "custom-clothing-labels"] },
  { title: "Tags", slugs: ["hang-tags", "jeans-tags", "garment-tags"] },
  { title: "Marking", note: "Availability to be confirmed", slugs: ["laser-marking", "mdf-marking", "acrylic-marking", "metal-marking"] },
];

function ProductMenu({ onPick }: { onPick: () => void }) {
  return (
    <div className="mega" id="product-menu">
      <div className="megawrap">
        {groups.map((g) => (
          <div className={`group ${g.title.toLowerCase()}`} key={g.title}>
            <p className="grouptitle">{g.title}</p>
            {g.note && <p className="groupnote">{g.note}</p>}
            <ul>
              {g.slugs.map((slug) => {
                const p = getProduct(slug)!;
                return (
                  <li key={slug}>
                    <Link href={`/products/${slug}`} onClick={onPick}>
                      <span className="ico"><ProductIcon slug={slug} /></span>
                      <span>{p.name.replace(" Services", "")}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <div className="megafoot">
          <Link href="/products" className="all" onClick={onPick}><T en="View all products" hi="सभी प्रोडक्ट्स देखें" /></Link>
          <Link href="/get-a-quote" className="btn primary small" onClick={onPick}>Get a Quote</Link>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const close = () => { clearTimeout(timer.current); setOpen(false); setMenu(false); };
  useEffect(() => { clearTimeout(timer.current); setOpen(false); setMenu(false); }, [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMenu(false); } };
    const outside = (e: PointerEvent) => { if (!(e.target as Element).closest?.(".header")) setMenu(false); };
    window.addEventListener("keydown", esc);
    document.addEventListener("pointerdown", outside);
    return () => { window.removeEventListener("keydown", esc); document.removeEventListener("pointerdown", outside); };
  }, []);
  // Hover applies to a mouse on the desktop layout only; touch and keyboard use the arrow button.
  const hover = (show: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !window.matchMedia("(min-width: 1201px)").matches) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMenu(show), show ? 60 : 180);
  };
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const link = (n: { href: string; label: string; hi: string }) => (
    <Link href={n.href} className="navlink" aria-current={active(n.href) ? "page" : undefined} onClick={close}><T en={n.label} hi={n.hi} /></Link>
  );
  return (
    <header className="header">
      <div className="bar">
        <Link href="/" className="brand" aria-label={`${site.name} home`}><Brand /></Link>
        <nav id="main-nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {nav.map((n) => n.href !== "/products" ? <div className="item" key={n.href}>{link(n)}</div> : (
            <div className={menu ? "item has-menu show" : "item has-menu"} key={n.href} onPointerEnter={hover(true)} onPointerLeave={hover(false)}
              onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setMenu(false); }}>
              {link(n)}
              <button className="chev" aria-expanded={menu} aria-controls="product-menu" aria-label="Show product list" onClick={() => { clearTimeout(timer.current); setMenu(!menu); }}>
                <Icon name="down" size={16} />
              </button>
              <ProductMenu onPick={close} />
            </div>
          ))}
          <Link href="/get-a-quote" className="btn primary navquote" onClick={close}><T en="Get a Quote" hi="कोटेशन पाएं" /></Link>
        </nav>
        <Link href="/get-a-quote" className="btn primary small barquote"><T en="Get a Quote" hi="कोटेशन पाएं" /></Link>
        <Tools className="tools-bar" />
        <button className="burger" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => { setOpen(!open); setMenu(false); }}>
          <Icon name={open ? "close" : "menu"} size={26} />
        </button>
      </div>
    </header>
  );
}
