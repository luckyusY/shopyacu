"use client";

import { ShareIcon } from "@/components/icons";
import { say } from "@/lib/shop-state";

type ShareButtonProps = { title: string; path: string; label?: string; className?: string };

/** Opens the phone's own share sheet, or copies the link where there is none. */
export function ShareButton({ title, path, label, className = "" }: ShareButtonProps) {
  async function share() {
    const url = new URL(path, window.location.origin).href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        say("Link copied. Send it to a friend!");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) say("Copy the link from your browser");
    }
  }

  return (
    <button type="button" onClick={share} aria-label={label ? undefined : `Share ${title}`} className={className}>
      <ShareIcon className="h-[1.4rem] w-[1.4rem]" />
      {label}
    </button>
  );
}
