import Link from "next/link";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import type { Faq } from "@/lib/course-seo";
import type { InquirySource } from "@/lib/events-store";
import { whatsappLink } from "@/lib/whatsapp";

export type Crumb = { name: string; path: string };
type Track = { slug?: string; name?: string; category?: string; source?: InquirySource };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[0.95rem] text-muted">
      <ol className="flex min-w-0 items-center gap-2">
        {items.map((item, index) => (
          <li key={item.path} className={index === items.length - 1 ? "flex min-w-0 gap-2" : "flex flex-none gap-2"}>
            {index > 0 ? <span aria-hidden>/</span> : null}
            {index === items.length - 1 ? (
              <span aria-current="page" className="truncate text-ink">{item.name}</span>
            ) : (
              <Link href={item.path} className="underline-offset-4 hover:text-ink hover:underline">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function WhatsAppButton({ message, label, track }: { message: string; label: string; track?: Track }) {
  return (
    <WhatsAppLink href={whatsappLink(message)} track={track} className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 text-lg font-bold text-ink transition hover:brightness-95">
      <WhatsAppIcon className="h-6 w-6" />
      {label}
    </WhatsAppLink>
  );
}

/** Questions people ask, with the answers in plain sight. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <dl className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
      {faqs.map((faq) => (
        <div key={faq.q} className="grid gap-2 py-5 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
          <dt className="font-display text-xl font-bold leading-snug">{faq.q}</dt>
          <dd className="leading-7 text-muted">{faq.a}</dd>
        </div>
      ))}
    </dl>
  );
}
