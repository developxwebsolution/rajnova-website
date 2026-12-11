import { meta } from "@/lib/seo";
import { products } from "@/lib/products";
import { PageHead, ContactList } from "@/components/Blocks";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = meta("Get a Quote for Custom Labels & Hang Tags", "Send product, quantity, size and artwork to get a quotation for custom woven labels, printed labels, care labels and hang tags from RAJNOVA, New Delhi.", "/get-a-quote", true, ["labels quotation", "woven label price", "hang tag price", "custom label order", "bulk garment labels quote"]);

export default async function Quote({ searchParams }: { searchParams: Promise<{ product?: string; sample?: string; details?: string }> }) {
  const sp = await searchParams;
  const product = products.find((p) => p.name === sp.product)?.name ?? "";
  const details = sp.sample ? `I would like to request a sample of ${product || "your labels and tags"}. Please tell me how to proceed.` : (sp.details ?? "").slice(0, 600);
  return (
    <>
      <PageHead h1="Get a Quote" lead="The more you tell us about product, quantity and size, the more precise your quotation can be." crumbs={[["Get a Quote", "/get-a-quote"]]} />
      <section className="section tint"><div className="wrap quotegrid">
        <QuoteForm key={product + details} product={product} details={details} />
        <aside><h2>Prefer to talk?</h2><ContactList /></aside>
      </div></section>
    </>
  );
}
