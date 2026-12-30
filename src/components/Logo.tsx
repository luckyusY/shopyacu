"use client";

import { LogoArt } from "@/components/brand/LogoArt";
import { lookAt } from "@/lib/moments";
import { useNow } from "@/lib/use-now";

type LogoProps = {
  className?: string;
  imgClassName?: string;
  /** For dark backgrounds. */
  light?: boolean;
};

/**
 * The living logo. It loads as the plain wordmark, then dresses for the day in
 * Kigali: every weekday has a look, and so has every special day of the year.
 */
export function Logo({ className = "", imgClassName = "h-8", light = false }: LogoProps) {
  const now = useNow();
  const look = now ? lookAt(now) : null;

  return (
    <span className={`inline-flex items-center ${className}`}>
      <LogoArt key={look} look={look} light={light} className={`aspect-[1390/350] w-auto ${imgClassName}`} />
    </span>
  );
}
