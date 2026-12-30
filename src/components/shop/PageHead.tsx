import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, type Crumb } from "@/components/ServicePageParts";
import { breadcrumbJsonLd } from "@/lib/seo";
import { Character } from "./Character";

type PageHeadProps = {
  crumbs: Crumb[];
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
};

/** The top of an inside page: where you are, what it is, and the bag standing by. */
export function PageHead({ crumbs, title, intro, children }: PageHeadProps) {
  return (
    <div className="overflow-hidden border-b border-ink/10 bg-white">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-10 px-4 sm:px-6 lg:px-8">
        <div className="min-w-0 pb-9 pt-5 sm:pb-12 sm:pt-7">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 max-w-3xl font-display text-[2.15rem] font-extrabold leading-[1.04] sm:text-5xl lg:text-6xl">{title}</h1>
          {intro ? <div className="mt-4 max-w-2xl space-y-4 text-lg leading-8 text-muted">{intro}</div> : null}
          {children}
        </div>
        <Character className="-mb-1.5 hidden w-48 flex-none md:block lg:w-60" />
      </div>
    </div>
  );
}
