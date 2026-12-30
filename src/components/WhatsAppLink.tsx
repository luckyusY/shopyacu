"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import type { InquirySource } from "@/lib/events-store";
import { trackEvent } from "@/lib/track-client";

type WhatsAppLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  track?: { slug?: string; name?: string; category?: string; source?: InquirySource };
  /** The link with the customer's name or place in it. It is made at the tap, so it never stands in the page, where analytics can read it. */
  personalHref?: () => string;
};

/** Follows a link that is not in the page. */
const follow = (href: string) => Object.assign(document.createElement("a"), { href, target: "_blank", rel: "noreferrer" }).click();

/** Anchor that records an "inquiry" analytics event before following through. */
export function WhatsAppLink({ href, personalHref, children, track, onClick, ...rest }: WhatsAppLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={(event) => {
        trackEvent("inquiry", { source: "product_cta", ...track });
        onClick?.(event);
        if (personalHref) {
          event.preventDefault();
          follow(personalHref());
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
