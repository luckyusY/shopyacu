"use client";

import { useEffect } from "react";
import type { CatalogItem } from "./catalog";
import { createSavedStore, createStore, useStore } from "./store";

// Everything the shop remembers for a visitor. It stays on their own device.

type CartLine = { id: number; quantity: number };
export type CartItem = CatalogItem & { quantity: number };
export type Visitor = { name: string; area: string; visits: number; last: string };
type Panel = "cart" | "search" | "menu" | null;

const MAX_QUANTITY = 99;
const EMPTY_LINES: CartLine[] = [];
const EMPTY_SLUGS: string[] = [];
const NEW_VISITOR: Visitor = { name: "", area: "", visits: 0, last: "" };

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;
const readSlugs = (saved: unknown) => (Array.isArray(saved) ? saved.filter((slug): slug is string => typeof slug === "string").slice(0, 60) : EMPTY_SLUGS);
const text = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");

export const cartStore = createSavedStore<CartLine[]>("shopyacu_cart_v1", EMPTY_LINES, (saved) => {
  if (!Array.isArray(saved)) return EMPTY_LINES;
  const lines = saved.filter(isRecord).map((line) => ({
    id: Number(line.id),
    quantity: Math.max(1, Math.min(MAX_QUANTITY, Math.round(Number(line.quantity)) || 1)),
  })).filter((line) => Number.isFinite(line.id));
  return lines.length ? lines : EMPTY_LINES;
});
export const savedStore = createSavedStore<string[]>("shopyacu_saved_v1", EMPTY_SLUGS, readSlugs);
export const seenStore = createSavedStore<string[]>("shopyacu_seen_v1", EMPTY_SLUGS, readSlugs);
export const visitorStore = createSavedStore<Visitor>("shopyacu_visitor_v1", NEW_VISITOR, (saved) =>
  isRecord(saved) ? { name: text(saved.name, 40), area: text(saved.area, 80), visits: Number(saved.visits) || 0, last: text(saved.last, 10) } : NEW_VISITOR,
);

export const panelStore = createStore<Panel>(null);
export const toastStore = createStore<{ id: number; text: string } | null>(null);
/** Products known so far, by id. Pages add theirs; the rest is fetched once. */
export const catalogStore = createStore<ReadonlyMap<number, CatalogItem>>(new Map());
/** True once the whole catalogue is here, not only this page's products. */
export const catalogReadyStore = createStore(false);

let toastId = 0;
export const say = (message: string) => toastStore.set({ id: ++toastId, text: message });
export const openPanel = (panel: Panel) => panelStore.set(panel);

export function learnProducts(items: readonly CatalogItem[]) {
  const known = catalogStore.get();
  if (items.every((item) => known.get(item.id) === item)) return;
  const next = new Map(known);
  items.forEach((item) => next.set(item.id, item));
  catalogStore.set(next);
}

let fetching: Promise<void> | null = null;
/** Loads the whole catalogue once, the first time a page needs it. */
export function loadCatalog() {
  fetching ??= fetch("/api/catalog")
    .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
    .then((items: CatalogItem[]) => {
      learnProducts(items);
      catalogReadyStore.set(true);
    })
    .catch(() => {
      fetching = null;
    });
  return fetching;
}

export function useCatalog(needed: boolean) {
  useEffect(() => {
    if (needed) void loadCatalog();
  }, [needed]);
  return useStore(catalogStore);
}

export function addToCart(item: CatalogItem) {
  learnProducts([item]);
  cartStore.set((lines) =>
    lines.some((line) => line.id === item.id)
      ? lines.map((line) => (line.id === item.id ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + 1) } : line))
      : [...lines, { id: item.id, quantity: 1 }],
  );
}

export function setQuantity(id: number, quantity: number) {
  cartStore.set((lines) => {
    const next = quantity > 0
      ? lines.map((line) => (line.id === id ? { ...line, quantity: Math.min(MAX_QUANTITY, quantity) } : line))
      : lines.filter((line) => line.id !== id);
    return next.length ? next : EMPTY_LINES;
  });
}

export const clearCart = () => cartStore.set(EMPTY_LINES);

export function toggleSaved(item: Pick<CatalogItem, "slug" | "name">) {
  const wasSaved = savedStore.get().includes(item.slug);
  savedStore.set((slugs) => {
    const next = wasSaved ? slugs.filter((slug) => slug !== item.slug) : [item.slug, ...slugs];
    return next.length ? next : EMPTY_SLUGS;
  });
  say(wasSaved ? "Removed from your saved list" : "Saved for later");
}

export const rememberSeen = (slug: string) => seenStore.set((slugs) => [slug, ...slugs.filter((item) => item !== slug)].slice(0, 12));

export const useCart = () => useStore(cartStore);
export const useSaved = () => useStore(savedStore);
export const useSeen = () => useStore(seenStore);
export const useVisitor = () => useStore(visitorStore);
export const usePanel = () => useStore(panelStore);
