import { isSoldOut, type CatalogItem } from "./catalog";
import { dayNumber, weekdayName, type KigaliTime } from "./kigali";
import { isRainy, momentAt, type MomentId } from "./moments";
import { searchCatalog } from "./search";

// Chooses what the homepage puts forward. The choice changes every day and
// follows the season and the special days, using only what is in the shop.

/** Useful things for any home. Health products stay in their own categories. */
const EVERYDAY = new Set(["Home", "Kitchen", "Bathroom", "Outdoor", "Storage & Racks", "Fitness", "Home Appliances", "Office", "Bedding", "Furniture", "Electronics"]);

const canShow = (item: CatalogItem) => EVERYDAY.has(item.category) && !isSoldOut(item);
/** "Rain Coat" and "Rain Coat Available" are the same thing to a shopper. */
const sameName = (name: string) => name.toLowerCase().replace(/\b(available|price|set|new|of|\d+\s?(pcs|pack)?)\b/g, " ").replace(/[^a-z]+/g, " ").trim().split(" ").slice(0, 3).join(" ");

/** A fixed shuffle for each day, so everybody sees the same picks until midnight. */
function shuffled(items: readonly CatalogItem[], seed: number) {
  const rank = (id: number) => {
    let hash = Math.imul(id ^ (seed * 2654435761), 1597334677);
    hash ^= hash >>> 15;
    return Math.imul(hash, 2246822519) >>> 0;
  };
  return [...items].sort((a, b) => rank(a.id) - rank(b.id));
}

function collect(lists: CatalogItem[][], limit: number, taken: Set<string>, perCategory = Infinity) {
  const chosen: CatalogItem[] = [];
  const counts = new Map<string, number>();
  for (const item of lists.flat()) {
    if (chosen.length === limit) break;
    const name = sameName(item.name);
    const count = counts.get(item.category) ?? 0;
    if (taken.has(name) || count >= perCategory) continue;
    taken.add(name);
    counts.set(item.category, count + 1);
    chosen.push(item);
  }
  return chosen;
}

const matching = (items: readonly CatalogItem[], words: readonly string[]) => words.map((word) => searchCatalog(items, word).slice(0, 3));

const PICK_TITLES: Partial<Record<MomentId, string>> = {
  newyear: "A fresh start for your home",
  valentine: "Gifts they will use every day",
  eid: "For the Eid table",
  mothers: "To make her day easier",
  fathers: "He won't ask, but he'll use it",
  umuganura: "For a table full of food",
  school: "Ready for school",
  christmas: "Gifts for the whole house",
  countdown: "Start the new year tidy",
  umuganda: "For after the work",
};

export type Shelf = { id: string; title: string; line: string; items: CatalogItem[]; more?: string };

export function todaysPicks(items: readonly CatalogItem[], now: KigaliTime, taken = new Set<string>()): Shelf {
  const moment = momentAt(now);
  const pool = shuffled(items.filter(canShow), dayNumber(now));
  const withPrice = pool.filter((item) => item.price > 0);
  const themed = moment?.picks ? matching(pool, moment.picks).map((list) => list.sort((a, b) => Number(b.price > 0) - Number(a.price > 0)).slice(0, 2)) : [];

  return {
    id: "today",
    title: (moment && PICK_TITLES[moment.id]) ?? (moment?.quiet ? "From the shop" : `Picked for ${weekdayName(now)}`),
    line: "I chose these this morning. Tomorrow I'll choose again.",
    items: collect([...themed, withPrice, pool], 8, taken, themed.length ? 4 : 2),
  };
}

const SHELVES = [
  { id: "rain", rainy: true, title: "Ready for the rain", line: "Dry clothes, dry shoes, dry phone.", words: ["rain coat", "drying rack", "waterproof phone", "draft stopper", "load cover", "shoe rack"], more: "rain" },
  { id: "sun", rainy: false, title: "Sunny season", line: "For the garden, the car and dusty floors.", words: ["sunshade", "spray gun", "water dispenser", "drying rack", "air pump", "furniture mover"], more: "outdoor" },
  { id: "space", title: "Small room, more space", line: "Shelves and racks that use the wall, not the floor.", words: ["shower caddy", "toilet rack", "wardrobe", "shoe rack", "storage rack", "clothes rack", "suction", "cabinet"], more: "rack" },
  { id: "kitchen", title: "Easier cooking", line: "Small helpers for a busy kitchen.", words: ["air fryer", "blender", "vegetable cutter", "sandwich maker", "kettle", "dish rack", "kitchen rack"], more: "kitchen" },
  { id: "move", title: "Move a little every day", line: "Ten minutes at home counts too.", words: ["stepper", "resistance band", "abdominal", "body weight"], more: "fitness" },
];

/** The season's shelf first, then two more that change with the day. */
export function shelvesFor(items: readonly CatalogItem[], now: KigaliTime, taken = new Set<string>()): Shelf[] {
  const pool = items.filter(canShow);
  const rainy = isRainy(now);
  const everyday = SHELVES.filter((shelf) => shelf.rainy === undefined);
  const start = dayNumber(now) % everyday.length;
  const order = [...SHELVES.filter((shelf) => shelf.rainy === rainy), ...everyday.slice(start), ...everyday.slice(0, start)];

  return order
    .map(({ id, title, line, words, more }) => ({ id, title, line, more, items: collect(matching(pool, words).map((list) => list.slice(0, 2)), 8, taken) }))
    .filter((shelf) => shelf.items.length >= 3)
    .slice(0, 3);
}

const CHIPS = [["Rain coat", "rain coat"], ["Clothes rack", "clothes rack"], ["Air fryer", "air fryer"], ["Shoe rack", "shoe rack"], ["Laptop table", "laptop table"], ["Shower shelf", "shower caddy"], ["Blender", "blender"], ["Wardrobe", "wardrobe"], ["Water dispenser", "water dispenser"], ["Blankets", "blanket"]];

/** Quick searches under the search box. Only ones that find something. */
export function quickSearches(items: readonly CatalogItem[], now: KigaliTime, limit = 5) {
  const found = CHIPS.filter(([, query]) => searchCatalog(items, query).length > 0);
  if (isRainy(now)) return found.slice(0, limit);
  const start = dayNumber(now) % Math.max(1, found.length);
  return [...found.slice(start), ...found.slice(0, start)].filter(([, query]) => query !== "rain coat").slice(0, limit);
}

const namesOf = (item: CatalogItem) => new Set(`${item.name} ${item.category}`.toLowerCase().split(/[^a-z]+/).filter((word) => word.length > 3));

/** What to show beside a product: its own kind first, then everyday things that share a word with it. */
export function goesWith(items: readonly CatalogItem[], product: CatalogItem, limit = 5) {
  const mine = namesOf(product);
  const score = (item: CatalogItem) =>
    (item.category === product.category ? 4 : 0) + [...namesOf(item)].filter((word) => mine.has(word)).length * 2 + (item.price > 0 ? 1 : 0);
  const others = items
    .filter((item) => item.slug !== product.slug && !isSoldOut(item) && (item.category === product.category || canShow(item)))
    .map((item) => ({ item, points: score(item) }))
    .sort((a, b) => b.points - a.points || a.item.id - b.item.id)
    .map(({ item }) => item);
  return collect([others], limit, new Set([sameName(product.name)]));
}
