import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, FaqList, ServiceFooter, ServiceHeader, WhatsAppButton } from "@/components/ServicePageParts";
import { ShareActions } from "@/components/ShareActions";
import { TrackProductView } from "@/components/TrackProductView";
import { courseSeo } from "@/lib/course-seo";
import { courses, getCourse } from "@/lib/courses";
import { formatPrice } from "@/lib/products";
import { breadcrumbJsonLd, buildOpenGraph, canonical, courseJsonLd } from "@/lib/seo";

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
    <main className="min-h-screen bg-paper text-ink">
      <JsonLd data={courseJsonLd({ name: course.title, description: seo.metaDescription, path, image: course.image, price: course.price, teaches: course.outcomes })} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <TrackProductView {...track} />
      <ServiceHeader message={registerMessage} track={track} />

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-14">
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">{seo.h1}</h1>
          {seo.intro.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-2xl text-base leading-8 text-muted">{paragraph}</p>
          ))}
          <p className="mt-6 font-display text-2xl font-bold">
            {formatPrice(course.price)} <span className="text-base font-semibold text-muted">for one month</span>
          </p>
          <div className="mt-5">
            <WhatsAppButton message={registerMessage} label="Register on WhatsApp" track={track} />
          </div>
          <ShareActions compact title={seo.metaTitle} text={course.summary} path={path} className="mt-5 max-w-xl" />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
          <Image src={course.image} alt="" fill priority sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-bold">What you will learn</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-muted marker:text-accent">
              {course.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold">Who it is for</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-muted marker:text-accent">
              {seo.audience.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold">{course.title} modules, week by week</h2>
        <ol className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
          {course.modules.map((module) => (
            <li key={module.week} className="grid gap-2 py-6 md:grid-cols-[7rem_0.8fr_1.2fr] md:gap-8">
              <p className="font-bold text-muted">{module.week}</p>
              <h3 className="font-display text-xl font-bold">{module.title}</h3>
              <ul className="list-disc space-y-1 pl-5 leading-7 text-muted marker:text-accent">
                {module.lessons.map((lesson) => <li key={lesson}>{lesson}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold">Questions about the {course.title}</h2>
          <FaqList faqs={[...seo.faqs, { q: "When does the next class start?", a: "Message us on WhatsApp and we will confirm the next start date, the schedule and the learning format before you register." }]} />
          <div className="mt-8">
            <WhatsAppButton message={`Hello Shopyacu, I have a question about the ${course.title}.`} label="Ask a question" track={{ ...track, source: "ask_question" }} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold">Other short courses</h2>
        <ul className="mt-5 grid gap-x-8 gap-y-5 md:grid-cols-3">
          {courses.filter((item) => item.slug !== slug).map((item) => (
            <li key={item.slug}>
              <Link href={`/courses/${item.slug}`} className="font-display text-xl font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">{item.title}</Link>
              <p className="mt-2 leading-7 text-muted">{item.summary}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 leading-7 text-muted">
          Need a website built for you instead? See our <Link href="/website-design" className="font-bold text-ink underline underline-offset-4">website design service in Kigali</Link>.
          {slug === "ai-course" ? <> Not ready to register? Read <Link href="/blog/ai-for-small-business-rwanda" className="font-bold text-ink underline underline-offset-4">7 ways small businesses can use AI</Link>.</> : null}
        </p>
      </section>
      <ServiceFooter />
    </main>
  );
}
