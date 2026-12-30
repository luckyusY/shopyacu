import Link from "next/link";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { courses } from "@/lib/courses";
import type { Faq } from "@/lib/course-seo";
import type { InquirySource } from "@/lib/events-store";
import { websiteSolutions } from "@/lib/website-solutions";
import { whatsappDisplay, whatsappLink } from "@/lib/whatsapp";

type Track = { slug?: string; name?: string; category?: string; source?: InquirySource };

// Shared chrome for the course and website-design landing pages.
export function ServiceHeader({ message, track }: { message: string; track?: Track }) {
  return (
    <header className="border-b border-ink/10 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Shopyacu home" className="inline-flex items-center">
          <Logo priority imgClassName="h-10 w-[130px] object-contain sm:w-auto" />
        </Link>
        <nav className="flex items-center gap-4 text-sm font-bold text-ink/75 sm:gap-6">
          <Link href="/courses" className="transition hover:text-accent">Courses</Link>
          <Link href="/website-design" className="transition hover:text-accent">Website design</Link>
          <span className="hidden sm:inline-flex">
            <WhatsAppLink
              href={whatsappLink(message)}
              track={{ ...track, source: "header" }}
              className="rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-black text-white transition hover:bg-[#1fb458]"
            >
              WhatsApp
            </WhatsAppLink>
          </span>
        </nav>
      </div>
    </header>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted">
      <ol className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <li key={item.path} className="flex gap-2">
            {index > 0 ? <span aria-hidden>/</span> : null}
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-ink">{item.name}</span>
            ) : (
              <Link href={item.path} className="hover:text-accent">{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function WhatsAppButton({ message, label, track }: { message: string; label: string; track?: Track }) {
  return (
    <WhatsAppLink
      href={whatsappLink(message)}
      track={track}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-black text-white transition hover:bg-[#1fb458]"
    >
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </WhatsAppLink>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
      {faqs.map((faq) => (
        <div key={faq.q} className="grid gap-2 py-5 md:grid-cols-[0.8fr_1.2fr] md:gap-8">
          <dt className="font-display text-lg font-bold text-ink">{faq.q}</dt>
          <dd className="leading-7 text-muted">{faq.a}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ServiceFooter() {
  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 text-sm font-semibold text-ink/70 sm:px-6 lg:px-8">
        <nav aria-label="Courses and services" className="flex flex-wrap gap-x-6 gap-y-3">
          {courses.map((course) => (
            <Link key={course.slug} href={`/courses/${course.slug}`} className="hover:text-accent">{course.title}</Link>
          ))}
          <Link href="/website-design" className="hover:text-accent">Website design</Link>
          {websiteSolutions.map((solution) => (
            <Link key={solution.slug} href={`/website-design/${solution.slug}`} className="hover:text-accent">{solution.name}</Link>
          ))}
          <Link href="/blog" className="hover:text-accent">Blog</Link>
          <Link href="/" className="hover:text-accent">Shop</Link>
        </nav>
        <p>Shopyacu, Kigali, Rwanda. WhatsApp {whatsappDisplay}</p>
      </div>
    </footer>
  );
}
