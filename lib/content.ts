import type { Faq } from "./products";
export const faqs: Faq[] = [
  { q: "Do you make custom woven labels?", a: "Yes. Share your logo or brand name, the size you have in mind and where the label will be stitched." },
  { q: "What are printed labels best for?", a: "Designs with fine detail, a lot of text or information that changes between styles." },
  { q: "What goes on a wash care label?", a: "Usually care symbols or instructions, fibre content, size and origin. Please supply wording that is accurate for your garment and market." },
  { q: "Can I order hang tags with my labels?", a: "Yes, mention both in one enquiry so their design can be matched." },
  { q: "Do you supply jeans tags?", a: "Send a reference or describe the patch, flasher or tag you need, and we will confirm materials." },
  { q: "Are custom sizes and designs possible?", a: "Tell us the dimensions and design. We will confirm what is workable for the product you choose." },
  { q: "What artwork should I send?", a: "A vector file (PDF, AI, EPS or SVG) is best. A clear PNG or JPG is fine to start the conversation." },
  { q: "What is the minimum order quantity?", a: "It depends on the product and specification. Contact us for details." },
  { q: "How do I get a quotation?", a: "Use the quote form or WhatsApp with the product, approximate quantity, size and artwork." },
  { q: "What is the order process?", a: "You share requirements, we discuss design and customisation, you approve, and then production and order fulfilment follow." },
  { q: "Do you deliver outside Delhi?", a: "We take enquiries from across India. Delivery charges, method and time are confirmed per order, so contact us for details." },
  { q: "What are your prices?", a: "Prices are quoted per enquiry because they depend on type, size, material and quantity." },
];
export const strengths = [
  ["Made to your brand", "Size, colour, fold and content follow your requirement rather than a stock design."],
  ["Design support", "Bring a finished logo or a rough idea. We help turn it into a label layout."],
  ["You approve first", "Production follows your approval, so you can check spelling, size and colour."],
  ["Several label and tag types", "Woven, printed, care labels and tags can be discussed in one enquiry."],
  ["Direct communication", "Talk to us by phone or WhatsApp about your order."],
  ["Quoted per enquiry", "Your quotation reflects your specification and quantity."],
];
export const steps = [
  ["Share your requirements", "Product, quantity, size, artwork and the city for delivery."],
  ["Design and customisation", "We work on material, layout and colours with you."],
  ["Your approval", "Check the design and details, then confirm."],
  ["Production and fulfilment", "Your order is produced and dispatched on the agreed terms."],
];
export const industries = [
  { name: "Clothing Brands", need: "A recognisable neck label, matching tags and consistent repeat orders.", picks: ["woven-labels", "hang-tags"] },
  { name: "Fashion Designers", need: "Refined labels for collections where each detail is seen up close.", picks: ["satin-labels", "custom-woven-labels"] },
  { name: "Garment Manufacturers", need: "Care labels and size tags that keep production lots in order.", picks: ["wash-care-labels", "garment-tags"] },
  { name: "Denim Brands", need: "Heavier branding for waistbands, pockets and fit information.", picks: ["jeans-tags", "woven-labels"] },
  { name: "Boutique Businesses", need: "Small collections with a personal, handmade character.", picks: ["cotton-labels", "hang-tags"] },
  { name: "Apparel Manufacturers", need: "A full trim set planned alongside the production schedule.", picks: ["clothing-labels", "printed-labels"] },
  { name: "Textile Businesses", need: "Composition and care information for made-ups and fabric products.", picks: ["wash-care-labels", "printed-labels"] },
  { name: "Private Label Brands", need: "Your own branding on products sourced from a maker.", picks: ["custom-clothing-labels", "hang-tags"] },
  { name: "Clothing Exporters", need: "Labels and tags that follow a buyer's specification.", picks: ["wash-care-labels", "garment-tags"] },
];
