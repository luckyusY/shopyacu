import type { CatalogItem } from "./catalog";

// Search that forgives small spelling mistakes and understands the everyday
// Kinyarwanda words people type.

/** Commas separate choices. A choice of two words needs both of them. */
const MEANINGS: Record<string, string> = {
  amazi: "water", igikoni: "kitchen", inkweto: "shoe", imyenda: "clothes", imvura: "rain", ubwiherero: "toilet",
  umusarani: "toilet", ubwogero: "bathroom, shower", ubukwe: "wedding", ameza: "table", intebe: "stool, ottoman, chair", uburiri: "bed", ibiryamirwa: "blanket, bedding",
  isuku: "clean", amenyo: "toothpaste", umusatsi: "hair", uruhu: "skin", siporo: "fitness", inzu: "home", biro: "office",
  telefone: "phone", telefoni: "phone", mudasobwa: "laptop", amasomo: "course", icyayi: "tea", ikawa: "coffee", umugati: "sandwich",
  imboga: "vegetable", imodoka: "car", ipasi: "ironing", gushyushya: "heat, kettle", akabati: "cabinet, wardrobe", ubusitani: "garden",
  // Everyday English that differs from the product names.
  airfryer: "air fryer", wardrobe: "clothes rack", closet: "wardrobe", gym: "fitness", exercise: "fitness", sofa: "ottoman, furniture",
  raincoat: "rain coat", umbrella: "rain", duvet: "blanket", tv: "stand", desk: "laptop table", iron: "ironing", gift: "set",
};

export const split = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9]+/).filter(Boolean);
/** "racks" and "rack" are the same word to a shopper. */
export const stem = (word: string) => (word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word);

/** True when two words differ by one letter: added, missing, swapped or wrong. */
function nearly(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i)) return true;
  return a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}

function wordScore(word: string, words: string[]) {
  let best = 0;
  for (const candidate of words) {
    if (candidate === word) return 1;
    if (word.length > 1 && candidate.startsWith(word)) best = Math.max(best, 0.8);
    else if (word.length > 3 && nearly(word, candidate)) best = Math.max(best, 0.6);
  }
  return best;
}

type Indexed = { item: CatalogItem; name: string[]; category: string[]; about: string[] };
const indexes = new WeakMap<readonly CatalogItem[], Indexed[]>();

function indexOf(items: readonly CatalogItem[]) {
  let index = indexes.get(items);
  if (!index) {
    index = items.map((item) => ({ item, name: split(item.name).map(stem), category: split(item.category).map(stem), about: split(item.about).map(stem) }));
    indexes.set(items, index);
  }
  return index;
}

export function searchCatalog(items: readonly CatalogItem[], query: string): CatalogItem[] {
  const words = split(query).map(stem);
  if (!words.length) return [...items];
  const phrase = words.join(" ");
  const terms = split(query).map((word) => {
    const meaning = MEANINGS[word] ?? MEANINGS[stem(word)];
    return [[stem(word)], ...(meaning ? meaning.split(",").map((choice) => split(choice).map(stem)) : [])];
  });

  return indexOf(items)
    .map(({ item, name, category, about }) => {
      const wordBest = (word: string) => Math.max(wordScore(word, name) * 10, wordScore(word, category) * 5, wordScore(word, about) * 3);
      let total = name.join(" ").includes(phrase) ? 6 : 0;
      for (const choices of terms) {
        const best = Math.max(...choices.map((choice) => Math.min(...choice.map(wordBest))));
        // Every word has to match something, or the result is noise.
        if (best < 1.5) return { item, total: 0 };
        total += best;
      }
      return { item, total: total + (item.stock === "Out of stock" ? -2 : 0) };
    })
    .filter(({ total }) => total > 0)
    .sort((a, b) => b.total - a.total || a.item.id - b.item.id)
    .map(({ item }) => item);
}

/** Things people look for that are pages, not products. */
const PAGES: { href: string; label: string; words: string[] }[] = [
  { href: "/website-design", label: "Website design", words: ["website", "web", "site", "domain", "hosting", "urubuga", "online shop"] },
  { href: "/courses", label: "Short courses in Kigali", words: ["course", "class", "training", "learn", "amasomo", "kwiga"] },
  { href: "/rwanda-public-holidays", label: "Public holidays in Rwanda", words: ["holiday", "umuganda", "eid", "kwibuka", "konji", "calendar"] },
  { href: "/blog/online-shopping-pay-on-delivery-kigali", label: "How paying works", words: ["pay", "payment", "momo", "delivery", "kwishyura"] },
  { href: "/blog", label: "Answers and guides", words: ["guide", "advice", "question", "ikibazo"] },
];

export function searchPages(query: string) {
  const words = split(query).map(stem);
  const phrase = words.join(" ");
  return PAGES.filter((page) => page.words.some((word) => (word.includes(" ") ? phrase.includes(word) : words.some((typed) => typed === word || (typed.length > 3 && word.startsWith(typed))))));
}
