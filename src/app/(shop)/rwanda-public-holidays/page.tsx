import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Mascot } from "@/components/brand/Mascot";
import { FaqList } from "@/components/ServicePageParts";
import { ShareButton } from "@/components/ShareButton";
import { PageHead } from "@/components/shop/PageHead";
import type { Faq } from "@/lib/course-seo";
import { dateLabel, dayLabel, holidaysOf, KWIBUKA_NAME, longWeekends, umugandaDays } from "@/lib/holidays";
import { dayNumber, kigaliTime } from "@/lib/kigali";
import { calendarOf, type MomentId } from "@/lib/moments";
import { absoluteUrl, buildOpenGraph, canonical } from "@/lib/seo";

export const dynamic = "force-dynamic";

const path = "/rwanda-public-holidays";

/** In December people already plan the next year. */
function shownYear() {
  const { year, month } = kigaliTime();
  return month === 12 ? year + 1 : year;
}

export function generateMetadata(): Metadata {
  const year = shownYear();
  const title = `Public Holidays in Rwanda ${year}: Dates and Long Weekends`;
  const description = `Every public holiday in Rwanda in ${year}, with the Mondays off when a holiday falls on a weekend, long weekends, Umuganda dates and Eid.`;
  return { title, description, alternates: canonical(path), ...buildOpenGraph({ title, description, path }) };
}

const WARDROBE: [MomentId, string][] = [
  ["newyear", "New Year"], ["heroes", "Heroes' Day"], ["valentine", "Valentine's Day"], ["women", "Women's Day"], ["eid", "Eid"], ["easter", "Easter"],
  ["labour", "Labour Day"], ["mothers", "Mother's Day"], ["fathers", "Father's Day"], ["independence", "Independence Day"], ["liberation", "Liberation Day"], ["umuganura", "Umuganura"],
  ["assumption", "Assumption Day"], ["school", "Back to school"], ["blackfriday", "Black Friday"], ["christmas", "Christmas"],
];

