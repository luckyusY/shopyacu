import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, FaqList, ServiceFooter, ServiceHeader, WhatsAppButton } from "@/components/ServicePageParts";
import { TrackProductView } from "@/components/TrackProductView";
import type { Faq } from "@/lib/course-seo";
import { breadcrumbJsonLd, buildOpenGraph, canonical, serviceJsonLd } from "@/lib/seo";
import { websiteSolutions } from "@/lib/website-solutions";

const path = "/website-design";
const title = "Website Design in Kigali, Rwanda";
const description =
  "Website design in Kigali for shops, companies, schools and organisations. Mobile-friendly sites with WhatsApp contact and basic SEO. Ask for a quote on WhatsApp.";
const quoteMessage = "Hello Shopyacu, I need a website. My business is: ";
const track = { slug: "website-design", name: "Website Design", category: "Services" };

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical(path),
  ...buildOpenGraph({ title, description, path }),
};

const siteTypes = [
  ...websiteSolutions.map(({ name, summary, slug }) => ({ name, text: summary, href: `${path}/${slug}` })),
  { name: "Landing pages", text: "One focused page for an event, a course, a campaign or a new product.", href: null },
];

const included = [
  ["Works on phones first", "Most visitors will open your site on a phone, so that is where the design starts."],
  ["WhatsApp and call buttons", "Visitors can reach you in one tap from any page."],
  ["Basic SEO setup", "Clear page titles, descriptions, a sitemap and the structure Google needs to read your site."],
  ["Made to load quickly", "Images are compressed so pages open on slower mobile connections."],
];

const steps = [
  ["Tell us what you need", "Send a WhatsApp message with your business, the pages you want and any website you like."],
  ["Get a written quote", "We agree on the pages, the price and the delivery date before work starts."],
  ["Review the design", "You see the site, ask for changes and check the text and photos."],
  ["Go live", "We connect your domain name and publish the site."],
];

const faqs: Faq[] = [
  { q: "How much does a website cost in Kigali?", a: "It depends on the number of pages, whether you need an online shop, and who prepares the text and photos. Send us a short description and we will give you a quote before any work starts." },
  { q: "How long does it take to build a website?", a: "A single landing page is quicker than an online shop. We agree on a delivery date with your quote. Having your logo, text and photos ready is the best way to save time." },
  { q: "What do I need to prepare?", a: "Your business name, logo if you have one, a list of services or products, photos, and your phone number and location." },
  { q: "Do I need a domain name and hosting?", a: "Yes. The domain is your address, such as yourbusiness.rw or yourbusiness.com, and hosting keeps the site online. We will explain the options and any yearly costs in your quote." },
  { q: "Will my website appear on Google?", a: "We set the site up so Google can find and read it. Nobody can honestly promise first place: ranking also depends on your competition, your content and time." },
];

export default function WebsiteDesignPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Website design", path },
  ];

  return (
    <main className="min-h-screen bg-paper text-ink">
      <JsonLd data={serviceJsonLd({ name: "Website design", description, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <TrackProductView {...track} />
      <ServiceHeader message={quoteMessage} track={track} />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-5xl">Website design in Kigali, Rwanda</h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-muted sm:text-lg">
          When someone hears about your business, they look it up. We design and build websites that show what you do, load well on a phone and send customers straight to your WhatsApp.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
          You are looking at one now: <Link href="/" className="font-bold text-ink underline underline-offset-4">Shopyacu</Link> is our own online shop, with a product catalogue, a cart and WhatsApp ordering.
        </p>
        <div className="mt-7">
          <WhatsAppButton message={quoteMessage} label="Get a website quote" track={track} />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">Websites we build</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {siteTypes.map(({ name, text, href }) => (
              <div key={name}>
                <dt className="font-display text-xl font-bold">
                  {href ? <Link href={href} className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">{name}</Link> : name}
                </dt>
                <dd className="mt-2 max-w-xl leading-7 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold">What every website includes</h2>
        <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {included.map(([name, text]) => (
            <div key={name} className="grid gap-2 py-5 md:grid-cols-[0.8fr_1.2fr] md:gap-8">
              <dt className="font-display text-lg font-bold">{name}</dt>
              <dd className="leading-7 text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">How it works</h2>
          <ol className="mt-6 grid gap-8 md:grid-cols-4">
            {steps.map(([name, text], index) => (
              <li key={name}>
                <h3 className="font-display text-xl font-bold"><span className="text-accent">{index + 1}.</span> {name}</h3>
                <p className="mt-2 leading-7 text-white/75">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">Website design questions</h2>
          <FaqList faqs={faqs} />
          <div className="mt-8">
            <WhatsAppButton message={quoteMessage} label="Get a website quote" track={{ ...track, source: "ask_question" }} />
          </div>
          <p className="mt-8 leading-7 text-muted">
            Comparing quotes? Read <Link href="/blog/website-cost-kigali" className="font-bold text-ink underline underline-offset-4">how much a website costs in Kigali</Link> and <Link href="/blog/get-your-business-on-google-kigali" className="font-bold text-ink underline underline-offset-4">how to get your business on Google</Link>.
          </p>
          <p className="mt-3 leading-7 text-muted">
            Want to learn to build websites yourself? See the <Link href="/courses/full-stack-development-course" className="font-bold text-ink underline underline-offset-4">web development course in Kigali</Link>.
          </p>
        </div>
      </section>
      <ServiceFooter />
    </main>
  );
}
