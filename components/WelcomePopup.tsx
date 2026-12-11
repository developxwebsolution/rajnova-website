"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, waLink } from "@/lib/site";
import { Icon } from "./Icon";
import { track } from "./Effects";
import { T, useT } from "./Lang";
import { isMobile } from "@/lib/validate";
import { ResultDialog } from "./ResultDialog";
import { Turnstile, resetTurnstile } from "./Turnstile";

const KEY = "rajnova_welcome_seen";
const COOKIE = "rajnova_welcome_seen";
const HOURS_24 = 24 * 60 * 60 * 1000;
/** Opens after this long, or earlier once the visitor has scrolled a little (never straight on load: Google penalises that on mobile). */
const DELAY = 8000;
const SCROLL_PX = 500;
/** Pages where a popup would get in the way of the task. */
const SKIP = ["/get-a-quote", "/contact", "/privacy-policy", "/terms"];

function lastSeen(): number {
  let t = 0;
  try { t = Number(localStorage.getItem(KEY)) || 0; } catch { /* storage blocked */ }
  if (!t) { const m = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=(\\d+)`)); if (m) t = Number(m[1]); }
  return t;
}
function markSeen() {
  const now = String(Date.now());
  try { localStorage.setItem(KEY, now); } catch { /* storage blocked */ }
  document.cookie = `${COOKIE}=${now}; max-age=${HOURS_24 / 1000}; path=/; SameSite=Lax`;
}

/**
 * Opens shortly after the first page load. The time it was shown is saved, so the same
 * visitor does not see it again for 24 hours (local storage, with a cookie as backup).
 */
export function WelcomePopup() {
  const t = useT();
  const path = usePathname();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [error, setError] = useState("");
  const [reason, setReason] = useState("");
  const opened = useRef(0);
  const [open, setOpen] = useState(false);
  const shown = useRef(false);
  const resultOpen = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    if (shown.current || SKIP.some((p) => path.startsWith(p))) return;
    if (Date.now() - lastSeen() < HOURS_24) { shown.current = true; return; }
    let timer = 0;
    const show = () => {
      if (shown.current) return;
      shown.current = true;
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
      markSeen();
      opener.current = document.activeElement;
      setOpen(true);
      opened.current = Date.now();
      track("welcome_popup_view", { page: location.pathname });
    };
    const onScroll = () => { if (window.scrollY > SCROLL_PX) show(); };
    timer = window.setTimeout(show, DELAY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener("scroll", onScroll); };
  }, [path]);

  const close = () => { setOpen(false); (opener.current as HTMLElement | null)?.focus?.(); };

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    (box.current?.querySelector<HTMLElement>("input[name=mobile]") ?? box.current?.querySelector<HTMLElement>("a,button"))?.focus();
    const key = (e: KeyboardEvent) => {
      if (resultOpen.current) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab" || !box.current) return;
      const f = [...box.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([tabindex="-1"])')];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", key);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", key); };
  }, [open]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const data = new FormData(el);
    if (!isMobile(String(data.get("mobile") ?? ""))) { setError(t("Enter a valid 10-digit mobile number.", "सही 10 अंकों का मोबाइल नंबर लिखें।")); return; }
    if (data.get("consent") !== "yes") { setError(t("Please tick the box so we can contact you.", "कृपया सहमति का बॉक्स टिक करें।")); return; }
    setError(""); setState("sending");
    data.set("elapsed", String(Date.now() - opened.current)); data.set("page", location.pathname);
    try {
      const res = await fetch("/api/callback", { method: "POST", body: data });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok === true) { setState("sent"); track("generate_lead", { source: "welcome_popup" }); el.reset(); }
      else if (res.status === 422 || res.status === 400) { setState("idle"); setError(body.message ?? t("Please check the number and try again.", "कृपया नंबर जाँचकर दोबारा कोशिश करें।")); }
      else { setReason(typeof body.message === "string" ? body.message : ""); setState("failed"); }
    } catch { setReason(t("Please check your internet connection.", "कृपया अपना इंटरनेट कनेक्शन जाँचें।")); setState("failed"); }
    resetTurnstile();
  }

  resultOpen.current = state === "sent" || state === "failed";
  if (!open) return null;
  return (
    <>
    <div className="pop" onPointerDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="popbox" ref={box} role="dialog" aria-modal="true" aria-labelledby="pop-title" aria-describedby="pop-text">
        <button className="popclose" aria-label="Close" onClick={close}><Icon name="close" size={22} /></button>
        <div className="popart" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/emblem.png" alt="" width={400} height={200} />
          <span>Crafting Identity.<br />Defining Brands.</span>
        </div>
        <div className="popbody">
          <p className="eyebrow"><T en="Welcome to RAJNOVA" hi="RAJNOVA में आपका स्वागत है" /></p>
          <h2 id="pop-title"><T en="Premium labels & tags for your brand" hi="आपके ब्रांड के लिए प्रीमियम लेबल और टैग" /></h2>
          <p id="pop-text"><T en="Leave your mobile number and we will call you to understand the product, size and quantity. You approve the design before production." hi="अपना मोबाइल नंबर दीजिए। हम कॉल करके प्रोडक्ट, साइज़ और मात्रा समझेंगे। प्रोडक्शन से पहले डिज़ाइन आप ही मंज़ूर करते हैं।" /></p>
          {(
            <form className="popform" onSubmit={submit} noValidate>
              <div className="poprow">
                <input name="mobile" type="tel" inputMode="tel" autoComplete="tel" maxLength={18} required placeholder={t("Mobile number", "मोबाइल नंबर")} aria-label={t("Mobile number", "मोबाइल नंबर")} aria-invalid={!!error} />
                <button className="btn primary" disabled={state === "sending"}>{state === "sending" ? t("Sending…", "भेज रहे हैं…") : t("Request a call back", "कॉल बैक पाएं")}</button>
              </div>
              <label className="consent"><input type="checkbox" name="consent" value="yes" required /><span><T en="I agree that RAJNOVA may contact me about this enquiry." hi="मैं सहमत हूँ कि RAJNOVA इस पूछताछ के बारे में मुझसे संपर्क कर सकता है।" /> <Link href="/privacy-policy" onClick={() => setOpen(false)}><T en="Privacy Policy" hi="प्राइवेसी पॉलिसी" /></Link></span></label>
              <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <Turnstile />
              {error && <small className="error" role="alert">{error}</small>}
            </form>
          )}
          <div className="popalt">
            <span><T en="or" hi="या" /></span>
            <Link href="/get-a-quote" className="btn ghost small" onClick={() => { track("welcome_popup_click", { to: "quote" }); setOpen(false); }}><T en="Get a Free Quote" hi="फ्री कोटेशन पाएं" /></Link>
            <a href={waLink()} className="btn wa small" target="_blank" rel="noopener noreferrer" onClick={() => track("welcome_popup_click", { to: "whatsapp" })}><Icon name="wa" size={18} /><T en="WhatsApp" hi="व्हाट्सऐप" /></a>
          </div>
          <p className="popfoot"><a href={`tel:${site.phone}`}><T en="Or call" hi="या कॉल करें" /> {site.phoneDisplay}</a><button type="button" onClick={close}><T en="Maybe later" hi="बाद में" /></button></p>
        </div>
      </div>
    </div>
    {(state === "sent" || state === "failed") && (
      <ResultDialog kind={state === "sent" ? "success" : "error"} message={reason}
        wa={waLink("Hello RAJNOVA, please call me back about labels and tags.")}
        onClose={() => { setState("idle"); close(); }} onRetry={() => setState("idle")} />
    )}
    </>
  );
}
