"use client";

import { useEffect, useState } from "react";
import { CloseIcon } from "@/components/icons";
import { useVisitor } from "@/lib/shop-state";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "shopyacu-install-dismissed";
const DISMISS_MS = 30 * 24 * 60 * 60 * 1000;

/** Offers the home-screen icon to people who come back, never on a first visit. */
export function InstallPrompt() {
  const { visits } = useVisitor();
  const [offer, setOffer] = useState<BeforeInstallPromptEvent | "ios" | null>(null);

  useEffect(() => {
    const installed = window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const dismissed = Date.now() - Number(window.localStorage.getItem(DISMISS_KEY) ?? 0) < DISMISS_MS;
    if (visits < 2 || installed || dismissed) return;

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setOffer(event as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    // iPhones never send that event, so show the two steps instead.
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
    const timer = isIos ? window.setTimeout(() => setOffer("ios"), 20000) : undefined;

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.clearTimeout(timer);
    };
  }, [visits]);

  function dismiss() {
    setOffer(null);
    window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
  }

  if (!offer) return null;

  return (
    <aside aria-label="Add Shopyacu to your phone" className="rise fixed inset-x-3 bottom-20 z-40 flex items-center gap-3 rounded-2xl bg-ink p-3 pl-4 text-white shadow-2xl md:hidden">
      <p className="min-w-0 flex-1 text-sm leading-snug">
        <strong className="block font-display text-base">Keep the shop on your phone</strong>
        {offer === "ios" ? "Tap Share, then “Add to Home Screen”." : "One tap opens it, like an app."}
      </p>
      {offer === "ios" ? null : (
        <button type="button" onClick={() => void offer.prompt().then(() => offer.userChoice).finally(dismiss)} className="min-h-11 rounded-full bg-accent px-4 text-sm font-bold text-ink">Add it</button>
      )}
      <button type="button" onClick={dismiss} aria-label="Not now" className="grid h-11 w-11 flex-none place-items-center rounded-full hover:bg-white/10"><CloseIcon className="h-5 w-5" /></button>
    </aside>
  );
}
