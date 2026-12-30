import { dayNumber, shortDate, type KigaliTime } from "./kigali";

// The shop's calendar. On these days the logo, the greeting and the picks
// change by themselves. Dates are worked out by rule, so they stay right after
// 2027. Only Eid is written by hand, because it follows the moon.

export type MomentId =
  | "newyear" | "heroes" | "valentine" | "women" | "eid" | "easter" | "kwibuka" | "labour"
  | "mothers" | "fathers" | "independence" | "liberation" | "umuganura" | "assumption" | "school"
  | "blackfriday" | "christmas" | "countdown" | "umuganda";

export type Moment = {
  id: MomentId;
  name: string;
  /** The line at the top of every page. */
  ribbon: string;
  /** What the bag says on the homepage. */
  says: string;
  href?: string;
  /** No jokes, offers or movement. */
  quiet?: boolean;
  /** Words that choose that day's product picks. */
  picks?: string[];
};

type Span = { id: MomentId; from: number; to: number; day: number };

/** Expected first day of Eid. Change it here once the moon sighting is announced. */
export const EID: Record<number, { fitr: [number, number]; adha: [number, number] }> = {
  2027: { fitr: [3, 9], adha: [5, 16] },
  2028: { fitr: [2, 26], adha: [5, 5] },
};

export const at = (year: number, month: number, day: number) => dayNumber({ year, month, day });
const weekdayOf = (year: number, month: number, day: number) => new Date(Date.UTC(year, month - 1, day)).getUTCDay();

/** The nth given weekday of a month, for example the first Friday of August. */
export function nth(year: number, month: number, weekday: number, n: number) {
  return at(year, month, 1 + ((weekday - weekdayOf(year, month, 1) + 7) % 7) + (n - 1) * 7);
}

