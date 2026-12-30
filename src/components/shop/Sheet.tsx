"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { CloseIcon } from "@/components/icons";
import { openPanel } from "@/lib/shop-state";

const SIDES = {
  right: "ml-auto h-dvh max-h-none w-full max-w-md animate-[sheet-right_280ms_cubic-bezier(0.2,0.9,0.3,1)]",
  top: "mx-auto mt-0 w-full max-w-2xl animate-[sheet-down_220ms_ease-out] sm:mt-16 sm:rounded-3xl",
};

/** Closing through the dialog itself gives focus back to the button that opened it. */
export const closeSheet = (event: MouseEvent<HTMLElement>) => event.currentTarget.closest("dialog")?.close();

/** A panel over the page: the cart, the search and the menu. */
export function Sheet({ label, side = "right", children }: { label: string; side?: keyof typeof SIDES; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={() => openPanel(null)}
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className={`overscroll-contain bg-white text-ink shadow-2xl ${SIDES[side]}`}
    >
      {children}
    </dialog>
  );
}

export function SheetClose() {
  return (
    <button type="button" onClick={closeSheet} aria-label="Close" className="grid h-11 w-11 flex-none place-items-center rounded-full bg-surface text-ink transition hover:bg-ink hover:text-white">
      <CloseIcon className="h-5 w-5" />
    </button>
  );
}
