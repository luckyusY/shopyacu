import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Catalogue } from "@/components/home/Catalogue";
import { Hero } from "@/components/home/Hero";
import { ProductShelf } from "@/components/home/ProductShelf";
import { SeenShelf } from "@/components/home/SeenShelf";
import { CategoryTiles } from "@/components/shop/CategoryTiles";
import { Character } from "@/components/shop/Character";
import { getBlogPosts } from "@/lib/blog-store";
import { toCatalogItem } from "@/lib/catalog";
import { getCategoryShowcase } from "@/lib/categories";
import { courses, coursePrice } from "@/lib/courses";
import { kigaliTime, parseKigali } from "@/lib/kigali";
import { shelvesFor, todaysPicks } from "@/lib/picks";
import { getProducts } from "@/lib/product-store";
import { formatPrice } from "@/lib/products";
import { websiteSolutions } from "@/lib/website-solutions";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ q?: string | string[]; day?: string | string[] }> };

const first = (value?: string | string[]) => (Array.isArray(value) ? value[0] : value)?.trim() ?? "";

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const query = first((await searchParams).q).slice(0, 80);
  // Search results are for people, not for Google.
  return query ? { title: `Search: ${query}`, robots: { index: false, follow: true } } : {};
}

const STEPS = [
  ["Choose", "Put what you like in the cart. No account, no password."],
  ["Send", "Your cart becomes a WhatsApp message. A person confirms the price and the delivery time."],
  ["Check, then pay", "Open it at your door. Happy with it? Pay by MoMo or cash."],
];

export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams;
  const query = first(params.q).slice(0, 80);
  const products = await getProducts();
  const items = products.map(toCatalogItem);

  if (query) return <main><Catalogue key={query} items={items} query={query} /></main>;

  const now = kigaliTime(parseKigali(first(params.day)) ?? new Date());
  const posts = (await getBlogPosts()).slice(0, 6);
  const taken = new Set<string>();
  const picks = todaysPicks(items, now, taken);
  const [season, ...shelves] = shelvesFor(items, now, taken);
  const rooms = getCategoryShowcase(products)
    .filter((category) => category.listingCount > 0 && category.slug !== "courses")
    .sort((a, b) => b.listingCount - a.listingCount)
    .slice(0, 8);

  return (
    <main>
      <Hero start={now} items={items} />

      <nav aria-label="Categories" className="mx-auto max-w-7xl px-4 pb-3 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <CategoryTiles categories={rooms} />
      </nav>

      <ProductShelf title={picks.title} line={picks.line} items={picks.items} layout="grid" />
      <SeenShelf />
      {season ? <ProductShelf title={season.title} line={season.line} items={season.items} more={{ href: `/?q=${season.more}`, label: "See more" }} /> : null}

      <section aria-labelledby="paying" className="mt-8 bg-ink text-white">
        <div className="imigongo" />
        <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto] lg:px-8 lg:py-16">
          <div>
            <h2 id="paying" className="font-display text-[2.1rem] font-extrabold leading-[1.02] sm:text-6xl"><span lang="rw" className="text-accent">Wishyura bikugezeho.</span> Pay when it arrives.</h2>
            <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
              {STEPS.map(([name, text], index) => (
                <li key={name} className="border-t border-white/25 pt-4">
                  <h3 className="font-display text-2xl font-bold">{index + 1}. {name}</h3>
                  <p className="mt-2 leading-7 text-white/80">{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="hidden w-60 self-end lg:block"><div className="rounded-full bg-paper p-10"><Character className="w-full" /></div></div>
        </div>
        <div className="imigongo" />
      </section>

      {shelves.map((shelf) => <ProductShelf key={shelf.id} title={shelf.title} line={shelf.line} items={shelf.items} more={{ href: `/?q=${shelf.more}`, label: "See more" }} />)}

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-5 lg:px-8 lg:py-12">
        <div className="rounded-[2rem] bg-leaf p-6 sm:p-10">
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">Learn a new skill in one month</h2>
          <p className="mt-2 text-lg">{formatPrice(coursePrice)} per course, in Kigali.</p>
          <ul className="mt-6 divide-y divide-ink/25 border-y border-ink/25">
            {courses.map((course) => (
              <li key={course.slug}><Link href={`/courses/${course.slug}`} className="group flex min-h-14 items-center justify-between gap-4 py-2 text-lg font-bold">{course.title}<ArrowIcon className="h-5 w-5 flex-none transition group-hover:translate-x-1" /></Link></li>
            ))}
          </ul>
        </div>
        <div className="rounded-[2rem] bg-accent p-6 sm:p-10">
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">Your own business online</h2>
          <p className="mt-2 text-lg">We build websites like this one, for shops and companies.</p>
          <ul className="mt-6 divide-y divide-ink/25 border-y border-ink/25">
            {websiteSolutions.slice(0, 3).map((solution) => (
              <li key={solution.slug}><Link href={`/website-design/${solution.slug}`} className="group flex min-h-14 items-center justify-between gap-4 py-2 text-lg font-bold">{solution.name}<ArrowIcon className="h-5 w-5 flex-none transition group-hover:translate-x-1" /></Link></li>
            ))}
            <li><Link href="/website-design" className="group flex min-h-14 items-center justify-between gap-4 py-2 text-lg font-bold">See everything we build<ArrowIcon className="h-5 w-5 flex-none transition group-hover:translate-x-1" /></Link></li>
          </ul>
        </div>
      </section>

      <Catalogue items={items} />

      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <h2 className="font-display text-[1.7rem] font-extrabold leading-tight sm:text-4xl">People ask, we answer</h2>
        <ul className="mt-5 grid gap-x-10 border-t border-ink/15 md:grid-cols-2">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-ink/15">
              <Link href={`/blog/${post.slug}`} className="group flex h-full items-center justify-between gap-5 py-5">
                <span className="font-display text-xl font-bold leading-snug group-hover:text-accent-deep">{post.title}</span>
                <ArrowIcon className="h-5 w-5 flex-none text-muted transition group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/blog" className="mt-6 inline-flex min-h-12 items-center gap-2 font-bold underline decoration-accent decoration-2 underline-offset-8 hover:text-accent-deep">All answers and guides</Link>
      </section>
    </main>
  );
}
