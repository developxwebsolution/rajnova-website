import Link from "next/link";
export default function NotFound() {
  return (
    <section className="section"><div className="wrap">
      <h1>This page could not be found</h1>
      <p>The address may be mistyped, or the page has moved.</p>
      <div className="actions"><Link href="/" className="btn primary">Go to the home page</Link><Link href="/products" className="btn ghost">Browse products</Link></div>
    </div></section>
  );
}
