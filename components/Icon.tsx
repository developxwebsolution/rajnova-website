const paths = {
  wa: <><path d="M4 20l1.3-4A8 8 0 1 1 8 18.700z" /><path d="M9 8.500c0 4 3 6.500 6 6.500l1-1.500-2.200-1-1 1c-1.200-.5-2.200-1.500-2.800-2.800l1-1-1-2.200z" /></>,
  phone: <path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="M5 5l14 14M19 5L5 19" />,
  plus: <path d="M12 5v14M5 12h14" />,
  down: <path d="M6 9l6 6 6-6" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></>,
  facebook: <path d="M14 8.500h2.500V4.500H14A3.500 3.500 0 0 0 10.500 8v2.500H8v4h2.500V21h4v-6.500H17l.5-4h-3V8.300c0-.5.2-.8.8-.8z" />,
  youtube: <><rect x="2.500" y="5.500" width="19" height="13" rx="4" /><path d="M10 9.500v5l4.500-2.500z" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.500V16M8 7.600v.01M11.500 16v-3.200a2.300 2.300 0 0 1 4.600 0V16M11.500 10.500V16" /></>,
  x: <path d="M4 4l16 16M20 4L4 20" />,
  star: <path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  up: <path d="M6 15l6-6 6 6" />,
  check: <path d="M5 12.500l4.500 4.500L19 7.500" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.200 5.200l1.800 1.800M17 17l1.800 1.800M5.200 18.800L7 17M17 7l1.800-1.800" /></>,
  moon: <path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z" />,
  search: <><circle cx="11" cy="11" r="6.500" /><path d="M16 16l4.500 4.500" /></>,
  download: <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />,
  gift: <><rect x="3.500" y="9" width="17" height="11" rx="1" /><path d="M12 9v11M3.500 13h17M12 9c-1-4-5-4-5-1.500S10 9 12 9zm0 0c1-4 5-4 5-1.500S14 9 12 9z" /></>,
  alert: <><path d="M12 3.500l10 17.500H2z" /><path d="M12 10v5M12 18v.01" /></>,
  refresh: <><path d="M20 11a8 8 0 0 0-14.500-3.500L4 9M4 4v5h5" /><path d="M4 13a8 8 0 0 0 14.500 3.500L20 15M20 20v-5h-5" /></>,
  heart: <path d="M12 20s-8-5-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 9c0 6-8 11-8 11z" />,
  pin: <><path d="M12 21s7-6.200 7-11a7 7 0 1 0-14 0c0 4.800 7 11 7 11z" /><circle cx="12" cy="10" r="2.500" /></>,
};
export const Icon = ({ name, size = 20 }: { name: keyof typeof paths; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
);

const tagShape = <path d="M7 8l5-5 5 5v13H7z" />;
const productPaths: Record<string, React.ReactNode> = {
  "woven-labels": <><rect x="3" y="6" width="18" height="12" rx="1" /><path d="M7 6v12M12 6v12M17 6v12M3 10h18M3 14h18" /></>,
  "custom-woven-labels": <><path d="M4 20l1-4L16 5l3 3L8 19z" /><path d="M14 7l3 3M12 20h8" /></>,
  "printed-labels": <><path d="M6 9V3h12v6M6 18H3V9h18v9h-3" /><path d="M7 15h10v6H7z" /></>,
  "wash-care-labels": <><path d="M3 7l2 12h14l2-12" /><path d="M3 11c3-2.500 6 2.500 9 0s6 2.500 9 0" /></>,
  "satin-labels": <path d="M3 8c4-4 8 4 18-1v9c-10 5-14-3-18 1z" />,
  "cotton-labels": <><path d="M5 19C5 9 11 5 20 4c0 10-5 16-15 15z" /><path d="M5 19c3-5 6-8 10-10" /></>,
  "clothing-labels": <path d="M8 3L3 7l3 4 2-1v11h8V10l2 1 3-4-5-4c-1 3-7 3-8 0z" />,
  "custom-clothing-labels": <><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M8.500 8L20 18M8.500 16L20 6" /></>,
  "hang-tags": <>{tagShape}<circle cx="12" cy="8.500" r="1" /><path d="M10 14h4M10 17h4" /></>,
  "jeans-tags": <><path d="M4 4h16l-2 16H6z" /><path d="M7 8h10l-1 8H8z" strokeDasharray="2 2" /></>,
  "garment-tags": <><path d="M3 12V4h8l10 10-7 7z" /><circle cx="7.500" cy="8" r="1.200" /></>,
  "laser-marking": <><path d="M12 3v9M4 20h16" /><path d="M12 14v2M8 12l2 2M16 12l-2 2M7 16h2M15 16h2" /></>,
  "mdf-marking": <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M6 10c4-3 8 3 12 0M6 15c4-3 8 3 12 0" /></>,
  "acrylic-marking": <><path d="M4 8l5-5h11v11l-5 5H4z" /><path d="M4 8h11v11M15 8l5-5" /></>,
  "metal-marking": <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M6.500 9.500h.01M17.500 9.500h.01M6.500 14.500h.01M17.500 14.500h.01M9 12h6" /></>,
};
export const ProductIcon = ({ slug }: { slug: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{productPaths[slug] ?? tagShape}</svg>
);
