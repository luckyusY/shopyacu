import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppButton } from "@/components/ServicePageParts";
import { CategoryTiles } from "@/components/shop/CategoryTiles";
import { PageHead } from "@/components/shop/PageHead";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { toCatalogItem } from "@/lib/catalog";
import { getCategoryShowcase, getMarketplaceCategory } from "@/lib/categories";
import { getHiddenCategories } from "@/lib/category-visibility";
import { getProducts } from "@/lib/product-store";
import { absoluteUrl, buildOpenGraph, itemListJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getMarketplaceCategory((await params).slug);
  if (!category) return { title: "Not in the shop", robots: { index: false } };

  const products = (await getProducts()).filter((product) => product.category === category.category);
  const path = `/categories/${category.slug}`;
  const title = `${category.label} in Kigali: Prices and Delivery`;
  const description = `${category.description} See prices, order on WhatsApp and pay when it arrives in Kigali.`;

  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    // An empty shelf has nothing to offer someone coming from Google.
    ...(products.length ? {} : { robots: { index: false, follow: true } }),
    ...buildOpenGraph({ title, description, path, image: products[0]?.image ?? category.image }),
  };
}

export default async function CategoryPage({ params }: Props) {
  const category = getMarketplaceCategory((await params).slug);
  if (!category) notFound();

  const [products, hidden] = await Promise.all([getProducts(), getHiddenCategories()]);
  if (hidden.includes(category.category)) notFound();

  const path = `/categories/${category.slug}`;
  const items = products.filter((product) => product.category === category.category).map(toCatalogItem);
  const others = getCategoryShowcase(products).filter((item) => item.slug !== category.slug && item.listingCount > 0 && !hidden.includes(item.category)).sort((a, b) => b.listingCount - a.listingCount).slice(0, 8);
  const track = { category: category.category, source: "category" as const };

  return (
    <main>
      {items.length ? <JsonLd data={itemListJsonLd(`${category.label} at Shopyacu`, items)} /> : null}
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Shop", path: "/categories" }, { name: category.label, path }]} title={`${category.label} in Kigali`} intro={<p>{category.description}</p>} />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {items.length ? (
          <>
            <ProductGrid items={items} eager={4} />
            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-[2rem] bg-white p-6 sm:p-8">
              <p className="max-w-xl"><strong className="font-display text-2xl font-bold">Looking for something else?</strong><span className="mt-1 block leading-7 text-muted">Send a photo or the name on WhatsApp and we&apos;ll look for it in Kigali.</span></p>
              <WhatsAppButton message={`Hello Shopyacu, I am looking for something in ${category.label}: `} label="Tell us what" track={track} />
            </div>
          </>
        ) : (
          <div className="rounded-[2rem] bg-white p-6 sm:p-10">
            <h2 className="font-display text-3xl font-extrabold">This shelf is empty today.</h2>
            <p className="mt-3 max-w-xl text-lg leading-8 text-muted">Tell us what you need and your budget. If we can find it in Kigali, we&apos;ll send you a photo and the price.</p>
            <div className="mt-6"><WhatsAppButton message={`Hello Shopyacu, I am looking for ${category.label}. Can you help me?`} label="Tell us what you need" track={track} /></div>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 pt-2 sm:px-6 lg:px-8">
        <h2 className="mb-5 font-display text-[1.7rem] font-extrabold leading-tight sm:text-4xl">Other shelves</h2>
        <CategoryTiles categories={others} />
      </section>
    </main>
  );
}
