"use client";

import Link from "next/link";
import { useEffect } from "react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { CatalogItem } from "@/lib/catalog";
import { formatPrice } from "@/lib/price";
import { SITE_URL } from "@/lib/seo";
import { catalogReadyStore, savedStore, useCatalog, useSaved } from "@/lib/shop-state";
import { useStore } from "@/lib/store";
import { Character } from "./Character";
import { ProductGrid } from "./ProductGrid";

const line = (item: CatalogItem) => `${item.name}${item.price > 0 ? ` (${formatPrice(item.price)})` : ""}\n${SITE_URL}/products/${item.slug}`;

export function SavedList() {
  const slugs = useSaved();
  const catalog = useCatalog(slugs.length > 0);
  const ready = useStore(catalogReadyStore);
  const bySlug = new Map([...catalog.values()].map((item) => [item.slug, item]));
  const items = slugs.flatMap((slug) => bySlug.get(slug) ?? []);

  // Forget things that have left the shop, so the number on the heart stays right.
  const gone = ready && items.length < slugs.length;
  useEffect(() => {
    if (!gone) return;
    const inShop = new Set([...catalog.values()].map((item) => item.slug));
    savedStore.set((current) => current.filter((slug) => inShop.has(slug)));
  }, [gone, catalog]);

  if (!slugs.length) {
    return (
      <div className="flex flex-col items-center py-10 text-center">
        <Character className="w-40 md:hidden" />
        <p className="mt-5 font-display text-2xl font-bold">Nothing saved yet.</p>
        <p className="mt-2 max-w-md text-lg leading-8 text-muted">Tap the heart on anything you like. It waits for you here, on this phone or computer, without an account.</p>
        <Link href="/#products" className="mt-6 inline-flex min-h-13 items-center rounded-full bg-ink px-8 font-bold text-white transition hover:bg-accent hover:text-ink">Look around the shop</Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-lg text-muted">{slugs.length} saved on this device.</p>
        {items.length ? (
          <a href={`https://wa.me/?text=${encodeURIComponent(`Things I like at Shopyacu:\n\n${items.map(line).join("\n\n")}`)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-6 font-bold text-ink transition hover:brightness-95">
            <WhatsAppIcon /> Send this list to someone
          </a>
        ) : null}
      </div>
      {items.length ? <ProductGrid items={items} eager={4} /> : <p className="py-10 text-muted">Fetching your things…</p>}
    </>
  );
}
