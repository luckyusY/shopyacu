// Checks the answers in src/content/answers before they are published.
//   npm run check:answers            everything, plus the free dates
//   npm run check:answers -- --links also opens every source once
import "./ts-hook.mjs";

const { answers } = await import("@/content/answers");
const { blogPosts, wordCount } = await import("@/lib/blog");
const { categories } = await import("@/lib/categories").then((m) => ({ categories: m.marketplaceCategories }));
const { courses } = await import("@/lib/courses");
const { websiteSolutions } = await import("@/lib/website-solutions");
const { serviceGuides } = await import("@/lib/service-guides");
const { products } = await import("@/lib/products");
const { findProduct } = await import("@/lib/post-text");
const { kigaliTime } = await import("@/lib/kigali");
const { momentAt } = await import("@/lib/moments");

const problems = [];
const notes = [];
const DAY = 86_400_000;
const at = (date) => Date.parse(`${date}T00:00:00Z`);
const weekday = (date) => new Date(at(date)).getUTCDay();
const inMourning = (date) => Boolean(momentAt(kigaliTime(new Date(at(date) + DAY / 2)))?.quiet);

const older = new Map([...blogPosts, ...serviceGuides].map((post) => [post.slug, post.publishedAt]));
const pages = new Set([
  "/", "/blog", "/categories", "/courses", "/website-design", "/rwanda-public-holidays", "/saved", "/about",
  ...categories.map(({ slug }) => `/categories/${slug}`),
  ...courses.map(({ slug }) => `/courses/${slug}`),
  ...websiteSolutions.map(({ slug }) => `/website-design/${slug}`),
]);

const seen = { slug: new Map(), title: new Map(), publishedAt: new Map() };
for (const post of answers) {
  const say = (text) => problems.push(`${post.slug}: ${text}`);
  const everything = JSON.stringify(post);

  for (const key of Object.keys(seen)) {
    const value = post[key];
    if (seen[key].has(value)) say(`same ${key} as ${seen[key].get(value)}`);
    seen[key].set(value, post.slug);
  }
  if (older.has(post.slug)) say("this address is already used by an older post");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug) || post.slug.length > 60) say("the address must be short, lower case, with dashes");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.publishedAt)) say("publishedAt must look like 2027-01-05");
  else if (![2, 5].includes(weekday(post.publishedAt))) say(`${post.publishedAt} is not a Tuesday or Friday`);
  else if (inMourning(post.publishedAt)) say(`${post.publishedAt} is in the week of mourning, nothing is published then`);

  if (!post.title.endsWith("?")) say("the title should be the question people ask");
  if (post.title.length > 70) say(`title is ${post.title.length} letters, at most 70`);
  if (post.metaTitle.length > 60) say(`metaTitle is ${post.metaTitle.length} letters, at most 60`);
  if (post.description.length < 110 || post.description.length > 165) say(`description is ${post.description.length} letters, should be 110 to 165`);
  if (post.answer.length < 90 || post.answer.length > 340) say(`answer is ${post.answer.length} letters, should be 90 to 340`);
  if (post.keywords.length < 3) say("give at least 3 keywords");
  if (post.faqs.length < 2) say("give at least 2 extra questions");
  const words = wordCount({ sections: [...post.sections, { type: "ul", items: [post.answer, ...post.faqs.flatMap(({ q, a }) => [q, a])] }] });
  if (words < 400) say(`only ${words} words with the extra questions, is the answer complete?`);
  if (/\{(price|total):/.test(post.title + post.metaTitle + post.description + post.excerpt)) say("no price tokens in title, description or excerpt");
  if (/\*\*|\]\(/.test(post.faqs.map(({ q, a }) => q + a).join(" ") + post.title + post.excerpt)) say("bold and links do not work in the title, the excerpt and the extra questions");
  if (/—|\b(delve|unlock|elevate|seamless|game.?changer|in today's|look no further)\b/i.test(everything)) say("has a long dash or a phrase that sounds like a robot");
  if (!post.sources?.length) notes.push(`${post.slug}: no sources. Fine for advice, not for facts and numbers.`);

  for (const section of post.sections) {
    if (section.type === "table" && section.rows.some((row) => row.length !== section.head.length)) say("a table row has too many or too few cells");
  }

  const refs = [
    ...post.featuredProductSlugs,
    ...[...everything.matchAll(/\{price:([^}]+)\}/g)].map(([, ref]) => ref),
    ...[...everything.matchAll(/\{total:([^}]+)\}/g)].flatMap(([, list]) => list.split(",")),
    ...[...everything.matchAll(/\]\(\/products\/([^)]+)\)/g)].map(([, ref]) => ref),
  ];
  for (const ref of new Set(refs)) if (!findProduct(products, ref)) say(`product not found: ${ref}`);
  for (const slug of post.relatedCategorySlugs) if (!pages.has(`/categories/${slug}`)) say(`category not found: ${slug}`);

  const links = [...everything.matchAll(/\]\((\/[^)]+)\)/g)].map(([, link]) => link).concat(post.cta ? [post.cta.href] : []);
  for (const link of links) {
    const slug = link.match(/^\/blog\/(.+)$/)?.[1];
    if (slug) {
      const date = older.get(slug) ?? answers.find((other) => other.slug === slug)?.publishedAt;
      if (!date) say(`linked answer not found: ${link}`);
      else if (date > post.publishedAt) say(`${link} is not published yet on ${post.publishedAt}`);
    } else if (!link.startsWith("/products/") && !pages.has(link)) say(`page not found: ${link}`);
  }

  // A price typed by hand goes out of date. Only prices of other sellers and official fees may be typed.
  const own = new Set(products.map(({ price }) => price).filter(Boolean));
  const typed = [...everything.matchAll(/(\d{1,3}(?:,\d{3})+|\d+) RWF/g)].map(([, amount]) => Number(amount.replaceAll(",", "")));
  const ours = [...new Set(typed.filter((amount) => amount >= 10_000 && own.has(amount)))];
  if (ours.length) notes.push(`${post.slug}: ${ours.map((amount) => amount.toLocaleString("en")).join(", ")} RWF is typed by hand and is also one of our prices. If it means our price, use {price:product}.`);
}

