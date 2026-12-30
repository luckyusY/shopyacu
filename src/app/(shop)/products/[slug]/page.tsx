import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuyBox } from "@/components/BuyBox";
import { ProductShelf } from "@/components/home/ProductShelf";
import { SeenShelf } from "@/components/home/SeenShelf";
import { JsonLd } from "@/components/JsonLd";
import { HeartButton } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { Breadcrumbs } from "@/components/ServicePageParts";
import { ShareButton } from "@/components/ShareButton";
import { TrackProductView } from "@/components/TrackProductView";
import { isSoldOut, plainText, toCatalogItem } from "@/lib/catalog";
import { categoryPath, marketplaceCategories } from "@/lib/categories";
import { getProductCollectionBySlug } from "@/lib/collections-store";
import { goesWith } from "@/lib/picks";
import { getProductBySlug, getProducts } from "@/lib/product-store";
import { formatPrice, type Product, type ProductMedia } from "@/lib/products";
import { SITE_NAME, SITE_URL, absoluteUrl, breadcrumbJsonLd, buildOpenGraph } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ fromCollection?: string | string[] }> };

/** Cuts at a word, so a description in Google never ends in the middle of one. */
function shorten(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[\s,.;:]+$/, "")}…`;
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const product = await getProductBySlug((await params).slug);
  if (!product) return { title: "Not in the shop", robots: { index: false } };

  const path = `/products/${product.slug}`;
  const about = plainText(product.description) || "Open it at your door and check it first.";
  // People search for "... price in Rwanda", so say it when the page answers it.
  const title = product.price > 0 ? `${product.name} price in Rwanda` : `${product.name} in Kigali, Rwanda`;
  const description = shorten(product.price > 0 ? `${formatPrice(product.price)} in Kigali. Pay when it arrives. ${about}` : `${about} Order on WhatsApp and pay when it arrives.`, 158);

  return {
    title,
    description,
    keywords: product.seoKeywords?.length ? product.seoKeywords : undefined,
    alternates: { canonical: absoluteUrl(path) },
    ...buildOpenGraph({ title: product.price > 0 ? `${product.name}: ${formatPrice(product.price)}` : product.name, description, path, image: product.image }),
  };
}

function productJsonLd(product: Product) {
  const url = absoluteUrl(`/products/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: plainText(product.description) || `${product.name} from ${SITE_NAME} in Kigali.`,
    image: (product.images?.length ? product.images : [product.image]).map(absoluteUrl),
    sku: product.slug,
    category: product.category,
    brand: { "@type": "Brand", name: SITE_NAME },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "RWF",
      price: product.price,
      availability: product.stock === "Out of stock" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      seller: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
  };
}

/** The cover first, then a video if there is one, then the other photos. */
function galleryOf(product: Product): ProductMedia[] {
  const source = product.media?.length ? product.media : [{ type: "image" as const, url: product.image }];
  const [cover, ...rest] = [...new Map(source.map((item) => [item.url, item])).values()];
  const [video, ...videos] = rest.filter((item) => item.type === "video");
  const images = rest.filter((item) => item.type === "image");
  return cover.type === "video" || !video ? [cover, ...images, ...(video ? [video, ...videos] : [])] : [cover, video, ...images, ...videos];
}

export default async function ProductPage({ params, searchParams }: Props) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();

  const from = (await searchParams).fromCollection;
  const [products, collection] = await Promise.all([getProducts(), typeof from === "string" ? getProductCollectionBySlug(from) : null]);
  const item = toCatalogItem(product);
  const path = `/products/${product.slug}`;
  const category = marketplaceCategories.find((entry) => entry.category === product.category);
  const here = { name: product.name, path };
  const crumbs = [{ name: "Home", path: "/" }, ...(category ? [{ name: category.label, path: categoryPath(category) }] : []), here];
  const related = goesWith(products.map(toCatalogItem), item);

  return (
    <main>
      {product.price > 0 ? <JsonLd data={productJsonLd(product)} /> : null}
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <TrackProductView slug={product.slug} name={product.name} category={product.category} />

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        <Breadcrumbs items={collection ? [{ name: "Home", path: "/" }, { name: collection.title, path: `/collections/${collection.slug}` }, here] : crumbs} />

        <div className="mt-4 grid gap-6 sm:mt-6 lg:grid-cols-2 lg:gap-14">
          <ProductGallery media={galleryOf(product)} name={product.name}>
            <HeartButton item={item} className="bg-white shadow-md" />
            <ShareButton title={`${product.name} | ${SITE_NAME}`} path={path} className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink/70 shadow-md transition hover:text-ink" />
          </ProductGallery>

          <div className="min-w-0">
            <h1 className="font-display text-[2rem] font-extrabold leading-[1.06] sm:text-5xl">{product.name}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-display text-3xl font-extrabold text-accent-deep sm:text-4xl">{product.price > 0 ? formatPrice(product.price) : "Price on WhatsApp"}</span>
              {isSoldOut(item) ? <span className="rounded-full bg-ink px-3 py-1 text-sm font-bold text-white">Sold out for now</span> : null}
              {product.stock === "Low stock" ? <span className="rounded-full bg-[#ffd23f] px-3 py-1 text-sm font-bold">Only a few left</span> : null}
            </p>

            <BuyBox item={item}>
              {product.description ? <div className="words mt-6" dangerouslySetInnerHTML={{ __html: product.description }} /> : null}
              {product.highlights?.length ? (
                <div className="words mt-8">
                  <h2>Good to know</h2>
                  <ul>{product.highlights.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              ) : null}
              {product.howToUse?.length ? (
                <div className="words mt-8">
                  <h2>How to use it</h2>
                  <ol>{product.howToUse.map((step) => <li key={step}>{step}</li>)}</ol>
                </div>
              ) : null}
            </BuyBox>
          </div>
        </div>
      </div>

      <ProductShelf title="While you're here" items={related} more={category ? { href: categoryPath(category), label: `All ${category.label}` } : undefined} />
      <SeenShelf except={product.slug} />
    </main>
  );
}
