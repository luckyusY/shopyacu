// Everything on the site that depends on "now" uses Kigali time, wherever the
// visitor or the server is. Rwanda is UTC+2 all year, with no clock changes.
const OFFSET_MS = 2 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

export type KigaliTime = {
  /** Calendar day in Kigali, for example "2027-01-01". */
  key: string;
  year: number;
  month: number;
  day: number;
  /** 0 is Sunday. */
  weekday: number;
  hour: number;
  minute: number;
};

export type Sky = "dawn" | "day" | "dusk" | "night";

/** When a person answers WhatsApp, every day of the week. */
export const SHOP_HOURS = { opens: 8, closes: 21 };

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const pad = (value: number) => String(value).padStart(2, "0");

export function kigaliTime(date: Date = new Date()): KigaliTime {
  const local = new Date(date.getTime() + OFFSET_MS);
  return {
    key: local.toISOString().slice(0, 10),
    year: local.getUTCFullYear(),
    month: local.getUTCMonth() + 1,
    day: local.getUTCDate(),
    weekday: local.getUTCDay(),
    hour: local.getUTCHours(),
    minute: local.getUTCMinutes(),
  };
}

/** Reads "2027-12-25" or "2027-12-25T19:30" as Kigali time. Used to preview a day. */
export function parseKigali(value: string | null | undefined): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2})(?::(\d{2}))?)?$/.exec(value ?? "");
  if (!match) return null;
  const [, year, month, day, hour = "10", minute = "00"] = match;
  const time = Date.UTC(+year, +month - 1, +day, +hour, +minute) - OFFSET_MS;
  return Number.isNaN(time) ? null : new Date(time);
}

/** Whole days since 1970 in Kigali. Used to rotate picks once a day. */
export function dayNumber({ year, month, day }: Pick<KigaliTime, "year" | "month" | "day">) {
  return Math.round(Date.UTC(year, month - 1, day) / DAY_MS);
}

export function skyAt({ hour }: Pick<KigaliTime, "hour">): Sky {
  if (hour >= 5 && hour < 7) return "dawn";
  if (hour >= 7 && hour < 17) return "day";
  if (hour >= 17 && hour < 19) return "dusk";
  return "night";
}

/** The greeting a neighbour would use at this hour. */
export function greetingAt({ hour }: Pick<KigaliTime, "hour">) {
  if (hour >= 5 && hour < 12) return "Mwaramutse";
  if (hour >= 12) return "Mwiriwe";
  return "Muraho";
}

export function isShopAwake({ hour }: Pick<KigaliTime, "hour">) {
  return hour >= SHOP_HOURS.opens && hour < SHOP_HOURS.closes;
}

export const weekdayName = ({ weekday }: Pick<KigaliTime, "weekday">) => WEEKDAYS[weekday];
export const clock = ({ hour, minute }: Pick<KigaliTime, "hour" | "minute">) => `${pad(hour)}:${pad(minute)}`;
export const longDate = (now: KigaliTime) => `${weekdayName(now)} ${now.day} ${MONTHS[now.month - 1]}`;
export const shortDate = ({ day, month }: Pick<KigaliTime, "day" | "month">) => `${day} ${MONTHS[month - 1]}`;
