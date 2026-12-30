import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { WhatsAppButton } from "@/components/ServicePageParts";
import { PageHead } from "@/components/shop/PageHead";
import { courses, coursePrice } from "@/lib/courses";
import { formatPrice } from "@/lib/products";
import { buildOpenGraph, canonical } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Short Courses in Kigali: AI, Excel, Marketing, Web",
  description: "One-month short courses in Kigali, Rwanda: AI training, Excel, digital marketing and web development. RWF 200,000 each. Register on WhatsApp.",
  alternates: canonical("/courses"),
  ...buildOpenGraph({
    title: "Short Courses in Kigali | Shopyacu",
    description: "One-month short courses in Kigali: AI training, Excel, digital marketing and web development.",
    path: "/courses",
    image: courses[0]?.image,
  }),
};

export default function CoursesPage() {
  return (
    <main>
      <PageHead
        crumbs={[{ name: "Home", path: "/" }, { name: "Courses", path: "/courses" }]}
        title="Short courses in Kigali for work, business and digital skills"
        intro={<p>One month, one skill you can use at work the next day. Every course is <strong className="text-ink">{formatPrice(coursePrice)}</strong>.</p>}
      >
        <div className="mt-6"><WhatsAppButton message="Hello Shopyacu, I want to join a course. Which one fits me, and when does the next class start?" label="Help me choose" track={{ name: "Courses", category: "Learning", source: "category" }} /></div>
      </PageHead>

      <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        <ul className="grid gap-4 lg:grid-cols-2 lg:gap-5">
          {courses.map((course, index) => (
            <li key={course.slug} className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-white">
              <div className="relative aspect-[16/8] overflow-hidden bg-surface">
                <Image src={course.image} alt="" fill loading={index < 2 ? "eager" : "lazy"} sizes="(min-width: 1024px) 600px, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h2 className="font-display text-3xl font-extrabold leading-tight"><Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0 after:content-['']">{course.title}</Link></h2>
                <p className="mt-2 leading-7 text-muted">{course.summary}</p>
                <ol className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
                  {course.modules.map((module) => (
                    <li key={module.week} className="flex gap-4 py-2.5"><span className="w-16 flex-none text-muted">{module.week}</span><span className="font-semibold">{module.title}</span></li>
                  ))}
                </ol>
                <p className="mt-6 flex items-center gap-2 text-lg font-bold">See what you will learn <ArrowIcon className="h-5 w-5 transition group-hover:translate-x-1" /></p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
