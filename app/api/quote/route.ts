import { FIELDS, validate, checkFile, sniff, MAX_FILE } from "@/lib/validate";
import { deliver } from "@/lib/deliver";
import { humanOk } from "@/lib/turnstile";

export const runtime = "nodejs";

// Best-effort limit per server instance. Add a shared store or CAPTCHA if spam grows.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > 5;
}
const reply = (status: number, message: string, extra: object = {}) => Response.json({ ok: status === 200, message, ...extra }, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return reply(403, "Request blocked.");
  if (Number(req.headers.get("content-length") ?? 0) > MAX_FILE + 100_000) return reply(413, "The upload is too large.");
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local")) return reply(429, "Too many attempts. Please wait a few minutes.");

  let data: FormData;
  try { data = await req.formData(); } catch { return reply(400, "The form could not be read."); }
  // Honeypot, and forms filled faster than a person could.
  if (String(data.get("website") ?? "") || Number(data.get("elapsed") ?? 99999) < 3000)
    return reply(400, "Your enquiry was not sent. Please wait a moment and try again.");

  if (!(await humanOk(String(data.get("cf-turnstile-response") ?? ""), req.headers.get("x-forwarded-for")?.split(",")[0].trim()))) return reply(403, "Please complete the verification box and try again.");
  const errors = validate(data);
  const file = data.get("artwork");
  let attachment: { name: string; bytes: Buffer } | null = null;
  if (file instanceof File && file.size) {
    const bad = checkFile(file);
    const bytes = Buffer.from(await file.arrayBuffer());
    if (bad || !sniff(bytes)) errors.artwork = bad ?? "The file contents do not match a PDF or image.";
    else attachment = { name: file.name.replace(/[^\w.-]+/g, "_").slice(-80), bytes };
  }
  if (Object.keys(errors).length) return reply(422, "Please correct the highlighted fields.", { errors });

  const values = FIELDS.map((k) => [k, String(data.get(k) ?? "").trim().slice(0, 2000)] as const);
  const product = values.find(([k]) => k === "product")![1];
  const email = values.find(([k]) => k === "email")![1];
  const r = await deliver({
    subject: `Quote enquiry: ${product || "labels and tags"}`,
    fields: [...values.map(([k, v]) => [k, v] as [string, string]), ["consent", "yes"]],
    replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined,
    attachment,
  });
  if (r.status === 503) return reply(503, "Online enquiries are not set up yet, so your enquiry was not sent.");
  if (!r.ok) return reply(502, "Your enquiry could not be delivered.");
  return reply(200, "Enquiry sent.");
}
