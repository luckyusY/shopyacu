import { sharePicture, type BlogPost } from "@/lib/blog";
import { airFryerElectricity } from "./air-fryer-electricity-cost-rwanda";
import { aiKinyarwanda } from "./does-chatgpt-understand-kinyarwanda";
import { dryClothes } from "./dry-clothes-rainy-season";
import { firstHome } from "./first-home-checklist-kigali";
import { cleanAirFryer } from "./how-to-clean-air-fryer";
import { momoPay } from "./how-to-pay-with-momo-pay";
import { safeShopping } from "./is-online-shopping-safe-rwanda";
import { learnExcel } from "./learn-excel-in-one-month";
import { rwDomain } from "./rw-domain-price";
import { sellOnlineLicence } from "./sell-online-rwanda-licence";
import type { Answer } from "./types";
import { valentineGifts } from "./valentine-gift-ideas-kigali";
import { washingMachine } from "./washing-machine-shaking";
import { websiteOrInstagram } from "./website-or-instagram-business-rwanda";

const queue: Answer[] = [
  firstHome, airFryerElectricity, safeShopping, websiteOrInstagram, washingMachine, learnExcel, rwDomain,
  valentineGifts, cleanAirFryer, aiKinyarwanda, momoPay, dryClothes, sellOnlineLicence,
];

/** Answers that ship with the code. Each one appears on its own on the day in `publishedAt`. */
export const answers: BlogPost[] = queue.map((post) => ({
  ...post,
  author: "Shopyacu",
  updatedAt: post.updatedAt ?? post.publishedAt,
  heroImage: sharePicture(post),
}));
