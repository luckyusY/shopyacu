import Image from "next/image";
import Link from "next/link";
import { categoryPath, type CategoryShowcaseItem } from "@/lib/categories";

export function CategoryTiles({ categories }: { categories: CategoryShowcaseItem[] }) {
  return (
    <ul className="grid grid-cols-4 gap-x-3 gap-y-5 md:grid-cols-8 md:gap-x-4">
      {categories.map((category) => (
        <li key={category.slug}>
          <Link href={categoryPath(category)} className="group block text-center">
            <span className="relative block aspect-square overflow-hidden rounded-[1.6rem] bg-white md:rounded-[2rem]">
              <Image src={category.image} alt="" fill sizes="(min-width: 768px) 140px, 22vw" className="object-cover transition duration-500 group-hover:scale-110" />
            </span>
            <span className="mt-2 block text-sm font-semibold leading-tight group-hover:text-accent-deep sm:text-base">{category.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
