import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { FaqList, WhatsAppButton } from "@/components/ServicePageParts";
import { PageHead } from "@/components/shop/PageHead";
import { TrackProductView } from "@/components/TrackProductView";
import { buildOpenGraph, canonical, serviceJsonLd } from "@/lib/seo";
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
    <main>
      <JsonLd data={serviceJsonLd({ name: solution.name, description: solution.metaDescription, path })} />
      <TrackProductView {...track} />

      <PageHead crumbs={crumbs} title={solution.h1} intro={solution.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}>
        <div className="mt-7"><WhatsAppButton message={solution.message} label="Get a quote" track={track} /></div>
      </PageHead>

      <section>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">{solution.featuresTitle}</h2>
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
        <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">What to prepare</h2>
        <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-muted marker:text-accent-deep">
          {solution.prepare.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p className="mt-6 max-w-2xl leading-7 text-muted">
          Not sure about the budget? Read <Link href="/blog/website-cost-kigali" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4">how much a website costs in Kigali</Link>, or see <Link href="/website-design" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4">what every website includes</Link>.
        </p>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">Common questions</h2>
          <FaqList faqs={solution.faqs} />
          <div className="mt-8">
            <WhatsAppButton message={solution.message} label="Ask on WhatsApp" track={{ ...track, source: "ask_question" }} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">Other websites we build</h2>
        <ul className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-2">
          {websiteSolutions.filter((item) => item.slug !== slug).map((item) => (
            <li key={item.slug}>
              <Link href={`/website-design/${item.slug}`} className="font-display text-xl font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-deep">{item.name}</Link>
              <p className="mt-2 leading-7 text-muted">{item.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
