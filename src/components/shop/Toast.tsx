"use client";

import { toastStore } from "@/lib/shop-state";
import { useStore } from "@/lib/store";

export function Toast() {
  const toast = useStore(toastStore);
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-24 z-50 flex justify-center">
      {toast ? (
        <p key={toast.id} className="toast rounded-full bg-ink px-5 py-3 text-center text-sm font-semibold text-white shadow-xl animate-[toast_2.6s_both]">
          {toast.text}
        </p>
      ) : null}
    </div>
  );
}
