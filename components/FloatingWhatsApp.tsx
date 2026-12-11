"use client";
import { Icon } from "./Icon";
import { useWaLink } from "./useWa";

export function FloatingWhatsApp() {
  return <a className="float" href={useWaLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with RAJNOVA on WhatsApp"><Icon name="wa" size={28} /></a>;
}
