import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/ServicePageParts";
import { ShareButton } from "@/components/ShareButton";
import { PageHead } from "@/components/shop/PageHead";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { toCatalogItem } from "@/lib/catalog";
import { getProductCollectionBySlug } from "@/lib/collections-store";
import { getProducts } from "@/lib/product-store";
import { absoluteUrl, buildOpenGraph, itemListJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await getProductCollectionBySlug((await params).slug);
  if (!collection) return { title: "Not in the shop", robots: { index: false } };

  const path = `/collections/${collection.slug}`;
  const title = collection.title;
  const description = collection.description || `${collection.title}: a short list from Shopyacu. Order on WhatsApp and pay when it arrives in Kigali.`;
  return { title, description, alternates: { canonical: absoluteUrl(path) }, ...buildOpenGraph({ title, description, path }) };
}

export default async function CollectionPage({ params }: Props) {
  const collection = await getProductCollectionBySlug((await params).slug);
  if (!collection) notFound();

  const path = `/collections/${collection.slug}`;
  const bySlug = new Map((await getProducts()).map((product) => [product.slug, product]));
  const items = collection.productSlugs.flatMap((slug) => {
    const product = bySlug.get(slug);
    return product ? [toCatalogItem(product)] : [];
  });

  return (
    <main>
      {items.length ? <JsonLd data={itemListJsonLd(collection.title, items)} /> : null}
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: collection.title, path }]} title={collection.title} intro={<p>{collection.description || "Chosen by hand, so you don't have to look through everything."}</p>}>
        <div className="mt-6 flex flex-wrap gap-3">
          <WhatsAppButton message={`Hello Shopyacu, I like this list: ${collection.title}. Can you help me order?`} label="Order from this list" track={{ name: collection.title, source: "category" }} />
          <ShareButton title={`${collection.title} | Shopyacu`} path={path} label="Share" className="inline-flex min-h-14 items-center gap-2 rounded-full border border-ink/20 px-6 font-bold transition hover:border-ink" />
        </div>
      </PageHead>
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {items.length ? <ProductGrid items={items} eager={4} suffix={`?fromCollection=${collection.slug}`} /> : <p className="rounded-[2rem] bg-white p-8 text-lg text-muted">Nothing from this list is in the shop right now. Ask us on WhatsApp and we&apos;ll tell you when it is back.</p>}
      </section>
    </main>
  );
}
