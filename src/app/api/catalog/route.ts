import { toCatalogItem } from "@/lib/catalog";
import { getProducts } from "@/lib/product-store";

export const dynamic = "force-dynamic";

/** A light product list for the search and the cart. Kept by the CDN for five minutes. */
export async function GET() {
  const products = await getProducts();
  return Response.json(products.map(toCatalogItem), {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" },
  });
}
