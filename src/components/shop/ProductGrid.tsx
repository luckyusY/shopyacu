import { ProductCard } from "@/components/ProductCard";
import type { CatalogItem } from "@/lib/catalog";

type ProductGridProps = {
  items: CatalogItem[];
  /** How many photos to load at once, for cards that are visible when the page opens. */
  eager?: number;
  /** Added to every product address, for example "?fromCollection=gifts". */
  suffix?: string;
};

/** Product cards, with the heading that screen readers need between the page title and the names. */
export function ProductGrid({ items, eager = 0, suffix }: ProductGridProps) {
  return (
    <>
      <h2 className="sr-only">Products</h2>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {items.map((item, index) => (
          <li key={item.id}><ProductCard item={item} eager={index < eager} href={suffix ? `/products/${item.slug}${suffix}` : undefined} /></li>
        ))}
      </ul>
    </>
  );
}
