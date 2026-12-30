"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { kigaliTime } from "@/lib/kigali";
import { openPanel, usePanel, visitorStore } from "@/lib/shop-state";

const loadCart = () => import("./CartPanel").then((module) => module.CartPanel);
const loadSearch = () => import("./SearchPanel").then((module) => module.SearchPanel);
const loadMenu = () => import("./MenuPanel").then((module) => module.MenuPanel);
const CartPanel = dynamic(loadCart, { ssr: false });
const SearchPanel = dynamic(loadSearch, { ssr: false });
const MenuPanel = dynamic(loadMenu, { ssr: false });

/** The cart, search and menu. Their code arrives quietly after the page itself. */
export function Panels() {
  const panel = usePanel();
  const pathname = usePathname();

  useEffect(() => openPanel(null), [pathname]);

  useEffect(() => {
    const today = kigaliTime().key;
    visitorStore.set((visitor) => (visitor.last === today ? visitor : { ...visitor, visits: visitor.visits + 1, last: today }));

    const timer = window.setTimeout(() => {
      void loadSearch();
      void loadCart();
      void loadMenu();
    }, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  if (panel === "cart") return <CartPanel />;
  if (panel === "search") return <SearchPanel />;
  if (panel === "menu") return <MenuPanel />;
  return null;
}