/** Easter Sunday (Gregorian calendar). */
export function easterSunday(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const g = Math.floor((8 * b + 13) / 25);
  const h = (19 * a + b - d - g + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  return at(year, month, ((h + l - 7 * m + 114) % 31) + 1);
}

export const FRIDAY = 5;
const SUNDAY = 0;
const THURSDAY = 4;

/** Every special day of a year, most important first. */
export function calendarOf(year: number): Span[] {
  const span = (id: MomentId, day: number, before = 0, after = 0): Span => ({ id, day, from: day - before, to: day + after });
  const easter = easterSunday(year);
  const eid = EID[year];

  return [
    span("kwibuka", at(year, 4, 7), 0, 6),
    span("newyear", at(year, 1, 1), 0, 2),
    span("heroes", at(year, 2, 1)),
    span("valentine", at(year, 2, 14), 3),
    span("women", at(year, 3, 8)),
    ...(eid ? [span("eid", at(year, ...eid.fitr), 0, 1), span("eid", at(year, ...eid.adha), 0, 1)] : []),
    span("easter", easter, 2, 1),
    span("labour", at(year, 5, 1)),
    span("mothers", nth(year, 5, SUNDAY, 2), 3),
    span("fathers", nth(year, 6, SUNDAY, 3), 3),
    span("independence", at(year, 7, 1)),
    span("liberation", at(year, 7, 4)),
    span("umuganura", nth(year, 8, FRIDAY, 1)),
    span("assumption", at(year, 8, 15)),
    span("school", at(year, 9, 1), 0, 9),
    span("blackfriday", nth(year, 11, THURSDAY, 4) + 1),
    span("christmas", at(year, 12, 25), 5, 1),
    span("countdown", at(year, 12, 31), 4),
  ];
}

/** Umuganda is the last Saturday of the month, in the morning. */
function isUmuganda({ year, month, day, weekday, hour }: KigaliTime) {
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return weekday === 6 && day > lastDay - 7 && hour < 12;
}

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

function describe({ id, day }: { id: MomentId; day: number }, now: KigaliTime): Moment {
  const left = day - dayNumber(now);
  const date = new Date(day * 86400000);
  const when = shortDate({ day: date.getUTCDate(), month: date.getUTCMonth() + 1 });

  switch (id) {
    case "newyear":
      return { id, name: "New Year", ribbon: `Umwaka mushya muhire! Happy New Year ${now.year}`, says: `Umwaka mushya muhire! A new year, and the same promise: you pay when it arrives.`, picks: ["rack", "storage", "laptop", "stepper", "shoe"] };
    case "heroes":
      return { id, name: "Heroes' Day", ribbon: "Umunsi w'Intwari: today Rwanda honours its heroes", says: "Today we honour Rwanda's heroes, and everyone who builds this country with them." };
    case "valentine":
      return { id, name: "Valentine's Day", ribbon: left > 0 ? `Valentine's Day is on ${when}` : "Happy Valentine's Day", says: "A gift they use every morning lasts longer than flowers. Want help choosing?", picks: ["blanket", "sandwich", "air fryer", "ottoman", "kettle", "blender"] };
    case "women":
      return { id, name: "Women's Day", ribbon: "Happy International Women's Day", says: "To every woman running a home, a shop or a whole team: murakoze." };
    case "eid":
      return { id, name: "Eid", ribbon: "Eid Mubarak to everyone celebrating", says: "Eid Mubarak! May your home be full of good food and good people.", picks: ["blender", "air fryer", "chopping", "dish", "water dispenser", "kettle"] };
    case "easter":
      return { id, name: "Easter", ribbon: left > 0 ? "Have a peaceful Easter weekend" : "Pasika nziza! Happy Easter", says: "Pasika nziza! Enjoy the weekend with your family." };
    case "kwibuka":
      return { id, name: "Kwibuka", ribbon: `Kwibuka ${now.year - 1994}. Twibuke twiyubaka: Remember, Unite, Renew`, says: "We remember.", href: "https://kwibuka.rw", quiet: true };
    case "labour":
      return { id, name: "Labour Day", ribbon: "Happy Labour Day to everyone who works hard", says: "Happy Labour Day! You earned a little rest today." };
    case "mothers":
      return { id, name: "Mother's Day", ribbon: left > 0 ? `Mother's Day is on Sunday ${when}` : "Happy Mother's Day", says: "What would make her day easier? I have a few ideas.", picks: ["blanket", "blender", "air fryer", "ironing", "water dispenser", "sandwich"] };
    case "fathers":
      return { id, name: "Father's Day", ribbon: left > 0 ? `Father's Day is on Sunday ${when}` : "Happy Father's Day", says: "Dads say they need nothing. Let's surprise him anyway.", picks: ["laptop", "shoe", "spray gun", "resistance", "body scale", "analyzer", "phone case"] };
    case "independence":
      return { id, name: "Independence Day", ribbon: `Happy Independence Day, Rwanda: ${now.year - 1962} years`, says: "Happy Independence Day! Proudly made in Kigali, for Rwanda." };
    case "liberation":
      return { id, name: "Liberation Day", ribbon: `Kwibohora ${now.year - 1994}: Happy Liberation Day`, says: "Happy Liberation Day, Rwanda. Enjoy it with the people you love." };
    case "umuganura":
      return { id, name: "Umuganura", ribbon: "Umuganura: a day to give thanks for the harvest", says: "Happy Umuganura! Share a good meal with your neighbours today.", picks: ["dish", "blender", "chopping", "sandwich", "kitchen", "kettle"] };
    case "assumption":
      return { id, name: "Assumption Day", ribbon: "Happy Assumption Day to all who celebrate", says: "Wishing you a calm and blessed Assumption Day." };
    case "school":
      return { id, name: "Back to school", ribbon: "Back to school: get the study corner ready", says: "New school year! A good desk, tidy shelves, maybe a new skill for you too.", picks: ["laptop", "storage", "wardrobe", "shoe", "rain", "rack"] };
    case "blackfriday":
      return { id, name: "Black Friday", ribbon: "Black Friday: ask us for today's best price on WhatsApp", says: "It's Black Friday. Pick what you like, then ask us for today's best price." };
    case "christmas":
      return left > 0
        ? { id, name: "Christmas", ribbon: left === 1 ? "Christmas is tomorrow" : `Christmas is in ${plural(left, "day")}`, says: "Tell me who the gift is for and I'll help you choose something they will use.", picks: ["blanket", "air fryer", "ottoman", "blender", "sandwich", "body"] }
        : { id, name: "Christmas", ribbon: "Noheli nziza! Merry Christmas", says: "Noheli nziza! I hope your home is full of family today.", picks: ["blanket", "air fryer", "ottoman", "blender", "sandwich"] };
    case "countdown": {
      const days = left + 1;
      return { id, name: "New Year countdown", ribbon: days === 1 ? `Tomorrow is ${now.year + 1}` : `${plural(days, "day")} to ${now.year + 1}`, says: days === 1 ? `Last day of ${now.year}! What will your home start the year with?` : `${plural(days, "day")} to ${now.year + 1}. What will your home start the year with?`, picks: ["rack", "storage", "wardrobe", "air fryer", "blanket", "shoe"] };
    }
    case "umuganda":
      return { id, name: "Umuganda", ribbon: "Umuganda this morning. Good work, neighbours!", says: "Umuganda first, shopping after. See you when the work is done!", picks: ["spray gun", "rain", "outdoor", "cover"] };
  }
}

/** The special day it is right now, if any. */
export function momentAt(now: KigaliTime): Moment | null {
  const today = dayNumber(now);
  const span = calendarOf(now.year).find(({ from, to }) => today >= from && today <= to);
  if (span) return describe(span, now);
  return isUmuganda(now) ? describe({ id: "umuganda", day: today }, now) : null;
}

export type EverydayLook = "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday" | "rain" | "sleepy";
export type LookId = MomentId | EverydayLook;

const EVERYDAY: EverydayLook[] = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

export type Season = "urugaryi" | "itumba" | "impeshyi" | "umuhindo";

/** Rwanda's four seasons: short dry, long rains, long dry, short rains. */
export function seasonAt({ month, day }: Pick<KigaliTime, "month" | "day">): Season {
  if (month >= 3 && month <= 5) return "itumba";
  if (month >= 6 && (month < 9 || (month === 9 && day < 15))) return "impeshyi";
  if (month >= 9 && (month < 12 || day <= 15)) return "umuhindo";
  return "urugaryi";
}

export const isRainy = (now: Pick<KigaliTime, "month" | "day">) => ["itumba", "umuhindo"].includes(seasonAt(now));

/** What the logo wears right now: a special day, sleep, or the look of the weekday. */
export function lookAt(now: KigaliTime): LookId {
  const moment = momentAt(now);
  if (moment) return moment.id;
  if (now.hour >= 21 || now.hour < 5) return "sleepy";
  // Tuesdays carry an umbrella in the rainy seasons.
  return now.weekday === 2 && isRainy(now) ? "rain" : EVERYDAY[now.weekday];
}
