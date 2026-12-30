"use client";

import { useCatalog, useSeen } from "@/lib/shop-state";
import { ProductShelf } from "./ProductShelf";

/** What this visitor looked at before. Empty, and invisible, on a first visit. */
export function SeenShelf({ except, title = "You were looking at" }: { except?: string; title?: string }) {
  const slugs = useSeen().filter((slug) => slug !== except);
  const catalog = useCatalog(slugs.length > 0);
  const bySlug = new Map([...catalog.values()].map((item) => [item.slug, item]));
  return <ProductShelf title={title} items={slugs.flatMap((slug) => bySlug.get(slug) ?? []).slice(0, 8)} />;
}
