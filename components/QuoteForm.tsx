"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/products";
import { site, waLink } from "@/lib/site";
import { validate, checkFile, ACCEPT, type Errors } from "@/lib/validate";
import { track } from "./Effects";
import { ResultDialog } from "./ResultDialog";
import { Turnstile, resetTurnstile } from "./Turnstile";

type State = { kind: "idle" | "sending" | "sent" } | { kind: "failed"; message: string };

export function QuoteForm({ product = "", city = "", details = "", compact = false }: { product?: string; city?: string; details?: string; compact?: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const [wa, setWa] = useState(waLink());
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { started.current = Date.now(); }, []);

  const message = () => {
    const d = new FormData(form.current!);
    const v = (k: string) => String(d.get(k) ?? "").trim();
    const parts = [`Hello RAJNOVA, I am interested in ${v("product") || "labels and tags"}. Please share the details and quotation.`];
    if (v("city")) parts.push(`My city is ${v("city")}.`);
    if (v("quantity")) parts.push(`Quantity: ${v("quantity")}.`);
    if (v("size")) parts.push(`Size: ${v("size")}.`);
    if (v("details")) parts.push(`Details: ${v("details").slice(0, 400)}`);
    return waLink(parts.join(" "));
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const data = new FormData(el);
    data.set("elapsed", String(Date.now() - started.current));
    const found = validate(data);
    const file = data.get("artwork");
    if (file instanceof File && file.size) { const err = checkFile(file); if (err) found.artwork = err; }
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { el.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setState({ kind: "sending" });
    setWa(message());
    try {
      const res = await fetch("/api/quote", { method: "POST", body: data });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok === true) { setState({ kind: "sent" }); track("generate_lead", { product: data.get("product") }); el.reset(); }
      else if (body.errors && Object.keys(body.errors).length) { setErrors(body.errors); setState({ kind: "idle" }); }
      else setState({ kind: "failed", message: body.message ?? "Your enquiry was not sent." });
    } catch { setState({ kind: "failed", message: "Please check your internet connection." }); }
    resetTurnstile();
  }

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <label className="field">
      <span>{label}{optional && <em> (optional)</em>}</span>
      <input name={name} required={!optional} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `err-${name}` : undefined} {...props} />
      {errors[name] && <small id={`err-${name}`} className="error">{errors[name]}</small>}
    </label>
  );

  return (
    <form ref={form} className={compact ? "form compact" : "form"} onSubmit={submit} noValidate encType="multipart/form-data" method="post" action="/api/quote">
      {field("name", "Full name", { autoComplete: "name", maxLength: 80 })}
      {field("business", "Business or brand name", { autoComplete: "organization", maxLength: 120 }, true)}
      {field("mobile", "Mobile number", { type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 18 })}
      {field("email", "Email address", { type: "email", autoComplete: "email", maxLength: 120 }, true)}
      {field("city", "City", { autoComplete: "address-level2", defaultValue: city, maxLength: 60 })}
      <label className="field">
        <span>Product required</span>
        <select name="product" required defaultValue={product} aria-invalid={!!errors.product}>
          <option value="">Choose a product</option>
          {products.map((p) => <option key={p.slug} value={p.name}>{p.name}{p.status === "enquiry" ? " (availability to confirm)" : ""}</option>)}
          <option value="Not sure yet">Not sure yet</option>
        </select>
        {errors.product && <small className="error">{errors.product}</small>}
      </label>
      {field("quantity", "Approximate quantity", { maxLength: 40 }, true)}
      {field("size", "Size or dimensions", { placeholder: "e.g. 50 × 20 mm", maxLength: 60 }, true)}
      <label className="field full">
        <span>Requirements or description <em>(optional)</em></span>
        <textarea name="details" rows={4} maxLength={2000} defaultValue={details} />
      </label>
      <label className="field full">
        <span>Artwork or logo <em>(optional; PDF, PNG, JPG or WEBP up to 4 MB)</em></span>
        <input type="file" name="artwork" accept={ACCEPT} aria-invalid={!!errors.artwork} />
        {errors.artwork && <small className="error">{errors.artwork}</small>}
      </label>
      <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="consent full">
        <input type="checkbox" name="consent" value="yes" required />
        <span>I agree that {site.short} may use these details to reply to my enquiry, as described in the <Link href="/privacy-policy">Privacy Policy</Link>.</span>
      </label>
      {errors.consent && <small className="error full">{errors.consent}</small>}
      <Turnstile />
      <div className="full actions">
        <button className="btn primary" disabled={state.kind === "sending"}>{state.kind === "sending" ? "Sending…" : "Send enquiry"}</button>
        <a className="btn ghost" href={wa} target="_blank" rel="noopener noreferrer" onClick={(e) => { e.currentTarget.href = message(); }}>Send on WhatsApp</a>
      </div>
      {(state.kind === "sent" || state.kind === "failed") && (
        <ResultDialog kind={state.kind === "sent" ? "success" : "error"} message={state.kind === "failed" ? state.message : undefined} wa={wa}
          onClose={() => setState({ kind: "idle" })} onRetry={() => setState({ kind: "idle" })} />
      )}
    </form>
  );
}
