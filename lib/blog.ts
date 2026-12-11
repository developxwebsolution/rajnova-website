export type Post = {
  slug: string; title: string; h1: string; description: string; keywords: string[]; date: string; read: string;
  intro: string;
  sections: { h: string; p?: string[]; list?: string[] }[];
  products: string[];
  faqs: { q: string; a: string }[];
};

export const posts: Post[] = [
  {
    slug: "woven-vs-printed-labels", date: "2026-12-03", read: "4 min read",
    title: "Woven vs Printed Labels: Which Is Right for Your Garment?",
    h1: "Woven Labels vs Printed Labels: Which Should Your Brand Choose?",
    description: "Woven or printed? Compare look, feel, detail, durability and use cases for clothing labels, and learn which suits your garment and budget.",
    keywords: ["woven vs printed labels", "woven label or printed label", "which clothing label is best", "satin printed labels", "damask woven labels"],
    intro: "Most new clothing brands ask the same first question: should the neck label be woven or printed? Both are good. They simply do different jobs. This guide explains the difference in plain terms so you can decide before you order.",
    sections: [
      { h: "How a woven label is made", p: ["A woven label is made on a loom. Your logo and text are formed by the threads themselves, so there is no ink layer on top. The result has a slightly raised, textured look that many brands associate with a premium garment."] },
      { h: "How a printed label is made", p: ["A printed label starts as a plain ribbon, often satin, taffeta or cotton, and the design is printed on the surface. Because ink can reproduce fine lines, small text and many colours, printed labels suit designs that woven thread cannot show clearly."] },
      { h: "Quick comparison", list: [
        "Look and feel: woven is textured and structured; printed is smooth and flat, and satin can feel very soft.",
        "Fine detail: printed handles small text and thin lines better; woven works best with bold logos and short names.",
        "Colours: printed can show many colours or gradients; woven uses a limited set of thread shades.",
        "Information-heavy labels (size, fibre, care, style code): printed is usually the practical choice.",
        "Wear and washing: woven keeps the design in the fabric; printed durability depends on ink, material and how often the garment is washed.",
        "Cost and quantity: depends on size, colours and order quantity, so ask for a quotation instead of guessing."] },
      { h: "Which should you pick?", p: ["Choose woven for your main brand label if your logo is simple and you want a premium, textured finish. Choose printed when you need fine detail, many colours or changing information such as sizes and style numbers.", "Many brands use both: a woven brand label at the neck and a printed care label inside the side seam."] },
      { h: "Comfort against the skin", p: ["For T-shirts, activewear and kidswear, the label sits against the skin. Soft satin or cotton printed labels, or a fine woven label with a soft fold, are often preferred. Tell your supplier where the label will sit so they can suggest a suitable option."] },
      { h: "What to send for a quotation", list: ["Your logo (vector PDF, AI, EPS or SVG is best)", "Label size and where it will be stitched", "Approximate quantity", "Colours, or a swatch or colour code", "Any text that must appear"] },
    ],
    products: ["woven-labels", "printed-labels", "satin-labels"],
    faqs: [
      { q: "Is a woven label always better than a printed label?", a: "No. Woven suits bold logos and a premium texture. Printed suits fine detail, many colours and changing information. The right choice depends on your design and garment." },
      { q: "Can I use a woven brand label and a printed care label together?", a: "Yes, this is a very common combination. Mention both in one enquiry so the design and colours can be matched." },
    ],
  },
  {
    slug: "wash-care-label-guide", date: "2026-12-03", read: "5 min read",
    title: "Wash Care Labels: What to Include and How to Plan Them",
    h1: "Wash Care Labels Explained: What Goes on the Label and How to Plan It",
    description: "A practical guide to wash care labels for clothing brands: what information to include, care symbols, fibre content, size and origin, and what to check before ordering.",
    keywords: ["wash care label guide", "what to write on care label", "care label symbols", "fibre content label", "garment care label India"],
    intro: "A wash care label tells the wearer how to look after the garment. For a clothing brand it also carries required product information in many markets. This guide covers what usually appears on a care label and how to get one right before you place an order.",
    sections: [
      { h: "What a care label usually contains", list: [
        "Care instructions, shown as symbols, words or both",
        "Fibre content, for example 100% cotton or 60% cotton, 40% polyester",
        "Size",
        "Country of origin, such as Made in India",
        "Brand name or logo",
        "Style or batch code, if you use one"] },
      { h: "The five basic care symbol groups", p: ["Care symbols are usually grouped as washing (a wash tub), bleaching (a triangle), drying (a square), ironing (an iron) and professional cleaning (a circle). Dots, lines and crosses inside the symbols change the meaning, for example a temperature or a ban on a treatment.", "Symbol systems and rules differ between countries. Check the requirements of the market you sell in, and the buyer's specification if you export."] },
      { h: "Accuracy comes from your fabric, not the label maker", p: ["A label printer can reproduce wording and symbols, but you are responsible for the instructions being correct for your garment. Use your fabric supplier's guidance or test results, and confirm wording before production."] },
      { h: "Choosing the label material and placement", p: ["Care labels are often placed in the side seam or at the back of the neck. Soft printed satin or cotton labels are common because they stay readable and feel comfortable. If the label sits against the skin, mention this so a gentler material can be suggested."] },
      { h: "Checklist before you order", list: [
        "Confirm the fibre content and percentages",
        "Confirm the wash method and any limits (temperature, bleach, tumble drying)",
        "Decide the languages needed",
        "Decide whether care and brand details share one label or sit on separate ones",
        "Share the final text in a document, not only as an image, to avoid spelling mistakes",
        "Approve the proof carefully before production"] },
    ],
    products: ["wash-care-labels", "printed-labels", "cotton-labels"],
    faqs: [
      { q: "Do care labels need symbols or can I use words only?", a: "It depends on the market and buyer. Many brands use symbols with short text. Check the rules for where you sell." },
      { q: "Can care and brand details be on the same label?", a: "Often yes, if the text stays readable at the chosen size. A separate small brand label and a care label is also common." },
      { q: "Who is responsible for the care instructions being correct?", a: "The brand or garment maker. The label supplier prints the wording you approve." },
    ],
  },
  {
    slug: "how-to-order-custom-labels", date: "2026-12-03", read: "5 min read",
    title: "How to Order Custom Labels and Hang Tags: A Step-by-Step Checklist",
    h1: "How to Order Custom Labels and Hang Tags for Your Clothing Brand",
    description: "Step-by-step checklist for ordering custom woven labels, printed labels and hang tags: artwork formats, sizes, quantity, approval and what to ask your supplier.",
    keywords: ["how to order custom labels", "custom clothing labels order", "hang tag order checklist", "label artwork format", "label minimum order quantity"],
    intro: "Ordering labels for the first time can feel confusing. If you prepare the right details, the process is quick and you avoid expensive mistakes. Use this checklist before you contact a supplier.",
    sections: [
      { h: "Step 1: Decide which labels and tags you need", p: ["A typical clothing set has a brand label at the neck, a care label and size information, and a hang tag. Some brands add a jeans tag or a flag label at the seam. Decide the full set at the start so designs match."] },
      { h: "Step 2: Prepare your artwork", list: [
        "Vector files (PDF, AI, EPS or SVG) give the cleanest result",
        "A clear PNG or JPG is fine to start the conversation",
        "Convert fonts to outlines or send the font files",
        "Remember woven labels cannot show very thin lines or tiny text"] },
      { h: "Step 3: Note size and placement", p: ["Tell your supplier the label size you want, or the garment and where it will be stitched, such as neck, side seam or waistband. A reference garment or an old label helps."] },
      { h: "Step 4: Choose material and finish", p: ["Options include woven, satin, cotton, taffeta and card for hang tags. Ask about folds such as straight cut, end fold or centre fold for woven labels, and string or loop choices for hang tags."] },
      { h: "Step 5: Share quantity and timeline", p: ["Minimum order quantity depends on the product and specification, so ask rather than assume. Give a realistic date, and ask for delivery time to your city to be confirmed before you plan a launch."] },
      { h: "Step 6: Check the proof carefully", list: ["Spelling of every word", "Size and orientation", "Colours, compared with a swatch where possible", "Text order and care wording", "Anything you will not be able to change after production"] },
      { h: "Step 7: Confirm price, payment and delivery", p: ["Prices depend on type, size, material, colours and quantity, so they are quoted per enquiry. Confirm what the quotation includes, how payment works and how the goods will be delivered."] },
    ],
    products: ["custom-woven-labels", "custom-clothing-labels", "hang-tags"],
    faqs: [
      { q: "What artwork format is best?", a: "A vector file such as PDF, AI, EPS or SVG. A clear PNG or JPG is fine to begin." },
      { q: "How do I get a price?", a: "Send the product, approximate quantity, size and artwork using the quote form or WhatsApp." },
      { q: "Can I order labels and hang tags together?", a: "Yes. Mention both in one enquiry so their design and colours can be matched." },
    ],
  },
];
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
