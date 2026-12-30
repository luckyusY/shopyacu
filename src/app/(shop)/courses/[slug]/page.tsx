import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { FaqList, WhatsAppButton } from "@/components/ServicePageParts";
import { ShareButton } from "@/components/ShareButton";
import { PageHead } from "@/components/shop/PageHead";
import { TrackProductView } from "@/components/TrackProductView";
import { courseSeo } from "@/lib/course-seo";
import { courses, getCourse } from "@/lib/courses";
import { formatPrice } from "@/lib/products";
import { buildOpenGraph, canonical, courseJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  const seo = courseSeo[slug];
  if (!course || !seo) return { title: "Course not found" };

  const path = `/courses/${slug}`;
  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates: canonical(path),
    ...buildOpenGraph({ title: seo.metaTitle, description: seo.metaDescription, path, image: course.image }),
  };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  const seo = courseSeo[slug];
  if (!course || !seo) notFound();

  const path = `/courses/${slug}`;
  const track = { slug: course.slug, name: course.title, category: course.category };
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Courses", path: "/courses" },
    { name: course.title, path },
  ];
  const registerMessage = `Hello Shopyacu, I want to register for the ${course.title} (${formatPrice(course.price)}). When is the next intake?`;

  return (
    <main>
      <JsonLd data={courseJsonLd({ name: course.title, description: seo.metaDescription, path, image: course.image, price: course.price, teaches: course.outcomes })} />
      <TrackProductView {...track} />

      <PageHead crumbs={crumbs} title={seo.h1} intro={seo.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}>
        <p className="mt-6 text-lg"><strong className="font-display text-3xl font-extrabold">{formatPrice(course.price)}</strong> for one month</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <WhatsAppButton message={registerMessage} label="Register on WhatsApp" track={track} />
          <ShareButton title={seo.metaTitle} path={path} label="Share" className="inline-flex min-h-14 items-center gap-2 rounded-full border border-ink/20 px-6 font-bold transition hover:border-ink" />
        </div>
      </PageHead>

      <section className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr_1fr] lg:gap-12 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-surface">
          <Image src={course.image} alt="" fill loading="eager" sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
        </div>
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">What you will learn</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-muted marker:text-accent-deep">
              {course.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">Who it is for</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-muted marker:text-accent-deep">
              {seo.audience.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">{course.title} modules, week by week</h2>
        <ol className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {course.modules.map((module) => (
            <li key={module.week} className="grid gap-2 py-6 md:grid-cols-[7rem_0.8fr_1.2fr] md:gap-8">
              <p className="font-bold text-muted">{module.week}</p>
              <h3 className="font-display text-xl font-bold">{module.title}</h3>
              <ul className="list-disc space-y-1 pl-5 leading-7 text-muted marker:text-accent-deep">
                {module.lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">Questions about the {course.title}</h2>
          <FaqList faqs={[...seo.faqs, { q: "When does the next class start?", a: "Message us on WhatsApp and we will confirm the next start date, the schedule and the learning format before you register." }]} />
          <div className="mt-8">
            <WhatsAppButton message={`Hello Shopyacu, I have a question about the ${course.title}.`} label="Ask a question" track={{ ...track, source: "ask_question" }} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">Other short courses</h2>
        <ul className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-3">
          {courses.filter((item) => item.slug !== slug).map((item) => (
            <li key={item.slug}>
              <Link href={`/courses/${item.slug}`} className="font-display text-xl font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-deep">{item.title}</Link>
              <p className="mt-2 leading-7 text-muted">{item.summary}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 leading-7 text-muted">
          Need a website built for you instead? See our <Link href="/website-design" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4">website design service in Kigali</Link>.
          {slug === "ai-course" ? <> Not ready to register? Read <Link href="/blog/ai-for-small-business-rwanda" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4">7 ways small businesses can use AI</Link>.</> : null}
        </p>
      </section>
    </main>
  );
}
