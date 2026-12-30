import type { LookId } from "@/lib/moments";
import { Bag } from "./Bag";
import { LOOKS, type Look } from "./looks";
import { INK } from "./shapes";

/** Lighter at night, so the arms and legs do not vanish into the dark. */
const LIMB = `var(--limb, ${INK})`;

export const MASCOT_BOX = "262 -34 372 452";

/** The bag with arms and legs, for use inside a larger drawing. */
export function MascotArt({ look, limb = LIMB }: { look?: LookId | null; limb?: string }) {
  const dress: Look = (look && LOOKS[look]) || {};
  const asleep = dress.face === "asleep";

  return (
    <>
      <g fill="none" stroke={limb} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
        <path d="M426 292Q422 340 424 388" />
        <path d="M482 294Q490 340 486 388" />
      </g>
      <path d="M388 402q0 -20 24 -20h20v20zM478 402v-20h20q24 0 24 20z" fill={limb} />
      <path d="M386 402h48M476 402h48" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <g className={asleep ? "bag-breathe" : "bag-sway"}>
        <g fill="none" stroke={limb} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
          {asleep ? <path d="M370 226Q344 262 352 300" /> : <path className="bag-wave" d="M370 222Q316 214 302 142" />}
          <path d={dress.hand ? "M530 226Q566 262 584 232" : "M532 226Q572 256 548 292"} />
        </g>
        {asleep ? null : <g className="bag-wave"><circle cx="301" cy="134" r="14" fill={limb} /></g>}
        <Bag look={dress} size="character" />
        {dress.hand ? <g transform="translate(588 214)">{dress.hand}</g> : null}
      </g>
    </>
  );
}

/** The shop as a person: the logo's bag with arms and legs. */
export function Mascot({ look, className = "" }: { look?: LookId | null; className?: string }) {
  return (
    <svg viewBox={MASCOT_BOX} aria-hidden className={`overflow-visible ${className}`}>
      <MascotArt look={look} />
    </svg>
  );
}
