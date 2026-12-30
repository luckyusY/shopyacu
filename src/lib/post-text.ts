import type { BlogPost } from "./blog";
import { formatPrice, type Product } from "./products";
import { split, stem } from "./search";

// Posts never have a shop price typed into them. They say {price:clothes-drying-rack}
// and the page puts in today's price, so an old post can't quote an old price.

type Item = Pick<Product, "slug" | "name" | "price">;

/**
 * The product a post means. The same product can have a slightly different
 * address in the live shop, so it is enough that every word is there.
 */
export function findProduct<T extends Item>(products: readonly T[], ref: string): T | undefined {
  const wanted = split(ref).map(stem);
  return products.find((product) => product.slug === ref) ?? products
    .filter(({ slug, name }) => {
      const words = new Set(split(`${slug} ${name}`).map(stem));
      return wanted.every((word) => words.has(word));
    })
    .sort((a, b) => a.name.length - b.name.length)[0];
}

// For things without a fixed price, inside a sentence and alone in a table.
const UNPRICED = "the price on WhatsApp";
const ASK = "Ask on WhatsApp";

/** Puts in today's prices and the right product addresses. */
export function fillPost(post: BlogPost, products: readonly Item[]): BlogPost {
  const text = JSON.stringify(post)
    .replace(/("?)\{price:([a-z0-9-]+)\}("?)/g, (_, before: string, ref: string, after: string) => {
      const price = findProduct(products, ref)?.price;
      return before + (price ? formatPrice(price) : before && after ? ASK : UNPRICED) + after;
    })
    .replace(/\{total:([a-z0-9,-]+)\}/g, (_, refs: string) => {
      const prices = refs.split(",").map((ref) => findProduct(products, ref)?.price ?? 0);
      return prices.every(Boolean) ? formatPrice(prices.reduce((sum, price) => sum + price, 0)) : UNPRICED;
    })
    .replace(/\[([^\]]+)\]\(\/products\/([a-z0-9-]+)\)/g, (_, label: string, ref: string) => {
      const product = findProduct(products, ref);
      return product ? `[${label}](/products/${product.slug})` : label;
    });
  return JSON.parse(text) as BlogPost;
}
