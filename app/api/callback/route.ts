import { isMobile } from "@/lib/validate";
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
  return recent.length > 4;
}
const reply = (status: number, message: string) => Response.json({ ok: status === 200, message }, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return reply(403, "Request blocked.");
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local")) return reply(429, "Too many attempts. Please wait a few minutes.");
  let data: FormData;
  try { data = await req.formData(); } catch { return reply(400, "The form could not be read."); }
  if (String(data.get("website") ?? "") || Number(data.get("elapsed") ?? 99999) < 1500) return reply(400, "Please try again.");
  if (!(await humanOk(String(data.get("cf-turnstile-response") ?? ""), req.headers.get("x-forwarded-for")?.split(",")[0].trim()))) return reply(403, "Please complete the verification box and try again.");
  const mobile = String(data.get("mobile") ?? "").trim();
  if (!isMobile(mobile)) return reply(422, "Enter a valid mobile number.");
  if (String(data.get("consent") ?? "") !== "yes") return reply(422, "Consent is required.");
  const page = String(data.get("page") ?? "").slice(0, 120);
  const r = await deliver({ subject: "Call-back request from website popup", fields: [["mobile", mobile.slice(0, 18)], ["page", page], ["consent", "yes"]] });
  return r.ok ? reply(200, "Request received.") : reply(r.status, r.status === 503 ? "Call-back requests are not set up yet." : "Your request could not be delivered.");
}
