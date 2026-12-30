"use client";

import Image from "next/image";
import Link from "next/link";
import { HeartIcon, MinusIcon, PlusIcon } from "@/components/icons";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { isSoldOut, type CatalogItem } from "@/lib/catalog";
import { productPath } from "@/lib/courses";
import { formatPrice } from "@/lib/price";
import { addToCart, say, setQuantity, toggleSaved, useCart, useSaved } from "@/lib/shop-state";
import { whatsappLink } from "@/lib/whatsapp";

const round = "grid h-11 w-11 flex-none place-items-center rounded-full transition";

export function HeartButton({ item, className = "" }: { item: Pick<CatalogItem, "slug" | "name">; className?: string }) {
  const saved = useSaved().includes(item.slug);
  return (
    <button type="button" onClick={() => toggleSaved(item)} aria-pressed={saved} aria-label={`Save ${item.name} for later`} className={`${round} ${saved ? "text-[#d6202b]" : "text-ink/55 hover:text-ink"} ${className}`}>
      <HeartIcon filled={saved} className="h-[1.4rem] w-[1.4rem]" />
    </button>
  );
}

/** A plus that turns into "one less, how many, one more" once it is in the cart. */
export function AddButton({ item }: { item: CatalogItem }) {
  const quantity = useCart().find((line) => line.id === item.id)?.quantity ?? 0;
  const add = () => {
    addToCart(item);
    if (!quantity) say("Added to your cart");
  };

  if (!quantity) {
    return (
      <button type="button" onClick={add} aria-label={`Add ${item.name} to cart`} className={`${round} bg-ink text-white ring-3 ring-white hover:bg-accent hover:text-ink active:scale-90`}>
        <PlusIcon className="h-5 w-5" />
      </button>
    );
  }
  return (
    <span className="flex items-center rounded-full bg-accent text-ink ring-3 ring-white">
      <button type="button" onClick={() => setQuantity(item.id, quantity - 1)} aria-label={`One less ${item.name}`} className="grid h-11 w-10 place-items-center rounded-full"><MinusIcon className="h-4 w-4" /></button>
      <span className="min-w-4 text-center font-bold">{quantity}</span>
      <button type="button" onClick={add} aria-label={`One more ${item.name}`} className="grid h-11 w-10 place-items-center rounded-full"><PlusIcon className="h-4 w-4" /></button>
    </span>
  );
}

type ProductCardProps = {
  item: CatalogItem;
  href?: string;
  /** Load the photo at once, for cards that are visible when the page opens. */
  eager?: boolean;
  sizes?: string;
};

export function ProductCard({ item, href = productPath(item.slug), eager = false, sizes = "(min-width: 1280px) 290px, (min-width: 768px) 24vw, 46vw" }: ProductCardProps) {
  const soldOut = isSoldOut(item);
  const isCourse = href.startsWith("/courses/");
  const label = soldOut ? "Sold out for now" : item.stock === "Low stock" ? "Only a few left" : item.badge;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white">
      <div className="relative aspect-square overflow-hidden bg-white">
        <Image src={item.image} alt={item.name} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className={`object-cover transition duration-500 group-hover:scale-105 ${soldOut ? "opacity-55 grayscale" : ""}`} />
        {label ? <span className={`absolute left-2 top-2 max-w-[calc(100%-4rem)] rounded-full px-2.5 py-1 text-xs font-bold ${soldOut ? "bg-ink text-white" : item.stock === "Low stock" ? "bg-[#ffd23f] text-ink" : "bg-white/95 text-ink"}`}>{label}</span> : null}
        <HeartButton item={item} className="absolute right-1.5 top-1.5 z-10 bg-white/90 hover:bg-white" />
        {isCourse ? null : (
          <div className="absolute bottom-2 right-2 z-10">
            {soldOut || item.price <= 0 ? (
              <WhatsAppLink
                href={whatsappLink(soldOut ? `Hello Shopyacu, when will ${item.name} be back?` : `Hello Shopyacu, how much is ${item.name}?`)}
                track={{ slug: item.slug, name: item.name, category: item.category, source: "product_card" }}
                aria-label={soldOut ? `Ask when ${item.name} is back` : `Ask the price of ${item.name} on WhatsApp`}
                className={`${round} bg-whatsapp text-ink ring-3 ring-white hover:brightness-95`}
              >
                <WhatsAppIcon className="h-5 w-5" />
              </WhatsAppLink>
            ) : <AddButton item={item} />}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="line-clamp-2 font-sans text-[0.95rem] font-semibold leading-snug tracking-normal [text-wrap:wrap]">
          {/* The whole card opens the product; the buttons sit above this link. */}
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">{item.name}</Link>
        </h3>
        <p className={`mt-auto pt-2 ${item.price > 0 ? "font-display text-lg font-extrabold leading-tight tracking-tight sm:text-xl" : "text-[0.95rem] text-muted"}`}>
          {item.price > 0 ? formatPrice(item.price) : "Price on WhatsApp"}
        </p>
      </div>
    </article>
  );
}
