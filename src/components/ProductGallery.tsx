"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowIcon, CloseIcon } from "@/components/icons";
import type { ProductMedia } from "@/lib/products";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const arrow = "absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink transition hover:bg-ink hover:text-white";

type ProductGalleryProps = {
  media: ProductMedia[];
  name: string;
  /** Buttons in the corner of the photo. */
  children?: ReactNode;
};

/** Photos and videos to swipe through. Tapping a photo opens it full screen. */
export function ProductGallery({ media, name, children }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const track = useRef<HTMLUListElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const many = media.length > 1;
  const current = media[active];

  function show(index: number) {
    const next = (index + media.length) % media.length;
    const list = track.current;
    list?.scrollTo({ left: next * list.clientWidth, behavior: Math.abs(next - active) > 1 || calm() ? "instant" : "smooth" });
    setActive(next);
  }

  // A video plays while it is in view, and rests when it is not.
  useEffect(() => {
    track.current?.querySelectorAll("video").forEach((video) => {
      if (video.dataset.slide === String(active) && !zoomed && !calm()) void video.play().catch(() => {});
      else video.pause();
    });
  }, [active, zoomed]);

  function open() {
    setZoomed(true);
    viewer.current?.showModal();
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") show(active + 1);
    if (event.key === "ArrowLeft") show(active - 1);
  }

  return (
    <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
      <div className="group relative -mx-4 overflow-hidden bg-white sm:mx-0 sm:rounded-[2rem]">
        <ul
          ref={track}
          onScroll={({ currentTarget: list }) => {
            const place = list.scrollLeft / list.clientWidth;
            if (Math.abs(place - Math.round(place)) < 0.02) setActive(Math.round(place));
          }}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        >
          {media.map((item, index) => (
            <li key={item.url} className="relative aspect-square w-full flex-none snap-center">
              {item.type === "video" ? (
                <video data-slide={index} src={item.url} poster={item.poster} controls muted loop playsInline preload="none" aria-label={`Video of ${name}`} className="h-full w-full bg-black object-contain" />
              ) : (
                <button type="button" onClick={open} aria-label={`See photo ${index + 1} of ${name} full screen`} className="block h-full w-full cursor-zoom-in">
                  <Image src={item.url} alt={index ? `${name}, photo ${index + 1}` : name} fill sizes="(min-width: 1280px) 610px, (min-width: 1024px) 48vw, 100vw" loading={index ? "lazy" : "eager"} fetchPriority={index ? "auto" : "high"} className="object-contain" />
                </button>
              )}
            </li>
          ))}
        </ul>
        {many ? (
          <>
            <button type="button" onClick={() => show(active - 1)} aria-label="Photo before" className={`${arrow} left-3 hidden opacity-0 focus-visible:opacity-100 group-hover:opacity-100 md:grid`}><ArrowIcon className="h-5 w-5 rotate-180" /></button>
            <button type="button" onClick={() => show(active + 1)} aria-label="Next photo" className={`${arrow} right-3 hidden opacity-0 focus-visible:opacity-100 group-hover:opacity-100 md:grid`}><ArrowIcon className="h-5 w-5" /></button>
            <p className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-ink/80 px-3 py-1 text-sm font-semibold text-white">{active + 1} / {media.length}</p>
          </>
        ) : null}
        <div className="absolute right-3 top-3 flex flex-col gap-2">{children}</div>
      </div>

      {many ? (
        <ul className="no-scrollbar mt-3 flex gap-2 overflow-x-auto p-1 sm:gap-3">
          {media.map((item, index) => (
            <li key={item.url} className="flex-none">
              <button type="button" onClick={() => show(index)} aria-label={`Show ${item.type} ${index + 1}`} aria-current={index === active} className={`relative block h-16 w-16 overflow-hidden rounded-2xl bg-white ring-2 transition sm:h-20 sm:w-20 ${index === active ? "ring-accent" : "ring-transparent hover:ring-ink/25"}`}>
                {item.type === "image" || item.poster ? <Image src={item.type === "video" ? item.poster! : item.url} alt="" fill sizes="80px" className="object-cover" /> : null}
                {item.type === "video" ? <span aria-hidden className="absolute inset-0 grid place-items-center bg-ink/35"><svg viewBox="0 0 24 24" className="h-7 w-7 fill-white"><path d="M8 5.5v13l11-6.5z" /></svg></span> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <dialog ref={viewer} aria-label={`${name}, full screen`} onClose={() => setZoomed(false)} onKeyDown={onKeyDown} onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()} className="m-0 h-dvh max-h-none w-dvw max-w-none bg-white">
        {zoomed && current.type === "image" ? <Image src={current.url} alt={name} fill sizes="100vw" className="pointer-events-none object-contain" /> : null}
        {zoomed && current.type === "video" ? <video src={current.url} poster={current.poster} controls autoPlay muted loop playsInline className="h-full w-full object-contain" /> : null}
        <button type="button" onClick={() => viewer.current?.close()} aria-label="Close" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-ink text-white"><CloseIcon /></button>
        {many ? (
          <>
            <button type="button" onClick={() => show(active - 1)} aria-label="Photo before" className={`${arrow} left-3`}><ArrowIcon className="h-5 w-5 rotate-180" /></button>
            <button type="button" onClick={() => show(active + 1)} aria-label="Next photo" className={`${arrow} right-3`}><ArrowIcon className="h-5 w-5" /></button>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
