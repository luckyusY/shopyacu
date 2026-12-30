"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { productPath } from "@/lib/courses";
import { formatPrice } from "@/lib/price";
import { cartStore, catalogReadyStore, clearCart, setQuantity, useCart, useCatalog, useVisitor, visitorStore, type CartItem, type Visitor } from "@/lib/shop-state";
import { useStore } from "@/lib/store";
import { useNow } from "@/lib/use-now";
import { answerLine } from "@/lib/voice";
import { whatsappLink } from "@/lib/whatsapp";
import { Character } from "./Character";
import { Sheet, SheetClose, closeSheet } from "./Sheet";

function orderMessage(items: CartItem[], total: number, unpriced: number, { name, area }: Partial<Visitor> = {}) {
  return [
    "Hello Shopyacu, I want to order:",
    ...items.map((item) => `- ${item.name} x${item.quantity}: ${item.price > 0 ? formatPrice(item.price * item.quantity) : "please tell me the price"}`),
    total > 0 ? `Total: ${formatPrice(total)}${unpriced ? " + the items to price" : ""}` : "",
    name ? `Name: ${name}` : "",
    area ? `Deliver to: ${area}` : "",
  ].filter(Boolean).join("\n");
}

function Line({ item }: { item: CartItem }) {
  const button = "grid h-10 w-10 place-items-center rounded-full transition hover:bg-white";
  return (
    <li className="flex gap-3 py-4">
      <Link href={productPath(item.slug)} className="relative h-20 w-20 flex-none overflow-hidden rounded-2xl bg-paper">
        <Image src={item.image} alt="" fill sizes="80px" className="object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link href={productPath(item.slug)} className="line-clamp-2 font-semibold leading-snug hover:underline">{item.name}</Link>
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-center rounded-full bg-surface">
            <button type="button" onClick={() => setQuantity(item.id, item.quantity - 1)} aria-label={item.quantity === 1 ? `Remove ${item.name}` : `One less ${item.name}`} className={button}><MinusIcon className="h-4 w-4" /></button>
            <span className="min-w-6 text-center font-bold" aria-live="polite">{item.quantity}</span>
            <button type="button" onClick={() => setQuantity(item.id, item.quantity + 1)} aria-label={`One more ${item.name}`} className={button}><PlusIcon className="h-4 w-4" /></button>
          </div>
          <span className="text-right font-bold">{item.price > 0 ? formatPrice(item.price * item.quantity) : "Price on WhatsApp"}</span>
        </div>
      </div>
    </li>
  );
}

export function CartPanel() {
  const lines = useCart();
  const catalog = useCatalog(lines.length > 0);
  const ready = useStore(catalogReadyStore);
  const visitor = useVisitor();
  const now = useNow();
  const [sent, setSent] = useState(false);

  // Drop things that have left the shop since they were added.
  useEffect(() => {
    if (ready && lines.some((line) => !catalog.has(line.id))) cartStore.set((current) => current.filter((line) => catalog.has(line.id)));
  }, [ready, catalog, lines]);

  const items = lines.flatMap((line) => {
    const item = catalog.get(line.id);
    return item ? [{ ...item, quantity: line.quantity }] : [];
  });
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const unpriced = items.filter((item) => item.price <= 0).length;
  const field = "mt-1 h-12 w-full rounded-xl border border-ink/20 bg-white px-3.5 text-base placeholder:text-muted/75 ph-no-capture";

  return (
    <Sheet label="Your cart">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-5 pb-3 pt-4">
          <h2 className="font-display text-2xl font-extrabold">Your cart</h2>
          <SheetClose />
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 pb-16 text-center">
            <Character className="w-36" />
            <p className="mt-5 font-display text-2xl font-bold">Nothing in here yet.</p>
            <p className="mt-2 text-muted">Tap the plus on anything you like and I&apos;ll hold it for you, even if you close the page.</p>
            <button type="button" onClick={closeSheet} className="mt-6 min-h-12 rounded-full bg-ink px-7 font-bold text-white transition hover:bg-accent hover:text-ink">Keep looking</button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5">
              {items.length ? <ul className="divide-y divide-ink/10 border-y border-ink/10">{items.map((item) => <Line key={item.id} item={item} />)}</ul> : <p className="py-8 text-muted">Fetching your things…</p>}
              <div className="grid grid-cols-2 gap-3 py-5">
                <label className="text-sm font-semibold">Your name
                  <input value={visitor.name} maxLength={40} autoComplete="given-name" onChange={(event) => visitorStore.set((current) => ({ ...current, name: event.target.value }))} placeholder="Optional" className={field} />
                </label>
                <label className="text-sm font-semibold">Bring it to
                  <input value={visitor.area} maxLength={80} autoComplete="address-level3" onChange={(event) => visitorStore.set((current) => ({ ...current, area: event.target.value }))} placeholder="Kimironko" className={field} />
                </label>
                <p className="col-span-2 text-sm text-muted">Kept on this device, and added to your WhatsApp message.</p>
              </div>
            </div>

            <div className="border-t border-ink/10 bg-paper px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-semibold">Total{unpriced ? <span className="block text-sm font-normal text-muted">plus {unpriced} we price on WhatsApp</span> : null}</span>
                <span className="font-display text-2xl font-extrabold">{total > 0 ? formatPrice(total) : "We'll tell you"}</span>
              </div>
              <WhatsAppLink href={whatsappLink(orderMessage(items, total, unpriced))} personalHref={() => whatsappLink(orderMessage(items, total, unpriced, visitor))} track={{ source: "cart" }} onClick={() => setSent(true)} className="mt-3 flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-6 text-lg font-bold text-ink transition hover:brightness-95">
                <WhatsAppIcon className="h-6 w-6" /> Send my order
              </WhatsAppLink>
              {sent ? (
                <p className="mt-3 text-sm">Press send in WhatsApp and we&apos;ll take it from there. <button type="button" onClick={() => { clearCart(); setSent(false); }} className="font-bold underline underline-offset-4">I sent it, empty my cart</button></p>
              ) : (
                <p className="mt-3 text-sm text-muted">No payment now. You pay when it arrives. {now ? answerLine(now) : null}</p>
              )}
            </div>
          </>
        )}
      </div>
    </Sheet>
  );
}
