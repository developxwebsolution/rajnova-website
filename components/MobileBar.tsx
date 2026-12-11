"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { Icon } from "./Icon";
import { T } from "./Lang";
import { useWaLink } from "./useWa";

/** Thumb-reach call / WhatsApp / quote bar on phones. WhatsApp text follows the page. */
export function MobileBar() {
  const path = usePathname();
  const wa = useWaLink();
  if (path === "/get-a-quote") return null;
  return (
    <div className="mbar" role="navigation" aria-label="Quick contact">
      <a href={`tel:${site.phone}`}><Icon name="phone" size={20} /><span><T en="Call" hi="कॉल" /></span></a>
      <a href={wa} target="_blank" rel="noopener noreferrer" className="w"><Icon name="wa" size={20} /><span><T en="WhatsApp" hi="व्हाट्सऐप" /></span></a>
      <Link href="/get-a-quote" className="q"><Icon name="arrow" size={20} /><span><T en="Get a Quote" hi="कोटेशन पाएं" /></span></Link>
    </div>
  );
}
