import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/ServicePageParts";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { Character } from "@/components/shop/Character";
import { PageHead } from "@/components/shop/PageHead";
import { SHOP_HOURS } from "@/lib/kigali";
import { SITE_NAME, SOCIAL_LINKS, absoluteUrl, buildOpenGraph, canonical } from "@/lib/seo";
import { SHOP_DETAILS } from "@/lib/shop-info";
import { whatsappDisplay, whatsappLink } from "@/lib/whatsapp";

const path = "/about";
const title = "About Us: Orders, Delivery, Returns and Privacy";
const description = "Who Shopyacu is, how an order works in Kigali, when you pay, how to send something back within 7 days, and what the website remembers about you.";

export const metadata: Metadata = { title, description, alternates: canonical(path), ...buildOpenGraph({ title, description, path }) };

const LAW = "https://www.rlrc.gov.rw/fileadmin/user_upload/RLRC/Laws_of_Rwanda_v2/Domestic_laws/Laws_in_force/10._Business/10.8._Organization_of_commercial_Activities/10.8.6._Consumer_protection/10.8.6.1._Competition_and_consumer_protection__Law_No_011-2026_of_2026.pdf";
const inline = "font-bold text-ink underline decoration-accent decoration-2 underline-offset-4";

const ORDER = [
  ["You choose", "Put things in the cart, or ask me about one thing. You need no account and no password."],
  ["You send it on WhatsApp", "Your cart becomes a message with the names, the prices and the total."],
  ["A person answers", "We tell you if it is in stock, what delivery costs to your place, and which day and time we can come. You say yes or no. Until then nothing is ordered."],
  ["You check, then you pay", "Open it at your door. If it is right, pay by MoMo or cash. If not, give it back to the person who brought it."],
];

const Part = ({ id, title: name, children }: { id: string; title: string; children: ReactNode }) => (
  <section id={id} className="grid gap-x-12 gap-y-4 border-t border-ink/15 py-10 lg:grid-cols-[0.8fr_1.6fr] lg:py-14">
    <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">{name}</h2>
    <div className="max-w-2xl space-y-5 text-lg leading-8 text-muted [&_strong]:text-ink">{children}</div>
  </section>
);

export default function AboutPage() {
  const details = SHOP_DETAILS.filter(({ value }) => value);

  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: title, description, url: absoluteUrl(path), about: { "@id": absoluteUrl("/#store") } }} />
      <PageHead
        crumbs={[{ name: "Home", path: "/" }, { name: "About us", path }]}
        title={`Hello, I'm ${SITE_NAME}.`}
        intro={<p>My name means &ldquo;our shop&rdquo;. I am the smiling bag you see everywhere here, and behind me are people in Kigali who answer your messages and bring your order to the door.</p>}
      >
        <div className="mt-6 flex items-end justify-between gap-4">
          <WhatsAppButton message="Hello Shopyacu, I have a question: " label="Say hello" track={{ source: "other", name: "About page" }} />
          <Character className="-mb-10 w-32 flex-none sm:-mb-[3.2rem] md:hidden" />
        </div>
      </PageHead>

      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8 [&>section:first-child]:border-t-0">
        <Part id="orders" title="How an order works">
          <ol className="space-y-5">
            {ORDER.map(([name, text], index) => (
              <li key={name} className="flex gap-4">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-accent font-display text-lg font-extrabold text-ink">{index + 1}</span>
                <p><strong className="block font-display text-xl">{name}</strong>{text}</p>
              </li>
            ))}
          </ol>
          <p>We answer every day from {SHOP_HOURS.opens}:00 to {SHOP_HOURS.closes}:00. For things from the shop we never ask you to pay before you have seen them. And nobody from here will ever ask for your PIN or a code from an SMS.</p>
        </Part>

        <Part id="returns" title="If you want to send it back">
          <p><strong>It is broken, or not what you ordered.</strong> Write to us with a photo. You can ask for a repair, another one or your money back.</p>
          <p><strong>You changed your mind.</strong> In Rwanda you may cancel something you bought online within 7 days after you receive it. You pay for sending it back. If you have paid already, you get your money back within 15 days.</p>
          <p><strong>You have a complaint.</strong> Send it on WhatsApp to <WhatsAppLink href={whatsappLink("Hello Shopyacu, I have a complaint: ")} track={{ source: "other", name: "Complaint" }} className={inline}>{whatsappDisplay}</WhatsAppLink>. We tell you within 72 hours what happens next.</p>
          <p>These rights come from <a href={LAW} target="_blank" rel="noreferrer" className={inline}>Law 011/2026</a>, articles 42 and 47.</p>
        </Part>

        <Part id="privacy" title="What I remember about you">
          <p><strong>On your phone.</strong> Your cart, the things you save, the things you looked at, and your name and area if you type them. They stay in your browser. Clear the browser and I have forgotten them.</p>
          <p><strong>To run the shop.</strong> I count which pages people open, what they tap, what kind of phone they use and roughly where they are. Google Analytics and PostHog help me count. PostHog can also record how a page is used, such as scrolling and tapping, but not your name or your area. This shows me what is missing or hard to find.</p>
          <p><strong>When you order.</strong> Your message goes through WhatsApp. We need your name, your number and your place to bring the order.</p>
          <p>Do you want to know what we have about you, correct it or have it deleted? Ask us on WhatsApp.</p>
        </Part>

        <Part id="contact" title="Where to find us">
          <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-2.5">
            {[
              ...details,
              { label: "Phone and WhatsApp", value: whatsappDisplay },
              { label: "City", value: "Kigali, Rwanda" },
              { label: "Hours", value: `Every day, ${SHOP_HOURS.opens}:00 to ${SHOP_HOURS.closes}:00` },
            ].map(({ label, value }) => (
              <div key={label} className="contents"><dt>{label}</dt><dd className="font-semibold text-ink">{value}</dd></div>
            ))}
            <dt>Instagram</dt><dd><a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className={inline}>@shopyacu</a></dd>
          </dl>
          <p>Curious what people ask me? <Link href="/blog" className={inline}>Read the answers</Link>. Do you want to know when I wear which hat? <Link href="/rwanda-public-holidays" className={inline}>See my calendar</Link>.</p>
        </Part>
      </div>
    </main>
  );
}
