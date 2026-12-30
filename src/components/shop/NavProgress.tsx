"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** A line at the top that moves as soon as a link is tapped, for slow connections. */
export function NavProgress() {
  const pathname = usePathname();
  const [leaving, setLeaving] = useState<string | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank" || link.origin !== window.location.origin) return;
      if (link.pathname !== window.location.pathname) setLeaving(window.location.pathname);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (leaving !== pathname) return null;
  return <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-accent animate-[page-loading_9s_cubic-bezier(0.1,0.8,0.2,1)_both]" />;
}
