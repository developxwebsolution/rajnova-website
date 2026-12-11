"use client";
import { useEffect, useRef } from "react";
import { site, waLink } from "@/lib/site";
import { Icon } from "./Icon";
import { T } from "./Lang";

type Props = {
  kind: "success" | "error";
  /** Shown under the title. For errors, the reason returned by the server. */
  message?: string;
  /** WhatsApp link that already carries the visitor's details. */
  wa?: string;
  onClose: () => void;
  /** Error only: go back to the form with the details still filled in. */
  onRetry?: () => void;
};

/** Thank-you / could-not-send dialog shared by the call-back popup and the quote form. */
export function ResultDialog({ kind, message, wa, onClose, onRetry }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const ok = kind === "success";
  const close = () => (ok ? onClose() : (onRetry ?? onClose)());

  useEffect(() => {
    const prev = document.body.style.overflow;
    const from = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    box.current?.querySelector<HTMLElement>("[data-first]")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); close(); return; }
      if (e.key !== "Tab" || !box.current) return;
      const f = [...box.current.querySelectorAll<HTMLElement>("a[href],button:not([disabled])")];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", key, true);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", key, true); from?.focus?.(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="pop result" onPointerDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className={`resbox ${ok ? "good" : "fail"}`} ref={box} role={ok ? "dialog" : "alertdialog"} aria-modal="true" aria-labelledby="res-title" aria-describedby="res-text">
        <button className="popclose" aria-label="Close" onClick={close}><Icon name="close" size={22} /></button>
        <div className="resicon" aria-hidden="true"><Icon name={ok ? "check" : "alert"} size={40} /></div>
        <h2 id="res-title">{ok
          ? <T en="Thank you! We have your request" hi="धन्यवाद! आपकी रिक्वेस्ट मिल गई" />
          : <T en="Sorry, we could not send it" hi="क्षमा करें, भेजा नहीं जा सका" />}</h2>
        <p id="res-text">{ok
          ? <T en="Our team will call or message you soon. Working hours are Monday to Saturday, so we will reply on the next working day if it is late." hi="हमारी टीम जल्द ही आपको कॉल या मैसेज करेगी। हम सोमवार से शनिवार उपलब्ध हैं, देर होने पर अगले कार्यदिवस में जवाब देंगे।" />
          : <>{message ? message + " " : ""}<T en="Your details were not lost. Try again, or reach us directly on WhatsApp or phone." hi="आपकी जानकारी सुरक्षित है। दोबारा कोशिश करें, या सीधे व्हाट्सऐप या फ़ोन पर संपर्क करें।" /></>}</p>
        <div className="resactions">
          {!ok && onRetry && <button data-first className="btn primary" onClick={onRetry}><Icon name="refresh" size={18} /><T en="Try again" hi="दोबारा कोशिश करें" /></button>}
          <a className={ok ? "btn wa" : "btn wa"} href={wa ?? waLink()} target="_blank" rel="noopener noreferrer" {...(ok ? { "data-first": "" } : {})}><Icon name="wa" size={18} /><T en="Chat on WhatsApp" hi="व्हाट्सऐप पर बात करें" /></a>
          <a className="btn ghost" href={`tel:${site.phone}`}><Icon name="phone" size={18} />{site.phoneDisplay}</a>
        </div>
        {ok && <button type="button" className="reslink" onClick={onClose}><T en="Done" hi="ठीक है" /></button>}
      </div>
    </div>
  );
}
