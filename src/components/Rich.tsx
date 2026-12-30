import Link from "next/link";
import type { ReactNode } from "react";

const MARK = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)\s]*|https:\/\/[^)\s]+)\)/g;

/** Text where **words** are bold and [words](/courses) are links. Everything else is shown as written. */
export function Rich({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let end = 0;
  for (const match of text.matchAll(MARK)) {
    const [whole, bold, label, href] = match;
    if (match.index > end) parts.push(text.slice(end, match.index));
    if (bold) parts.push(<strong key={match.index}>{bold}</strong>);
    else if (href.startsWith("/")) parts.push(<Link key={match.index} href={href}>{label}</Link>);
    else parts.push(<a key={match.index} href={href} target="_blank" rel="noreferrer">{label}</a>);
    end = match.index + whole.length;
  }
  if (end < text.length) parts.push(text.slice(end));
  return <>{parts}</>;
}
