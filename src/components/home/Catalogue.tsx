"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowIcon } from "@/components/icons";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { categoryName, type CatalogItem } from "@/lib/catalog";
import { searchCatalog, searchPages } from "@/lib/search";
import { catalogReadyStore, learnProducts, openPanel } from "@/lib/shop-state";
import { whatsappLink } from "@/lib/whatsapp";

const PAGE = 12;
const SORTS = {
  best: "Best match",
  low: "Lowest price",
  high: "Highest price",
  new: "Newest",
} as const;
type Sort = keyof typeof SORTS;
const BUDGETS = [["Any price", 0], ["Up to RF 20,000", 20000], ["Up to RF 30,000", 30000], ["Up to RF 50,000", 50000]] as const;

const COMPARE: Record<Exclude<Sort, "best">, (a: CatalogItem, b: CatalogItem) => number> = {
  // Items without a price go last either way.
  low: (a, b) => (a.price || Infinity) - (b.price || Infinity),
  high: (a, b) => b.price - a.price,
  new: (a, b) => (b.added ?? "").localeCompare(a.added ?? "") || b.id - a.id,
};

const select = "h-12 min-w-0 flex-1 rounded-full border border-ink/20 bg-white px-4 font-semibold sm:flex-none";

export function Catalogue({ items, query = "" }: { items: CatalogItem[]; query?: string }) {
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState<Sort>("best");
  const [budget, setBudget] = useState(0);
  const [shown, setShown] = useState(PAGE);

  // The cart and search on this page can use these without another download.
  useEffect(() => {
    learnProducts(items);
    catalogReadyStore.set(true);
  }, [items]);

  const pages = searchPages(query);
  const found = useMemo(() => (query ? searchCatalog(items, query) : items), [items, query]);
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    found.forEach((item) => counts.set(item.category, (counts.get(item.category) ?? 0) + 1));
    return [...counts].sort((a, b) => b[1] - a[1]);
  }, [found]);
  const list = useMemo(() => {
    const kept = found.filter((item) => (!category || item.category === category) && (!budget || (item.price > 0 && item.price <= budget)));
    return sort === "best" ? kept : [...kept].sort(COMPARE[sort]);
  }, [found, category, budget, sort]);

  const change = (update: () => void) => {
    update();
    setShown(PAGE);
  };

  return (
    <section id="products" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          {query ? (
            <h1 className="font-display text-[1.7rem] font-extrabold leading-tight sm:text-4xl">{found.length ? `${found.length} ${found.length === 1 ? "thing" : "things"} for “${query}”` : pages.length ? `We have a page for “${query}”` : `Nothing here for “${query}” yet`}</h1>
          ) : (
            <h2 className="font-display text-[1.7rem] font-extrabold leading-tight sm:text-4xl">Everything in the shop</h2>
          )}
          {query ? <button type="button" onClick={() => openPanel("search")} className="mt-2 min-h-11 font-bold underline decoration-accent decoration-2 underline-offset-8">Search for something else</button> : <p className="mt-1 text-muted sm:text-lg">{items.length} things to look through. Take your time.</p>}
        </div>
        {found.length > 1 ? (
          <div className="flex w-full gap-2 sm:w-auto">
            <select aria-label="Price" value={budget} onChange={(event) => change(() => setBudget(Number(event.target.value)))} className={select}>
              {BUDGETS.map(([label, value]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <select aria-label="Order" value={sort} onChange={(event) => change(() => setSort(event.target.value as Sort))} className={select}>
              {Object.entries(SORTS).map(([value, label]) => <option key={value} value={value}>{value === "best" && !query ? "Shop order" : label}</option>)}
            </select>
          </div>
        ) : null}
      </div>

      {pages.length ? (
        <div className="mt-5 flex flex-wrap gap-3">
          {pages.map((page) => <Link key={page.href} href={page.href} className="inline-flex min-h-13 items-center gap-3 rounded-full bg-ink px-6 font-bold text-white transition hover:bg-accent hover:text-ink">{page.label}<ArrowIcon className="h-5 w-5" /></Link>)}
        </div>
      ) : null}

      {categories.length > 1 ? (
        <div role="group" aria-label="Category" className="no-scrollbar -mx-4 mt-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:px-0">
          {[["", found.length] as const, ...categories].map(([name, count]) => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => change(() => setCategory(name))} className={`min-h-11 flex-none rounded-full px-4 font-semibold transition ${category === name ? "bg-ink text-white" : "bg-white hover:bg-surface"}`}>
              {categoryName(name) || "Everything"} <span className="opacity-75">{count}</span>
            </button>
          ))}
        </div>
      ) : null}

      <p className="sr-only" aria-live="polite">{list.length} products shown</p>
      {list.length ? (
        <>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
            {list.slice(0, shown).map((item, index) => <li key={item.id}><ProductCard item={item} eager={Boolean(query) && index < 4} /></li>)}
          </ul>
          {list.length > shown ? (
            <div className="mt-8 text-center">
              <button type="button" onClick={() => setShown(shown + PAGE)} className="min-h-13 rounded-full bg-ink px-8 font-bold text-white transition hover:bg-accent hover:text-ink">Show more ({list.length - shown} left)</button>
            </div>
          ) : null}
        </>
      ) : query && pages.length ? null : (
        <div className="mt-6 rounded-3xl bg-white p-6 sm:p-10">
          <p className="font-display text-2xl font-bold">{query ? "We may still be able to get it." : "Nothing at that price here."}</p>
          <p className="mt-2 max-w-xl leading-7 text-muted">{query ? "Send us the name or a photo on WhatsApp. If we can find it in Kigali, we'll tell you the price." : "Try another price or category."}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {query ? (
              <WhatsAppLink href={whatsappLink(`Hello Shopyacu, I am looking for: ${query}. Can you help me find it?`)} track={{ source: "ask_question", name: query.slice(0, 80) }} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-6 font-bold text-ink"><WhatsAppIcon /> Ask for it on WhatsApp</WhatsAppLink>
            ) : (
              <button type="button" onClick={() => change(() => { setBudget(0); setCategory(""); })} className="min-h-12 rounded-full bg-ink px-6 font-bold text-white">Show everything</button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
