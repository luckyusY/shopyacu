import type { Metadata } from "next";
import Link from "next/link";
import { CategoryTiles } from "@/components/shop/CategoryTiles";
import { PageHead } from "@/components/shop/PageHead";
import { ArrowIcon } from "@/components/icons";
import { ProductShelf } from "@/components/home/ProductShelf";
import { toCatalogItem } from "@/lib/catalog";
import { categoryPath, getCategoryShowcase } from "@/lib/categories";
import { getHiddenCategories } from "@/lib/category-visibility";
import { getProducts } from "@/lib/product-store";
import { buildOpenGraph, canonical } from "@/lib/seo";

export const dynamic = "force-dynamic";

const title = "Shop by Category in Kigali";
const description = "Home, kitchen, bathroom, storage, fitness and more. Find what you need by category, order on WhatsApp and pay when it arrives in Kigali.";

export const metadata: Metadata = {
  title,
  description,
  alternates: canonical("/categories"),
  ...buildOpenGraph({ title, description, path: "/categories" }),
};

export default async function CategoriesPage() {
  const [products, hidden] = await Promise.all([getProducts(), getHiddenCategories()]);
  const categories = getCategoryShowcase(products).filter((category) => !hidden.includes(category.category)).sort((a, b) => b.listingCount - a.listingCount);
  const stocked = categories.filter((category) => category.listingCount > 0);
  const onRequest = categories.filter((category) => category.listingCount === 0);
  const items = products.map(toCatalogItem);

  return (
    <main>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Shop", path: "/categories" }]} title="Which room are we fixing today?" intro={<p>Pick a shelf below, or <Link href="/#products" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4">see everything at once</Link>.</p>} />
      <nav aria-label="Categories" className="mx-auto max-w-7xl px-4 pb-2 pt-8 sm:px-6 sm:pt-10 lg:px-8"><CategoryTiles categories={stocked} /></nav>

      {stocked.filter((category) => category.slug !== "courses" && category.listingCount >= 3).map((category, index) => (
        <ProductShelf key={category.slug} title={category.label} line={category.description} eager={index === 0} items={items.filter((item) => item.category === category.category).slice(0, 6)} more={{ href: categoryPath(category), label: `All ${category.listingCount} in ${category.label}` }} />
      ))}

      {onRequest.length ? (
        <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
          <h2 className="font-display text-[1.7rem] font-extrabold leading-tight sm:text-4xl">These shelves are still empty</h2>
          <p className="mt-2 text-lg text-muted">Open one and tell us what you would like to see there.</p>
          <ul className="mt-5 grid gap-x-10 border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
            {onRequest.map((category) => (
              <li key={category.slug} className="border-b border-ink/15">
                <Link href={categoryPath(category)} className="group flex min-h-16 items-center justify-between gap-4 py-3 font-display text-lg font-bold hover:text-accent-deep">{category.label}<ArrowIcon className="h-5 w-5 flex-none text-muted transition group-hover:translate-x-1" /></Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </main>
  );
}
