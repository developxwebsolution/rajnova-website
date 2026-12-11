import { products } from "./products";
import { locations } from "./locations";
import { posts } from "./blog";
import { states, cityNotes } from "./states";

export type SearchItem = { title: string; href: string; kind: "Product" | "State" | "City" | "Guide" | "Page"; text: string };

const pages: SearchItem[] = [
  { title: "Get a Quote", href: "/get-a-quote", kind: "Page", text: "quote quotation price enquiry order bhav rate" },
  { title: "Label Designer: preview your label", href: "/label-designer", kind: "Page", text: "label preview designer woven design brand name colour sample" },
  { title: "Contact RAJNOVA", href: "/contact", kind: "Page", text: "contact phone call whatsapp address map directions Janakpuri office" },
  { title: "About RAJNOVA", href: "/about", kind: "Page", text: "about company who we are" },
  { title: "Industries We Serve", href: "/industries", kind: "Page", text: "industries clothing brands exporters boutiques denim" },
  { title: "Gallery", href: "/gallery", kind: "Page", text: "gallery samples styles images" },
  { title: "FAQs", href: "/faq", kind: "Page", text: "faq questions moq minimum order artwork delivery prices" },
  { title: "Labels and Tags Supplier in India (pan-India delivery)", href: "/labels-and-tags-supplier-in-india", kind: "Page", text: "india pan india all india nationwide every state delivery supplier manufacturer" },
  { title: "Service Areas", href: "/service-areas", kind: "Page", text: "cities service areas delivery across india" },
  { title: "Download catalogue (PDF)", href: "/RAJNOVA-Labels-Tags-Catalogue.pdf", kind: "Page", text: "catalogue catalog brochure pdf download products list" },
];

/** Alternate spellings people actually type. Words in a group match each other. */
export const aliases: string[][] = [
  ["bangalore", "bengaluru"], ["gurgaon", "gurugram"], ["bombay", "mumbai"], ["madras", "chennai"], ["calcutta", "kolkata"],
  ["aurangabad", "sambhajinagar"], ["baroda", "vadodara"], ["cochin", "kochi"], ["trivandrum", "thiruvananthapuram"],
  ["pondicherry", "puducherry"], ["orissa", "odisha"], ["tirupur", "tiruppur"], ["banaras", "varanasi"], ["benares", "varanasi"],
  ["jammu", "kashmir"], ["delhi", "newdelhi"], ["uttaranchal", "uttarakhand"], ["panjim", "goa"], ["bhubaneshwar", "bhubaneswar"],
  ["vizag", "visakhapatnam"], ["allahabad", "prayagraj"], ["mysore", "mysuru"], ["calicut", "kozhikode"], ["pune", "poona"],
  ["ahmedabad", "amdavad"], ["lucknow", "lakhnau"], ["tamilnadu", "tamil"], ["up", "uttar"], ["mp", "madhya"], ["hp", "himachal"],
  ["jk", "jammu"], ["ap", "andhra"], ["wb", "bengal"], ["uk", "uttarakhand"],
];

/** Built once on the client from the same data the pages use. */
const stateItems = states.map((s): SearchItem => ({
  title: `${s.name}: labels and tags supplier`, href: `/states/${s.slug}`, kind: "State",
  text: `${s.name} state ${s.cities.join(" ")} woven labels hang tags care labels garment tags supplier manufacturer delivery ${s.description}`,
}));

const pageCities = new Set(locations.map((l) => l.city.toLowerCase()));
const cityItems: SearchItem[] = [];
for (const st of states) {
  for (const c of st.cities) {
    if (pageCities.has(c.toLowerCase())) continue; // has its own, better page below
    cityItems.push({ title: `${c}, ${st.name}: labels and tags`, href: `/states/${st.slug}#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`, kind: "City", text: `${c} ${st.name} ${cityNotes[c] ?? ""} woven labels hang tags` });
  }
}

export const searchIndex: SearchItem[] = [
  ...products.filter((p) => p.status === "listed").map((p): SearchItem => ({ title: p.name, href: `/products/${p.slug}`, kind: "Product", text: `${p.card} ${p.applications.join(" ")}` })),
  ...locations.map((l): SearchItem => ({ title: `${l.city}: ${l.h1}`, href: `/locations/${l.slug}`, kind: "City", text: `${l.city} ${l.description} ${l.local.join(" ")}` })),
  ...stateItems,
  ...cityItems,
  ...posts.map((p): SearchItem => ({ title: p.title, href: `/blog/${p.slug}`, kind: "Guide", text: `${p.description} ${p.keywords.join(" ")}` })),
  ...pages,
];
