import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { Rich } from "@/components/Rich";
import { Breadcrumbs, FaqList, WhatsAppButton } from "@/components/ServicePageParts";
import { ShareButton } from "@/components/ShareButton";
import { Character } from "@/components/shop/Character";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { formatBlogDate, postPicture, readingTimeMinutes, sharePicture, type BlogSection } from "@/lib/blog";
import { getRelatedPosts } from "@/lib/blog-store";
import { toCatalogItem } from "@/lib/catalog";
import { categoryPath, getMarketplaceCategory } from "@/lib/categories";
import { readablePost } from "@/lib/post-access";
import { fillPost, findProduct } from "@/lib/post-text";
import { getProducts } from "@/lib/product-store";
import { SITE_NAME, SITE_URL, absoluteUrl, breadcrumbJsonLd, buildOpenGraph } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post, live } = await readablePost((await params).slug);
  if (!post) return { title: "No answer here yet", robots: { index: false } };

  const path = `/blog/${post.slug}`;
  return {
    title: post.metaTitle,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: absoluteUrl(path) },
    ...(live ? {} : { robots: { index: false } }),
    ...buildOpenGraph({ title: post.title, description: post.description, path, image: sharePicture(post), type: "article" }),
  };
}

function Section({ section }: { section: BlogSection }) {
  switch (section.type) {
    case "h2":
      return <h2>{section.text}</h2>;
    case "h3":
      return <h3>{section.text}</h3>;
    case "ul":
      return <ul>{section.items.map((item) => <li key={item}><Rich text={item} /></li>)}</ul>;
    case "ol":
      return <ol>{section.items.map((item) => <li key={item}><Rich text={item} /></li>)}</ol>;
    case "quote":
      return <blockquote><Rich text={section.text} /></blockquote>;
    case "table": {
      // Three columns of sentences are too narrow on a phone. There, each row becomes a card.
      const wordy = section.head.length > 2 && section.rows.some((row) => row.slice(1).some((cell) => cell.replace(/\]\(.*?\)/g, "").length > 32));
      return (
        <div className={`table-scroll ${wordy ? "table-cards" : ""}`} tabIndex={0} role="region" aria-label="Table">
          <table>
            {section.head.length ? <thead><tr>{section.head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead> : null}
            <tbody>
              {section.rows.map((row) => (
                <tr key={row[0]}>{row.map((cell, index) => (index ? <td key={index} data-label={section.head[index]}><Rich text={cell} /></td> : <th key={index} scope="row"><Rich text={cell} /></th>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    default:
      return <p><Rich text={section.text} /></p>;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { post: found, live } = await readablePost((await params).slug);
  if (!found) notFound();

  const [products, relatedPosts] = await Promise.all([getProducts(), getRelatedPosts(found.slug, 3)]);
  const post = fillPost(found, products);
  const items = [...new Set(post.featuredProductSlugs.map((ref) => findProduct(products, ref)))]
    .flatMap((product) => (product ? [toCatalogItem(product)] : []))
    .slice(0, 4);
  const categories = post.relatedCategorySlugs.flatMap((slug) => getMarketplaceCategory(slug) ?? []);

  const path = `/blog/${post.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Answers", path: "/blog" }, { name: post.title, path }];
  const cta = post.cta;

  return (
    <main>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          image: absoluteUrl(sharePicture(post)),
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          publisher: { "@type": "Organization", name: SITE_NAME, logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") } },
          mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
          keywords: post.keywords.join(", "),
          ...(post.sources?.length ? { citation: post.sources.map(({ url }) => url) } : {}),
        }}
      />
      {post.faqs.length ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: post.faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
          }}
        />
      ) : null}
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      {live ? null : <p className="bg-ink px-4 py-3 text-center font-semibold text-white">Only you can see this page. It goes live on {formatBlogDate(post.publishedAt)}.</p>}

      <article className="mx-auto max-w-3xl px-4 pb-12 pt-5 sm:px-6 sm:pt-7">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-5 font-display text-[2.2rem] font-extrabold leading-[1.05] sm:text-[3.4rem]">{post.title}</h1>
        {post.answer ? null : <p className="mt-4 text-xl leading-8 text-muted">{post.description}</p>}
        <div className="mt-5 flex items-center justify-between gap-4 border-y border-ink/15 py-2">
          <p className="text-[0.95rem] text-muted">{formatBlogDate(post.updatedAt)}, {readingTimeMinutes(post)} minutes to read</p>
          <ShareButton title={`${post.title} | ${SITE_NAME}`} path={path} label="Share" className="inline-flex min-h-11 items-center gap-2 font-bold hover:text-accent-deep" />
        </div>
        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[2rem] bg-surface">
          <Image src={postPicture(post)} alt="" fill loading="eager" fetchPriority="high" unoptimized={Boolean(post.cover)} sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
        </div>
        {post.answer ? (
          <div className="speech relative -mt-6 rounded-[1.75rem] bg-white px-6 py-5 sm:-mt-9 sm:ml-6 sm:mr-6 sm:px-8 sm:py-7">
            <h2 className="font-display text-lg font-bold text-accent-deep">The short answer</h2>
            <p className="mt-1.5 text-[1.2rem] font-medium leading-8 sm:text-[1.3rem] sm:leading-9"><Rich text={post.answer} /></p>
          </div>
        ) : null}

        <div className="words mt-8">{post.sections.map((section, index) => <Section key={index} section={section} />)}</div>

        {post.faqs.length ? (
          <section className="mt-14">
            <h2 className="font-display text-3xl font-extrabold leading-tight">People also ask us</h2>
            <FaqList faqs={post.faqs} />
          </section>
        ) : null}

        <div className="mt-12 flex items-end gap-6 overflow-hidden rounded-[2rem] bg-white px-6 pt-6 sm:px-8 sm:pt-8">
          <div className="min-w-0 flex-1 pb-6 sm:pb-8">
            <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">{cta?.title ?? "Still have a question?"}</h2>
            <p className="mt-2 leading-7 text-muted">{cta?.text ?? "Ask us on WhatsApp. If you want something from the shop, we agree the price and the time first, and you pay when it arrives."}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <WhatsAppButton message={cta?.message ?? `Hello Shopyacu, I read "${post.title}" and I have a question: `} label={cta ? "Ask on WhatsApp" : "Ask us"} track={{ source: "blog", name: post.title }} />
              {cta ? <Link href={cta.href} className="inline-flex min-h-11 items-center font-bold underline decoration-accent decoration-2 underline-offset-8">{cta.label}</Link> : null}
            </div>
          </div>
          <Character className="-mb-1 hidden w-36 flex-none sm:block" />
        </div>

        {post.sources?.length ? (
          <section className="mt-10">
            <h2 className="font-display text-xl font-bold">Where we checked</h2>
            <ul className="mt-2 text-muted">
              {post.sources.map(({ name, url }) => <li key={url}><a href={url} target="_blank" rel="noreferrer" className="inline-block py-1.5 underline decoration-ink/30 underline-offset-4 hover:text-accent-deep">{name}</a></li>)}
            </ul>
          </section>
        ) : null}

        {categories.length ? (
          <p className="mt-8 text-lg leading-9">
            From here, look at{" "}
            {categories.map((category, index) => (
              <span key={category.slug}>{index ? (index === categories.length - 1 ? " and " : ", ") : ""}<Link href={categoryPath(category)} className="font-bold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-deep">{category.label}</Link></span>
            ))}.
          </p>
        ) : null}
      </article>

      {items.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <h2 className="mb-5 font-display text-[1.7rem] font-extrabold leading-tight sm:text-4xl">From this answer</h2>
          <ProductGrid items={items} />
        </section>
      ) : null}

      {relatedPosts.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <h2 className="font-display text-[1.7rem] font-extrabold leading-tight sm:text-4xl">Read next</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3 lg:gap-5">{relatedPosts.map((related) => <li key={related.slug}><PostCard post={related} text={false} /></li>)}</ul>
        </section>
      ) : null}
    </main>
  );
}
