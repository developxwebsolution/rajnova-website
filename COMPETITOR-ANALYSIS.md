# RAJNOVA: competitor review and plan to rank #1

Date: 3 Dec 2026. Method: web searches for "woven label manufacturer in Delhi", "garment labels and hang tags manufacturer India", "wash care label manufacturer Delhi Noida", and a read of three competitor profiles. Live Google rankings were not available to me, so this is a review of who appears and how they present themselves, not a rank report.

## Who shows up
Results are dominated by marketplace profiles (IndiaMART, TradeIndia, GlobalLinker, ExportersIndia), not by company websites. Examples seen: Savitri Labels, Khanna Label, Malya Labels, Luthra Print Art, Sai Labels, Tilak Traders, Labeltech India, A Y Labels. One standalone site seen: Malik Label (Gandhi Nagar, Delhi), built on Odoo.

## What the competitors show (from their public profiles)
| | Savitri Labels | Khanna Label | Malik Label (own site) | RAJNOVA now |
|---|---|---|---|---|
| Where found | IndiaMART | IndiaMART | Own website | Own website |
| Rating shown | 4.7 (37 reviews) | 4.4 (88 reviews) | None | None yet (to fill) |
| Years claimed | 18 (since 2006) | 15 / "1989" (inconsistent) | Since 1976 | Not claimed |
| Prices shown | Rs 3 to 10 per piece | Rs 0.08 to 0.50 per piece by item | No | No (quoted per enquiry) |
| Capacity claims | 3 lakh pieces a day, machine counts | "Large capacity", 10 staff | "Modern machinery" | Not claimed |
| MOQ | Not stated | Not stated | Not stated | Not stated |
| City pages | No | No | No | 26 |
| Own per-page SEO | Marketplace template | Marketplace template | Basic | Unique per page |
| Schema / sitemap | Marketplace | Marketplace | Unclear | Yes |

## Where RAJNOVA is already ahead
- A real website with 11 product pages, 26 city and locality pages, FAQs, quote form and WhatsApp. Competitors rely on marketplace listings.
- Unique title, description and keywords on all 48 URLs, Organization + LocalBusiness + Service + Breadcrumb schema, sitemap and robots.
- Faster, cleaner mobile experience: sticky call / WhatsApp / quote bar, popup shown once per 24 hours.

## Where competitors are ahead (cannot be fixed by code)
1. Reviews. Competitors show 37 to 88 reviews. RAJNOVA shows none. Fastest fix: ask every customer for a Google review and a Justdial review, then add permitted quotes to `testimonials`.
2. Years in business and capacity. Only add them if true and provable.
3. Marketplace presence. People searching on IndiaMART and Justdial never reach a website. List RAJNOVA on IndiaMART, TradeIndia and Justdial with the same name, address and phone, linking to the site.
4. Real photos. The gallery is illustrations. Add photos of actual labels, packing and the office to `lib/products.ts` (`photo`) and to Google Business Profile.
5. Price and MOQ guidance. Buyers look for it. Competitors show rough per-piece prices. Add a "starting from / typical MOQ" line per product only when you can stand behind it.

## Honest note on "#1"
Nobody can promise position 1. These pages give the site a strong technical and content base. Ranking above marketplace profiles for "woven labels manufacturer in Delhi" depends mostly on reviews, Google Business Profile quality, backlinks and time.

## Checklist after launch (in order of impact)
1. Set NEXT_PUBLIC_SITE_URL to the real domain and redeploy.
2. Google Business Profile: category "Label maker" or "Clothing label manufacturer", add photos, products, hours, same NAP as the site. Ask for reviews weekly.
3. Search Console: verify (NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION), submit /sitemap.xml, request indexing for home, products and top 5 city pages.
4. Real social URLs in .env, then Instagram / Facebook posts of finished labels.
5. IndiaMART / Justdial / TradeIndia listings linking back to the site.
6. Track GA4 events whatsapp_click, phone_click, generate_lead, welcome_popup_click.
7. After 4 to 6 weeks, check Search Console queries and add city or product pages only where real impressions appear.
