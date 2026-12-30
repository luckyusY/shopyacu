import Link from "next/link";
import { Logo } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { categoryPath, marketplaceCategories } from "@/lib/categories";
import { courses } from "@/lib/courses";
import { SOCIAL_LINKS } from "@/lib/seo";
import { websiteSolutions } from "@/lib/website-solutions";
import { whatsappDisplay, whatsappLink } from "@/lib/whatsapp";

const SHOP = ["home", "storage-racks", "home-appliances", "bedding", "furniture"];

const COLUMNS = [
  {
    title: "Shop",
    links: [
      ...marketplaceCategories.filter(({ slug }) => SHOP.includes(slug)).map((category) => [categoryPath(category), category.label]),
      ["/categories", "All categories"],
    ],
  },
  { title: "Learn", links: courses.map((course) => [`/courses/${course.slug}`, course.title]) },
  { title: "Get a website", links: [["/website-design", "Website design"], ...websiteSolutions.map((solution) => [`/website-design/${solution.slug}`, solution.name])] },
  { title: "Good to know", links: [["/about", "About us"], ["/about#returns", "Returns and complaints"], ["/about#privacy", "Privacy"], ["/blog", "Answers and guides"], ["/rwanda-public-holidays", "Holidays in Rwanda"], ["/saved", "Your saved things"]] },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink pb-24 text-white md:pb-0">
      <div className="imigongo" />
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-4 py-12 sm:px-6 md:grid-cols-[1.35fr_repeat(4,1fr)] lg:px-8">
        <div>
          <Logo light imgClassName="h-11" />
          <p className="mt-5 max-w-xs leading-7 text-white/75">Shopyacu means &ldquo;our shop&rdquo;. Order from your phone in Kigali and pay when it arrives.</p>
          <WhatsAppLink href={whatsappLink("Hello Shopyacu, I need some help.")} track={{ source: "other" }} className="mt-5 inline-flex items-center gap-2 text-lg font-bold hover:text-leaf">
            <WhatsAppIcon className="h-5 w-5 text-whatsapp" /> {whatsappDisplay}
          </WhatsAppLink>
          <p className="mt-1 text-sm text-white/75">Every day, 8:00 to 21:00</p>
          <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="mt-4 inline-block font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white">@shopyacu on Instagram</a>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:col-span-4 md:grid-cols-4">
          {COLUMNS.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="font-display text-lg font-bold">{title}</h2>
              <ul className="mt-3 space-y-1">
                {links.map(([href, label]) => (
                  <li key={href}><Link href={href} className="inline-block py-1.5 text-[0.95rem] leading-snug text-white/75 transition hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
