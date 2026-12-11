import Image from "next/image";
import { Art } from "./Art";
import type { Product } from "@/lib/products";

export function Visual({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <figure className="visual">
      {product.photo ? (
        <Image src={product.photo.src} alt={product.photo.alt} fill sizes="(max-width: 700px) 100vw, 33vw" priority={priority} />
      ) : (
        <>
          <Art kind={product.art} label={product.name.toLowerCase()} />
          <figcaption>Illustration</figcaption>
        </>
      )}
    </figure>
  );
}
