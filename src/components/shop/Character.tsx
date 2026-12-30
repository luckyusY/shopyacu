"use client";

import { Mascot } from "@/components/brand/Mascot";
import { lookAt, momentAt } from "@/lib/moments";
import { useNow } from "@/lib/use-now";

/** The shop's bag character, dressed for today. It steps aside during Kwibuka. */
export function Character({ className = "" }: { className?: string }) {
  const now = useNow();
  if (now && momentAt(now)?.quiet) return null;
  return <Mascot look={now ? lookAt(now) : null} className={className} />;
}
