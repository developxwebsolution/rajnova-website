import nodemailer from "nodemailer";

export type Attachment = { name: string; bytes: Buffer };
type Opts = { subject: string; fields: [string, string][]; replyTo?: string; attachment?: Attachment | null };

const oneLine = (s: string, n: number) => s.replace(/[\r\n]+/g, " ").slice(0, n);
const bodyText = (fields: [string, string][]) => fields.map(([k, v]) => `${k}: ${v || "-"}`).join("\n");

/**
 * Sends an enquiry. First configured option wins:
 *   1. Gmail with an App Password  (GMAIL_USER + GMAIL_APP_PASSWORD)
 *   2. Resend                       (RESEND_API_KEY + QUOTE_FROM_EMAIL + QUOTE_TO_EMAIL)
 *   3. Webhook                      (QUOTE_WEBHOOK_URL)
 * Returns status 503 when nothing is configured and 502 when sending fails.
 */
export async function deliver({ subject, fields, replyTo, attachment }: Opts): Promise<{ ok: boolean; status: number }> {
  const { GMAIL_USER, GMAIL_APP_PASSWORD, QUOTE_TO_EMAIL, RESEND_API_KEY, QUOTE_FROM_EMAIL, QUOTE_WEBHOOK_URL } = process.env;
  try {
    if (GMAIL_USER && GMAIL_APP_PASSWORD) {
      const transport = nodemailer.createTransport({
        host: "smtp.gmail.com", port: 465, secure: true,
        // Google shows the App Password in groups of four; the spaces are not part of it.
        auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s+/g, "") },
        connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
      });
      await transport.sendMail({
        from: `"RAJNOVA Website" <${GMAIL_USER}>`,
        to: QUOTE_TO_EMAIL || GMAIL_USER,
        replyTo: replyTo || undefined,
        subject: oneLine(subject, 90),
        text: bodyText(fields),
        attachments: attachment ? [{ filename: attachment.name, content: attachment.bytes }] : undefined,
      });
      // Optional second copy (for example a Google Sheet via Apps Script) so a lead is never lost. Failure here is ignored.
      if (QUOTE_WEBHOOK_URL) {
        const out = new FormData();
        fields.forEach(([k, v]) => out.set(k, v));
        out.set("subject", subject);
        out.set("time", new Date().toISOString());
        fetch(QUOTE_WEBHOOK_URL, { method: "POST", body: out, signal: AbortSignal.timeout(10000) }).catch(() => {});
      }
      return { ok: true, status: 200 };
    }
    let res: Response;
    if (RESEND_API_KEY && QUOTE_TO_EMAIL && QUOTE_FROM_EMAIL) {
      res = await fetch("https://api.resend.com/emails", {
        method: "POST", headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: QUOTE_FROM_EMAIL, to: [QUOTE_TO_EMAIL], reply_to: replyTo || undefined, subject: oneLine(subject, 90), text: bodyText(fields),
          attachments: attachment ? [{ filename: attachment.name, content: attachment.bytes.toString("base64") }] : undefined,
        }),
        signal: AbortSignal.timeout(15000),
      });
    } else if (QUOTE_WEBHOOK_URL) {
      const out = new FormData();
      fields.forEach(([k, v]) => out.set(k, v));
      if (attachment) out.set("artwork", new Blob([new Uint8Array(attachment.bytes)]), attachment.name);
      res = await fetch(QUOTE_WEBHOOK_URL, { method: "POST", body: out, signal: AbortSignal.timeout(15000) });
    } else {
      console.error("Enquiry delivery not configured: set GMAIL_USER and GMAIL_APP_PASSWORD (see .env.example).");
      return { ok: false, status: 503 };
    }
    if (!res.ok) { console.error("Enquiry delivery failed", res.status); return { ok: false, status: 502 }; }
    return { ok: true, status: 200 };
  } catch (err) {
    console.error("Enquiry delivery error", err instanceof Error ? err.message : err);
    if ((err as { code?: string })?.code === "EAUTH") {
      console.error("-> Gmail refused the login. Create a NEW App Password for the same account as GMAIL_USER (needs 2-Step Verification), paste it in .env.local without quotes, then restart `npm run dev`.");
    }
    return { ok: false, status: 502 };
  }
}
