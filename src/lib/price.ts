// On its own, so that pages can show a price without loading the whole built-in product list.
export function formatPrice(price: number) {
  if (!Number.isFinite(price) || price <= 0) return "Ask for price";

  return new Intl.NumberFormat("en-RW", {
    style: "currency",
    currency: "RWF",
    maximumFractionDigits: 0,
  }).format(price);
}