if (process.argv.includes("--links")) {
  const urls = [...new Set(answers.flatMap((post) => [...JSON.stringify(post).matchAll(/https:\/\/[^\s")\\]+/g)].map(([url]) => url)))];
  const results = await Promise.all(urls.map(async (url) => {
    try {
      const { status } = await fetch(url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(20_000), headers: { "user-agent": "Mozilla/5.0" } });
      return [url, status];
    } catch (error) {
      return [url, error.name];
    }
  }));
  // 401, 403 and 429 mean "no robots": the page can still be fine for people.
  for (const [url, status] of results) {
    if (status === 404 || status === 410) problems.push(`dead link: ${url}`);
    else if (status !== 200) notes.push(`could not check (${status}): ${url}`);
  }
}

const today = new Date(Date.now() + 2 * 3_600_000).toISOString().slice(0, 10); // Kigali
const queue = answers.map(({ publishedAt }) => publishedAt).sort();
const free = [];
for (let time = at(today) + DAY; free.length < 8; time += DAY) {
  const date = new Date(time).toISOString().slice(0, 10);
  if ([2, 5].includes(weekday(date)) && !inMourning(date) && !queue.includes(date)) free.push(date);
}

console.log(`${answers.length} answers, ${queue.filter((date) => date > today).length} waiting, the last one on ${queue.at(-1)}.`);
console.log(`Next free dates: ${free.join(", ")}`);
for (const note of notes) console.log(`note  ${note}`);
for (const problem of problems) console.log(`FIX   ${problem}`);
console.log(problems.length ? `${problems.length} to fix.` : "Everything is fine.");
process.exitCode = problems.length ? 1 : 0;
