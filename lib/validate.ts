export type Errors = Record<string, string>;
export const MAX_FILE = 4 * 1024 * 1024;
export const ACCEPT = ".pdf,.png,.jpg,.jpeg,.webp";
export const FIELDS = ["name", "business", "mobile", "email", "city", "product", "quantity", "size", "details"] as const;

/** Indian 10-digit mobile (optionally with +91 / 91 / 0) or an international number starting with +. */
export const isMobile = (raw: string) => {
  const digits = raw.trim().replace(/[\s()-]/g, "");
  return /^(\+91|91|0)?[6-9]\d{9}$/.test(digits) || /^\+(?!91)\d{8,15}$/.test(digits);
};

export function validate(d: FormData): Errors {
  const v = (k: string) => String(d.get(k) ?? "").trim();
  const e: Errors = {};
  if (v("name").length < 2) e.name = "Enter your full name.";
  const digits = v("mobile").replace(/[\s()-]/g, "");
  if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(digits) && !/^\+(?!91)\d{8,15}$/.test(digits)) e.mobile = "Enter a 10-digit Indian mobile number, or an international number starting with +.";
  if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) e.email = "Enter a valid email address or leave it empty.";
  if (v("city").length < 2) e.city = "Enter your city.";
  if (!v("product")) e.product = "Choose a product.";
  if (v("details").length > 2000) e.details = "Keep this under 2000 characters.";
  if (v("consent") !== "yes") e.consent = "Tick the box so we can reply to you.";
  return e;
}

export function checkFile(f: File): string | null {
  if (f.size > MAX_FILE) return "The file is over 4 MB. Choose a smaller file or send it on WhatsApp.";
  if (!/\.(pdf|png|jpe?g|webp)$/i.test(f.name)) return "Upload a PDF, PNG, JPG or WEBP file.";
  return null;
}

/** Server-side check that the bytes match an allowed type. */
export function sniff(b: Uint8Array): boolean {
  const at = (sig: number[], o = 0) => sig.every((x, i) => b[o + i] === x);
  return at([0x25, 0x50, 0x44, 0x46]) || at([0x89, 0x50, 0x4e, 0x47]) || at([0xff, 0xd8, 0xff]) || (at([0x52, 0x49, 0x46, 0x46]) && at([0x57, 0x45, 0x42, 0x50], 8));
}
