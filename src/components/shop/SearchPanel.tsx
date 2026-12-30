"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useMemo, useState, type FormEvent } from "react";
import { ArrowIcon, SearchIcon } from "@/components/icons";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { categoryName } from "@/lib/catalog";
import { productPath } from "@/lib/courses";
import { quickSearches } from "@/lib/picks";
import { formatPrice } from "@/lib/price";
import { searchCatalog, searchPages } from "@/lib/search";
import { openPanel, useCatalog } from "@/lib/shop-state";
import { useNow } from "@/lib/use-now";
import { whatsappLink } from "@/lib/whatsapp";
import { Sheet, SheetClose } from "./Sheet";

const SHOWN = 6;

export function SearchPanel() {
  const router = useRouter();
  const now = useNow();
  const catalog = useCatalog(true);
  const [query, setQuery] = useState("");
  const typed = useDeferredValue(query.trim());

  const items = useMemo(() => [...catalog.values()], [catalog]);
  const results = useMemo(() => (typed ? searchCatalog(items, typed) : []), [items, typed]);
  const pages = useMemo(() => searchPages(typed), [typed]);
  const chips = useMemo(() => (now ? quickSearches(items, now, 8) : []), [items, now]);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!query.trim()) return;
    openPanel(null);
    router.push(`/?q=${encodeURIComponent(query.trim())}#products`);
  }

  return (
    <Sheet label="Search" side="top">
      <form role="search" onSubmit={submit} className="flex items-center gap-2 border-b border-ink/10 p-3 sm:p-4">
        <label className="flex h-13 flex-1 items-center gap-3 rounded-full bg-paper px-4 focus-within:outline-3 focus-within:outline-ink">
          <SearchIcon className="h-5 w-5 flex-none text-muted" />
          <span className="sr-only">Search the shop</span>
          <input autoFocus type="search" enterKeyHint="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Air fryer, inkweto, rain coat" className="h-full w-full bg-transparent text-lg outline-none placeholder:text-muted/80 focus-visible:outline-none" />
        </label>
        <SheetClose />
      </form>

      <div className="max-h-[70dvh] overflow-y-auto p-3 sm:p-4">
        {pages.map((page) => (
          <Link key={page.href} href={page.href} className="mb-2 flex min-h-14 items-center justify-between gap-4 rounded-2xl bg-paper px-5 font-bold transition hover:bg-surface">{page.label}<ArrowIcon className="h-5 w-5 text-muted" /></Link>
        ))}
        {!typed ? (
          <>
            <p className="px-1 text-muted">People often look for</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {chips.map(([label, value]) => (
                <button key={value} type="button" onClick={() => setQuery(value)} className="min-h-11 rounded-full bg-surface px-4 font-semibold transition hover:bg-ink hover:text-white">{label}</button>
              ))}
            </div>
            <p className="mt-5 px-1 text-sm text-muted">You can search in English or Kinyarwanda. Try &ldquo;igikoni&rdquo; or &ldquo;inkweto&rdquo;.</p>
          </>
        ) : results.length ? (
          <>
            <ul>
              {results.slice(0, SHOWN).map((item) => (
                <li key={item.id}>
                  <Link href={productPath(item.slug)} className="flex items-center gap-4 rounded-2xl p-2 transition hover:bg-paper">
                    <span className="relative h-16 w-16 flex-none overflow-hidden rounded-xl bg-paper"><Image src={item.image} alt="" fill sizes="64px" className="object-cover" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-2 font-semibold leading-snug">{item.name}</span>
                      <span className="text-sm text-muted">{categoryName(item.category)}</span>
                    </span>
                    <span className="whitespace-nowrap font-bold">{formatPrice(item.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {results.length > SHOWN ? (
              <button type="button" onClick={submit} className="mt-2 min-h-12 w-full rounded-full bg-ink font-bold text-white transition hover:bg-accent hover:text-ink">See all {results.length} results</button>
            ) : null}
          </>
        ) : pages.length ? null : items.length ? (
          <div className="px-1 py-4">
            <p className="font-display text-xl font-bold">I couldn&apos;t find &ldquo;{typed}&rdquo;.</p>
            <p className="mt-2 text-muted">Tell us what you need. If we can get it in Kigali, we will.</p>
            <WhatsAppLink href={whatsappLink(`Hello Shopyacu, I am looking for: ${typed}. Can you help me find it?`)} track={{ source: "ask_question", name: typed.slice(0, 80) }} className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-6 font-bold text-ink">
              <WhatsAppIcon /> Ask for it on WhatsApp
            </WhatsAppLink>
          </div>
        ) : (
          <p className="px-1 py-4 text-muted">Opening the shelves…</p>
        )}
      </div>
    </Sheet>
  );
}
