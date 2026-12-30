"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { ArrowIcon, CartIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { Character } from "@/components/shop/Character";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { isSoldOut, type CatalogItem } from "@/lib/catalog";
import { formatPrice } from "@/lib/price";
import { SITE_URL } from "@/lib/seo";
import { addToCart, learnProducts, openPanel, rememberSeen, say, setQuantity, useCart } from "@/lib/shop-state";
import { useNow } from "@/lib/use-now";
import { answerLine } from "@/lib/voice";
import { whatsappLink } from "@/lib/whatsapp";

const big = "flex min-h-14 items-center justify-center gap-2.5 rounded-full px-6 text-lg font-bold transition active:scale-[0.98]";

/** Everything needed to say yes, around the product's own words. On a phone the buttons stay within reach of the thumb. */
export function BuyBox({ item, children }: { item: CatalogItem; children?: ReactNode }) {
  const quantity = useCart().find((line) => line.id === item.id)?.quantity ?? 0;
  const now = useNow();
  const soldOut = isSoldOut(item);
  const canAdd = !soldOut && item.price > 0;
  const track = { slug: item.slug, name: item.name, category: item.category };
  const link = `${SITE_URL}/products/${item.slug}`;

  useEffect(() => {
    learnProducts([item]);
    rememberSeen(item.slug);
  }, [item]);

  const [label, message] = soldOut
    ? ["Tell me when it's back", `Hello Shopyacu, please tell me when ${item.name} is back.`]
    : canAdd
      ? ["Order on WhatsApp", `Hello Shopyacu, I want to order ${item.name} (${formatPrice(item.price)}).`]
      : ["Ask the price", `Hello Shopyacu, how much is ${item.name}?`];

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2.5 border-t border-ink/10 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:static md:mt-6 md:border-0 md:bg-transparent md:p-0">
        {canAdd && quantity ? (
          <>
            <div className="flex min-h-14 flex-1 items-center justify-between rounded-full bg-accent text-ink md:max-w-60">
              <button type="button" onClick={() => setQuantity(item.id, quantity - 1)} aria-label={quantity === 1 ? "Take it out of the cart" : "One less"} className="grid h-14 w-14 place-items-center rounded-full"><MinusIcon /></button>
              <span aria-live="polite" className="whitespace-nowrap text-lg font-bold">{quantity} in cart</span>
              <button type="button" onClick={() => addToCart(item)} aria-label="One more" className="grid h-14 w-14 place-items-center rounded-full"><PlusIcon /></button>
            </div>
            <button type="button" onClick={() => openPanel("cart")} className={`${big} bg-ink text-white hover:bg-ink/85`}>See cart <ArrowIcon className="h-5 w-5" /></button>
          </>
        ) : (
          <>
            {canAdd ? (
              <>
                <p className="flex-none pr-1 font-display text-xl font-extrabold leading-none md:hidden">{formatPrice(item.price)}</p>
                <button type="button" onClick={() => { addToCart(item); say("Added to your cart"); }} className={`${big} flex-1 whitespace-nowrap bg-accent text-ink hover:brightness-105 md:flex-none md:px-8`}><CartIcon className="hidden h-6 w-6 min-[24rem]:block" /> Add to cart</button>
              </>
            ) : null}
            <WhatsAppLink href={whatsappLink(`${message}\n${link}`)} track={{ ...track, source: "product_cta" }} aria-label={label} className={`${big} bg-whatsapp text-ink hover:brightness-95 ${canAdd ? "w-14 flex-none !px-0 md:w-auto md:!px-7" : "flex-1 md:flex-none md:px-8"}`}>
              <WhatsAppIcon className="h-6 w-6" />
              <span className={canAdd ? "hidden md:inline" : ""}>{label}</span>
            </WhatsAppLink>
          </>
        )}
      </div>

      <dl className="mt-6 grid gap-x-8 gap-y-4 border-y border-ink/15 py-5 sm:grid-cols-2">
        <div>
          <dt className="font-display text-lg font-bold">You pay when it arrives</dt>
          <dd className="mt-1 leading-7 text-muted">Open it, check it, then pay by MoMo or cash. <Link href="/about#returns" className="whitespace-nowrap font-semibold text-ink underline decoration-ink/30 underline-offset-4">You can return it within 7 days</Link>.</dd>
        </div>
        <div>
          <dt className="font-display text-lg font-bold">We bring it to you in Kigali</dt>
          <dd className="mt-1 leading-7 text-muted">We agree the day and the time with you on WhatsApp.</dd>
        </div>
      </dl>

      {children}

      <div className="mt-8 flex items-end gap-4 overflow-hidden rounded-3xl bg-white px-5 pt-5">
        <Character className="-mb-1 w-24 flex-none" />
        <div className="pb-5">
          <p className="font-display text-xl font-bold leading-snug">Not sure about the size or the colour?</p>
          <p className="mt-1 leading-7 text-muted">{now ? answerLine(now) : "A person answers on WhatsApp."}</p>
          <WhatsAppLink href={whatsappLink(`Hello Shopyacu, I have a question about ${item.name}.\n${link}`)} track={{ ...track, source: "ask_question" }} className="mt-1 inline-flex min-h-11 items-center font-bold underline decoration-accent decoration-2 underline-offset-8">Ask me first</WhatsAppLink>
        </div>
      </div>
    </>
  );
}