export default function HolidaysPage() {
  const year = shownYear();
  const today = dayNumber(kigaliTime());
  const holidays = holidaysOf(year);
  const weekends = longWeekends(year);
  const next = holidays.find(({ day, dayOff }) => (dayOff ?? day) >= today);
  const moved = holidays.filter((holiday) => holiday.dayOff);
  const eid = holidays.filter((holiday) => holiday.expected);
  const calendar = calendarOf(year);
  const christmasUmuganda = umugandaDays(year).some((day) => dateLabel(day) === "25 December");
  const daysOff = [...new Set(moved.map((holiday) => dayLabel(holiday.dayOff!)))];

  const faqs: Faq[] = [
    { q: "What happens when a holiday falls on a weekend?", a: `The next working day is off. In ${year} that gives ${daysOff.join(", ")}. The exception is 7 April, which is never moved. When two holidays share one weekend, there is one day off for both.` },
    ...(eid.length ? [{ q: `When is Eid in Rwanda in ${year}?`, a: `Eid al-Fitr is expected on ${dayLabel(eid[0].day)} and Eid al-Adha on ${dayLabel(eid[1].day)}. Both follow the moon, so the date is confirmed shortly before.` }] : []),
    { q: `When is Kwibuka in ${year}?`, a: `Kwibuka ${year - 1994} starts on ${dayLabel(holidays.find(({ name }) => name === KWIBUKA_NAME)!.day)}, which is a public holiday. The week of mourning runs to 13 April, and the commemoration period lasts 100 days.` },
    { q: "Is Umuganda a public holiday?", a: "No. It is community work on the last Saturday morning of every month, and most shops open after it ends, around 11:00." },
  ];

  return (
    <main>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })) }} />
      <PageHead
        crumbs={[{ name: "Home", path: "/" }, { name: `Holidays ${year}`, path }]}
        title={`Public holidays in Rwanda ${year}`}
        intro={<p>{next ? <>Next: <strong className="text-ink">{next.name}</strong>, {dayLabel(next.day)}. </> : null}All the dates in one place, with the extra days off when a holiday falls on a weekend.</p>}
      >
        <ShareButton title={`Public holidays in Rwanda ${year}`} path={path} label="Share these dates" className="mt-6 inline-flex min-h-13 items-center gap-2 rounded-full bg-ink px-6 font-bold text-white transition hover:bg-accent hover:text-ink" />
      </PageHead>

      <div className="mx-auto grid max-w-7xl gap-x-14 gap-y-12 px-4 py-10 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:px-8 lg:py-14">
        <section>
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">All the dates</h2>
          <table className="mt-5 w-full border-collapse text-left">
            <thead className="sr-only"><tr><th scope="col">Date</th><th scope="col">Holiday</th></tr></thead>
            <tbody>
              {holidays.map(({ name, day, dayOff, expected }) => (
                <tr key={name} className={`border-t border-ink/15 align-top ${(dayOff ?? day) < today ? "opacity-55" : ""}`}>
                  <td className="w-[10.5rem] py-3.5 pr-4 text-muted sm:w-56">{dayLabel(day)}</td>
                  <th scope="row" className="py-3.5 font-semibold">
                    {name}{expected ? <span className="font-normal text-muted"> (expected)</span> : null}
                    {dayOff ? <span className="mt-0.5 block font-normal text-accent-deep">Day off: {dayLabel(dayOff)}</span> : null}
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 border-t border-ink/15 pt-5 leading-7 text-muted">
            The days off for weekends follow the <a href="https://wageindicator.org/en-rw/work-in-rwanda/labour-law/annual-leave-and-holidays" target="_blank" rel="noreferrer" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4">rule for official holidays</a>. The government confirms them near the date, so check <a href="https://www.gov.rw/holidays" target="_blank" rel="noreferrer" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4">gov.rw</a> before you book something important.
          </p>
        </section>

        <div className="space-y-12">
          <section>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Long weekends</h2>
            <ul className="mt-5 border-t border-ink/15">
              {weekends.map(({ from, to, days }) => (
                <li key={from} className="flex justify-between gap-4 border-b border-ink/15 py-3.5"><span className="font-semibold">{dateLabel(from)} to {dateLabel(to)}</span><span className="flex-none text-muted">{days} days</span></li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Umuganda</h2>
            <p className="mt-3 leading-7 text-muted">The last Saturday morning of every month.{christmasUmuganda ? " In December that is Christmas Day this time, so listen for the announcement." : ""}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 border-t border-ink/15 sm:grid-cols-3 lg:grid-cols-2">
              {umugandaDays(year).map((day) => <li key={day} className="border-b border-ink/15 py-2.5 font-semibold">{dateLabel(day)}</li>)}
            </ul>
          </section>
        </div>
      </div>

      <section className="border-y border-ink/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">What our logo wears in {year}</h2>
          <p className="mt-3 max-w-2xl text-lg leading-8 text-muted">The bag in our logo likes to dress up. Come back on these days and look at the top of the page. In the week of Kwibuka it turns grey and stays quiet, to remember.</p>
          <ul className="mt-8 grid grid-cols-3 gap-x-4 gap-y-9 sm:grid-cols-4 lg:grid-cols-8">
            {WARDROBE.flatMap(([id, name]) => {
              const span = calendar.find((entry) => entry.id === id);
              return span ? [(
                <li key={id} className="text-center">
                  <Mascot look={id} className="mx-auto w-full max-w-28" />
                  <p className="mt-3 font-semibold leading-tight">{name}</p>
                  <p className="text-[0.95rem] text-muted">{dateLabel(span.day)}</p>
                </li>
              )] : [];
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Questions about holidays</h2>
        <FaqList faqs={faqs} />
        <p className="mt-6 leading-7 text-muted">Looking for a gift for one of these days? <Link href="/" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4">See what I picked today</Link>, or read <Link href="/blog" className="font-bold text-ink underline decoration-accent decoration-2 underline-offset-4">more answers</Link>.</p>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Public holidays in Rwanda ${year}`,
          url: absoluteUrl(path),
          numberOfItems: holidays.length,
          itemListElement: holidays.map(({ name, day }, index) => ({ "@type": "ListItem", position: index + 1, name: `${name}: ${dayLabel(day)} ${year}` })),
        }}
      />
    </main>
  );
}
