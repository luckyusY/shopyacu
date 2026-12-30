import type { Metadata } from "next";
import { PageHead } from "@/components/shop/PageHead";
import { SavedList } from "@/components/shop/SavedList";

export const metadata: Metadata = {
  title: "Your saved things",
  // Every visitor sees their own list, so there is nothing here for Google.
  robots: { index: false, follow: true },
};

export default function SavedPage() {
  return (
    <main>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Saved", path: "/saved" }]} title="I kept these for you" />
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8"><SavedList /></section>
    </main>
  );
}
