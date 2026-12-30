import type { Filter, WithId } from "mongodb";
import { getHiddenCategories, isCategoryHidden } from "@/lib/category-visibility";
import { getMongoClient } from "@/lib/mongodb";
import { productNotes } from "@/content/product-notes";
import { normalizeProduct, products as builtInProducts, slugify, type Product } from "@/lib/products";

const databaseName = "shopyacu";
const collectionName = "products";

type ProductDocument = Omit<Product, "createdAt" | "updatedAt"> & {
  createdAt?: Date | string;
  updatedAt?: Date | string;
};

/** The sentence that an old import wrote for every product. It tells a customer nothing. */
const FILLER = /is available from Shopyacu for local online ordering and delivery\.$/;

function noteFor(slug: string) {
  const note = productNotes[slug];
  return note && `<p>${note.text}</p><ul>${note.points.map((point) => `<li>${point}</li>`).join("")}</ul>`;
}

/** Fills the gaps of a product with our own words. What the owner wrote always stays. */
function withWords(product: Product): Product {
  const written = FILLER.test(product.description) ? "" : product.description;
  const name = /^Product \d+$/.test(product.name) ? productNotes[product.slug]?.name : undefined;
  return { ...product, name: name ?? product.name, description: written || noteFor(product.slug) || "" };
}

const fallbackProducts = builtInProducts.map((product) => ({ ...product, description: noteFor(product.slug) ?? product.description }));

function serializeProduct(document: WithId<ProductDocument> | ProductDocument): Product {
  const product = { ...(document as ProductDocument & { _id?: unknown }) };
  delete product._id;

  return withWords(normalizeProduct({
    ...product,
    createdAt: product.createdAt ? new Date(product.createdAt).toISOString() : undefined,
    updatedAt: product.updatedAt ? new Date(product.updatedAt).toISOString() : undefined,
  }));
}

async function getCollection() {
  const client = await getMongoClient();
  return client.db(databaseName).collection<ProductDocument>(collectionName);
}

export async function getProducts({ includeInactive = false } = {}) {
  try {
    const hiddenCategories = includeInactive ? [] : await getHiddenCategories();
    const filter: Filter<ProductDocument> = includeInactive ? {} : { active: { $ne: false } };
    const remoteProducts = await getCollection()
      .then((collection) => collection.find(filter).sort({ id: 1, createdAt: 1 }).toArray());

    const products = remoteProducts.length > 0 ? remoteProducts.map(serializeProduct) : fallbackProducts;
    return includeInactive
      ? products
      : products.filter((product) => product.active !== false && !isCategoryHidden(product.category, hiddenCategories));
  } catch {
    return includeInactive ? fallbackProducts : fallbackProducts.filter((product) => product.active !== false);
  }
}

export async function getProductBySlug(slug: string, { includeInactive = false } = {}) {
  try {
    const product = await getCollection().then((collection) => collection.findOne({ slug }));
    if (product) {
      const serialized = serializeProduct(product);
      if (includeInactive) return serialized;
      const hiddenCategories = await getHiddenCategories();
      return serialized.active !== false && !isCategoryHidden(serialized.category, hiddenCategories) ? serialized : undefined;
    }
  } catch {
    // Fall back to bundled products below when MongoDB is not configured or temporarily unavailable.
  }

  const product = fallbackProducts.find((item) => item.slug === slug);
  return includeInactive || product?.active !== false ? product : undefined;
}

export async function saveProduct(input: Partial<Product>) {
  const collection = await getCollection();
  const now = new Date();
  const slug = input.slug?.trim() || slugify(input.name || "product");
  const existing = await collection.findOne({ slug });
  const maxProduct = await collection.find({}).sort({ id: -1 }).limit(1).next();
  const id = Number(input.id || existing?.id || (maxProduct?.id || fallbackProducts.length) + 1);
  const product = normalizeProduct({
    ...existing,
    ...input,
    id,
    slug,
    createdAt: existing?.createdAt ? new Date(existing.createdAt).toISOString() : now.toISOString(),
    updatedAt: now.toISOString(),
  });

  await collection.updateOne(
    { slug },
    {
      $set: {
        ...product,
        createdAt: product.createdAt ? new Date(product.createdAt) : now,
        updatedAt: now,
      },
    },
    { upsert: true },
  );

  return product;
}

export async function patchProduct(slug: string, input: Partial<Product>) {
  const collection = await getCollection();
  const existing = await collection.findOne({ slug });
  if (!existing) return null;

  const product = normalizeProduct({
    ...existing,
    ...input,
    slug,
    id: existing.id,
    createdAt: existing.createdAt ? new Date(existing.createdAt).toISOString() : undefined,
    updatedAt: new Date().toISOString(),
  });

  await collection.updateOne(
    { slug },
    {
      $set: {
        ...product,
        createdAt: product.createdAt ? new Date(product.createdAt) : new Date(),
        updatedAt: new Date(),
      },
    },
  );

  return product;
}

export async function deleteProduct(slug: string): Promise<Product | null> {
  const collection = await getCollection();
  const existing = await collection.findOne({ slug });
  if (!existing) return null;

  await collection.deleteOne({ slug });
  return serializeProduct(existing);
}
