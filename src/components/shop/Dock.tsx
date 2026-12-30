"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CartIcon, GridIcon, HomeIcon, SearchIcon } from "@/components/icons";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { openPanel, useCart } from "@/lib/shop-state";
import { whatsappLink } from "@/lib/whatsapp";

const HELLO = whatsappLink("Hello Shopyacu, I need some help.");
const item = "relative flex min-w-0 flex-1 flex-col items-center gap-0.5 pb-1.5 pt-2 text-[0.7rem] font-semibold";

/** Phones get a bar within reach of the thumb; larger screens a round chat button. */
export function Dock() {
  const pathname = usePathname();
  const cartCount = useCart().reduce((total, line) => total + line.quantity, 0);
  const onProduct = pathname.startsWith("/products/");

  return (
    <>
      {onProduct ? null : (
        <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-ink/10 bg-white pb-[env(safe-area-inset-bottom)] text-ink md:hidden">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={`${item} ${pathname === "/" ? "text-accent-deep" : ""}`}><HomeIcon />Home</Link>
          <Link href="/categories" aria-current={pathname === "/categories" ? "page" : undefined} className={`${item} ${pathname.startsWith("/categories") ? "text-accent-deep" : ""}`}><GridIcon />Shop</Link>
          <button type="button" onClick={() => openPanel("search")} className={item}><SearchIcon />Search</button>
          <button type="button" onClick={() => openPanel("cart")} className={item}>
            <CartIcon />Cart
            {cartCount ? <span key={cartCount} className="absolute left-1/2 top-1 ml-1.5 grid h-[1.15rem] min-w-[1.15rem] animate-[bump_360ms_ease-out] place-items-center rounded-full bg-accent px-1 text-[0.7rem] font-bold">{cartCount > 99 ? "99+" : cartCount}</span> : null}
          </button>
          <WhatsAppLink href={HELLO} track={{ source: "support_widget" }} className={`${item} text-[#0c7a3c]`}><WhatsAppIcon className="h-6 w-6" />Chat</WhatsAppLink>
        </nav>
      )}
      <aside aria-label="Chat">
        <WhatsAppLink href={HELLO} track={{ source: "support_widget" }} aria-label="Chat with us on WhatsApp" className="fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-whatsapp text-ink shadow-lg shadow-ink/20 transition hover:scale-105 md:grid">
          <WhatsAppIcon className="h-7 w-7" />
        </WhatsAppLink>
      </aside>
    </>
  );
}
