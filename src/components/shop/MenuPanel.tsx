"use client";

import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { SOCIAL_LINKS } from "@/lib/seo";
import { answerLine } from "@/lib/voice";
import { useNow } from "@/lib/use-now";
import { whatsappDisplay, whatsappLink } from "@/lib/whatsapp";
import { Sheet, SheetClose } from "./Sheet";

const LINKS = [
  ["/categories", "All categories"],
  ["/#products", "Everything in the shop"],
  ["/courses", "Short courses"],
  ["/website-design", "Website design"],
  ["/blog", "Answers and guides"],
  ["/rwanda-public-holidays", "Holidays in Rwanda"],
];

export function MenuPanel() {
  const now = useNow();
  return (
    <Sheet label="Menu">
      <div className="flex min-h-full flex-col p-5">
        <div className="flex items-center justify-between">
          <Logo imgClassName="h-9" />
          <SheetClose />
        </div>
        <nav aria-label="Menu" className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {LINKS.map(([href, label]) => (
            // The shop list is on the homepage, so close the menu when it is already open there.
            <Link key={href} href={href} onClick={(event) => event.currentTarget.closest("dialog")?.close()} className="flex items-center justify-between py-4 font-display text-xl font-bold hover:text-accent-deep">
              {label}
              <ArrowIcon className="h-5 w-5 text-muted" />
            </Link>
          ))}
        </nav>
        <div className="mt-auto pt-8">
          <p className="text-muted">{now ? answerLine(now) : null}</p>
          <WhatsAppLink href={whatsappLink("Hello Shopyacu, I need some help.")} track={{ source: "header" }} className="mt-3 flex min-h-13 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 font-bold text-ink">
            <WhatsAppIcon /> {whatsappDisplay}
          </WhatsAppLink>
          <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="mt-4 block py-2 text-center font-semibold underline underline-offset-4">@shopyacu on Instagram</a>
        </div>
      </div>
    </Sheet>
  );
}
