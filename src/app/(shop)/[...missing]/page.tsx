import { notFound } from "next/navigation";

/** Any address that does not exist still gets the shop's header, search and help. */
export default function MissingPage() {
  notFound();
}
