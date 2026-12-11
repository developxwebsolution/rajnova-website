import type { Art as Kind } from "@/lib/products";

const stitch = (x: number, y: number, w: number, h: number, c: string, r = 4) =>
  <rect x={x} y={y} width={w} height={h} rx={r} fill="none" stroke={c} strokeWidth="1.5" strokeDasharray="6 5" />;
const t = (x: number, y: number, s: string, size: number, fill: string, ls = 2, weight = 700) =>
  <text x={x} y={y} textAnchor="middle" fontSize={size} fill={fill} letterSpacing={ls} fontWeight={weight} fontFamily="inherit">{s}</text>;

const tag = (fill: string, ink: string, name: string, sub: string) => <>
  <path d="M200 20 C170 45 215 55 200 80" fill="none" stroke="#cbb5c2" strokeWidth="2" />
  <path d="M140 92 L170 66 H230 L260 92 V272 H140 Z" fill={fill} />
  <circle cx="200" cy="86" r="7" fill="#f3ecdf" />
  {t(200, 160, name, 22, ink)}{t(200, 188, sub, 11, ink, 1, 400)}
  <path d="M160 210H240" stroke={ink} opacity=".35" />
  {t(200, 238, "Size M", 13, ink, 1, 500)}
</>;

const art: Record<Kind, React.ReactNode> = {
  woven: <><rect x="70" y="95" width="260" height="110" rx="4" fill="#462338" />{stitch(82, 107, 236, 86, "#D1AE6C")}{t(200, 152, "YOUR BRAND", 28, "#fff", 4)}{t(200, 176, "Sample woven label", 11, "#cbb5c2", 1, 400)}</>,
  printed: <><rect x="110" y="70" width="180" height="160" rx="3" fill="#fff" />{t(200, 125, "YOUR BRAND", 20, "#462338")}<path d="M135 145H265" stroke="#8A5A76" strokeWidth="3" />{t(200, 175, "Size L", 16, "#462338", 1, 500)}{t(200, 200, "Made in India", 11, "#6E5D68", 1, 400)}</>,
  care: <><rect x="130" y="40" width="140" height="220" fill="#fff" />{t(200, 80, "100% Cotton", 15, "#462338", 0)}
    <g stroke="#462338" strokeWidth="2.5" fill="none"><path d="M150 110l6 24h28l6-24c-7 8-13-6-20 0s-13 4-20 0z" /><path d="M232 108l18 28h-36z" /><rect x="154" y="156" width="30" height="30" /><circle cx="169" cy="171" r="10" /><path d="M214 186h38l-6-22h-18c-9 0-14 10-14 22z" /></g>
    {t(200, 220, "Wash with like colours", 10, "#6E5D68", 0, 400)}{t(200, 240, "Sample text", 10, "#6E5D68", 0, 400)}</>,
  satin: <><path d="M80 105 Q200 80 320 105 V190 Q200 165 80 190Z" fill="#ecd9e3" /><path d="M80 118 Q200 93 320 118" stroke="#fff" strokeWidth="14" fill="none" opacity=".7" />{t(200, 148, "Your Brand", 28, "#462338", 1, 500)}</>,
  cotton: <><rect x="85" y="100" width="230" height="100" fill="#e9e2d2" />{stitch(94, 109, 212, 82, "#8a7f68", 0)}{t(200, 148, "your brand", 26, "#3f3a2e", 1, 600)}{t(200, 174, "sample cotton label", 11, "#6b6350", 1, 400)}</>,
  clothing: <><path d="M120 50 L170 35 Q200 65 230 35 L280 50 L335 105 L295 135 L275 118 V265 H125 V118 L105 135 L65 105Z" fill="#8A5A76" /><rect x="172" y="72" width="56" height="30" fill="#fff" />{t(200, 91, "BRAND", 10, "#462338")}<rect x="128" y="215" width="20" height="34" fill="#fff" /></>,
  hangtag: tag("#462338", "#fff", "BRAND", "Sample hang tag"),
  jeans: <><rect x="40" y="40" width="320" height="220" fill="#29466e" />{stitch(52, 52, 296, 196, "#d99a4e", 0)}<rect x="105" y="100" width="190" height="105" rx="8" fill="#b9824f" />{stitch(114, 109, 172, 87, "#4a2f18")}{t(200, 152, "DENIM CO.", 24, "#33200f")}{t(200, 178, "W32  L34  sample", 12, "#33200f", 1, 500)}</>,
  garment: tag("#fff", "#462338", "STYLE 7", "Sample tag"),
  laser: <><rect x="80" y="90" width="240" height="130" rx="10" fill="#334155" />{t(200, 163, "MARK", 40, "#f3ecdf", 8)}<path d="M200 20V132" stroke="#D1AE6C" strokeWidth="3" /><circle cx="200" cy="134" r="6" fill="#D1AE6C" /></>,
  mdf: <><rect x="80" y="80" width="240" height="140" rx="12" fill="#c8a06e" />{t(200, 162, "YOUR NAME", 28, "#4a2c12")}</>,
  acrylic: <><rect x="90" y="65" width="220" height="170" rx="14" fill="#f1dfb8" opacity=".45" stroke="#a8853f" />{t(200, 160, "BRAND", 34, "#6f5420", 6)}</>,
  metal: <><rect x="80" y="95" width="240" height="110" rx="8" fill="#b8c0cc" /><circle cx="98" cy="113" r="5" fill="#64748b" /><circle cx="302" cy="187" r="5" fill="#64748b" />{t(200, 160, "NO. 0001", 28, "#334155", 4)}</>,
};

export function Art({ kind, label }: { kind: Kind; label: string }) {
  return <svg className="art" viewBox="0 0 400 300" role="img" aria-label={`Illustration of ${label}`}>{art[kind]}</svg>;
}
