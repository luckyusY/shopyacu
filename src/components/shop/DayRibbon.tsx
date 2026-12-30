"use client";

import Link from "next/link";
import { isShopAwake } from "@/lib/kigali";
import { momentAt } from "@/lib/moments";
import { useNow } from "@/lib/use-now";

/** The thin line above every page: today's special day, or how paying works. */
export function DayRibbon() {
  const now = useNow();
  const moment = now ? momentAt(now) : null;
  const awake = now ? isShopAwake(now) : true;

  return (
    <aside aria-label="Today" className="bg-ink text-white">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-center gap-4 px-4 text-[0.8rem] font-medium sm:justify-between sm:px-6 lg:px-8">
        <p className="truncate">
          {moment ? (
            <Link href={moment.href ?? "/rwanda-public-holidays"} className="underline decoration-white/35 underline-offset-4 hover:decoration-white">
              {moment.ribbon}
            </Link>
          ) : (
            <><strong className="font-bold">WISHYURA BIKUGEZEHO.</strong> You pay when it arrives.</>
          )}
        </p>
        <p className="hidden items-center gap-2 whitespace-nowrap text-white/75 sm:flex">
          {now ? (
            <>
              <span className={`h-2 w-2 rounded-full ${awake ? "bg-leaf" : "bg-amber-400"}`} />
              {awake ? "A person is here until 21:00" : "A person is back at 8:00"}
            </>
          ) : "WhatsApp 8:00 to 21:00"}
        </p>
      </div>
    </aside>
  );
}
