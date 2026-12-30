import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { ArrowIcon } from "@/components/icons";
import type { CatalogItem } from "@/lib/catalog";

type ProductShelfProps = {
  title: string;
  line?: string;
  items: CatalogItem[];
  more?: { href: string; label: string };
  /** "grid" uses two rows; "row" stays one card high and slides sideways on a phone. */
  layout?: "grid" | "row";
  eager?: boolean;
};

export function ProductShelf({ title, line, items, more, layout = "row", eager = false }: ProductShelfProps) {
  if (!items.length) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[1.7rem] font-extrabold leading-tight sm:text-4xl">{title}</h2>
          {line ? <p className="mt-1 text-muted sm:text-lg">{line}</p> : null}
        </div>
        {more ? <Link href={more.href} className="hidden min-h-11 flex-none items-center gap-2 font-bold underline decoration-accent decoration-2 underline-offset-8 hover:text-accent-deep sm:flex">{more.label} <ArrowIcon className="h-4 w-4" /></Link> : null}
      </div>

      {layout === "grid" ? (
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-5">
          {items.map((item, index) => <li key={item.id} className={index > 5 ? "hidden md:block" : undefined}><ProductCard item={item} eager={eager && index < 4} /></li>)}
        </ul>
      ) : (
        <ul className="no-scrollbar -mx-4 mt-5 flex snap-x scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:scroll-px-6 sm:gap-4 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
          {items.map((item, index) => (
            <li key={item.id} className={`w-[43vw] max-w-56 flex-none snap-start sm:w-56 lg:w-auto lg:max-w-none ${index > 4 ? "lg:hidden" : ""}`}>
              <ProductCard item={item} sizes="(min-width: 1024px) 230px, (min-width: 640px) 224px, 43vw" />
            </li>
          ))}
        </ul>
      )}
      {more ? <Link href={more.href} className="mt-4 flex min-h-12 items-center justify-center rounded-full border border-ink/20 font-bold sm:hidden">{more.label}</Link> : null}
    </section>
  );
}
