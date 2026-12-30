import type { Metadata } from "next";
import Link from "next/link";
import { OpenSearch } from "@/components/shop/OpenSearch";
import { WhatsAppButton } from "@/components/ServicePageParts";
import { Character } from "@/components/shop/Character";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center px-4 py-14 text-center sm:py-20">
      <Character className="w-44 sm:w-56" />
      <h1 className="mt-8 font-display text-[2.4rem] font-extrabold leading-[1.04] sm:text-6xl">I looked everywhere. It&apos;s not here.</h1>
      <p className="mt-4 max-w-xl text-lg leading-8 text-muted">The page may have moved, or the thing you want has left the shop. Search for it, or tell us and we&apos;ll look for it.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <OpenSearch />
        <WhatsAppButton message="Hello Shopyacu, I could not find this on your website: " label="Ask us" track={{ source: "ask_question", name: "Page not found" }} />
      </div>
      <Link href="/" className="mt-7 inline-flex min-h-11 items-center font-bold underline decoration-accent decoration-2 underline-offset-8">Back to the front door</Link>
    </main>
  );
}
