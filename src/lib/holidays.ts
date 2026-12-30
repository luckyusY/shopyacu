import { at, EID, easterSunday, FRIDAY, nth } from "./moments";

// Rwanda's official public holidays, worked out by rule for any year.
// Rule for weekends (Presidential Order on official holidays): the next working
// day is off, except for 7 April. Two holidays on one weekend share one day off.

export type Holiday = {
  name: string;
  /** Days since 1970, like dayNumber(). */
  day: number;
  /** The working day that is off because the holiday falls on a weekend. */
  dayOff?: number;
  /** Follows the moon, so it can move by a day. */
  expected?: boolean;
};

const DAY_MS = 86_400_000;
const SATURDAY = 6;
const SUNDAY = 0;
const dateOf = (day: number) => new Date(day * DAY_MS);
const weekdayOf = (day: number) => dateOf(day).getUTCDay();
const isWeekend = (day: number) => weekdayOf(day) === SATURDAY || weekdayOf(day) === SUNDAY;

/** "Friday 1 January" */
export const dayLabel = (day: number) => dateOf(day).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).replace(",", "");
/** "1 January" */
export const dateLabel = (day: number) => dateOf(day).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });

export const KWIBUKA_NAME = "Genocide against the Tutsi Memorial Day";

export function holidaysOf(year: number): Holiday[] {
  const easter = easterSunday(year);
  const eid = EID[year];
  const list: Holiday[] = [
    { name: "New Year's Day", day: at(year, 1, 1) },
    { name: "Day after New Year's Day", day: at(year, 1, 2) },
    { name: "National Heroes' Day", day: at(year, 2, 1) },
    ...(eid ? [{ name: "Eid al-Fitr", day: at(year, ...eid.fitr), expected: true }, { name: "Eid al-Adha", day: at(year, ...eid.adha), expected: true }] : []),
    { name: "Good Friday", day: easter - 2 },
    { name: "Easter Monday", day: easter + 1 },
    { name: KWIBUKA_NAME, day: at(year, 4, 7) },
    { name: "Labour Day", day: at(year, 5, 1) },
    { name: "Independence Day", day: at(year, 7, 1) },
    { name: "Liberation Day", day: at(year, 7, 4) },
    { name: "Umuganura", day: nth(year, 8, FRIDAY, 1) },
    { name: "Assumption Day", day: at(year, 8, 15) },
    { name: "Christmas Day", day: at(year, 12, 25) },
    { name: "Boxing Day", day: at(year, 12, 26) },
  ];

  return list
    .map((holiday) => {
      if (!isWeekend(holiday.day) || holiday.name === KWIBUKA_NAME) return holiday;
      return { ...holiday, dayOff: holiday.day + (weekdayOf(holiday.day) === SATURDAY ? 2 : 1) };
    })
    .sort((a, b) => a.day - b.day);
}

/** Three or more days off in a row. */
export function longWeekends(year: number) {
  const free = new Set(holidaysOf(year).flatMap(({ day, dayOff }) => (dayOff ? [day, dayOff] : [day])));
  const runs: { from: number; to: number; days: number }[] = [];
  const last = at(year, 12, 31);
  for (let day = at(year, 1, 1); day <= last; day++) {
    const from = day;
    while (day <= last && (free.has(day) || isWeekend(day))) day++;
    if (day - from >= 3) runs.push({ from, to: day - 1, days: day - from });
  }
  return runs;
}

/** Community work: the last Saturday of every month. */
export function umugandaDays(year: number) {
  return Array.from({ length: 12 }, (_, month) => {
    const last = at(year, month + 1, new Date(Date.UTC(year, month + 1, 0)).getUTCDate());
    return last - ((weekdayOf(last) - SATURDAY + 7) % 7);
  });
}
