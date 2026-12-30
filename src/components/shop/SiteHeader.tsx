"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CartIcon, HeartIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { openPanel, useCart, useSaved } from "@/lib/shop-state";

const LINKS = [
  ["/categories", "Shop"],
  ["/courses", "Courses"],
  ["/website-design", "Website design"],
  ["/blog", "Answers"],
];

const iconButton = "relative grid h-11 w-11 flex-none place-items-center rounded-full text-ink transition hover:bg-surface";

function Count({ value }: { value: number }) {
  if (!value) return null;
  return (
    <span key={value} className="absolute -right-0.5 top-0 grid h-5 min-w-5 animate-[bump_360ms_ease-out] place-items-center rounded-full bg-accent px-1 text-xs font-bold text-ink">
      {value > 99 ? "99+" : value}
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const cartCount = useCart().reduce((total, line) => total + line.quantity, 0);
  const savedCount = useSaved().length;

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-1 px-3 sm:gap-2 sm:px-6 md:h-20 lg:px-8">
        <Link href="/" aria-label="Shopyacu, home" className="mr-auto flex-none px-1 md:mr-4">
          <Logo imgClassName="h-9 sm:h-10 md:h-11" />
        </Link>

        <nav aria-label="Main" className="hidden items-center lg:flex">
          {LINKS.map(([href, label]) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`rounded-full px-3.5 py-2.5 text-[0.95rem] font-semibold transition hover:bg-surface ${active ? "text-accent-deep" : ""}`}>
                {label}
              </Link>
            );
          })}
        </nav>

        <button type="button" onClick={() => openPanel("search")} className="ml-auto hidden h-12 w-full max-w-sm items-center gap-3 rounded-full border border-ink/15 bg-paper px-5 text-left text-[0.95rem] text-muted transition hover:border-ink/40 md:flex">
          <SearchIcon className="h-5 w-5 flex-none" />
          What are you looking for?
        </button>

        <Link href="/saved" aria-label={savedCount ? `Saved, ${savedCount}` : "Saved"} className={iconButton}>
          <HeartIcon />
          <Count value={savedCount} />
        </Link>
        <button type="button" onClick={() => openPanel("cart")} aria-label={cartCount ? `Cart, ${cartCount}` : "Cart"} className={iconButton}>
          <CartIcon />
          <Count value={cartCount} />
        </button>
        <button type="button" onClick={() => openPanel("menu")} aria-label="Menu" className={`${iconButton} lg:hidden`}>
          <MenuIcon />
        </button>
      </div>
    </header>
  );
}
