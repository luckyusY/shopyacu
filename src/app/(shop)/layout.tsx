import type { ReactNode } from "react";
import { InstallPrompt } from "@/components/InstallPrompt";
import { DayRibbon } from "@/components/shop/DayRibbon";
import { Dock } from "@/components/shop/Dock";
import { NavProgress } from "@/components/shop/NavProgress";
import { Panels } from "@/components/shop/Panels";
import { SiteFooter } from "@/components/shop/SiteFooter";
import { SiteHeader } from "@/components/shop/SiteHeader";
import { Toast } from "@/components/shop/Toast";

/** The frame around every shop page. The admin pages have their own. */
export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white">Skip to the content</a>
      <NavProgress />
      <DayRibbon />
      <SiteHeader />
      <div id="content" className="flex-1">{children}</div>
      <SiteFooter />
      <Dock />
      <Panels />
      <Toast />
      <InstallPrompt />
    </>
  );
}
