import { greetingAt, isShopAwake, SHOP_HOURS, type KigaliTime } from "./kigali";
import { isRainy, momentAt, seasonAt, type Season } from "./moments";

// How the shop talks. The bag says "I", the people behind it are "we".
// Short, warm and true: it never promises a stock level, a discount or a time.

const WEEKDAY_LINES = [
  "Sunday is for family and a good meal. The shop can wait for you.",
  "New week. One tidy shelf is a good start.",
  "Tuesday: music on, housework done.",
  "Middle of the week. Cook something nice tonight.",
  "Learning day! Have you seen our short courses?",
  "It's Friday! Tidy house, free weekend.",
  "Saturday is for fixing the small things at home.",
];

const SEASON_LINES: Record<Season, string> = {
  itumba: "The long rains are here. Is there a coat by the door?",
  umuhindo: "Rain again this season. Keep your shoes and phone dry.",
  impeshyi: "Dry season: sunny balconies and dusty shoes.",
  urugaryi: "A few dry weeks before the big rains. Good time to get organised.",
};

function hourLine({ hour }: KigaliTime) {
  if (hour >= 5 && hour < SHOP_HOURS.opens) return "Good morning! I'm opening the shop. We answer WhatsApp from 8:00.";
  if (hour >= 8 && hour < 12) return "The shop is open. What does your home need today?";
  if (hour >= 12 && hour < 17) return "Taking a break? Good time to fix that messy corner.";
  if (hour >= 17 && hour < SHOP_HOURS.closes) return "Long day? Shop from your sofa. We answer until 21:00.";
  return "Shhh, I'm half asleep. Leave us a message and we'll answer from 8:00.";
}

type Company = { name?: string; visits?: number; cartCount?: number; lastSeen?: string };

/** What the bag can say right now, best line first. Tapping it moves to the next. */
export function linesFor(now: KigaliTime, { name = "", visits = 0, cartCount = 0, lastSeen }: Company = {}) {
  const moment = momentAt(now);
  if (moment?.quiet) return [moment.says];

  const friend = name ? `, ${name}` : "";
  return [
    ...(moment ? [moment.says] : []),
    ...(cartCount ? [`Welcome back${friend}! ${cartCount === 1 ? "One thing is" : `${cartCount} things are`} still waiting in your cart.`] : []),
    ...(!cartCount && lastSeen ? [`Welcome back${friend}! Still thinking about the ${lastSeen}?`] : []),
    ...(!cartCount && !lastSeen && visits > 1 ? [`Welcome back${friend}! Good to see you again.`] : []),
    hourLine(now),
    now.weekday === 2 && isRainy(now) ? "It could rain today. I brought my umbrella." : WEEKDAY_LINES[now.weekday],
    SEASON_LINES[seasonAt(now)],
    "Shopyacu means \"our shop\". So it's yours too.",
    "Can't find it? Tell us on WhatsApp and we'll look for it.",
  ];
}

export const hello = (now: KigaliTime, name?: string) => `${greetingAt(now)}${name ? `, ${name}` : ""}!`;

/** One honest line about when a person will answer. */
export const answerLine = (now: KigaliTime) =>
  isShopAwake(now) ? "Open now. A person answers on WhatsApp until 21:00." : "We're resting. A person answers on WhatsApp from 8:00.";
