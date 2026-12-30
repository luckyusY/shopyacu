# How we write an answer

An answer is a page on the blog that answers one question people in Rwanda really ask.
Most readers are on a phone, and English is often their second or third language.

Two new answers go live every week, on Tuesday and Friday. Each one appears by itself on its day.
The owner sees the coming ones at `/admin/posts` and can read them before visitors can.

## 1. Choose the question

1. Take questions from customers first (top of [questions.md](questions.md)), then the ideas.
2. Search for the question the way a person types it. Look at the suggestions and at "People also ask", and use the words that people use.
3. Leave it out if we already have it. Look in `src/content/answers`, `src/lib/blog.ts` and `src/lib/service-guides.ts`.
4. Leave it out if we can't add anything. Good answers have something from here: a price in RWF, a Rwandan rule, our electricity and our rain, or something we know because we sell it.
5. Never write about medicine, supplements, weight loss, sexual health, betting or politics.

## 2. Find the facts

- Every number, rule, price and name comes from a page you opened and read. Best are the official ones (gov.rw, RURA, REG, RRA, RDB, RICA, BNR, MTN, Airtel), then the maker's manual, then a study.
- Put those pages in `sources`, two to five of them, with the exact address.
- Do the sum for the reader, and show it.
- If you can't confirm something, leave it out or say so.
- Use your own words. Never copy sentences.
- Never invent customers, reviews, stock, discounts, delivery times or promises. Law 011/2026 also forbids online shops to show ratings.

## 3. Write it

- The title is the question. `answer` answers it in two or three sentences. Someone who reads only that is helped.
- Short sentences, everyday words, "you". "We" are the people of the shop. "I" is the smiling bag, and it does not speak in answers.
- A table to compare, numbers for steps, and normal sentences for the rest.
- Be honest about our own things. Say when somebody doesn't need them. One or two links to the shop are enough.
- No long dashes, no emojis, no advertising words.
- Use Kinyarwanda only when you are sure of it, and ask the owner to check it.
- Usually 400 to 900 words. Stop when the question is answered.

## 4. The file

One file in `src/content/answers/`, named like its address, and one line in the list in `index.ts`.
[washing-machine-shaking.ts](../../src/content/answers/washing-machine-shaking.ts) is a good example to copy.

| Field | What goes in it |
| --- | --- |
| `slug` | The address: a few words with dashes, no year. It never changes after the page is live. |
| `publishedAt` | A free Tuesday or Friday, like `2027-02-19`. |
| `title` | The question, at most 70 letters. |
| `metaTitle` | The title in Google, at most 60 letters, with the words people search. |
| `description` | The text under it in Google, 110 to 165 letters. |
| `excerpt` | One or two sentences for the card on the blog. |
| `answer` | The short answer, 90 to 340 letters. |
| `keywords` | Three to five things people type. |
| `tag` | Home, Kitchen, Buying online, Business, Learning or Gifts. |
| `cover` | The drawing, see below. |
| `sections` | `p`, `h2`, `h3`, `ul`, `ol`, `quote` and `table`. Here you may use `**bold**` and `[links](/courses)`. |
| `faqs` | Two to four more questions, in plain text without bold or links. |
| `sources` | The pages you read. |
| `relatedCategorySlugs`, `featuredProductSlugs` | Shelves and things that belong to the answer. May be empty. |
| `cta` | Only for courses and websites: replaces the "Still have a question?" box. |

**Prices from our shop are never typed.** They change. Write the product's address in a token and the page fills in today's price:

- `{price:washing-machine-feet-pad}` becomes `RF 18,000`
- `{total:first-product,second-product}` adds prices up
- `[feet pads](/products/washing-machine-feet-pad)` finds the product even if its address changed a little

Tokens work in the text, the short answer and the extra questions, but not in the title, the description or the excerpt.

**The cover** puts the bag next to one drawing: `{ look: "labour", thing: "washer", time: "field" }`.

- `look` is what the bag wears: monday (cap), tuesday (headphones), wednesday (chef's hat), thursday (glasses), friday (party glasses), saturday (sunglasses), sunday (sun hat), rain (umbrella), sleepy (night cap), labour (helmet), school (graduation hat), valentine (hearts), christmas. Never kwibuka.
- `thing`: house, power, airfryer, clean, safe, website, washer, sheet, gift, domain, chat, pay, laundry, stall.
- `time`: morning, day, field, pink, night. Use night only with `power` or `sheet`.

## 5. The date

`npm run check:answers` lists the free days. Answers for a special day go out two or three weeks before it.
Nothing is published from 7 to 13 April, the week of mourning. The check refuses those days.

## 6. Check it

```
npm run check:answers -- --links
npx tsc --noEmit
npx eslint src/content/answers
```

Then read it once more as a customer: is every sentence true, and would you send this page to a friend who asked?
Delete the question from `questions.md`, and add good new ones that you found on the way.

## 7. Keep old answers true

In the first week of a month, open the sources of the answers that are live. Look at electricity prices, MoMo fees, domain prices and the law on selling online first.
Correct what changed and set `updatedAt` to today. Don't touch `updatedAt` when nothing changed.
