"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Mascot } from "@/components/brand/Mascot";
import { SearchIcon } from "@/components/icons";
import type { CatalogItem } from "@/lib/catalog";
import { clock, isShopAwake, longDate, skyAt, type KigaliTime } from "@/lib/kigali";
import { lookAt, momentAt } from "@/lib/moments";
import { quickSearches } from "@/lib/picks";
import { openPanel, useCart, useSeen, useVisitor } from "@/lib/shop-state";
import { useNow } from "@/lib/use-now";
import { answerLine, hello, linesFor } from "@/lib/voice";
import { Hills, Moto } from "./Hills";

const STARS = [[6, 12], [13, 30], [21, 9], [29, 22], [38, 8], [46, 27], [54, 13], [61, 31], [67, 7], [74, 21], [81, 11], [88, 29], [94, 16]];
const wait = (ms: number) => ({ animationDelay: `${ms}ms` }) as CSSProperties;

/**
 * The shop's front door. The sky follows Kigali's clock, and the bag greets
 * people the way a neighbour would. Tap it and it says something else.
 */
export function Hero({ start, items }: { start: KigaliTime; items: CatalogItem[] }) {
  const now = useNow(start);
  const visitor = useVisitor();
  const seen = useSeen();
  const cartCount = useCart().reduce((total, line) => total + line.quantity, 0);
  const [taps, setTaps] = useState(0);

  const moment = momentAt(now);
  const quiet = moment?.quiet;
  const sky = quiet ? "quiet" : skyAt(now);
  const awake = isShopAwake(now);
  const lastSeen = items.find((item) => item.slug === seen[0])?.name;
  const lines = linesFor(now, { name: visitor.name, visits: visitor.visits, cartCount, lastSeen });
  const line = lines[taps % lines.length];
  const chips = quickSearches(items, now);

  return (
    <section data-sky={sky} className="hero relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-20">
        {sky === "night" ? STARS.map(([x, y], index) => <span key={x} className="star" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${index * 0.37}s` }} />) : null}
        {quiet ? null : <span className="sun" />}
        {sky === "night" || quiet ? null : <><span className="cloud hidden md:block" style={{ top: "11%", animationDuration: "80s", animationDelay: "-20s" }} /><span className="cloud hidden md:block" style={{ top: "31%", animationDuration: "110s", animationDelay: "-65s", scale: "0.7" }} /></>}
      </div>
      <Hills />

      <div className="mx-auto max-w-7xl px-4 pb-[17.5rem] pt-7 sm:px-6 md:pb-[13rem] md:pt-14 lg:px-8 lg:pb-[max(12rem,15vw)]">
        <div className="max-w-[43rem]">
          <p className="rise text-lg font-semibold sm:text-xl" style={wait(0)}>
            <span data-ph-mask>{hello(now, visitor.name)}</span> <span className="font-normal opacity-85">{longDate(now)}, {clock(now)}<span className="hidden sm:inline"> in Kigali</span></span>
          </p>
          <h1 className="rise mt-2 text-[2.45rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-[4.4rem]" style={wait(80)}>
            Your online shop in Kigali. You pay when it arrives.
          </h1>

          <button type="button" onClick={() => openPanel("search")} className="rise mt-6 flex h-16 w-full max-w-xl items-center gap-3 rounded-full bg-white pl-6 pr-2 text-left text-lg text-muted shadow-xl shadow-black/15 transition hover:shadow-2xl md:mt-8" style={wait(160)}>
            <span className="min-w-0 flex-1 truncate">What does your home need?</span>
            <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-accent text-ink"><SearchIcon /></span>
          </button>
          <div className="no-scrollbar rise -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" style={wait(240)}>
            {chips.map(([label, query]) => (
              <Link key={query} href={`/?q=${encodeURIComponent(query)}`} className="flex min-h-11 flex-none items-center rounded-full bg-white/90 px-4 font-semibold text-ink transition hover:bg-ink hover:text-white">{label}</Link>
            ))}
          </div>
        </div>
      </div>

      {quiet ? null : <Moto />}

      <div className="rise pointer-events-none absolute bottom-3 right-1 flex items-end sm:right-4 md:bottom-4 lg:right-[max(1.5rem,calc(50vw-38rem))]" style={wait(320)}>
        <div className="mb-24 flex max-w-[13.5rem] flex-col items-end gap-2 sm:max-w-[17rem] md:mb-36 lg:mb-60">
          <div aria-live="polite">
            <p key={line} data-ph-mask className="bubble rounded-3xl bg-white px-4 py-3 text-[0.95rem] font-semibold leading-snug text-ink shadow-lg shadow-black/10 sm:px-5 sm:py-4 sm:text-lg">{line}</p>
          </div>
          <p className="flex items-center gap-2 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-white sm:hidden">
            <span className={`h-2 w-2 flex-none rounded-full ${awake ? "bg-leaf" : "bg-amber-400"}`} />
            <span className="sr-only">{answerLine(now)}</span>
            <span aria-hidden>{awake ? "A person is here until 21:00" : "A person is back at 8:00"}</span>
          </p>
        </div>
        {quiet ? null : (
          <button type="button" onClick={() => setTaps(taps + 1)} aria-label="Hear something else from the bag" className="pointer-events-auto w-32 flex-none sm:w-44 lg:w-64">
            <span key={taps} className={taps ? "bag-jump block" : "block"}><Mascot look={lookAt(now)} className="w-full" /></span>
          </button>
        )}
      </div>
    </section>
  );
}
