import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, FaqList, ServiceFooter, ServiceHeader, WhatsAppButton } from "@/components/ServicePageParts";
import { TrackProductView } from "@/components/TrackProductView";
import { breadcrumbJsonLd, buildOpenGraph, canonical, serviceJsonLd } from "@/lib/seo";
import { getWebsiteSolution, websiteSolutions } from "@/lib/website-solutions";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return websiteSolutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getWebsiteSolution(slug);
  if (!solution) return { title: "Page not found" };
  const path = `/website-design/${slug}`;
  const { metaTitle: title, metaDescription: description } = solution;
  return { title, description, alternates: canonical(path), ...buildOpenGraph({ title, description, path }) };
}

export default async function WebsiteSolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = getWebsiteSolution(slug);
  if (!solution) notFound();

  const path = `/website-design/${slug}`;
  const track = { slug: `website-design-${slug}`, name: solution.name, category: "Services" };
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Website design", path: "/website-design" },
    { name: solution.name, path },
  ];

  return (
    <main className="min-h-screen bg-paper text-ink">
      <JsonLd data={serviceJsonLd({ name: solution.name, description: solution.metaDescription, path })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <TrackProductView {...track} />
      <ServiceHeader message={solution.message} track={track} />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-5xl">{solution.h1}</h1>
        {solution.intro.map((paragraph) => (
          <p key={paragraph} className="mt-4 max-w-2xl text-base leading-8 text-muted">{paragraph}</p>
        ))}
        <div className="mt-7">
          <WhatsAppButton message={solution.message} label="Get a quote" track={track} />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">{solution.featuresTitle}</h2>
          <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
            {solution.features.map(([name, text]) => (
              <div key={name} className="grid gap-2 py-5 md:grid-cols-[0.8fr_1.2fr] md:gap-8">
                <dt className="font-display text-lg font-bold">{name}</dt>
                <dd className="leading-7 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold">What to prepare</h2>
        <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-muted marker:text-accent">
          {solution.prepare.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="mt-6 max-w-2xl leading-7 text-muted">
          Not sure about the budget? Read <Link href="/blog/website-cost-kigali" className="font-bold text-ink underline underline-offset-4">how much a website costs in Kigali</Link>, or see <Link href="/website-design" className="font-bold text-ink underline underline-offset-4">what every website includes</Link>.
        </p>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">Common questions</h2>
          <FaqList faqs={solution.faqs} />
          <div className="mt-8">
            <WhatsAppButton message={solution.message} label="Ask on WhatsApp" track={{ ...track, source: "ask_question" }} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold">Other websites we build</h2>
        <ul className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
          {websiteSolutions.filter((item) => item.slug !== slug).map((item) => (
            <li key={item.slug}>
              <Link href={`/website-design/${item.slug}`} className="font-display text-xl font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">{item.name}</Link>
              <p className="mt-2 leading-7 text-muted">{item.summary}</p>
            </li>
          ))}
        </ul>
      </section>
      <ServiceFooter />
    </main>
  );
}
