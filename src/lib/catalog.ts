import type { Product } from "./products";

/** The few product details a card, the cart and the search need. */
export type CatalogItem = Pick<Product, "id" | "slug" | "name" | "category" | "price" | "image"> & {
  stock: string;
  badge?: string;
  /** A second photo, shown when a mouse rests on the card. */
  alt?: string;
  /** Short text the search looks through. */
  about: string;
  added?: string;
};

export function plainText(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
}

export function toCatalogItem(product: Product): CatalogItem {
  const { id, slug, name, category, price, image, badge, createdAt } = product;
  const alt = product.images?.find((url) => url !== image);
  const words = [...(product.tags ?? []), plainText(product.description)].join(" ");

  return {
    id, slug, name, category, price, image,
    stock: product.stock || "In stock",
    about: words.length > 130 ? words.slice(0, words.lastIndexOf(" ", 130)) : words,
    ...(badge ? { badge } : {}),
    ...(alt ? { alt } : {}),
    ...(createdAt ? { added: createdAt.slice(0, 10) } : {}),
  };
}

/** "Home" is also what everybody calls the first page, so shoppers see a clearer name for that shelf. */
export const categoryName = (category: string) => (category === "Home" ? "Household items" : category);

export const isSoldOut = (item: Pick<CatalogItem, "stock">) => item.stock === "Out of stock";
