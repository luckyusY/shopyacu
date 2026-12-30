"use client";

import { SearchIcon } from "@/components/icons";
import { openPanel } from "@/lib/shop-state";

export function OpenSearch() {
  return (
    <button type="button" onClick={() => openPanel("search")} className="inline-flex min-h-14 items-center gap-2.5 rounded-full bg-ink px-7 text-lg font-bold text-white transition hover:bg-accent hover:text-ink">
      <SearchIcon /> Search the shop
    </button>
  );
}
