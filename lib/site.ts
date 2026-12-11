export const site = {
  name: "RAJNOVA Labels & Tags Co.",
  short: "RAJNOVA",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  phone: "+919625508434",
  phoneDisplay: "+91 96255 08434",
  whatsapp: "919625508434",
  address: {
    street: "Office No. 1, Lower Ground Floor, WZ-13D/3, Opposite Gurudwara, Asalatpur Village, Janakpuri",
    city: "New Delhi", region: "Delhi", postalCode: "110058", country: "IN",
  },
  justdial: "https://www.justdial.com/Delhi/Rajnova-Labels-Tag-Co-Satveer-Hardware-Nangli-Vihar/011PXX11-XX11-261125123923-W1D5_BZDET",
  google: "https://share.google/pIjMtnL0OQ1IjNVR8",
  tagline: "Crafting Identity. Defining Brands.",
  /** Add only confirmed hours, e.g. "Monday to Saturday, 10 am to 7 pm". */
  hours: null as string | null,
  /** Official profile URLs. Set the NEXT_PUBLIC_*_URL variables (see .env.example). Icons show everywhere; only configured ones go into the schema. */
  social: [] as { label: string; href: string }[],
};

/**
 * Hero photo. Put a real photo of your labels in /public/photos/ and set it here, e.g.
 * { src: "/photos/hero.jpg", alt: "Woven labels and hang tags made by RAJNOVA" }.
 * While null, the hero shows the logo. Use a landscape image, about 1600 x 1200 px.
 */
export const heroPhoto: { src: string; alt: string } | null = { src: "/samples/hero.webp", alt: "Sample woven labels, leather patch and woven badges from RAJNOVA" };

export type SocialName = "instagram" | "facebook" | "youtube" | "linkedin" | "x";
const pick = (v: string | undefined, fallback = "") => v?.trim() || fallback;
/**
 * Social profiles shown as icons (top bar and footer). An icon appears only when it has a URL.
 * Instagram and Facebook are set. For others, set NEXT_PUBLIC_YOUTUBE_URL / _LINKEDIN_URL / _X_URL.
 */
export const socials: { name: SocialName; label: string; href: string }[] = ([
  { name: "instagram", label: "Instagram", href: pick(process.env.NEXT_PUBLIC_INSTAGRAM_URL, "https://www.instagram.com/rajnovalabels/") },
  { name: "facebook", label: "Facebook", href: pick(process.env.NEXT_PUBLIC_FACEBOOK_URL, "https://www.facebook.com/people/Rajnova-Labels-Tags/61597088667141/") },
  { name: "youtube", label: "YouTube", href: pick(process.env.NEXT_PUBLIC_YOUTUBE_URL) },
  { name: "linkedin", label: "LinkedIn", href: pick(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
  { name: "x", label: "X (Twitter)", href: pick(process.env.NEXT_PUBLIC_X_URL) },
] as { name: SocialName; label: string; href: string }[]).filter((x) => x.href);

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}, India`;

export const waLink = (message = "Hello RAJNOVA, I would like to know about your labels and tags. Please share details and a quotation.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const productMessage = (product: string, city?: string) =>
  `Hello RAJNOVA, I am interested in ${product}. Please share the details and quotation.${city ? ` My city is ${city}.` : ""}`;

/**
 * Update after checking each listing yourself. While rating or count is null,
 * the site shows only a link to the reviews and no numbers.
 */
export const ratings: { platform: "Google" | "Justdial"; href: string; rating: number | null; count: number | null; checkedOn: string | null }[] = [
  { platform: "Google", href: site.google, rating: null, count: null, checkedOn: null },
  { platform: "Justdial", href: site.justdial, rating: null, count: null, checkedOn: null },
];

/**
 * Add only REAL testimonials that the customer has permitted you to publish.
 * They appear in the sliding reviews section automatically.
 * Example:
 *   { quote: "Labels matched our artwork exactly.", name: "Customer name", business: "Brand, City", rating: 5 }
 * While this list is empty the slider shows links to your Google and Justdial reviews instead.
 */
export const testimonials: { quote: string; name: string; business?: string; rating?: 1 | 2 | 3 | 4 | 5 }[] = [];

export const nav: { href: string; label: string; hi: string }[] = [
  { href: "/", label: "Home", hi: "होम" },
  { href: "/about", label: "About Us", hi: "हमारे बारे में" },
  { href: "/products", label: "Products", hi: "प्रोडक्ट्स" },
  { href: "/industries", label: "Industries", hi: "इंडस्ट्रीज़" },
  { href: "/gallery", label: "Gallery", hi: "गैलरी" },
  { href: "/blog", label: "Guides", hi: "गाइड्स" },
  { href: "/service-areas", label: "Service Areas", hi: "सर्विस एरिया" },
  { href: "/contact", label: "Contact Us", hi: "संपर्क करें" },
];
